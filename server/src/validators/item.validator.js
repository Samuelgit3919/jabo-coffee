import { HttpError } from '../utils/HttpError.js';
import { id, image, translated } from './common.js';

export function validateItem(body) {
  const price = Number(body.price);
  if (body.price === '' || body.price == null || !Number.isFinite(price) || price < 0 || price > 1e7) {
    throw new HttpError('Enter a price of 0 or more.');
  }
  if (!id(body.category_id)) throw new HttpError('Choose a category.');
  return {
    category_id: id(body.category_id),
    name: translated(body.name, 'Item name', { required: true, max: 80 }),
    description: translated(body.description, 'Description', { max: 300 }),
    price,
    image: image(body.image),
    enabled: Boolean(body.enabled),
    sold_out: Boolean(body.sold_out),
    featured: Boolean(body.featured),
  };
}
