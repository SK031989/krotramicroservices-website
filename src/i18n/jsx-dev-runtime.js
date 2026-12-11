import { jsxDEV as reactJsxDEV } from 'react/jsx-dev-runtime';
import { localizedType } from './localize.js';
export { Fragment } from 'react/jsx-dev-runtime';
export const jsxDEV = (type, props, key, ...rest) => reactJsxDEV(localizedType(type), props, key, ...rest);
