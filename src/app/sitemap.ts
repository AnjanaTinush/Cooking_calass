
import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/",
    "/about/",
    "/classes/",
    "/contact/",
  ];

  return routes.map((path) => ({
    url: new URL(path, siteUrl).toString(),
  }));
}
