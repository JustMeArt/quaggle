"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

// Certificate buttons. Clipboard and printing only exist in the browser, hence a Client Component
export function CopyLink() {
  const [copied, setCopied] = useState(false);
  return (
    <div className="flex flex-wrap gap-3">
      <Button
        variant="cta"
        className="h-13 px-5 text-base"
        onClick={async () => {
          await navigator.clipboard.writeText(location.href);
          setCopied(true);
        }}
      >
        {copied ? "Link copied ✓" : "Copy link"}
      </Button>
      <Button variant="outline" onClick={() => print()} className="h-13 border-current px-5 text-base font-semibold dark:border-current dark:bg-transparent">
        Print or save as PDF
      </Button>
    </div>
  );
}
