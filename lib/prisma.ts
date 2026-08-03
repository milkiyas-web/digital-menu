import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

import { PrismaClient } from "@/app/generated/prisma/client";
import { env } from "@/lib/env";

declare global {
  var __digitalMenuPrisma: PrismaClient | undefined;
  var __digitalMenuPgPool: Pool | undefined;
}

const globalForPrisma = globalThis as typeof globalThis & {
  __digitalMenuPrisma?: PrismaClient;
  __digitalMenuPgPool?: Pool;
};

const pool =
  globalForPrisma.__digitalMenuPgPool ??
  new Pool({
    connectionString: env.DATABASE_URL,
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.__digitalMenuPgPool = pool;
}

const adapter = new PrismaPg(pool);

export const prisma =
  globalForPrisma.__digitalMenuPrisma ??
  new PrismaClient({
    adapter,
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.__digitalMenuPrisma = prisma;
}
