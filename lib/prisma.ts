import "dotenv/config";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../src/generated/prisma/client";

function getConnectionString(): string {
  if (process.env.DATABASE_URL) {
    return process.env.DATABASE_URL;
  }
  const host = process.env.MYSQL_HOST || "localhost";
  const port = process.env.MYSQL_PORT || "3306";
  const user = process.env.MYSQL_USER || "genba_user";
  const password = process.env.MYSQL_PASSWORD || "genba_pass_2026";
  const database = process.env.MYSQL_DATABASE || "genba_guard";
  return `mysql://${user}:${password}@${host}:${port}/${database}`;
}

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createPrismaClient() {
  const adapter = new PrismaMariaDb(getConnectionString());
  return new PrismaClient({ adapter });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
