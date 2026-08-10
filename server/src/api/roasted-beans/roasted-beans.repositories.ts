import { RoastedBeansCreateInput } from '../../generated/prisma/models';
import { prisma } from '../../lib/prismaClient';
import { Roast, RoastedBean } from '../../types';
import { updateRecordWithId } from './types';

const getById = async (id: number) => {
  return prisma.roastedBeans.findUnique({
    where: {
      id,
    },
    include: { greenBean: true, sales: true },
  });
};

const deleteById = async (id: number) => {
  return prisma.roastedBeans.delete({
    where: {
      id,
    },
  });
};

const getAll = async ({ limit, offset }: { limit: number; offset: number }) => {
  const data = await prisma.roastedBeans.findMany({
    skip: offset,
    take: limit,
  });
  const totalItems = await prisma.roastedBeans.count();
  return {
    data,
    totalItems,
  };
};
const create = async (body: RoastedBean) => {
  const { ...rest } = body;

  return prisma.roastedBeans.create({
    data: {
      ...rest,
    } as unknown as RoastedBeansCreateInput,
  });
};

const update = async (body: updateRecordWithId) => {
  const { id, ...rest } = body;

  return prisma.roastedBeans.update({
    where: {
      id,
    },
    data: {
      ...rest,
    } as unknown as RoastedBeansCreateInput,
  });
};

export { getAll, create, getById, update, deleteById };
