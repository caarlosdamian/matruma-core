import { GreanBeans } from '../../types';
import * as greenBeanRepository from './green-beans.repositories';
import { updateRecordWithId } from './types';

const getById = async (id: string) => {
  return greenBeanRepository.getById(parseInt(id));
};

const getAll = async (query: { limit: number; offset: number }) => {
  return greenBeanRepository.getAll(query);
};

const create = async (body: GreanBeans) => {
  return greenBeanRepository.create(body);
};
const update = async (body: updateRecordWithId) => {
  return greenBeanRepository.update(body);
};

const deleteById = async (id: string) => {
  return greenBeanRepository.deleteById(parseInt(id));
};

export { getAll, create, getById, update, deleteById };
