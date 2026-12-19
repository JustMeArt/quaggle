import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { oAuthProxy } from "better-auth/plugins";
import { db } from "@/db";
import * as schema from "@/db/auth-schema";

// Server side: Better Auth stores users and sessions in our Postgres through Drizzle.
// Reads BETTER_AUTH_SECRET and BETTER_AUTH_URL from the environment by itself.
// Previews set no BETTER_AUTH_URL, so their base URL comes from each request.
export const auth = betterAuth({
  database: drizzleAdapter(db, { provider: "pg", schema }),
  socialProviders: {
    github: {
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    },
  },
  plugins: [
    // Vercel only (VERCEL is set there, not locally): GitHub only knows the production
    // callback URL, so a preview's login goes through production and comes back.
    // Production and previews share OAUTH_PROXY_SECRET to trust each other's messages.
    ...(process.env.VERCEL
      ? [oAuthProxy({ productionURL: "https://quaggle.vercel.app", secret: process.env.OAUTH_PROXY_SECRET })]
      : []),
    // lets Server Actions set the session cookie; must stay the last plugin
    nextCookies(),
  ],
});
