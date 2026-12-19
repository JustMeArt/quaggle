"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

// copies the current page URL; clipboard only exists in the browser, hence a Client Component
export function CopyLink() {
  const [copied, setCopied] = useState(false);
  return (
    <Button
      variant="outline"
      className="h-11 px-4"
      onClick={async () => {
        await navigator.clipboard.writeText(location.href);
        setCopied(true);
      }}
    >
      {copied ? "Link copied ✓" : "Copy link"}
    </Button>
  );
}
