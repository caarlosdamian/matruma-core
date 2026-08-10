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
export type PostCreateBody = Prisma.Args<
  typeof prisma.providers,
  'create'
>['data'];
export type GreanBeans = Prisma.Args<
  typeof prisma.greenBeans,
  'create'
>['data'];
export type Roast = Prisma.Args<typeof prisma.roasts, 'create'>['data'];
export type RoastedBean = Prisma.Args<typeof prisma.roastedBeans, 'create'>['data'];
