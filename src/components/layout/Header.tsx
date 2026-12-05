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
    <header className="fixed inset-x-0 top-0 z-50 bg-transparent">
      <div className="mx-auto grid h-20 max-w-7xl grid-cols-[1fr_auto] items-center px-4 sm:px-6 md:grid-cols-[1fr_auto_1fr]">
        <Link
          aria-label={`${siteName} home`}
          className="justify-self-start rounded-md text-lg font-bold tracking-tight text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          href="/"
        >
          {siteName}
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center justify-center gap-8 md:flex"
        >
          {navLinks.map((link) => (
            <Link
              className="rounded-md px-1 py-1 text-sm font-medium text-foreground/85 transition hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
              href={link.href}
              key={link.href}
            >
              {link.label}
            </Link>
          ))}
        </nav>

      

        <div className="justify-self-end md:hidden">
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
