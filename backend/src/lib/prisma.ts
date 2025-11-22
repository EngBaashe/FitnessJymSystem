import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

// Define the global object for the singleton pattern
const globalForPrisma = global as unknown as {
  prisma: PrismaClient | undefined;
};

// Check if the database URL is available
// This explicit check helps diagnose issues and ensures Prisma doesn't crash on undefined variables.
if (!process.env.DATABASE_URL) {
    console.error("❌ DATABASE_URL is not set in environment variables. PrismaClient cannot be initialized.");
    // In a real application, you might throw an error or exit the process here.
}

// Create a PostgreSQL connection pool
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// Create the Prisma adapter
const adapter = new PrismaPg(pool);

// Initialize the Prisma client using the singleton pattern.
// We are ensuring that the client is only created once.
export const prisma =
  globalForPrisma.prisma ?? new PrismaClient({
    adapter,
    // Optional: Add logging to help with debugging database queries
    log: ['warn', 'error'],
});

// In development, store the instance globally to prevent multiple instances
// caused by hot-reloading (like what tsx/nodemon does).
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export default prisma;