import { translated } from './common.js';

export const validateCategory = (body) => ({
  name: translated(body.name, 'Category name', { required: true, max: 60 }),
  enabled: Boolean(body.enabled),
});
