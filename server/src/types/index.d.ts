import { Request } from 'express';
import { Prisma } from '../generated/prisma/client';
import { prisma } from '../lib/prismaClient';

export type RequestWithQuery = Request<
  {},
  {},
  {},
  { limit: number; page: number }
>;

export type User = Prisma.Args<typeof prisma.users, 'create'>['data'];
