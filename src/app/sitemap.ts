import type { MetadataRoute } from "next";
import { events } from "@/lib/events";
import { siteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/mission/", "/contact/", "/team/"];
  // Sample events and demo pages are not suitable for search results.
  paths.push(...events.filter((event) => event.published && !event.isSample).map((event) => `/events/${event.slug}/`));
  return paths.map((path) => ({ url: `${siteUrl}${path}` }));
}
