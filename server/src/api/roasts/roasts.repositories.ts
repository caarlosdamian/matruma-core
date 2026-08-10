import { RoastsCreateInput } from '../../generated/prisma/models';
import { prisma } from '../../lib/prismaClient';
import { Roast } from '../../types';
import { updateRecordWithId } from './types';

const getById = async (id: number) => {
  return prisma.roasts.findUnique({
    where: {
      id,
    },
    include: { greenBean: true },
  });
};

const deleteById = async (id: number) => {
  return prisma.roasts.delete({
    where: {
      id,
    },
  });
};

const getAll = async ({ limit, offset }: { limit: number; offset: number }) => {
  const data = await prisma.roasts.findMany({
    skip: offset,
    take: limit,
  });
  const totalItems = await prisma.roasts.count();
  return {
    data,
    totalItems,
  };
};
const create = async (body: Roast) => {
  const { ...rest } = body;

  return prisma.roasts.create({
    data: {
      ...rest,
    } as unknown as RoastsCreateInput,
  });
};

const update = async (body: updateRecordWithId) => {
  const { id, ...rest } = body;

  return prisma.roasts.update({
    where: {
      id,
    },
    data: {
      ...rest,
    } as unknown as RoastsCreateInput,
  });
};

export { getAll, create, getById, update, deleteById };
