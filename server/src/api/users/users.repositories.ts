import { UsersCreateInput } from '../../generated/prisma/models';
import { prisma } from '../../lib/prismaClient';
import { User } from '../../types';
import { updateRecordWithId } from './types';

const getById = async (id: number) => {
  return prisma.users.findUnique({
    where: {
      id,
    },
  });
};

const deleteById = async (id: number) => {
  return prisma.users.delete({
    where: {
      id,
    },
  });
};

const getAll = async ({ limit, offset }: { limit: number; offset: number }) => {
  const data = await prisma.users.findMany({
    skip: offset,
    take: limit,
  });
  const totalItems = await prisma.users.count();
  return {
    data,
    totalItems,
  };
};
const create = async (body: User) => {
  const { ...rest } = body;

  return prisma.users.create({
    data: {
      ...rest,
    } as unknown as UsersCreateInput,
  });
};

const update = async (body: updateRecordWithId) => {
  const { id, ...rest } = body;

  return prisma.users.update({
    where: {
      id,
    },

    data: {
      ...rest,
    } as unknown as UsersCreateInput,
  });
};

export { getAll, create, getById, update, deleteById };
