import { Router } from 'express';
import { getPublicData, postMessage } from '../controllers/public.controller.js';
import { rateLimit } from '../middleware/rateLimit.js';

export default function publicRoutes() {
  const router = Router();
  router.get('/public', getPublicData);
  router.post('/messages', rateLimit(5, 10 * 60 * 1000), postMessage);
  return router;
}
