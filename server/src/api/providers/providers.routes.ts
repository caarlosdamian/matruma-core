import { Router } from 'express';
import { getProvider } from './providers.controller';
import * as providerController from './providers.controller';

const router = Router();

router.get('/', providerController.getAll);
router.post('/', providerController.create);
router.get('/:id', getProvider);
router.put('/:id', (_req, res) => {
  res.json({ message: 'working' });
});
router.delete('/:id', (_req, res) => {
  res.json({ message: 'working' });
});

export { router };
