import { Router } from 'express';
import { getProvider } from './providers.controller';
import * as providerController from './providers.controller';
import { validateWithZod } from '../../middleware/validator.middleware';
import * as providerValidator from './providers.validator';

const router = Router();

router.get('/', providerController.getAll);
router.post(
  '/',
  validateWithZod(providerValidator.createProviderSchema),
  providerController.create,
);
router.get('/:id', getProvider);
router.put('/:id', (_req, res) => {
  res.json({ message: 'working' });
});
router.delete('/:id', (_req, res) => {
  res.json({ message: 'working' });
});

export { router };
