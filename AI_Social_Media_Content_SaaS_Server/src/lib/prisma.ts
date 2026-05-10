import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../generated/prisma/client";

// ─── Serverless-safe singleton ────────────────────────────────────────────────
// On Vercel, each function invocation may reuse the same Node.js process.
// Caching the client on globalThis prevents connection pool exhaustion
// from multiple PrismaClient instances being created across warm invocations.
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

const connectionString = `${process.env.DATABASE_URL}`;
const adapter = new PrismaPg({ connectionString });

export const prisma =
  globalForPrisma.prisma ?? new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

