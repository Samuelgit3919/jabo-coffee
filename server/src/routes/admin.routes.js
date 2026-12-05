import { Router } from 'express';
import { getAdminData, putMessage, putSite, removeMessage, uploadImage } from '../controllers/admin.controller.js';
import { updateAccount } from '../controllers/auth.controller.js';
import { resourceController } from '../controllers/resource.controller.js';
import { requireAdmin } from '../middleware/requireAdmin.js';
import { singleImage } from '../middleware/upload.js';
import { categories, gallery, items } from '../services/resource.service.js';
import resourceRoutes from './resource.routes.js';

export default function adminRoutes() {
  const router = Router();
  router.use(requireAdmin); // everything below needs a signed-in admin

  router.get('/data', getAdminData);
  router.post('/upload', singleImage, uploadImage);
  router.use('/categories', resourceRoutes(resourceController(categories)));
  router.use('/items', resourceRoutes(resourceController(items)));
  router.use('/gallery', resourceRoutes(resourceController(gallery)));
  router.put('/site', putSite);
  router.put('/messages/:id', putMessage);
  router.delete('/messages/:id', removeMessage);
  router.put('/account', updateAccount);
  return router;
}
