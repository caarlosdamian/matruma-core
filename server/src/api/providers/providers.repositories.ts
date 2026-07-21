import { ProvidersCreateInput } from '../../generated/prisma/models';
import { prisma } from '../../lib/prismaClient';
import { updateProviderWithId } from './types';

const getProviderById = async (id: number) => {
  return prisma.providers.findUnique({
    where: {
      id,
    },
    include: {
      greenBeans: true,
    },
  });
};

// delete cascade ???
const deleteProviderById = async (id: number) => {
  return prisma.providers.delete({
    where: {
      id,
    },
  });
};

const getAll = async () => {
  return prisma.providers.findMany({
    include: {
      greenBeans: true,
    },
  });
};

const create = async (body: ProvidersCreateInput) => {
  const { name, region, address, email, greenBeans, phone } = body;
  return prisma.providers.create({
    data: {
      name,
      region,
      address,
      email,
      phone,
      ...(greenBeans
        ? {
            greenBeans: {
              create: greenBeans,
            },
          }
        : {}),
    } as unknown as ProvidersCreateInput,
  });
};

const update = async (body: updateProviderWithId) => {
  const { name, region, address, email, greenBeans, phone, id } = body;
  return prisma.providers.update({
    where: { id },
    data: {
      name,
      region,
      address,
      email,
      phone,
      ...(greenBeans
        ? {
            greenBeans: {
              create: greenBeans,
            },
          }
        : {}),
    } as unknown as ProvidersCreateInput,
  });
};

export { getAll, create, getProviderById, update, deleteProviderById };
