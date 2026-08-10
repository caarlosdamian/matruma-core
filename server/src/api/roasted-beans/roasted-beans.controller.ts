import { Request, Response } from 'express';
import * as service from './roasted-beans.services';
import { getPagination } from '../../utils/getPagination';
import { RequestWithQuery } from '../../types';

const get = async (req: Request<{ id: string }>, res: Response) => {
  const data = await service.getById(req.params.id);
  res.send({ data });
};

const getAll = async (req: RequestWithQuery, res: Response) => {
  const { limit, offset, page } = getPagination(req.query);

  const { data, totalItems } = await service.getAll({
    limit,
    offset,
  });

  const totalPages = req.query.limit ? Math.ceil(totalItems / limit) : 1;

  res.send({
    data,
    page,
    pageSize: limit,
    totalItems: totalItems,
    totalPages,
  });
};

const create = async (req: Request, res: Response) => {
  const { body } = req;
  const data = await service.create(body);
  res.send({ data });
};

const update = async (req: Request<{ id: string }>, res: Response) => {
  const {
    body,
    params: { id },
  } = req;
  const data = await service.update({
    ...body,
    id: parseInt(id),
  });
  res.send({ data });
};

const deleteById = async (req: Request<{ id: string }>, res: Response) => {
  const data = await service.getById(req.params.id);
  res.send({ data });
};

// agregar filtrado
export { getAll, create, update, get, deleteById };
