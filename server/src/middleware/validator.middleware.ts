import { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';

import type { ZodObject, ZodRawShape, ZodUndefined } from 'zod';

export type StrictZodObject = ZodObject<ZodRawShape>;

export type Schema = {
  querySchema: StrictZodObject | ZodUndefined;
  bodySchema: StrictZodObject | ZodUndefined;
  paramsSchema: StrictZodObject | ZodUndefined;
  headerSchema: StrictZodObject | ZodUndefined;
};

export const validateWithZod =
  ({ querySchema, bodySchema, paramsSchema, headerSchema }: Schema) =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      querySchema.parse(req.query, {
        error: (err) => `Error en Query: ${err}`,
      });

      bodySchema.parse(req.body, {
        error: (err) => `Error en Body: ${JSON.stringify(err)}`,
      });

      paramsSchema.parse(req.params);

      headerSchema.parse(req.headers);

      return next();
    } catch (err) {
      const error = err instanceof ZodError ? err.issues : err;

      return res.status(400).json(error);
    }
  };
