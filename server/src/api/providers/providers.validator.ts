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
    name: z.string(),
    region: z.string(),
    email: z.string(),
    address: z.string(),
    phone: z.string(),
  }),
  paramsSchema: z.looseObject({}),
  headerSchema: z.looseObject({}),
};

export const getAllProviderSchema: Schema = {
  querySchema: z.strictObject({}),
  bodySchema: z.object({
    name: z.string(),
    region: z.string(),
    email: z.string(),
    address: z.string(),
    phone: z.string(),
  }),
  paramsSchema: z.strictObject({}),
  headerSchema: z.strictObject({}),
};

// typeof getAllProviderSchema
// export type testing = typeof getAllProviderSchema['bodySchema']