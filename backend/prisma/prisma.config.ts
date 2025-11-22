import { defineConfig } from "@prisma/config";
import { PrismaPostgreSQL } from "@prisma/adapter-postgresql";

export default defineConfig({
  datasource: {
    url: process.env.DATABASE_URL!,
    provider: "postgresql",
    adapter: new PrismaPostgreSQL(), 
  },
});
