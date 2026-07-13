import { ProvidersCreateArgs } from '../../generated/prisma/models';
import * as providerRepository from './providers.repositories';
const getAll = async () => {
  return providerRepository.getAll();
};

const create = async (body: ProvidersCreateArgs) => {
  return providerRepository.create(body);
};

export { getAll, create };
