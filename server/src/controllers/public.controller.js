import { createMessage } from '../services/message.service.js';
import { categories, gallery, items } from '../services/resource.service.js';
import { getSite } from '../services/site.service.js';

export async function getPublicData(req, res) {
  const [site, cats, menu, photos] = await Promise.all([
    getSite(), categories.list({ enabledOnly: true }), items.list({ enabledOnly: true }), gallery.list({ enabledOnly: true }),
  ]);
  const visible = new Set(cats.map((c) => c.id));
  res.set('Cache-Control', 'no-store').json({ site, categories: cats, items: menu.filter((i) => visible.has(i.category_id)), gallery: photos });
}

export async function postMessage(req, res) {
  await createMessage(req.body || {});
  res.status(201).json({ ok: true });
}
