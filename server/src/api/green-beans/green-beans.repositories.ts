import { GreenBeansCreateInput } from '../../generated/prisma/models';
import { prisma } from '../../lib/prismaClient';
import { GreanBeans } from '../../types';
import { updateRecordWithId } from './types';

const getById = async (id: number) => {
  return prisma.greenBeans.findUnique({
    where: {
      id,
    },
    include: { providers: true, roasts: true, roastedBeans: true },
  });
};

// delete cascade ???
const deleteById = async (id: number) => {
  return prisma.greenBeans.delete({
    where: {
      id,
    },
  });
};

const getAll = async ({ limit, offset }: { limit: number; offset: number }) => {
  const providers = await prisma.greenBeans.findMany({
    skip: offset,
    take: limit,
  });
  const totalItems = await prisma.greenBeans.count();
  return {
    providers,
    totalItems,
  };
};
const create = async (body: GreanBeans) => {
  const { providerId, ...rest } = body;

  return prisma.greenBeans.create({
    data: {
      ...rest,
      providerId,
    } as unknown as GreenBeansCreateInput,
  });
};

const update = async (body: updateRecordWithId) => {
  const { providerId, id, ...rest } = body;

  return prisma.greenBeans.update({
    where: {
      id,
    },

    data: {
      ...rest,
      providerId,
    } as unknown as GreenBeansCreateInput,
  });
};

export { getAll, create, getById, update, deleteById };
