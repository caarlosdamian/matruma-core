import { Providers } from '../../generated/prisma/browser';
import { ProvidersCreateArgs, ProvidersCreateInput } from '../../generated/prisma/models';
import { prisma } from '../../lib/prismaClient';

const getAll = async () => {
  return prisma.providers.findMany();
};

const create = async (body: ProvidersCreateArgs) => {
  return prisma.providers.create({ data: body as unknown as ProvidersCreateInput });
};

export { getAll, create };
