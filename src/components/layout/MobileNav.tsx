"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/classes", label: "Classes" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        aria-controls="mobile-navigation"
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        className="inline-flex size-11 items-center justify-center rounded-full border border-brand/20 text-brand"
        onClick={() => setIsOpen((open) => !open)}
        type="button"
      >
        <span aria-hidden="true" className="text-xl">
          {isOpen ? "×" : "☰"}
        </span>
      </button>
      {isOpen && (
        <nav
          aria-label="Mobile navigation"
          className="absolute inset-x-0 top-full border-t border-brand/10 bg-background px-6 py-4 shadow-lg"
          id="mobile-navigation"
        >
          <ul className="mx-auto flex max-w-6xl flex-col gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  className="block rounded-lg px-3 py-3 font-medium text-foreground hover:bg-brand/5"
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                className="mt-2 block rounded-full bg-brand px-4 py-3 text-center font-semibold text-white"
                href="/reserve"
                onClick={() => setIsOpen(false)}
              >
                Reserve a spot
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
}
