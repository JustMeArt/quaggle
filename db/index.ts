import { drizzle } from "drizzle-orm/neon-http";

// Next.js loads DATABASE_URL from .env.local locally and from Vercel's settings in production.
// It has no NEXT_PUBLIC_ prefix, so it never reaches the browser.
export const db = drizzle(process.env.DATABASE_URL!);
