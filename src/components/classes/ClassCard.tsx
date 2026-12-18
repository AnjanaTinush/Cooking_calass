import Link from "next/link";
import type { CookingClass } from "@/data/classes";

export function ClassCard({ cookingClass }: { cookingClass: CookingClass }) {
  return (
    <article className="flex h-full flex-col rounded-3xl border border-brand/10 bg-white p-6 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
        {cookingClass.duration} · {cookingClass.level}
      </p>
      <h3 className="mt-3 text-xl font-semibold text-brand">
        {cookingClass.title}
      </h3>
      <p className="mt-3 flex-1 leading-7 text-muted">
        {cookingClass.description}
      </p>
      <Link prefetch={false}
        className="mt-5 inline-flex font-semibold text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand"
        href={`/classes/${cookingClass.slug}`}
      >
        Explore this class
        <span aria-hidden="true" className="ml-2">
          →
        </span>
      </Link>
    </article>
  );
}
