import hindiText from './hi.txt?raw';

export const normalize = (text) => text.replace(/\s+/g, ' ').trim();
const hindi = new Map(hindiText.split(/\r?\n/).filter(Boolean).map((line) => {
  const separator = line.indexOf('|');
  return [normalize(line.slice(0, separator)), line.slice(separator + 1)];
}));

export function translate(text, language = 'en') {
  if (language !== 'hi' || typeof text !== 'string') return text;
  const key = normalize(text);
  if (!key || !/[A-Za-z]/.test(key)) return text;
  let result = hindi.get(key);
  if (result === undefined) {
    const titleParts = key.split(' | ');
    if (titleParts.length > 1) result = titleParts.map((part) => translate(part, language)).join(' | ');
    else if (/^\d+ (Months?|Years?|Weeks?)(?: \(.+\))?$/.test(key)) {
      result = key.replace(/Months?/g, 'महीने').replace(/Years?/g, 'वर्ष').replace(/Weeks?/g, 'सप्ताह');
    } else if (/^Show team slide \d+$/.test(key)) result = key.replace('Show team slide', 'टीम स्लाइड दिखाएँ');
    else if (/^Switch to (dark|light) mode$/.test(key)) result = key.includes('dark') ? 'डार्क मोड चालू करें' : 'लाइट मोड चालू करें';
    else if (/^\d+\. /.test(key)) {
      const [, number, label] = key.match(/^(\d+\. )(.+)$/);
      const translated = translate(label, language);
      if (translated !== label) result = number + translated;
    } else if (/^(.+) \*$/.test(key)) {
      const label = key.slice(0, -2);
      const translated = translate(label, language);
      if (translated !== label) result = translated + ' *';
    }
  }
  if (result === undefined) return text;
  // Preserve boundary whitespace when JSX places text beside inline elements.
  return (text.match(/^\s*/)?.[0] || '') + result + (text.match(/\s*$/)?.[0] || '');
}
