import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { buttonStyles } from "@/components/ui/Button";
import { siteColors } from "@/data/colors";
import type { HomeDish } from "@/data/dishes";
import { PRICE_PER_GUEST, MIN_BOOKING_GUESTS, MAX_BOOKING_GUESTS, RICE_AND_CURRY_MENU_TEXT } from "@/data/timetable";

const MOBILE_ORBIT = { centerX: 60, radius: 40, start: 270, sweep: 180 };
const DESKTOP_ORBIT = { centerX: 89, radius: 85, start: 220, sweep: 80 };

export function HeroOrbit({
  centerDish,
  dishes,
}: {
  centerDish: HomeDish;
  dishes: HomeDish[];
}) {
  const sideDishes = dishes.slice(0, 4);

  return (
    <section
      aria-label="Sri Lankan cooking class introduction"
      className="relative flex min-h-[100dvh] items-center overflow-hidden bg-background pt-20"
    >
      <Image
        aria-hidden="true"
        alt=""
        className="pointer-events-none absolute -right-6 top-1/2 hidden h-auto w-[720px] -translate-y-1/2 lg:block xl:w-[780px]"
        height={1254}
        loading="eager"
        sizes="(min-width: 1280px) 780px, (min-width: 1024px) 720px, 1px"
        src="/images/home/herobg.webp"
        width={1254}
      />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-6 px-4 py-8 sm:gap-10 sm:px-6 sm:py-12 lg:grid-cols-2 lg:gap-4">
        <div className="motion-hero">
          <p
            className="text-sm font-semibold uppercase tracking-[0.18em]"
            style={{ color: siteColors.accent }}
          >
            COOK LIKE A LOCAL
          </p>
          <h1
            className="mt-4 max-w-xl text-[clamp(2rem,8vw,2.5rem)] font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-[3.35rem]"
            style={{ color: siteColors.brand }}
          >
            Authentic Sri Lankan Cooking Class in Negombo
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-foreground/80 sm:text-lg sm:leading-8">
            Experience authentic Sri Lankan cooking in Negombo, Sri Lanka with a
            welcoming local host. Cook {RICE_AND_CURRY_MENU_TEXT}, then sit down
            and enjoy the meal you made.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link prefetch={false}
              className={`${buttonStyles} bg-brand text-white hover:bg-[#294231]`}
              href="/classes/#timetable"
            >
              Book Your Cooking Class
            </Link>
            <Link prefetch={false}
              className={`${buttonStyles} border border-brand/25 bg-white text-brand hover:bg-brand/5`}
              href="/#timetable"
            >
              View Class Timetable
            </Link>
          </div>
          <p className="mt-3 text-sm leading-6 text-muted">
            ${PRICE_PER_GUEST} USD per person · 4 hours · {MIN_BOOKING_GUESTS}–{MAX_BOOKING_GUESTS} guests
          </p>
        </div>

        <figure className="motion-photo-entrance relative mx-auto aspect-square w-full max-w-[540px] lg:max-w-[580px]" aria-label="Sri Lankan rice and curry with traditional side dishes">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[20%] top-[10%] aspect-square w-[80%] rounded-full border-2 border-dashed border-brand/30 [clip-path:inset(0_50%_0_0)] lg:left-[4%] lg:top-1/2 lg:w-[170%] lg:-translate-y-1/2"
          />

          <div className="absolute left-[60%] top-1/2 aspect-square w-[60%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full shadow-[0_12px_35px_rgba(36,49,39,0.22)] lg:left-[64%] lg:w-[66%]">
            <Image
              src={centerDish.image}
              alt={centerDish.alt}
              fill
              sizes="(min-width: 1280px) 385px, (min-width: 1024px) 34vw, (min-width: 640px) 330px, 56vw"
              loading="eager"
              fetchPriority="high"
              className="object-cover"
            />
          </div>

          {sideDishes.map((dish, index) => {
            const position = (orbit: typeof MOBILE_ORBIT) => {
              const angle = (orbit.start - (index + 0.5) * orbit.sweep / sideDishes.length) * Math.PI / 180;
              return {
                x: orbit.centerX + orbit.radius * Math.cos(angle),
                y: 50 + orbit.radius * Math.sin(angle),
              };
            };
            const mobile = position(MOBILE_ORBIT);
            const desktop = position(DESKTOP_ORBIT);

            return (
              <div
                key={dish.id}
                title={dish.name}
                className="absolute left-[var(--dish-x)] top-[var(--dish-y)] aspect-square w-[18%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full bg-background shadow-[0_5px_16px_rgba(36,49,39,0.2)] motion-safe:transition-transform motion-safe:hover:scale-105 lg:left-[var(--dish-desktop-x)] lg:top-[var(--dish-desktop-y)] lg:w-[14%]"
                style={{
                  "--dish-x": `${mobile.x}%`,
                  "--dish-y": `${mobile.y}%`,
                  "--dish-desktop-x": `${desktop.x}%`,
                  "--dish-desktop-y": `${desktop.y}%`,
                } as CSSProperties}
              >
                <Image
                  src={dish.image}
                  alt={dish.alt}
                  fill
                  sizes="(min-width: 1024px) 82px, (min-width: 640px) 100px, 18vw"
                  className="object-cover"
                />
              </div>
            );
          })}
        </figure>
      </div>
    </section>
  );
}
