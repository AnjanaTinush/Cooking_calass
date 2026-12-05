import Link from "next/link";
import { siteColors } from "@/data/colors";
import { siteName } from "@/data/site";

export function Footer() {
  return (
    <footer
      className="mt-8 rounded-t-[2rem] text-white"
      style={{ backgroundColor: siteColors.brand }}
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div>
            <p
              className="text-base font-bold tracking-tight"
              style={{ color: siteColors.highlight }}
            >
              {siteName}
            </p>
            <p className="mt-3 max-w-xs text-sm leading-6 text-white/85">
              Hands-on Sri Lankan cooking classes in Sri Lanka for curious
              travelers and home cooks.
            </p>
          </div>

          <div>
            <h2
              className="text-sm font-semibold uppercase tracking-[0.14em]"
              style={{ color: siteColors.highlight }}
            >
              Quick Links
            </h2>
            <nav aria-label="Footer navigation" className="mt-3">
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    className="text-white/90 transition hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#edc19d]"
                    href="/"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-white/90 transition hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#edc19d]"
                    href="/about"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-white/90 transition hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#edc19d]"
                    href="/classes#timetable"
                  >
                    Timetable
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-white/90 transition hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#edc19d]"
                    href="/contact"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          <div>
            <h2
              className="text-sm font-semibold uppercase tracking-[0.14em]"
              style={{ color: siteColors.highlight }}
            >
              Join a Class
            </h2>
            <p className="mt-3 text-sm leading-6 text-white/85">
              Sessions are arranged in advance in small, hands-on groups.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                className="inline-flex min-h-10 items-center justify-center rounded-full px-4 py-2 text-sm font-semibold transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#edc19d]"
                href="/classes#timetable"
                style={{
                  backgroundColor: siteColors.highlight,
                  color: siteColors.foreground,
                }}
              >
                Reserve a Class
              </Link>
              <Link
                className="inline-flex min-h-10 items-center justify-center rounded-full border border-white/30 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#edc19d]"
                href="/contact"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/15 pt-6 text-xs text-white/75">
          <p>© 2026 {siteName}. Sri Lanka.</p>
        </div>
      </div>
    </footer>
  );
}
