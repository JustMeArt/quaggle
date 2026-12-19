import { defineConfig } from "drizzle-kit";

// drizzle-kit runs outside Next.js, so it doesn't read .env.local by itself
process.loadEnvFile(".env.local");

export default defineConfig({
  dialect: "postgresql",
  schema: ["./db/schema.ts", "./db/auth-schema.ts"],
  out: "./drizzle",
  // migrations use the direct connection, not the pooler
  dbCredentials: { url: process.env.DATABASE_URL_UNPOOLED! },
});
