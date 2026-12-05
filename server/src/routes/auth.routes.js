import { Router } from 'express';
import { login, logout } from '../controllers/auth.controller.js';
import { rateLimit } from '../middleware/rateLimit.js';

export default function authRoutes() {
  const router = Router();
  router.post('/login', rateLimit(10, 10 * 60 * 1000), login);
  router.post('/logout', logout);
  return router;
}
