import { ProvidersCreateArgs, ProvidersCreateInput } from '../../generated/prisma/models';
import * as providerRepository from './providers.repositories';
const getAll = async () => {
  return providerRepository.getAll();
};

const create = async (body:ProvidersCreateInput) => {
  return providerRepository.create(body);
};

export { getAll, create };
