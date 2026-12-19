import { createAuthClient } from "better-auth/react";

// Browser side: talks to /api/auth/* on the same site.
export const authClient = createAuthClient();
