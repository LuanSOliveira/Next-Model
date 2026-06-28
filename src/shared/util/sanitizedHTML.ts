/* eslint-disable @typescript-eslint/no-explicit-any */

import createDOMPurify from 'dompurify';
import { JSDOM } from 'jsdom';

const safeWindow =
  typeof window !== 'undefined' ? window : new JSDOM('').window;

const DOMPurify = createDOMPurify(safeWindow as any);

export function sanitizeHtml(raw: string): string {
  return DOMPurify.sanitize(raw, {
    USE_PROFILES: { html: true },
    ALLOWED_TAGS: [
      'b',
      'i',
      'em',
      'strong',
      'a',
      'ul',
      'ol',
      'li',
      'p',
      'br',
      'span',
      'div',
      'h1',
      'h2',
      'h3',
      'h4',
      'h5',
      'h6',
      'img',
      'table',
      'thead',
      'tbody',
      'tr',
      'td',
      'th',
    ],
    ALLOWED_ATTR: [
      'href',
      'target',
      'rel',
      'src',
      'alt',
      'title',
      'class',
      'id',
      'style',
      'width',
      'height',
    ],
    FORBID_ATTR: ['onclick', 'onerror', 'onload', 'style'], // style se quiser
    FORCE_BODY: true,
  });
}
