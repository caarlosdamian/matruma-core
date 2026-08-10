import * as z from 'zod';
import { Schema } from '../../middleware/validator.middleware';

const numericString = z.string().regex(/^\d+$/, {
  message: 'Must be a numeric string',
});

const querySchema = z.strictObject({
  offset: numericString.optional(),
  limit: numericString.optional(),
});

export const createSchema: Schema = {
  querySchema: z.looseObject({}),
  bodySchema: z.object({
    name: z.string(),
    email: z.string().optional(),
    role: z.string().optional(),
  }),
  paramsSchema: z.looseObject({}),
  headerSchema: z.looseObject({}),
}; // update

export const updateSchema: Schema = {
  querySchema: z.looseObject({}),
  bodySchema: z.object({
    name: z.string(),
    email: z.string().optional(),
    role: z.string().optional(),
  }),
  paramsSchema: z.strictObject({
    id: z.string(),
  }),
  headerSchema: z.looseObject({}),
}; // update

export const getByIdSchema: Schema = {
  querySchema: z.looseObject({}),
  bodySchema: z.undefined(),
  paramsSchema: z.strictObject({
    id: z.string(),
  }),
  headerSchema: z.looseObject({}),
};
export const deleteByIdSchema: Schema = {
  querySchema: z.looseObject({}),
  bodySchema: z.undefined(),
  paramsSchema: z.strictObject({
    id: z.string(),
  }),
  headerSchema: z.looseObject({}),
};

export const getAllSchema: Schema = {
  querySchema: z.strictObject({}),
  bodySchema: z.object({}),
  paramsSchema: z.looseObject({}),
  headerSchema: z.looseObject({}),
};
