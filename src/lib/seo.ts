import type { Metadata } from "next";

export const siteUrl = "https://rosewill.org";
export const siteName = "Rosewill Loving Arms Covenant House";
const isDemoBuild = Boolean(process.env.NEXT_PUBLIC_BASE_PATH);

export function pageMetadata(title: string, description: string, path: string, noindex = false): Metadata {
  const url = `${siteUrl}${path}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    robots: { index: !isDemoBuild && !noindex, follow: true },
    openGraph: { type: "website", siteName, title, description, url, images: [{ url: `${siteUrl}/media/hero-women-walking-poster.webp`, alt: "Women walking together outdoors" }] },
    twitter: { card: "summary_large_image", title, description, images: [`${siteUrl}/media/hero-women-walking-poster.webp`] },
  };
}
