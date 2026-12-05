import { Router } from 'express';
import adminRoutes from './admin.routes.js';
import authRoutes from './auth.routes.js';
import publicRoutes from './public.routes.js';

export default function apiRoutes() {
  const router = Router();
  router.use(publicRoutes());
  router.use(authRoutes());
  router.use('/admin', adminRoutes());
  router.use((req, res) => res.status(404).json({ error: 'Not found' }));
  return router;
}
