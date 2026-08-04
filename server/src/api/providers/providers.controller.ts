import { Request, Response } from 'express';
import * as providerService from './providers.services';
import { getPagination } from '../../utils/getPagination';
import { RequestWithQuery } from '../../types';

const getProvider = async (req: Request<{ id: string }>, res: Response) => {
  const provider = await providerService.getProviderById(req.params.id);
  res.send({ data: provider });
};

const getAll = async (req: RequestWithQuery, res: Response) => {
  const { limit, offset, page } = getPagination(req.query);

  const { providers, totalItems } = await providerService.getAll({
    limit,
    offset,
  });

  const totalPages = req.query.limit ? Math.ceil(totalItems / limit) : 1;

  res.send({
    data: providers,
    page,
    pageSize: limit,
    totalItems: totalItems,
    totalPages,
  });
};

const create = async (req: Request, res: Response) => {
  const { body } = req;
  // const provider = await providerService.create(body);
  res.send({ data: 'Sucess' });
};

const update = async (req: Request<{ id: string }>, res: Response) => {
  const {
    body,
    params: { id },
  } = req;
  const provider = await providerService.update({ ...body, id: parseInt(id) });
  res.send({ data: provider });
};

const deleteProvider = async (req: Request<{ id: string }>, res: Response) => {
  const provider = await providerService.getProviderById(req.params.id);
  res.send({ data: provider });
};

// agregar filtrado
export { getAll, create, update, getProvider, deleteProvider };
