// export const validator = () =>{

// }

import * as z from 'zod';
import { Schema } from '../../middleware/validator.middleware';

const numericString = z.string().regex(/^\d+$/, {
  message: 'Must be a numeric string',
});
const querySchema = z.strictObject(
  {
    offset: numericString.optional(),
    limit: numericString.optional(),
  },

  // {
  //   // errorMap: (error, ctx) => {
  //   //   if (error.code === ZodIssueCode.unrecognized_keys) {
  //   //     return { message: 'Unrecognized query parameters' };
  //   //   }
  //   //   return { message: ctx.defaultError };
  //   // },
  // },
);

export const createProviderSchema: Schema = {
  querySchema: z.looseObject({}),
  bodySchema: z.object({
    name: z.string().optional(),
    region: z.string().optional(),
    email: z.string().optional(),
    address: z.string().optional(),
    phone: z.string().optional(),
    greenBeans: z
      .array(
        z
          .looseObject({
            name: z.string(),
            origin: z.string().optional(),
            quantity: z.string().optional(),
            variety: z.string().optional(),
            batch: z.string().optional(),
            orderWhenLess: z.string().optional(),
            price: z.string(),
          })
          .optional(),
      )
      .optional(),
  }),
  paramsSchema: z.looseObject({}),
  headerSchema: z.looseObject({}),
};

//  id            Int            @id @default(autoincrement())
//   name          String
//   origin        String?
//   quantity      Int?
//   altitude      Int?
//   variety       String?
//   batch         String?
//   providers     Providers      @relation(fields: [providerId], references: [id])
//   providerId    Int
//   price         Int
//   orderWhenLess Int
//   roastedBeans  RoastedBeans[]
//   roasts        Roasts[]

export const updateProviderSchema: Schema = {
  querySchema: z.looseObject({}),
  bodySchema: z.object({
    name: z.string().optional(),
    region: z.string().optional(),
    email: z.string().optional(),
    address: z.string().optional(),
    phone: z.string().optional(),
    greenBeans: z
      .array(
        z
          .looseObject({
            name: z.string(),
            origin: z.string().optional(),
            quantity: z.string().optional(),
            variety: z.string().optional(),
            batch: z.string().optional(),
            orderWhenLess: z.string().optional(),
            price: z.string(),
          })
          .optional(),
      )
      .optional(),
  }),
  paramsSchema: z.strictObject({
    id: z.string(),
  }),
  headerSchema: z.looseObject({}),
};

export const getProviderByIdSchema: Schema = {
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
