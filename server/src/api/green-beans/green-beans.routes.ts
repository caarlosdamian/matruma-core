import { Router } from 'express';
import * as greenBeanController from './green-beans.controller';
import { validateWithZod } from '../../middleware/validator.middleware';
import * as greenBeanValidator from './green-beans.validator';

const router = Router();

router.get('/', greenBeanController.getAll);
router.get(
  '/:id',
  validateWithZod(greenBeanValidator.getGreenBeanByIdSchema),
  greenBeanController.get,
);

// Revisar si existe un greenbean antes de crear
router.post(
  '/',
  validateWithZod(greenBeanValidator.createGreenBeanSchema),
  greenBeanController.create,
);
// Revisar si existe un greenbean antes de crear
router.patch(
  '/:id',
  validateWithZod(greenBeanValidator.updateGreenBeanSchema),
  greenBeanController.update,
);

router.delete(
  '/:id',
  validateWithZod(greenBeanValidator.deleteProviderByIdSchema),
  greenBeanController.deleteById,
);

export { router };
