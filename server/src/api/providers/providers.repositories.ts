import { ProvidersCreateInput } from '../../generated/prisma/models';
import { prisma } from '../../lib/prismaClient';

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

export { getAll, create };
