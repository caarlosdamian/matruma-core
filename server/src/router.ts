import { Router } from "express";
import { router as salesRouter } from "./sales/sales.routes.ts";
import { router as greenBeansRouter } from "./green-beans/green-beans.routes.ts";
import { router as providersRouter } from "./providers/providers.routes.ts";
import { router as roastedBeansRouter } from "./roasted-beans/roasted-beans.routes.ts";
import { router as roastRouter } from "./roasts/roasts.routes.ts";

const router = Router();

router.use("/sales", salesRouter);
router.use("/green-beans", greenBeansRouter);
router.use("/providers", providersRouter);
router.use("/providers", providersRouter);
router.use("/roasted-beans", roastedBeansRouter);
router.use("/roasts", roastRouter);
router.use("/api", router);

export { router };
