import { ProvidersCreateInput } from '../../generated/prisma/models';
import { RequestWithQuery } from '../../types';
import * as providerRepository from './providers.repositories';
import { updateProviderWithId } from './types';

const getProviderById = async (id: string) => {
  return providerRepository.getProviderById(parseInt(id));
};

const getAll = async (query: { limit: number; offset: number }) => {
  return providerRepository.getAll(query);
};

const create = async (body: ProvidersCreateInput) => {
  return providerRepository.create(body);
};
const update = async (body: updateProviderWithId) => {
  return providerRepository.update(body);
};

const deleteProviderById = async (id: string) => {
  return providerRepository.deleteProviderById(parseInt(id));
};

export { getAll, create, getProviderById, update, deleteProviderById };
