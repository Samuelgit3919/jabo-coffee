import express from 'express';
import path from 'node:path';
import { config } from './config/env.js';
import { errorHandler } from './middleware/errorHandler.js';
import { securityHeaders } from './middleware/securityHeaders.js';
import apiRoutes from './routes/index.js';

export function createApp() {
  const app = express();
  app.set('trust proxy', config.trustProxy);
  app.disable('x-powered-by');
  app.use(securityHeaders);
  app.use(express.json({ limit: '100kb' }));

  app.use('/api', apiRoutes());

  // Uploaded photos, then the built React app
  app.use('/uploads', express.static(config.uploadDir, { maxAge: '30d' }));
  app.use(express.static(config.clientDist, { index: false }));
  app.use((req, res, next) => {
    if (req.method !== 'GET' || path.extname(req.path)) return next();
    res.sendFile(path.join(config.clientDist, 'index.html'), (err) => err && res.status(503).send('Run "npm run build" first.'));
  });

  app.use(errorHandler);
  return app;
}
