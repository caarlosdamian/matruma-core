import { Request, Response } from 'express';
import * as providerService from './providers.services';

export const getProvider = async (req: Request, res: Response) => {
  res.send({});
};

const getAll = async (_req: Request, res: Response) => {
  const providers = await providerService.getAll();
  res.send(providers);
};

const create = async (req: Request, res: Response) => {
  const { body } = req;
  const provider = await providerService.create(body);
  res.send(provider);
};
export { getAll, create };
