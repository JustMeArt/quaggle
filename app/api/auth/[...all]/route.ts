import { toNextJsHandler } from "better-auth/next-js";
import { auth } from "@/lib/auth";

// [...all] catches every /api/auth/* URL (sign-in, GitHub callback, sign-out, session)
export const { GET, POST } = toNextJsHandler(auth);
