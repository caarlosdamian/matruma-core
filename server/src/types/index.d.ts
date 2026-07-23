import { Request } from 'express';

export type RequestWithQuery = Request<
  {},
  {},
  {},
  { limit: number; page: number }
>;