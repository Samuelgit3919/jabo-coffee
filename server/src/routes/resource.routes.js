import { Router } from 'express';

export default function resourceRoutes(controller) {
  const router = Router();
  router.post('/', controller.create);
  router.put('/:id', controller.update);
  router.delete('/:id', controller.remove);
  router.post('/:id/move', controller.move);
  return router;
}
