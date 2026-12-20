import { siteColors } from "@/data/colors";
import { INCLUDED_ITEMS } from "@/data/timetable";

const icons: Record<string, string> = {
  "tea-tastings": "☕",
  "mineral-water": "💧",
  "cooking-demo": "🍳",
  "meal-included": "🍽️",
  "local-dessert": "🍮",
  "recipes-emailed": "📧",
};

export function WhatsIncluded() {
  return (
    <section aria-labelledby="whats-included-heading">
      <div className="reveal-on-scroll mb-6">
        <p
          className="text-sm font-semibold uppercase tracking-[0.16em]"
          style={{ color: siteColors.accent }}
        >
          Every Session
        </p>
        <h2
          className="mt-2 text-2xl font-semibold tracking-tight text-brand sm:text-3xl"
          id="whats-included-heading"
        >
          What’s Included
        </h2>
      </div>

      <div className="flex flex-wrap justify-center gap-4">
        {INCLUDED_ITEMS.map((item) => (
          <div
            className="reveal-on-scroll w-full rounded-3xl bg-[#f7f8f6] p-6 sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)]"
            data-reveal-direction="scale"
            key={item.id}
          >
            <span
              aria-hidden="true"
              className="inline-flex size-11 items-center justify-center rounded-full bg-brand/8 text-xl"
            >
              {icons[item.id] ?? "✓"}
            </span>
            <h3 className="mt-4 text-base font-semibold text-brand">
              {item.title}
            </h3>
            <p className="mt-1.5 text-sm leading-6 text-muted">{item.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
