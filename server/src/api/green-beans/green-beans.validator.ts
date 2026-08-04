// export const validator = () =>{

// }

import * as z from 'zod';
import { Schema } from '../../middleware/validator.middleware';

const numericString = z.string().regex(/^\d+$/, {
  message: 'Must be a numeric string',
});
const querySchema = z.strictObject({
  offset: numericString.optional(),
  limit: numericString.optional(),
});

export const createGreenBeanSchema: Schema = {
  querySchema: z.looseObject({}),
  bodySchema: z.object({
    name: z.string(),
    origin: z.string().optional(),
    altitude: z.number().optional(),
    quantity: z.number().optional(),
    // providers: z.string().optional(),
    providerId: z.number().optional(),
    variety: z.string().optional(),
    batch: z.string().optional(),
    orderWhenLess: z.number().optional(),
    price: z.number(),
  }),
  paramsSchema: z.looseObject({}),
  headerSchema: z.looseObject({}),
}; // update

export const updateGreenBeanSchema: Schema = {
  querySchema: z.looseObject({}),
  bodySchema: z.object({
    name: z.string().optional(),
    origin: z.string().optional(),
    altitude: z.number().optional(),
    quantity: z.number().optional(),
    providerId: z.number().optional(),
    variety: z.string().optional(),
    batch: z.string().optional(),
    orderWhenLess: z.number().optional(),
    price: z.number().optional(),
  }),
  paramsSchema: z.strictObject({
    id: z.string(),
  }),
  headerSchema: z.looseObject({}),
}; // update

export const getGreenBeanByIdSchema: Schema = {
  querySchema: z.looseObject({}),
  bodySchema: z.undefined(),
  paramsSchema: z.strictObject({
    id: z.string(),
  }),
  headerSchema: z.looseObject({}),
};
export const deleteProviderByIdSchema: Schema = {
  querySchema: z.looseObject({}),
  bodySchema: z.undefined(),
  paramsSchema: z.strictObject({
    id: z.string(),
  }),
  headerSchema: z.looseObject({}),
};

export const getAllProviderSchema: Schema = {
  querySchema: z.strictObject({}),
  bodySchema: z.object({}),
  paramsSchema: z.looseObject({}),
  headerSchema: z.looseObject({}),
};
