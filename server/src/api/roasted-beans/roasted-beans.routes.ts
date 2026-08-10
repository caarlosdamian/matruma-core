import { Router } from 'express';
import * as controller from './roasted-beans.controller';
import { validateWithZod } from '../../middleware/validator.middleware';
import * as validator from './roasted-beans.validator';

const router = Router();

router.get('/', controller.getAll);
router.get('/:id', validateWithZod(validator.getByIdSchema), controller.get);

// Revisar si existe un greenbean antes de crear
router.post('/', validateWithZod(validator.createSchema), controller.create);
// Revisar si existe un greenbean antes de crear
router.patch(
  '/:id',
  validateWithZod(validator.updateSchema),
  controller.update,
);

router.delete(
  '/:id',
  validateWithZod(validator.deleteByIdSchema),
  controller.deleteById,
);

export { router };
