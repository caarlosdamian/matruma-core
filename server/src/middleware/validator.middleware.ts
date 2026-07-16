import { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';

import type { ZodObject, ZodRawShape } from 'zod';

export type StrictZodObject = ZodObject<ZodRawShape>;

export type Schema = {
  querySchema: StrictZodObject;
  bodySchema: StrictZodObject;
  paramsSchema: StrictZodObject;
  headerSchema: StrictZodObject;
};

export const validateWithZod =
  ({ querySchema, bodySchema, paramsSchema, headerSchema }: Schema) =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      querySchema.parse(req.query);

      bodySchema.parse(req.body);

      paramsSchema.parse(req.params);

      headerSchema.parse(req.headers);

      return next();
    } catch (err) {
      const error = err instanceof ZodError ? err.issues : err;

      return res.status(400).json(error);
    }
  };
