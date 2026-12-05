import { getUsername } from '../services/auth.service.js';
import { saveImage } from '../services/image.service.js';
import { deleteMessage, listMessages, markMessage } from '../services/message.service.js';
import { categories, gallery, items } from '../services/resource.service.js';
import { getSite, updateSite } from '../services/site.service.js';

export async function getAdminData(req, res) {
  const [site, cats, menu, photos, messages, username] = await Promise.all([
    getSite(), categories.list(), items.list(), gallery.list(), listMessages(), getUsername(),
  ]);
  res.set('Cache-Control', 'no-store').json({ site, categories: cats, items: menu, gallery: photos, messages, username });
}

export async function uploadImage(req, res) {
  res.status(201).json({ url: await saveImage(req.file) });
}

export async function putSite(req, res) {
  res.json(await updateSite(req.body || {}));
}

export async function putMessage(req, res) {
  await markMessage(req.params.id, req.body?.is_read);
  res.json({ ok: true });
}

export async function removeMessage(req, res) {
  await deleteMessage(req.params.id);
  res.json({ ok: true });
}
