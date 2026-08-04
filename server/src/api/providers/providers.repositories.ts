import { Prisma } from '../../generated/prisma/client';
import { ProvidersCreateInput } from '../../generated/prisma/models';
import { prisma } from '../../lib/prismaClient';
import { PostCreateBody } from '../../types';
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

const getAll = async ({ limit, offset }: { limit: number; offset: number }) => {
  const providers = await prisma.providers.findMany({
    skip: offset,
    take: limit,
    include: {
      greenBeans: true,
    },
  });
  const totalItems = await prisma.providers.count();
  return {
    providers,
    totalItems,
  };
};
const create = async (body: PostCreateBody) => {
  const { name, region, address, email, greenBeans, phone } = body;
  // let greenBeanData;
  // // tesing
  // // ljfslk
  // if (greenBeans) {
  //   const names = (greenBeans as GreanBeans[]).map((bean) => bean.name);
  //   const response = await prisma.greenBeans.findMany({
  //     where: {
  //       name: {
  //         in: names,
  //       }, AND 
  //     },
  //   });
  //   console.log('first',response)
  // }
  // return Promise.resolve({message:'good'})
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
