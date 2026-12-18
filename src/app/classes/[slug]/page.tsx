import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cookingClasses } from "@/data/classes";
import { siteName } from "@/data/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, socialMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return cookingClasses.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/classes/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const cookingClass = cookingClasses.find((item) => item.slug === slug);

  return cookingClass
    ? {
        title: cookingClass.title,
        description: cookingClass.description,
        ...socialMetadata(
          `${cookingClass.title} | ${siteName}`,
          cookingClass.description,
          `/classes/${cookingClass.slug}/`,
        ),
      }
    : { title: "Class not found" };
}

export default async function ClassDetailPage({
  params,
}: PageProps<"/classes/[slug]">) {
  const { slug } = await params;
  const cookingClass = cookingClasses.find((item) => item.slug === slug);

  if (!cookingClass) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-4xl px-6 py-14 sm:py-20">
      <JsonLd
        data={breadcrumbSchema(
          { name: "Cooking Class Timetable", path: "/classes/" },
          { name: cookingClass.title, path: `/classes/${cookingClass.slug}/` },
        )}
      />
      <Link prefetch={false}
        className="text-sm font-semibold text-brand underline decoration-brand/30 underline-offset-4"
        href="/classes"
      >
        ← All classes
      </Link>
      <p className="mt-8 text-sm font-semibold uppercase tracking-[0.16em] text-accent">
        {cookingClass.duration} · {cookingClass.level}
      </p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-brand sm:text-5xl">
        {cookingClass.title}
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
        {cookingClass.description}
      </p>
      <div className="mt-10 rounded-3xl border border-brand/10 bg-white p-6 sm:p-8">
        <h2 className="text-xl font-semibold text-brand">What you’ll make</h2>
        <ul className="mt-4 list-inside list-disc space-y-2 text-muted">
          {cookingClass.menu.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="mt-6 border-t border-brand/10 pt-5 text-sm text-muted">
          {cookingClass.format}. Contact us to arrange a date and confirm
          availability.
        </p>
      </div>
      <Link prefetch={false}
        className="mt-8 inline-flex rounded-full bg-brand px-5 py-3 font-semibold text-white hover:bg-[#294231]"
        href="/classes"
      >
        Ask about this class
      </Link>
    </article>
  );
}
