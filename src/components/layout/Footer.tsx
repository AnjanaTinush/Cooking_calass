import Link from "next/link";
import { siteName } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-brand/10 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">© {siteName}</p>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
          <Link className="text-sm text-muted hover:text-brand" href="/classes">
            Classes
          </Link>
          <Link className="text-sm text-muted hover:text-brand" href="/about">
            About
          </Link>
          <Link className="text-sm text-muted hover:text-brand" href="/contact">
            Contact
          </Link>
        </nav>
      </div>
    </footer>
  );
}
