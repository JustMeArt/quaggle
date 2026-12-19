import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { db } from "@/db";
import * as schema from "@/db/auth-schema";

// Server side: Better Auth stores users and sessions in our Postgres through Drizzle.
// Reads BETTER_AUTH_SECRET and BETTER_AUTH_URL from the environment by itself.
export const auth = betterAuth({
  database: drizzleAdapter(db, { provider: "pg", schema }),
  socialProviders: {
    github: {
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    },
  },
  // lets Server Actions set the session cookie; must stay the last plugin
  plugins: [nextCookies()],
});
