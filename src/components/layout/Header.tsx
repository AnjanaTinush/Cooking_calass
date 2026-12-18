"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteName } from "@/data/site";
import { MobileNav } from "./MobileNav";

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/classes", label: "Timetable" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const useWhiteText = pathname !== "/";

  return (
    <header className={`fixed inset-x-0 top-0 z-50 ${useWhiteText ? "bg-brand" : "bg-background"}`}>
      <div className="mx-auto grid h-20 max-w-7xl grid-cols-[1fr_auto] items-center px-4 sm:px-6 md:grid-cols-[1fr_auto_1fr]">
        <Link prefetch={false}
          aria-label={`${siteName} home`}
          className={`justify-self-start rounded-md ${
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
            className={`h-14 w-auto object-contain sm:h-16 ${
              useWhiteText ? "brightness-0 invert" : ""
            }`}
          />
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center justify-center gap-4 md:flex lg:gap-8"
        >
          {navLinks.map((link) => (
            <Link prefetch={false}
              className={`px-1 py-1 text-sm font-medium transition ${
                useWhiteText
                  ? "text-white hover:text-white/80 focus-visible:outline-white"
                  : "text-foreground/85 hover:text-brand focus-visible:outline-brand"
              } focus-visible:outline-2 focus-visible:outline-offset-4`}
              href={link.href}
              key={link.href}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="justify-self-end md:hidden">
          <MobileNav useWhiteText={useWhiteText} />
        </div>
      </div>
    </header>
  );
}
