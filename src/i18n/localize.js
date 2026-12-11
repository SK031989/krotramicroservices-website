import { createElement, useContext } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { LanguageContext } from './LanguageContext.jsx';
import { translate } from './translate.js';

// Translate only presentation props. Form values, URLs, keys, event handlers and
// application data always retain their original values and React owns the DOM.
const components = new Map();
const untranslated = new Set(['script', 'style', 'code', 'pre', 'textarea']);

function translateChildren(children, language) {
  if (typeof children === 'string') return translate(children, language);
  if (Array.isArray(children)) return children.map((child) => translateChildren(child, language));
  return children;
}

export function localizedType(type) {
  if ((typeof type !== 'string' && type !== Link && type !== NavLink) || untranslated.has(type)) return type;
  if (!components.has(type)) {
    function LocalizedElement(props) {
      const { language } = useContext(LanguageContext);
      const translated = { ...props };
      if (props.translate !== 'no') {
        for (const name of ['title', 'placeholder', 'alt', 'aria-label', 'aria-valuetext']) {
          if (typeof props[name] === 'string') translated[name] = translate(props[name], language);
        }
        // Without an explicit value, HTML uses an option's displayed text as
        // its value. Preserve the English value so form submission and filters
        // continue working after the displayed label changes to Hindi.
        if (type === 'option' && props.value === undefined && typeof props.children === 'string') {
          translated.value = props.children;
        }
        translated.children = translateChildren(props.children, language);
      }
      return createElement(type, translated);
    }
    LocalizedElement.displayName = `Localized(${typeof type === 'string' ? type : 'Link'})`;
    components.set(type, LocalizedElement);
  }
  return components.get(type);
}
