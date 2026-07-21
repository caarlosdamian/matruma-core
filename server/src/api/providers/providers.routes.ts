import { Router } from 'express';
import * as providerController from './providers.controller';
import { validateWithZod } from '../../middleware/validator.middleware';
import * as providerValidator from './providers.validator';

const router = Router();

router.get('/', providerController.getAll);
router.get(
  '/:id',
  validateWithZod(providerValidator.getProviderByIdSchema),
  providerController.getProvider,
);

// Revisar si existe un greenbean antes de crear
router.post(
  '/',
  validateWithZod(providerValidator.createProviderSchema),
  providerController.create,
);
// Revisar si existe un greenbean antes de crear
router.patch(
  '/:id',
  validateWithZod(providerValidator.updateProviderSchema),
  providerController.update,
);

router.delete(
  '/:id',
  validateWithZod(providerValidator.deleteProviderByIdSchema),
  providerController.deleteProvider,
);

export { router };
