import { Request } from 'express';
import type { } from "@prisma/client";
import { Prisma } from '../generated/prisma/client';
import { prisma } from '../lib/prismaClient';

export type RequestWithQuery = Request<
  {},
  {},
  {},
  { limit: number; page: number }
>;



export type PostCreateBody = Prisma.Args<typeof prisma.providers, 'create'>['data'];
export type GreanBeans = Prisma.Args<typeof prisma.greenBeans, 'create'>['data'];