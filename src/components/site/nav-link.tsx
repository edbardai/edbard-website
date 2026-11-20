"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type Props = { href: string; label: string; className?: string };

/* A header link that darkens when its page is the current one. */
export function NavLink(props: Props) {
  // Reading the URL is request data: on dynamic pages it must sit inside Suspense, with a plain link until it resolves.
  return (
    <Suspense fallback={<Plain {...props} />}>
      <Active {...props} />
    </Suspense>
  );
}

function Plain({ href, label, className = "" }: Props) {
  return (
    <Link href={href} className={`text-soft transition-colors hover:text-ink ${className}`}>
      {label}
    </Link>
  );
}

function Active({ href, label, className = "" }: Props) {
  const pathname = usePathname();
  const active = pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`transition-colors ${active ? "text-ink" : "text-soft hover:text-ink"} ${className}`}
    >
      {label}
    </Link>
  );
}
