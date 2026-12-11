import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

// Run against the local Vite server. Override CHROME_PATH on other systems.
const base = process.argv[2] || process.env.TEST_BASE_URL || 'http://127.0.0.1:5174';
const profile = await mkdtemp(join(tmpdir(), 'krotra-language-'));
const chrome = spawn(process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', [
  '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
  '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank',
], { windowsHide: true, stdio: ['ignore', 'ignore', 'pipe'] });
let socket;
try {
  const endpoint = await new Promise((resolve, reject) => {
    let output = '';
    const timeout = setTimeout(() => reject(new Error('Chrome startup timed out')), 20000);
    chrome.on('error', reject);
    chrome.stderr.on('data', (data) => {
      output += data;
      const match = output.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (match) { clearTimeout(timeout); resolve(match[1]); }
    });
  });
  const debugBase = endpoint.replace(/^ws:/, 'http:').split('/devtools/')[0];
  const target = await (await fetch(`${debugBase}/json/new?about:blank`, { method: 'PUT' })).json();
  socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve) => socket.addEventListener('open', resolve, { once: true }));
  let nextId = 0;
  const pending = new Map();
  const exceptions = [];
  socket.addEventListener('message', ({ data }) => {
    const message = JSON.parse(data);
    if (message.method === 'Runtime.exceptionThrown') exceptions.push(message.params.exceptionDetails.exception?.description || message.params.exceptionDetails.text);
    if (message.id) {
      const callbacks = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) callbacks?.reject(new Error(message.error.message));
      else callbacks?.resolve(message.result);
    }
  });
  function send(method, params = {}) {
    const id = ++nextId;
    return new Promise((resolve, reject) => {
      pending.set(id, { resolve, reject });
      socket.send(JSON.stringify({ id, method, params }));
    });
  }
  async function evaluate(expression) {
    const result = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
    return result.result.value;
  }
  async function waitFor(expression) {
    for (let attempt = 0; attempt < 100; attempt++) {
      if (await evaluate(`Boolean(${expression})`)) return;
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
    throw new Error(`Timed out: ${expression}\n${JSON.stringify({ exceptions, body: await evaluate('document.body.innerText.slice(0, 1500)') })}`);
  }
  async function navigate(path) {
    await send('Page.navigate', { url: base + path });
    await waitFor('document.querySelector(".language-toggle") && document.querySelector("main h1")');
  }
  await send('Runtime.enable');
  await send('Page.enable');
  await navigate('/contact');
  await evaluate('localStorage.removeItem("krotra-language")');
  await navigate('/contact');
  assert.equal(await evaluate('document.documentElement.lang'), 'en');
  await evaluate(`document.querySelector('input[name="name"]').value = 'Language Test'`);
  await evaluate('document.querySelector(".language-toggle").click()');
  await waitFor('document.documentElement.lang === "hi"');
  assert.equal(await evaluate('document.querySelector("input[name=name]").value'), 'Language Test');
  assert.match(await evaluate('document.querySelector("main h1").textContent'), /[\u0900-\u097f]/);
  assert.equal(await evaluate(`document.querySelector('header a[href="/about"]').textContent.trim()`), 'हमारे बारे में');
  await evaluate(`document.querySelector('header a[href="/about"]').click()`);
  await waitFor('location.pathname === "/about" && document.querySelector(".about-owner")');
  assert.match(await evaluate('document.querySelector(".about-owner figcaption").textContent'), /नीरज/);
  const routes = ['/', '/about', '/services', '/loan-products', '/emi-calculator', '/apply-loan', '/business-loan', '/home-loan', '/personal-loan', '/vehicle-loan', '/wedding-loan', '/education-loan', '/agriculture-loan', '/women-loan', '/eligibility', '/contact', '/faq', '/legal', '/terms-and-conditions', '/privacy-policy', '/blog', '/blog/plan-your-loan-repayments'];
  const untranslated = new Set();
  for (const route of routes) {
    await navigate(route);
    await waitFor('document.documentElement.lang === "hi"');
    assert.match(await evaluate('document.querySelector("main h1").textContent'), /[\u0900-\u097f]/, route);
    const missing = await evaluate(`(() => {
      const walker = document.createTreeWalker(document.querySelector('main'), NodeFilter.SHOW_TEXT);
      const texts = [];
      while(walker.nextNode()) {
        const value = walker.currentNode.textContent.replace(/\\s+/g, ' ').trim();
        if (/^(?:[A-Za-z]|“[A-Za-z])/.test(value)) texts.push(value);
      }
      return texts;
    })()`);
    missing.forEach((text) => untranslated.add(text));
  }
  await navigate('/business-loan');
  assert.equal(await evaluate('document.querySelector("select[name=type] option:nth-child(2)").value'), 'Retail Shop');
  assert.equal(await evaluate('document.querySelector("select[name=type] option:nth-child(2)").textContent'), 'खुदरा दुकान');
  await navigate('/emi-calculator');
  await evaluate(`(() => {
    const input = document.querySelector('#emi-amount');
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(input, '250000');
    input.dispatchEvent(new Event('input', { bubbles: true }));
  })()`);
  await waitFor('document.querySelector("output[for=emi-amount]").textContent.includes("2,50,000")');
  await evaluate('document.querySelector(".language-toggle").click()');
  await waitFor('document.documentElement.lang === "en"');
  assert.equal(await evaluate('document.querySelector("#emi-amount").value'), '250000');
  assert.match(await evaluate('document.querySelector("output[for=emi-amount]").textContent'), /2,50,000/);
  await evaluate('document.querySelector(".language-toggle").click()');
  await waitFor('document.documentElement.lang === "hi"');
  await navigate('/faq');
  await evaluate(`(() => {
    const input = document.querySelector('input[type=search]');
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(input, 'दस्तावेज़');
    input.dispatchEvent(new Event('input', { bubbles: true }));
  })()`);
  await waitFor('document.querySelectorAll(".faq-answer").length > 0 && document.querySelectorAll(".faq-answer").length < 17');
  await send('Emulation.setDeviceMetricsOverride', { width: 375, height: 812, deviceScaleFactor: 1, mobile: true });
  await navigate('/about');
  assert.equal(await evaluate('document.documentElement.scrollWidth <= innerWidth'), true, 'Mobile page overflow');
  assert.equal(await evaluate('getComputedStyle(document.querySelector(".language-toggle")).display !== "none"'), true);
  assert.equal(await evaluate('document.querySelector(".language-toggle").getBoundingClientRect().bottom <= document.querySelector(".top-bar").getBoundingClientRect().bottom + 1'), true, 'Language button is clipped');
  await evaluate('document.fonts.ready.then(() => true)');
  await waitFor('Array.from(document.querySelectorAll(".about-hero-art img, .about-story-visual img")).every(img => img.complete && img.naturalWidth > 0)');
  const screenshot = await send('Page.captureScreenshot', { format: 'png' });
  const screenshotPath = join(profile, 'mobile-hindi.png');
  await writeFile(screenshotPath, Buffer.from(screenshot.data, 'base64'));
  for (const width of [320, 375, 448, 599, 600, 768, 1024, 1440]) {
    await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: false });
    assert.equal(await evaluate('document.documentElement.scrollWidth <= innerWidth'), true, `Page overflow at ${width}px`);
    if (width <= 599) {
      assert.equal(await evaluate('document.querySelector(".top-bar-contact").getBoundingClientRect().right <= document.querySelector(".top-bar-tools").getBoundingClientRect().left'), true, `Header columns overlap at ${width}px`);
      assert.equal(await evaluate('document.querySelector(".language-toggle").getBoundingClientRect().bottom <= document.querySelector(".top-bar").getBoundingClientRect().bottom + 1'), true, `Header controls clipped at ${width}px`);
    }
    const footer = await evaluate(`(() => {
      const grid = document.querySelector('.footer-grid');
      if (!grid) return null;
      return Array.from(grid.children, child => ({ top: child.getBoundingClientRect().top, width: child.getBoundingClientRect().width }));
    })()`);
    if (footer) {
      if (width >= 992) assert.ok(footer.every(column => Math.abs(column.top - footer[0].top) < 1), `Footer columns wrap at ${width}px`);
      else if (width <= 599) assert.ok(footer[3].width > footer[1].width * 1.9, `Footer address is squeezed at ${width}px`);
      if ([375, 1440].includes(width)) {
        await evaluate('window.scrollTo(0, document.body.scrollHeight)');
        await new Promise(resolve => setTimeout(resolve, 350));
        const footerShot = await send('Page.captureScreenshot', { format: 'png' });
        await writeFile(join(profile, `footer-${width}.png`), Buffer.from(footerShot.data, 'base64'));
        await evaluate('window.scrollTo(0, 0)');
        await waitFor('!document.querySelector(".top-bar").classList.contains("top-bar-hidden")');
        await waitFor('document.querySelector(".language-toggle").getBoundingClientRect().bottom <= document.querySelector(".top-bar").getBoundingClientRect().bottom + 1');
      }
    }
  }
  await evaluate('document.querySelector(".top-bar-tools .theme-toggle").click()');
  await waitFor('document.documentElement.dataset.theme === "dark"');
  assert.equal(await evaluate('document.documentElement.lang'), 'hi');
  await evaluate('document.querySelector(".language-toggle").click()');
  await waitFor('document.documentElement.lang === "en"');
  assert.equal(await evaluate('document.querySelector("main h1").textContent'), 'About Us');
  await navigate('/apply-loan');
  await waitFor('document.documentElement.dataset.theme === "dark"');
  const applyScreenshots = [];
  for (const width of [1440, 375]) {
    await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: width < 600 });
    for (const [selector, asset] of [['.apply-loan-hero', 'apply-loan-banner-clean'], ['.apply-loan-benefits', 'apply-loan-benefits-clean']]) {
      const background = await evaluate(`getComputedStyle(document.querySelector(${JSON.stringify(selector)})).backgroundImage`);
      assert.ok(background.includes(asset), `Missing ${asset} in dark theme at ${width}px`);
    }
    await evaluate(`Promise.all(Array.from(document.querySelectorAll('.apply-loan-hero, .apply-loan-benefits'), element => {
      const url = getComputedStyle(element).backgroundImage.match(/url\\("?([^"\\)]+)"?\\)/)[1];
      return new Promise((resolve, reject) => { const image = new Image(); image.onload = resolve; image.onerror = reject; image.src = url; });
    })).then(() => true)`);
    await evaluate('document.fonts.ready.then(() => true)');
    await evaluate('window.scrollTo(0, 0)');
    await new Promise(resolve => setTimeout(resolve, 350));
    const heroShot = await send('Page.captureScreenshot', { format: 'png' });
    const heroPath = join(profile, `apply-dark-${width}.png`);
    await writeFile(heroPath, Buffer.from(heroShot.data, 'base64'));
    applyScreenshots.push(heroPath);
    await evaluate('document.querySelector(".apply-loan-benefits").scrollIntoView({ block: "center", behavior: "instant" })');
    const benefitsShot = await send('Page.captureScreenshot', { format: 'png' });
    const benefitsPath = join(profile, `apply-benefits-dark-${width}.png`);
    await writeFile(benefitsPath, Buffer.from(benefitsShot.data, 'base64'));
    applyScreenshots.push(benefitsPath);
  }
  assert.deepEqual(exceptions, []);
  const policyScreenshots = [];
  for (const route of ['/terms-and-conditions', '/privacy-policy']) {
    for (const width of [1440, 375]) {
      await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: width < 600 });
      await navigate(route);
      assert.equal(await evaluate('document.querySelectorAll(".policy-section").length'), 6);
      assert.equal(await evaluate('document.documentElement.scrollWidth <= innerWidth'), true, `${route} overflow at ${width}px`);
      assert.equal(await evaluate(`!!document.querySelector('footer a[href="${route}"]')`), true, 'Missing footer policy link');
      assert.equal(await evaluate('Array.from(document.querySelectorAll(".policy-sidebar nav a")).every(link => document.getElementById(link.hash.slice(1)))'), true, 'Broken policy anchor');
      if (width < 600) {
        await evaluate('document.querySelector(".top-bar-tools .theme-toggle").click()');
        await waitFor('document.documentElement.dataset.theme === "light"');
      }
      await evaluate('document.fonts.ready.then(() => true)');
      await evaluate(`new Promise(resolve => { const image = new Image(); image.onload = resolve; image.onerror = resolve; image.src = getComputedStyle(document.querySelector('.legal-hero')).backgroundImage.match(/url\\("?([^"\\)]+)"?\\)/)[1]; }).then(() => true)`);
      const policyShot = await send('Page.captureScreenshot', { format: 'png' });
      const policyPath = join(profile, `${route.slice(1)}-${width}.png`);
      await writeFile(policyPath, Buffer.from(policyShot.data, 'base64'));
      policyScreenshots.push(policyPath);
      if (width < 600) {
        await evaluate('document.querySelector(".top-bar-tools .theme-toggle").click()');
        await waitFor('document.documentElement.dataset.theme === "dark"');
      }
    }
  }
  assert.deepEqual(exceptions, []);
  console.log(JSON.stringify({ passed: true, routes: routes.length, screenshot: screenshotPath, applyScreenshots, policyScreenshots, untranslated: [...untranslated].sort() }, null, 2));
} finally {
  socket?.close();
  chrome.kill();
}
