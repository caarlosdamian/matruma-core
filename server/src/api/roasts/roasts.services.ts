import { Roast } from '../../types';
import * as repository from './roasts.repositories';
import { updateRecordWithId } from './types';

const getById = async (id: string) => {
  return repository.getById(parseInt(id));
};

const getAll = async (query: { limit: number; offset: number }) => {
  return repository.getAll(query);
};

const create = async (body: Roast) => {
  return repository.create(body);
};
const update = async (body: updateRecordWithId) => {
  return repository.update(body);
};

const deleteById = async (id: string) => {
  return repository.deleteById(parseInt(id));
};

export { getAll, create, getById, update, deleteById };
