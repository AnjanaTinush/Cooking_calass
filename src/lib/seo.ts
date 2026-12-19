import type { Metadata } from "next";
import { businessInfo, socialLinks } from "@/data/business";
import { siteName, siteUrl } from "@/data/site";

const rootUrl = new URL("/", siteUrl).href;
export const businessId = `${rootUrl}#business`;

const socialImage = {
  url: new URL("/images/og-image.jpg", siteUrl).href,
  width: 1200,
  height: 630,
  alt: "Guests sharing Sri Lankan rice and curry at Negombo Cooking Class",
};

export function socialMetadata(title: string, description: string, path: string): Metadata {
  const url = new URL(path, siteUrl).href;

  return {
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName,
      title,
      description,
      url,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: socialImage.url, alt: socialImage.alt }],
    },
  };
}

export const localBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": businessId,
  name: siteName,
  url: rootUrl,
  description: "An authentic Sri Lankan cooking class experience in Negombo.",
  address: {
    "@type": "PostalAddress",
    streetAddress: businessInfo.address ?? undefined,
    addressLocality: businessInfo.town,
    addressCountry: "LK",
  },
  telephone: `+${businessInfo.whatsappNumber}`,
  email: businessInfo.email,
  image: [
    socialImage.url,
    new URL("/images/home/negombo-cooking-class.webp", siteUrl).href,
    new URL("/images/home/sri-lankan-rice-and-curry.webp", siteUrl).href,
    new URL("/images/abuotUs/guest/IMG_9708.webp", siteUrl).href,
  ],
  sameAs: socialLinks.map(({ href }) => href),
  geo: businessInfo.coordinates
    ? { "@type": "GeoCoordinates", ...businessInfo.coordinates }
    : undefined,
  openingHours: businessInfo.openingHours.length
    ? businessInfo.openingHours
    : undefined,
};

export function breadcrumbSchema(...items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map(
      ({ name, path }, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name,
        item: new URL(path, siteUrl).href,
      }),
    ),
  };
}
