import type { BmxPageData } from "@/lib/bmx/types";
import { SITE, pageLabel } from "@/lib/bmx/pages";
import BmxHero from "./BmxHero";
import BmxClient from "./BmxClient";
import LeadPopup from "./LeadPopup";
import { AuditBanner, FaqSection, FinalCta, PhotoStrip, RelatedSection, SectionView, pickLayout } from "./Sections";
import "./bmx.css";


type Tone = "w" | "s1" | "s2";
const TONES: Tone[] = ["s1", "w", "s2", "w"];
const TONE_BG: Record<string, string> = { w: "#ffffff", s1: "var(--surface-1)", s2: "var(--surface-2)", dark: "var(--dark-a)" };

function jsonLd(page: BmxPageData) {
  const url = `${SITE}/${page.slug}`;
  const org = { "@type": "Organization", name: "The Lotus Roots", url: SITE };
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.serviceName,
    description: page.description,
    provider: org,
    areaServed: { "@type": page.areaServed.type, name: page.areaServed.name },
    serviceType: page.serviceType,
    url,
  };
  const faq = page.faqs.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: page.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a.replace(/\[\[([^\]|]+)\|[^\]]+\]\]/g, "$1") } })),
      }
    : null;
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: page.breadcrumb.map((b, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: b.name,
      item: b.href ? `${SITE}${b.href === "/" ? "/" : b.href}` : url,
    })),
  };
  return [service, faq, crumbs].filter(Boolean);
}

export default function BmxPage({ page }: { page: BmxPageData }) {
  const seo = page.slug.startsWith("seo-");
  const banner = seo
    ? { title: "See what is holding your rankings back.", text: "Request a free, no-obligation website audit before you decide on anything.", cta: { label: "Get Your Free SEO Audit", href: "/contact" } }
    : { title: "Have a project in mind?", text: "Send us your drawings or model and tell us the stage and programme. We will come back with a clear scope, timeline and price.", cta: { label: "Get a Free Quote", href: "/contact" } };

  // layouts + tones
  const laid = page.sections.reduce<{ s: (typeof page.sections)[number]; layout: ReturnType<typeof pickLayout>; tone: Tone; flip: boolean }[]>((acc, s, i) => {
    const bandUsed = acc.some((x) => x.layout === "band");
    acc.push({ s, layout: pickLayout(s, i, page.rhythm, bandUsed, acc[i - 1]?.layout), tone: TONES[(i + page.rhythm) % TONES.length], flip: i % 2 === 1 });
    return acc;
  }, []);

  // one photo for the large card of each bento grid, in page order
  const bentos = laid.filter((x) => x.layout === "bento").map((x) => x.s);

  // mid-page banners: roughly every third section, never beside a dark band
  const n = laid.length;
  const at = new Set<number>();
  if (n >= 3) at.add(0); // after the introduction (PDF: Get a Quote after the intro)
  if (n >= 5) at.add(Math.floor((n * 2) / 3));
  if (n >= 11) at.add(Math.floor((n * 5) / 6));
  const bannerAt = [...at].filter((i) => i < n - 1 && laid[i].layout !== "band" && laid[i + 1].layout !== "band");

  const stripAt = [2, 3, 4, 1].find((i) => i < n - 1 && !bannerAt.includes(i) && laid[i].layout !== 'band' && laid[i + 1]?.layout !== 'band') ?? -1;
  const related = page.related.map((slug) => ({ slug, ...pageLabel(slug) })).slice(0, 10);
  const trimBlurb = (t: string) => (t.length > 120 ? `${t.slice(0, 117).trimEnd()}...` : t);

  return (
    <div className="bmx-page" data-fx={`f${page.design.fx}`} suppressHydrationWarning>
      <script
        dangerouslySetInnerHTML={{
          __html: "(function(){var e=document.currentScript&&document.currentScript.parentElement;if(!e)return;e.classList.add('bm-js');setTimeout(function(){if(!window.__bmx)e.classList.remove('bm-js')},4000)})()",
        }}
      />
      {jsonLd(page).map((ld, i) => (
        <script key={i} data-bmx-ld={page.slug} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      ))}
      <BmxHero page={page} />
      <div id="main-content">
        {laid.map(({ s, layout, tone, flip }, i) => (
          <div key={s.title + i}>
            <SectionView s={s} n={i + 1} tone={tone} layout={layout} flip={flip} cardPhoto={page.cardPhotos?.[bentos.indexOf(s)]} />
            {page.strip && stripAt === i && (
              <div className="bmx-stripwrap" style={{ ["--prev" as string]: TONE_BG[laid[i].tone], ["--next" as string]: TONE_BG[laid[i + 1].tone] }}>
                <div className="bmx-wrap"><PhotoStrip keys={page.strip} /></div>
              </div>
            )}
            {bannerAt.includes(i) && (
              <div
                className="bmx-bannerwrap"
                style={{ ["--prev" as string]: TONE_BG[laid[i].layout === "band" ? "dark" : laid[i].tone], ["--next" as string]: TONE_BG[laid[i + 1].tone] }}
              >
                <AuditBanner title={banner.title} text={banner.text} cta={banner.cta} tone={tone} />
              </div>
            )}
          </div>
        ))}
        <RelatedSection items={related.map((r) => ({ ...r, blurb: trimBlurb(r.blurb) }))} n={n + 1} tone="s1" />
        <FaqSection faqs={page.faqs} n={n + 2} tone="w" />
        <FinalCta title={page.cta.title} text={page.cta.text} buttons={page.cta.buttons} />
      </div>
      <BmxClient slug={page.slug} />
      <LeadPopup service={page.serviceName} slug={page.slug} />
    </div>
  );
}

