import Link from "next/link";
import { buttonStyles } from "@/components/ui/Button";
import { siteName } from "@/data/site";
import { MobileNav } from "./MobileNav";

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/classes#timetable", label: "Timetable" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-brand/10 bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link
          aria-label={`${siteName} home`}
          className="rounded-md text-lg font-bold tracking-tight text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          href="/"
        >
          {siteName}
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              className="rounded-md px-1 py-1 text-sm font-medium text-foreground/85 transition hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
              href={link.href}
              key={link.href}
            >
              {link.label}
            </Link>
          ))}
          <Link
            className={`${buttonStyles} bg-brand text-white hover:bg-[#294231]`}
            href="/classes#timetable"
          >
            Reserve a Class
          </Link>
        </nav>
        <MobileNav />
      </div>
    </header>
  );
}
