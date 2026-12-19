"use client";

import Link from "next/link";

// Next keeps the scroll position when a link points at the page you're already on,
// so a footer link to the current page would do nothing. Jump to the top instead.
// Reads window.location on click: usePathname would make every page's footer wait for the URL at render time.
export function FooterLink({ href, ...props }: React.ComponentProps<typeof Link> & { href: string }) {
  return <Link href={href} onClick={() => location.pathname === href && scrollTo({ top: 0 })} {...props} />;
}
