import { ProvidersUpdateInput } from "../../generated/prisma/models";

export interface updateProviderWithId extends ProvidersUpdateInput {
  id: number;
}