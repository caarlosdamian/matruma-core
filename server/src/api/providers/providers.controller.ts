import { Request, Response } from 'express';
import * as providerService from './providers.services';

const getProvider = async (req: Request<{ id: string }>, res: Response) => {
  const provider = await providerService.getProviderById(req.params.id);
  res.send({ data: provider });
};

const getAll = async (_req: Request, res: Response) => {
  const providers = await providerService.getAll();
  res.send({ data: providers });
};

const create = async (req: Request, res: Response) => {
  const { body } = req;
  const provider = await providerService.create(body);
  res.send({ data: provider });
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

// paginacion pendiente hacer despues del crud
export { getAll, create, update, getProvider, deleteProvider };
