import { Router } from 'express';
import { router as salesRouter } from './api/sales/sales.routes';
import { router as greenBeansRouter } from './api/green-beans/green-beans.routes';
import { router as providersRouter } from './api/providers/providers.routes';
import { router as roastedBeansRouter } from './api//roasted-beans/roasted-beans.routes';
import { router as roastRouter } from './api//roasts/roasts.routes';

const router = Router();
// agregar middleware de validacion de body con zod 
router.use('/sales', salesRouter);
router.use('/green-beans', greenBeansRouter);
// router.use('/providers', providersRouter);
router.use('/providers', providersRouter);
router.use('/roasted-beans', roastedBeansRouter);
router.use('/roasts', roastRouter);
router.use('/api', router);

export { router };
