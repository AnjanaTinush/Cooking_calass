import Link from "next/link";
import { buttonStyles } from "@/components/ui/Button";
import { siteName } from "@/data/site";
import { MobileNav } from "./MobileNav";

const links = [
  { href: "/classes", label: "Classes" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="relative z-10 border-b border-brand/10 bg-background">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
        <Link
          aria-label={`${siteName} home`}
          className="text-lg font-bold tracking-tight text-brand"
          href="/"
        >
          {siteName}
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              className="text-sm font-medium text-foreground/80 transition hover:text-brand"
              href={link.href}
              key={link.href}
            >
              {link.label}
            </Link>
          ))}
          <Link
            className={`${buttonStyles} bg-brand text-white hover:bg-[#294231]`}
            href="/reserve"
          >
            Reserve a spot
          </Link>
        </nav>
        <MobileNav />
      </div>
    </header>
  );
}
