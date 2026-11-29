import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import krotraMark from '../../assets/logo/krotra-mark.svg';

const portalUrl = import.meta.env.VITE_PORTAL_URL || (import.meta.env.DEV
  ? 'http://localhost:5173/login'
  : 'https://admin.krotramicroservices.com/login');

const links = [
  ['Home', '/'],
  ['About', '/about'],
  ['Loan options', '/loan-products'],
  ['How it works', '/how-it-works'],
  ['FAQ', '/faq'],
  ['Contact', '/contact'],
];

export default function SiteLayout() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    try {
      return window.localStorage.getItem('krotra-theme') === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#14221c' : '#fbfaf7');
    try {
      window.localStorage.setItem('krotra-theme', theme);
    } catch {
      // The toggle still works for this page when storage is unavailable.
    }
  }, [theme]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="top-bar">
        <div className="top-bar-inner">
          <div className="top-bar-contact">
            <a href="tel:+919888891465"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3.8 9.4 8l-1.7 1.7a14 14 0 0 0 6.6 6.6l1.7-1.7 4.2 2.4-.7 3.1a2 2 0 0 1-2 1.5A17.7 17.7 0 0 1 2.4 6.8a2 2 0 0 1 1.5-2L7 3.8Z" /></svg><span>+91-9888891465</span></a>
            <a href="mailto:suport@krotramicroservices.com"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg><span>suport@krotramicroservices.com</span></a>
          </div>
          <div className="top-bar-links">
            <NavLink to="/eligibility">Eligibility</NavLink>
            <NavLink to="/legal">Legal information</NavLink>
            <a href={portalUrl}>Login <span aria-hidden="true">↗</span></a>
            <button className="theme-toggle" type="button" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`} title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
              {theme === 'light' ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.4A8.2 8.2 0 0 1 8.6 3.8 8.4 8.4 0 1 0 20.2 15.4Z" /></svg> : <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>}
            </button>
          </div>
        </div>
      </div>
      <header className={`site-header${menuOpen ? ' menu-open' : ''}`}>
        <NavLink className="brand" to="/" aria-label="Krotra home"><img className="brand-mark" src={krotraMark} alt="" />KROTRA</NavLink>
        <nav id="primary-navigation" aria-label="Main navigation" className="site-nav">
          {links.map(([label, to]) => (
            <NavLink key={to} to={to} onClick={() => setMenuOpen(false)} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              {label}
            </NavLink>
          ))}
          <NavLink className="button button-primary mobile-nav-cta" to="/contact" onClick={() => setMenuOpen(false)}>
            Apply now <span aria-hidden="true">↗</span>
          </NavLink>
        </nav>
        <button
          className="nav-toggle"
          type="button"
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span /><span /><span />
        </button>
        <NavLink className="button button-primary header-cta" to="/contact">Apply now <span aria-hidden="true">↗</span></NavLink>
      </header>
      <div id="main-content"><Outlet /></div>
      <footer className="site-footer">
        <div className="footer-branding">
          <NavLink className="footer-brand" to="/"><img className="footer-mark" src={krotraMark} alt="" />KROTRA</NavLink>
          <p className="footer-blurb">A little more room to move. Get in touch to explore your next step.</p>
        </div>
        <div>
          <p className="footer-heading">Explore</p>
          <div className="footer-links"><NavLink to="/loan-products">Loan options</NavLink><NavLink to="/how-it-works">How it works</NavLink><NavLink to="/faq">FAQs</NavLink></div>
        </div>
        <div>
          <p className="footer-heading">Get in touch</p>
          <div className="footer-links"><NavLink to="/">Home</NavLink><NavLink to="/about">About</NavLink><NavLink to="/contact">Contact Krotra</NavLink></div>
        </div>
        <div>
          <p className="footer-heading">Address</p>
          <address className="footer-address">Krotra Micro Service Foundation<br />Postal address to be confirmed.</address>
        </div>
        <div className="footer-legal">Information on this website is general in nature and does not take into account your objectives, financial situation or needs. Consider whether it is appropriate for you and review any applicable product terms, conditions, fees and charges before making a decision. Credit is subject to assessment and approval.</div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Krotra. All rights reserved.</span><a href="tel:+919888891465">Powered by +91-9888891465</a></div>
      </footer>
    </div>
  );
}
