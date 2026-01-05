"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

type HeaderProps = {
  /** Optional override for Storybook/tests */
  currentPath?: string;
};

export default function Header({ currentPath }: HeaderProps) {
  const pathname = currentPath ?? usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-gray-950/70 text-white backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-sm font-semibold ring-1 ring-white/10">
            M
          </span>
          <span className="text-sm font-semibold tracking-tight sm:text-base">
            My App
          </span>
        </Link>

        <nav className="flex items-center gap-1">
          {NAV.map(({ href, label }) => {
            const active = isActive(pathname, href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={[
                  "rounded-md px-3 py-2 text-sm transition-colors",
                  "hover:bg-white/10 hover:text-white",
                  active
                    ? "bg-white/10 text-white ring-1 ring-white/10"
                    : "text-white/70",
                ].join(" ")}
              >
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
