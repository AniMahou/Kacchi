import "dotenv/config";
import { defineConfig, env } from "prisma/config"; // Add 'env' here

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    // Use the env() helper instead of process.env
    url: env("DATABASE_URL"),
  },
});