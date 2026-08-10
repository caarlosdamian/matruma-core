import * as z from 'zod';
import { Schema } from '../../middleware/validator.middleware';

const numericString = z.string().regex(/^\d+$/, {
  message: 'Must be a numeric string',
});

const querySchema = z.strictObject({
  offset: numericString.optional(),
  limit: numericString.optional(),
});

//  {
//   id              Int        @id @default(autoincrement())
//   date            DateTime
//   greenBean       GreenBeans @relation(fields: [greenBeanId], references: [id])
//   greenBeanId     Int
//   greenQuantity   Int
//   roastedQuantity Int
// }

export const createSchema: Schema = {
  querySchema: z.looseObject({}),
  bodySchema: z.object({
    date: z.string(),
    greenBeanId: z.number().optional(),
    greenQuantity: z.number().optional(),
    roastedQuantity: z.number().optional(),
  }),
  paramsSchema: z.looseObject({}),
  headerSchema: z.looseObject({}),
}; // update

export const updateSchema: Schema = {
  querySchema: z.looseObject({}),
  bodySchema: z.object({
    date: z.string().optional(),
    greenBeanId: z.number().optional(),
    greenQuantity: z.number().optional(),
    roastedQuantity: z.number().optional(),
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
