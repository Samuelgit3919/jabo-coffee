import { HttpError } from '../utils/HttpError.js';
import { image, translated } from './common.js';

export function validatePhoto(body) {
  const path = image(body.image);
  if (!path) throw new HttpError('Choose a photo first.');
  return { image: path, caption: translated(body.caption, 'Caption', { max: 120 }), enabled: Boolean(body.enabled) };
}
