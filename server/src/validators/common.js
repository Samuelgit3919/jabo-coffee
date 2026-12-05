import { HttpError } from '../utils/HttpError.js';

// PostgreSQL text cannot hold NUL characters, so they are removed.
export const text = (value, max = 200) => (typeof value === 'string' ? value.replaceAll('\0', '').trim().slice(0, max) : '');

export function translated(value, label, { required = false, max = 200 } = {}) {
  const out = { en: text(value?.en, max), om: text(value?.om, max), am: text(value?.am, max) };
  if (required && !out.en) throw new HttpError(`${label} in English is required.`);
  return out;
}

export function image(value) {
  let path = text(value, 2000);
  if (!path) return '';
  if (/^\/(uploads|samples)\/[^\s]+$/.test(path)) return path;
  if (path.startsWith('//')) path = `https:${path}`;
  if (!/^https?:\/\//i.test(path) && /^[\w.-]+\.[a-z]{2,}(?:[/?:#]|$)/i.test(path)) path = `https://${path}`;
  if (/^https?:\/\//i.test(path) && URL.canParse(path) && !/\s/.test(path)) {
    const url = new URL(path);
    if (url.hostname) return url.href;
  }
  throw new HttpError('Enter a valid HTTP(S) image URL or upload an image.');
}

export function webLink(value) {
  const raw = text(value, 300);
  if (!raw) return '';
  const url = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  if (!URL.canParse(url) || /\s/.test(raw) || /^[a-z]+:(?!\/\/|\d)/i.test(raw)) {
    throw new HttpError(`"${raw}" is not a valid web link.`);
  }
  return url;
}

export function id(value) {
  const n = Number(value);
  return Number.isInteger(n) && n > 0 && n < 2 ** 31 ? n : 0;
}
