import { Request, Response } from 'express';
import * as greenBeanService from './green-beans.services';
import { getPagination } from '../../utils/getPagination';
import { RequestWithQuery } from '../../types';

const get = async (req: Request<{ id: string }>, res: Response) => {
  const greenBean = await greenBeanService.getById(req.params.id);
  res.send({ data: greenBean });
};

const getAll = async (req: RequestWithQuery, res: Response) => {
  const { limit, offset, page } = getPagination(req.query);

  const { providers, totalItems } = await greenBeanService.getAll({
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
  const greenBean = await greenBeanService.create(body);
  res.send({ data: greenBean });
};

const update = async (req: Request<{ id: string }>, res: Response) => {
  const {
    body,
    params: { id },
  } = req;
  const greenBean = await greenBeanService.update({
    ...body,
    id: parseInt(id),
  });
  res.send({ data: greenBean });
};

const deleteById = async (req: Request<{ id: string }>, res: Response) => {
  const greenBean = await greenBeanService.getById(req.params.id);
  res.send({ data: greenBean });
};

// agregar filtrado
export { getAll, create, update, get, deleteById };
