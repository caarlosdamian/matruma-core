import { Router } from 'express';
import * as usersController from './users.controller';
import { validateWithZod } from '../../middleware/validator.middleware';
import * as usersValidator from './users.validator';

const router = Router();

router.get('/', usersController.getAll);
router.get(
  '/:id',
  validateWithZod(usersValidator.getByIdSchema),
  usersController.get,
);

// Revisar si existe un greenbean antes de crear
router.post(
  '/',
  validateWithZod(usersValidator.createSchema),
  usersController.create,
);
// Revisar si existe un greenbean antes de crear
router.patch(
  '/:id',
  validateWithZod(usersValidator.updateSchema),
  usersController.update,
);

router.delete(
  '/:id',
  validateWithZod(usersValidator.deleteByIdSchema),
  usersController.deleteById,
);

export { router };
