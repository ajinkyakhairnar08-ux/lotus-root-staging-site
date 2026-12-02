import type { Metadata } from "next";
import { SITE, getBmxPage } from "./pages";
import { PHOTOS, photoUrl } from "./photos";

// Title is used exactly as written ("absolute" skips the site-wide suffix). The canonical URL has
// no trailing slash because that is what the site actually serves.
export function bmxMetadata(slug: string): Metadata {
  const p = getBmxPage(slug);
  const url = `${SITE}/${slug}`;
  const key = p.sections.find((s) => s.photo)?.photo ?? p.strip?.[0];
  const img = key && PHOTOS[key] ? [{ url: photoUrl(key, 1200).replace("&q=75", "&h=630&q=75"), width: 1200, height: 630, alt: PHOTOS[key].alt }] : undefined;
  return {
    title: { absolute: p.title },
    description: p.description,
    keywords: p.keywords,
    alternates: { canonical: url },
    openGraph: { title: p.title, description: p.description, url, type: "website", siteName: "The Lotus Roots", images: img },
    twitter: { card: "summary_large_image", title: p.title, description: p.description, images: img?.map((i) => i.url) },
  };
}
