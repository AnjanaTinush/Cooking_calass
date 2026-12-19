"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/classes", label: "Timetable" },
  { href: "/contact", label: "Contact" },
];

export function MobileNav({ useWhiteText }: { useWhiteText: boolean }) {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        aria-controls="mobile-navigation"
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        className={`inline-flex size-11 items-center justify-center rounded-full border transition focus-visible:outline-2 focus-visible:outline-offset-2 ${
          useWhiteText
            ? "border-white/60 text-white [text-shadow:0_1px_4px_#133a1b] hover:bg-white/10 focus-visible:outline-white"
            : "border-brand/40 text-brand [text-shadow:0_0_4px_#fff,0_0_2px_#fff] hover:bg-brand/5 focus-visible:outline-brand"
        }`}
        onClick={() => setIsOpen((open) => !open)}
        type="button"
      >
        <span aria-hidden="true" className="text-xl leading-none">
          {isOpen ? "×" : "☰"}
        </span>
      </button>
      {isOpen && (
        <nav
          aria-label="Mobile navigation"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-brand/10 bg-background px-6 py-4 shadow-lg"
          id="mobile-navigation"
        >
          <ul className="mx-auto flex max-w-6xl flex-col gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <Link prefetch={false}
                  className="block rounded-lg px-3 py-3 font-medium text-foreground transition hover:bg-brand/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link prefetch={false}
                className="mt-2 block min-h-11 rounded-full bg-brand px-4 py-3 text-center font-semibold text-white transition hover:bg-[#294231] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                href="/classes"
                onClick={() => setIsOpen(false)}
              >
                Reserve a Class
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
}
