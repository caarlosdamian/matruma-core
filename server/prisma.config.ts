import "dotenv/config";
import type { PrismaConfig } from "./types";
// import { env } from "./prisma";

export default {
  schema: "prisma/schema.prisma",
// @ts-ignore
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    url: process.env.DATABASE_URL as string,
  },
} satisfies PrismaConfig;