"use client";

import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";

// Client Component: asks /api/auth for the session after the page loads,
// so the header itself stays prerendered and fast.
export function AuthButton() {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) return null;

  if (!session) {
    return (
      <Button size="sm" onClick={() => authClient.signIn.social({ provider: "github" })}>
        Sign in<span className="hidden sm:inline"> with GitHub</span>
      </Button>
    );
  }

  return (
    <div className="flex items-center gap-3 text-sm">
      <span>{session.user.name}</span>
      <Button size="sm" variant="outline" onClick={() => authClient.signOut()}>
        Sign out
      </Button>
    </div>
  );
}
