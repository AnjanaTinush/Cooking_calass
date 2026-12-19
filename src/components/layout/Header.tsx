"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { siteName } from "@/data/site";
import { MobileNav } from "./MobileNav";

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/classes", label: "Timetable" },
  { href: "/contact", label: "Contact" },
];

function subscribeToViewport(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  window.addEventListener("resize", onChange);
  window.addEventListener("pageshow", onChange);
  return () => {
    window.removeEventListener("scroll", onChange);
    window.removeEventListener("resize", onChange);
    window.removeEventListener("pageshow", onChange);
  };
}

function isOverDarkSection() {
  const content = document.elementsFromPoint(window.innerWidth / 2, 40)
    .find((element) => element.closest("main, body > footer"));

  return Boolean(content?.closest("main section.bg-brand, body > footer"));
}

export function Header() {
  const pathname = usePathname();
  const useWhiteText = useSyncExternalStore(
    subscribeToViewport,
    isOverDarkSection,
    () => ["/about", "/classes", "/contact", "/timetable"].includes(pathname.replace(/\/$/, "")),
  );

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 bg-transparent">
      <div className="mx-auto grid h-20 max-w-7xl grid-cols-[1fr_auto] items-center px-4 sm:px-6 md:grid-cols-[1fr_auto_1fr]">
        <Link prefetch={false}
          aria-label={`${siteName} home`}
          className={`pointer-events-auto justify-self-start rounded-md ${
            useWhiteText ? "focus-visible:outline-white" : "focus-visible:outline-brand"
          } focus-visible:outline-2 focus-visible:outline-offset-4`}
          href="/"
        >
          <Image
            src="/logo.webp"
            alt={siteName}
            width={440}
            height={293}
            sizes="96px"
            loading="eager"
            className="h-14 w-auto object-contain drop-shadow-sm sm:h-16"
          />
        </Link>

        <nav
          aria-label="Main navigation"
          className="pointer-events-auto hidden items-center justify-center gap-4 md:flex lg:gap-8"
        >
          {navLinks.map((link) => (
            <Link prefetch={false}
              className={`px-1 py-1 text-sm font-semibold ${
                useWhiteText
                  ? "text-white [text-shadow:0_1px_4px_#133a1b] hover:text-accent-light focus-visible:outline-white"
                  : "text-foreground [text-shadow:0_0_4px_#fff,0_0_2px_#fff] hover:text-accent focus-visible:outline-brand"
              } focus-visible:outline-2 focus-visible:outline-offset-4`}
              href={link.href}
              key={link.href}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="pointer-events-auto justify-self-end md:hidden">
          <MobileNav useWhiteText={useWhiteText} />
        </div>
      </div>
    </header>
  );
}
