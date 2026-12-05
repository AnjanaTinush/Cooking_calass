import type { MetadataRoute } from "next";
import { cookingClasses } from "@/data/classes";
import { siteUrl } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["/", "/about", "/classes", "/reserve", "/contact"].map(
    (path) => ({
      url: new URL(path, siteUrl).toString(),
    }),
  );

  const classRoutes = cookingClasses.map(({ slug }) => ({
    url: new URL(`/classes/${slug}`, siteUrl).toString(),
  }));

  return [...routes, ...classRoutes];
}
