import { defineConfig } from "drizzle-orm";

export default defineConfig({
  dialect: "postgres",
  schema: "./server/db/schemas/*",
  out: "drizzle",
  dbCredentials: {
    url: process.env["DATABASE_URL"],
  },
});
