import { BIM_PAGES, SITE, WHATSAPP } from "@/lib/bim-pages";
import type { BmxPageData, Block, Cta, DesignConfig, HeroConfig, Section, ThemeKey } from "./types";
import { LABELS, LINKS, autoLink, linkCards } from "./linking";

import mep from "@/data/bmx/content/mep-bim-modeling-services.json";
import coord from "@/data/bmx/content/bim-coordination-clash-detection.json";
import hvac from "@/data/bmx/content/hvac-bim-modeling-coordination.json";
import elec from "@/data/bmx/content/electrical-bim-modeling.json";
import plumb from "@/data/bmx/content/plumbing-bim-modeling-services.json";
import dc from "@/data/bmx/content/data-centre-bim-consultant.json";
import fire from "@/data/bmx/content/bim-fire-safety-services.json";
import shop from "@/data/bmx/content/hvac-duct-shop-drawings.json";
import mepCad from "@/data/bmx/content/mep-drawings-cad-services.json";
import bimHub from "@/data/bmx/content/bim-services.json";
import archDesign from "@/data/bmx/content/architectural-design-services.json";
import bimGeneral from "@/data/bmx/content/building-information-modeling-services.json";
import seoMan from "@/data/bmx/content/seo-services-manchester.json";
import seoLiv from "@/data/bmx/content/seo-services-liverpool.json";
import seoGla from "@/data/bmx/content/seo-services-glasgow.json";
import cadLondon from "@/data/bmx/content/cad-services-london.json";

export { SITE, WHATSAPP };
export const EMAIL = "sales@thelotusroots.co.uk";
export const PHONE_HREF = "tel:+447833818001";

type Content = {
  meta: { title?: string | null; description?: string | null; keywords?: string[] | null };
  hero: { h1: string; sub?: string; leads: string[]; ctas: { label: string; href: string }[] };
  sections: { title: string; blocks: unknown[] }[];
  faqs: { q: string; a: string }[];
  cta: { title: string; text: string; buttons: { label: string; href: string }[] } | null;
};

type Cfg = {
  theme: ThemeKey;
  hero: HeroConfig;
  badge: string;
  highlight: string;
  trust: { num: string; label: string }[];
  breadcrumb: { name: string; href?: string }[];
  related: string[];
  rhythm: 1 | 2 | 3 | 4;
  design: DesignConfig;
  /** photo keys, handed to the text-led sections in order */
  photos: string[];
  /** photo keys for the large card of each card grid, in page order */
  cardPhotos?: string[];
  serviceName: string;
  serviceType: string[];
  areaServed: BmxPageData["areaServed"];
  meta?: { title?: string; description?: string; keywords?: string[] };
  sub?: string;
};

const defaultCtas: Cta[] = [
  { label: "Get a Free Quote", href: "/contact", variant: "primary" },
  { label: "WhatsApp Us", href: WHATSAPP, variant: "outline" },
];

const mailto = (s: string) => (s.includes("@") && !s.startsWith("mailto:") ? `mailto:${s}` : s);
const normHref = (h: string | undefined) => (!h ? "/contact" : h.includes("@") ? mailto(h) : h);

/** PDF pages: contextual links, hub link blocks and card links required by the page specifications. */
function withLinks(slug: string, sections: Section[]): Section[] {
  const targets = LINKS[slug];
  if (!targets) return sections;
  let out = sections;
  const pill = (ts: string[]) => ({ t: "links" as const, items: ts.map((t) => ({ label: LABELS[t], href: `/${t}` })) });
  if (slug === "bim-services") {
    out = out.map((s) => {
      if (!/^our bim services/i.test(s.title)) return s;
      const linked = linkCards(s, {
        "MEP BIM modeling": "mep-bim-modeling-services",
        "BIM coordination and clash detection": "bim-coordination-clash-detection",
        "Architectural and structural BIM modeling": "architectural-design-services",
        "Scan to BIM and as-built modeling": "scan-to-bim-uk",
        "Shop drawings and prefabrication": "hvac-duct-shop-drawings",
      });
      return { ...linked, blocks: [...linked.blocks, pill(targets)] };
    });
  }
  if (slug === "mep-bim-modeling-services") {
    out = out.map((s) => {
      if (!/modeling and revit mep modeling scope/i.test(s.title)) return s;
      const linked = linkCards(s, {
        "Mechanical and HVAC modeling": "hvac-bim-modeling-coordination",
        "Electrical modeling": "electrical-bim-modeling",
        "Plumbing and public health modeling": "plumbing-bim-modeling-services",
        "Fire protection modeling": "bim-fire-safety-services",
      });
      return { ...linked, blocks: [...linked.blocks, pill(["bim-coordination-clash-detection", "data-centre-bim-consultant", "hvac-duct-shop-drawings", "mep-drawings-cad-services", "bim-services"])] };
    });
  }
  if (slug !== "bim-services") out = autoLink(out, slug, targets).sections;
  return out;
}

/** PDF breadcrumb format: Home > Services > Page name (the BIM Services hub is the Services page). */
function servicesCrumb(slug: string, crumbs: { name: string; href?: string }[]) {
  const last = crumbs[crumbs.length - 1];
  return slug === "bim-services" ? [{ name: "Home", href: "/" }, { name: "Services" }] : [{ name: "Home", href: "/" }, { name: "Services", href: "/bim-services" }, last];
}

function fromContent(slug: string, c: Content, cfg: Cfg): BmxPageData {
  const heroCtas: Cta[] = c.hero.ctas.length
    ? c.hero.ctas.slice(0, 2).map((b, i) => ({ label: b.label, href: normHref(b.href), variant: i === 0 ? "primary" : "outline" }))
    : defaultCtas;
  const ctaButtons: Cta[] = [{ label: "Contact Us", href: "/contact", variant: "primary" as const }];
  return {
    slug,
    title: cfg.meta?.title ?? c.meta.title ?? c.hero.h1,
    description: cfg.meta?.description ?? c.meta.description ?? "",
    keywords: cfg.meta?.keywords ?? (c.meta.keywords as string[] | undefined) ?? [],
    badge: cfg.badge,
    h1: c.hero.h1,
    h1Highlight: cfg.highlight,
    sub: cfg.sub ?? (c.hero.sub || undefined),
    lead: c.hero.leads[0] ?? "",
    heroCtas,
    trust: cfg.trust,
    theme: cfg.theme,
    hero: cfg.hero,
    breadcrumb: LINKS[slug] ? servicesCrumb(slug, cfg.breadcrumb) : cfg.breadcrumb,
    ...assignPhotos(withLinks(slug, c.sections as Section[]), cfg.photos),
    faqs: c.faqs,
    cta: {
      title: c.cta?.title ?? "Talk to Our Team",
      text: c.cta?.text ?? "Send us your drawings or model and tell us the project stage and programme. We will come back with a clear scope, timeline and price.",
      buttons: ctaButtons,
    },
    related: LINKS[slug] ?? cfg.related,
    cardPhotos: cfg.cardPhotos,
    serviceName: cfg.serviceName,
    serviceType: cfg.serviceType,
    areaServed: cfg.areaServed,
    rhythm: cfg.rhythm,
    design: cfg.design,
  };
}

/** Hand the photos, in order, to sections whose content is plain copy (paragraphs / a short list).
 *  Photos left over become a strip shown between sections, so every configured photo is used. */
function assignPhotos(sections: Section[], photos: string[]): { sections: Section[]; strip?: string[] } {
  let next = 0;
  let lastIdx = -9;
  const out = sections.map((s, idx) => {
    const kinds = s.blocks.map((b: Block) => b.t);
    const textLed = kinds.includes("p") && !kinds.some((k) => k === "table" || k === "steps" || k === "chips" || k === "cards") && s.blocks.length <= 5;
    if (textLed && next < photos.length && idx - lastIdx >= 2) { lastIdx = idx; return { ...s, photo: photos[next++] }; }
    return s;
  });
  const left = photos.slice(next);
  return { sections: out, strip: left.length ? left : undefined };
}

const bimLd = (slug: string) => BIM_PAGES.find((p) => p.slug === slug)!;

function fromBimPage(slug: string, cfg: Cfg): BmxPageData {
  const p = bimLd(slug);
  const ctaButtons: Cta[] = [{ label: "Contact Us", href: "/contact", variant: "primary" as const }];
  return {
    slug,
    title: cfg.meta?.title ?? p.title,
    description: cfg.meta?.description ?? p.description,
    keywords: cfg.meta?.keywords ?? [],
    badge: cfg.badge,
    h1: p.h1,
    h1Highlight: p.h1Highlight,
    sub: cfg.sub,
    lead: p.lead,
    heroCtas: p.heroCtas.map((b, i) => ({ ...b, variant: i === 0 ? "primary" : "outline" })),
    trust: cfg.trust,
    theme: cfg.theme,
    hero: cfg.hero,
    breadcrumb: cfg.breadcrumb,
    ...assignPhotos(p.sections as Section[], cfg.photos),
    faqs: p.faqs,
    cta: { title: p.ctaTitle, text: p.ctaText, buttons: ctaButtons },
    related: cfg.related,
    cardPhotos: cfg.cardPhotos,
    serviceName: p.serviceName,
    serviceType: p.serviceType,
    areaServed: p.areaServed,
    rhythm: cfg.rhythm,
    design: cfg.design,
  };
}

const home = { name: "Home", href: "/" };
const bimHubCrumb = { name: "BIM Services", href: "/bim-services" };

const CONFIGS: Record<string, { src: "content" | "bim"; content?: Content; cfg: Cfg }> = {
  // ---------------------------------------------------------------- existing BIM landing pages
  "bim-services-uk": {
    src: "bim",
    cfg: {
      theme: "azure",
      design: { fx: 1 },
      hero: { photo: "site-hardhat", arrangement: "A", chips: ["ISO 19650", "Revit", "Clash detection"], metric: { num: 5, label: "step delivery process" } },
      badge: "BIM Services UK",
      highlight: "UK Architects, Engineers and Contractors",
      trust: [{ num: "ISO 19650", label: "aligned delivery" }, { num: "London", label: "based BIM team" }, { num: "AI-assisted", label: "model checking" }],
      breadcrumb: [home, { name: "BIM Services UK" }],
      related: ["bim-services-london", "scan-to-bim-uk", "bim-coordination-clash-detection", "mep-bim-modeling-services"],
      rhythm: 1,
      photos: ["site-team", "review-plans"],
      cardPhotos: ["blueprint-elevation"],
      serviceName: "BIM Services UK",
      serviceType: ["BIM Modelling"],
      areaServed: { type: "Country", name: "United Kingdom" },
      meta: { keywords: ["BIM services UK", "BIM modelling UK", "ISO 19650 BIM", "CAD to BIM conversion", "Revit modelling services", "BIM coordination UK", "BIM outsourcing UK"] },
    },
  },
  "scan-to-bim-uk": {
    src: "bim",
    cfg: {
      theme: "scan",
      design: { fx: 2 },
      hero: { photo: "scanner-tripod", arrangement: "B", chips: ["Point cloud", "Revit", "Refurbishment"], metric: { num: 5, label: "step delivery process" } },
      badge: "Scan to BIM UK",
      highlight: "Scan to BIM",
      trust: [{ num: "Point cloud", label: "to Revit model" }, { num: "Heritage", label: "and retrofit projects" }, { num: "ISO 19650", label: "aligned delivery" }],
      breadcrumb: [home, { name: "BIM Services UK", href: "/bim-services-uk" }, { name: "Scan to BIM" }],
      related: ["bim-services-uk", "bim-coordination-clash-detection", "architectural-design-services", "bim-services-london"],
      rhythm: 2,
      photos: ["surveyor-station", "scanner-3d"],
      serviceName: "Scan to BIM UK",
      serviceType: ["Scan to BIM"],
      areaServed: { type: "Country", name: "United Kingdom" },
      meta: { keywords: ["scan to BIM UK", "point cloud to BIM", "laser scan to Revit", "as-built BIM model", "scan to BIM services", "heritage BIM survey", "refurbishment BIM"] },
    },
  },
  "bim-services-london": {
    src: "bim",
    cfg: {
      theme: "scan",
      design: { fx: 4 },
      hero: { photo: "london-aerial", arrangement: "B", chips: ["London", "ISO 19650", "Revit"], metric: { num: 5, label: "step delivery process" } },
      badge: "BIM Services London",
      highlight: "London",
      trust: [{ num: "London", label: "based team" }, { num: "ISO 19650", label: "aligned delivery" }, { num: "UK-wide", label: "project support" }],
      breadcrumb: [home, { name: "BIM Services UK", href: "/bim-services-uk" }, { name: "London" }],
      related: ["bim-services-uk", "scan-to-bim-uk", "bim-coordination-clash-detection", "cad-services-london"],
      rhythm: 3,
      photos: ["big-ben", "glass-building"],
      serviceName: "BIM Services London",
      serviceType: ["BIM Modelling"],
      areaServed: { type: "City", name: "London" },
      meta: { title: "BIM Services London | ISO 19650 BIM Modelling", keywords: ["BIM services London", "BIM modelling London", "BIM company London", "Revit modelling London", "BIM coordination London", "ISO 19650 London"] },
    },
  },
  // ---------------------------------------------------------------- PDF pages (23 Nov content)
  "bim-coordination-clash-detection": {
    src: "content",
    content: coord as Content,
    cfg: {
      theme: "scan",
      design: { fx: 3 },
      hero: { photo: "hydrant-site", arrangement: "A", chips: ["Navisworks", "Clash report", "Federated model"], metric: { num: 6, label: "step coordination process" } },
      badge: "BIM Coordination UK",
      highlight: "Clash Detection",
      trust: [{ num: "Federated", label: "model reviews" }, { num: "Issue logs", label: "tracked to close" }, { num: "MEP", label: "coordination" }],
      breadcrumb: [home, bimHubCrumb, { name: "BIM Coordination and Clash Detection" }],
      related: ["mep-bim-modeling-services", "hvac-bim-modeling-coordination", "hvac-duct-shop-drawings"],
      rhythm: 4,
      photos: ["tablet-hardhat", "site-workers", "review-plans"],
      serviceName: "BIM Coordination and Clash Detection",
      serviceType: ["BIM Coordination", "Clash Detection"],
      areaServed: { type: "Country", name: "United Kingdom" },
    },
  },
  "mep-bim-modeling-services": {
    src: "content",
    content: mep as Content,
    cfg: {
      theme: "scan",
      design: { fx: 4 },
      hero: { photo: "duct-run", arrangement: "A", chips: ["Revit MEP", "HVAC", "Electrical"], metric: { num: 6, label: "step modeling process" } },
      badge: "MEP BIM Modeling UK",
      highlight: "MEP BIM Modeling",
      trust: [{ num: "BS EN ISO 19650", label: "information management" }, { num: "RVT, IFC, NWC", label: "native deliverables" }, { num: "RIBA 2 to 6", label: "stage-based detail" }],
      breadcrumb: [home, bimHubCrumb, { name: "MEP BIM Modeling Services" }],
      related: ["bim-coordination-clash-detection", "hvac-bim-modeling-coordination", "electrical-bim-modeling", "plumbing-bim-modeling-services", "bim-fire-safety-services", "hvac-duct-shop-drawings", "mep-drawings-cad-services"],
      rhythm: 2,
      photos: ["industrial-ceiling", "pipes-building"],
      serviceName: "MEP BIM Modeling Services",
      serviceType: ["MEP BIM Modeling", "Revit MEP Modeling"],
      areaServed: { type: "Country", name: "United Kingdom" },
    },
  },
  "hvac-bim-modeling-coordination": {
    src: "content",
    content: hvac as Content,
    cfg: {
      theme: "scan",
      design: { fx: 5 },
      hero: { photo: "vent-pipe", arrangement: "B", chips: ["Ductwork", "Plant rooms", "Pipework"], metric: { num: 5, label: "step mechanical workflow" } },
      badge: "HVAC BIM Coordination UK",
      highlight: "HVAC BIM Coordination",
      trust: [{ num: "RVT, IFC, NWC", label: "model formats" }, { num: "Ductwork", label: "and pipework modelled" }, { num: "Plant rooms", label: "clearance checked" }],
      breadcrumb: [home, bimHubCrumb, { name: "HVAC BIM Coordination" }],
      related: ["mep-bim-modeling-services", "bim-coordination-clash-detection", "hvac-duct-shop-drawings"],
      rhythm: 3,
      photos: ["duct-run", "pipes-valves", "pipes-building"],
      cardPhotos: ["ceiling-install"],
      serviceName: "HVAC BIM Coordination and Mechanical Modelling",
      serviceType: ["HVAC BIM Coordination", "Mechanical BIM Modelling"],
      areaServed: { type: "Country", name: "United Kingdom" },
    },
  },
  "electrical-bim-modeling": {
    src: "content",
    content: elec as Content,
    cfg: {
      theme: "scan",
      design: { fx: 6 },
      hero: { photo: "elec-panel", arrangement: "A", chips: ["Containment", "Switchgear", "Lighting"], metric: { num: 5, label: "step delivery process" } },
      badge: "Electrical BIM Modeling UK",
      highlight: "Electrical BIM Modeling",
      trust: [{ num: "Containment", label: "and cable routes" }, { num: "Switchgear", label: "and distribution" }, { num: "Revit", label: "native models" }],
      breadcrumb: [home, bimHubCrumb, { name: "Electrical BIM Modeling" }],
      related: ["mep-bim-modeling-services", "bim-coordination-clash-detection", "data-centre-bim-consultant", "bim-fire-safety-services"],
      rhythm: 4,
      photos: ["elec-testing", "elec-switchbox"],
      cardPhotos: ["industrial-ceiling"],
      serviceName: "Electrical BIM Modeling Services",
      serviceType: ["Electrical BIM Modeling"],
      areaServed: { type: "Country", name: "United Kingdom" },
    },
  },
  "plumbing-bim-modeling-services": {
    src: "content",
    content: plumb as Content,
    cfg: {
      theme: "scan",
      design: { fx: 1 },
      hero: { photo: "pipes-building", arrangement: "B", chips: ["Hot water", "Drainage", "Public health"], metric: { num: 5, label: "step plumbing process" } },
      badge: "Plumbing BIM Modeling UK",
      highlight: "Plumbing BIM Modeling",
      trust: [{ num: "Hot water", label: "and cold water services" }, { num: "Drainage", label: "falls modelled" }, { num: "Revit", label: "coordinated models" }],
      breadcrumb: [home, bimHubCrumb, { name: "Plumbing BIM Modeling" }],
      related: ["mep-bim-modeling-services", "bim-coordination-clash-detection", "bim-fire-safety-services", "mep-drawings-cad-services"],
      rhythm: 1,
      photos: ["plumb-exposed", "pipes-metal", "plumb-wall"],
      cardPhotos: ["pipes-valves"],
      serviceName: "Plumbing BIM Modeling Services",
      serviceType: ["Plumbing BIM Modeling", "Public Health BIM"],
      areaServed: { type: "Country", name: "United Kingdom" },
    },
  },
  "data-centre-bim-consultant": {
    src: "content",
    content: dc as Content,
    cfg: {
      theme: "scan",
      design: { fx: 3 },
      hero: { photo: "dc-aisle", arrangement: "A", chips: ["Cooling", "Power", "Commissioning"], metric: { num: 6, label: "step project workflow" } },
      badge: "Data Centre BIM Consultant UK",
      highlight: "Data Centres",
      trust: [{ num: "Cooling", label: "systems modelled" }, { num: "Power", label: "distribution coordinated" }, { num: "Handover", label: "asset information" }],
      breadcrumb: [home, bimHubCrumb, { name: "Data Centre BIM Consultant" }],
      related: ["bim-coordination-clash-detection", "hvac-bim-modeling-coordination", "electrical-bim-modeling", "bim-services"],
      rhythm: 2,
      photos: ["dc-cabinets", "dc-rack-lights", "dc-cables"],
      serviceName: "Data Centre BIM Consultant",
      serviceType: ["Data Centre BIM Consulting"],
      areaServed: { type: "Country", name: "United Kingdom" },
    },
  },
  "bim-fire-safety-services": {
    src: "content",
    content: fire as Content,
    cfg: {
      theme: "scan",
      design: { fx: 2 },
      hero: { photo: "hydrant-valve", arrangement: "B", chips: ["Sprinklers", "Risers", "Fire stopping"], metric: { num: 5, label: "step delivery process" } },
      badge: "BIM Fire Safety UK",
      highlight: "Fire Protection Modeling",
      trust: [{ num: "Sprinklers", label: "and wet risers" }, { num: "Fire stopping", label: "penetrations modelled" }, { num: "Coordinated", label: "with ceilings and services" }],
      breadcrumb: [home, bimHubCrumb, { name: "BIM Fire Safety" }],
      related: ["mep-bim-modeling-services", "bim-coordination-clash-detection", "electrical-bim-modeling", "plumbing-bim-modeling-services"],
      rhythm: 3,
      photos: ["extinguisher", "hydrant-site", "valve-gauge"],
      serviceName: "BIM Fire Safety and Fire Protection Modeling",
      serviceType: ["Fire Protection BIM Modeling"],
      areaServed: { type: "Country", name: "United Kingdom" },
    },
  },
  "hvac-duct-shop-drawings": {
    src: "content",
    content: shop as Content,
    cfg: {
      theme: "scan",
      design: { fx: 4 },
      hero: { photo: "ceiling-install", arrangement: "A", chips: ["Spool sheets", "Fabrication", "Prefab"], metric: { num: 6, label: "step drawing process" } },
      badge: "HVAC Duct Shop Drawings UK",
      highlight: "Shop Drawings",
      trust: [{ num: "Fabrication", label: "ready detail" }, { num: "Prefabricated", label: "MEP drawings" }, { num: "Quality checks", label: "before release" }],
      breadcrumb: [home, bimHubCrumb, { name: "HVAC Duct Shop Drawings" }],
      related: ["mep-bim-modeling-services", "bim-coordination-clash-detection", "hvac-bim-modeling-coordination", "mep-drawings-cad-services"],
      rhythm: 4,
      photos: ["duct-run", "vent-pipe", "caliper-drawings"],
      serviceName: "HVAC Duct Shop Drawings and Prefabricated MEP Drawings",
      serviceType: ["Shop Drawings", "Prefabricated MEP Drawings"],
      areaServed: { type: "Country", name: "United Kingdom" },
    },
  },
  "mep-drawings-cad-services": {
    src: "content",
    content: mepCad as Content,
    cfg: {
      theme: "scan",
      design: { fx: 6 },
      hero: { photo: "review-plans", arrangement: "B", chips: ["MEP drawings", "2D CAD", "DWG"], metric: { num: 5, label: "step drawing process" } },
      badge: "MEP CAD Drawings UK",
      highlight: "CAD Drawing Services",
      trust: [{ num: "DWG and PDF", label: "drawing formats" }, { num: "MEP", label: "layouts and schematics" }, { num: "CAD or BIM", label: "choose what fits" }],
      breadcrumb: [home, bimHubCrumb, { name: "MEP Drawings and CAD Services" }],
      related: ["mep-bim-modeling-services", "hvac-duct-shop-drawings", "bim-services", "architectural-design-services"],
      rhythm: 1,
      photos: ["blueprint-draft", "caliper-drawings", "blueprints-tools"],
      cardPhotos: ["blueprints-spread"],
      serviceName: "MEP CAD Drawings and CAD Drawing Services",
      serviceType: ["MEP CAD Drawings", "CAD Drawing Services"],
      areaServed: { type: "Country", name: "United Kingdom" },
    },
  },
  "bim-services": {
    src: "content",
    content: bimHub as Content,
    cfg: {
      theme: "scan",
      design: { fx: 5 },
      hero: { photo: "site-team", arrangement: "B", chips: ["BIM", "MEP", "Coordination"], metric: { num: 7, label: "step delivery approach" } },
      badge: "BIM Services UK",
      highlight: "Building Information Modeling",
      trust: [{ num: "7", label: "BIM services" }, { num: "ISO 19650", label: "workflows" }, { num: "Flexible", label: "engagement models" }],
      breadcrumb: [home, { name: "BIM Services" }],
      related: ["mep-bim-modeling-services", "bim-coordination-clash-detection", "hvac-bim-modeling-coordination", "electrical-bim-modeling", "plumbing-bim-modeling-services", "data-centre-bim-consultant", "bim-fire-safety-services", "hvac-duct-shop-drawings", "mep-drawings-cad-services", "architectural-design-services"],
      rhythm: 3,
      photos: ["crane-city", "model-building"],
      cardPhotos: ["industrial-ceiling"],
      serviceName: "Building Information Modeling (BIM) Services",
      serviceType: ["Building Information Modeling"],
      areaServed: { type: "Country", name: "United Kingdom" },
    },
  },
  "architectural-design-services": {
    src: "content",
    content: archDesign as Content,
    cfg: {
      theme: "scan",
      design: { fx: 1 },
      hero: { photo: "architect-draft", arrangement: "A", chips: ["Concept", "Drawings", "Coordination"], metric: { num: 5, label: "step design process" } },
      badge: "Architectural Design Services UK",
      highlight: "Architectural Design",
      trust: [{ num: "BIM and CAD", label: "drawings" }, { num: "Coordinated", label: "with MEP" }, { num: "Concept to", label: "construction information" }],
      breadcrumb: [home, bimHubCrumb, { name: "Architectural Design Services" }],
      related: ["bim-services", "mep-bim-modeling-services", "mep-drawings-cad-services"],
      rhythm: 2,
      photos: ["model-building", "modern-interior", "review-plans"],
      cardPhotos: ["blueprints-spread"],
      serviceName: "Architectural Design Services",
      serviceType: ["Architectural Design", "Architectural Drawings"],
      areaServed: { type: "Country", name: "United Kingdom" },
    },
  },
  // ---------------------------------------------------------------- existing pages, content kept
  "building-information-modeling-services": {
    src: "content",
    content: bimGeneral as Content,
    cfg: {
      theme: "scan",
      design: { fx: 5 },
      hero: { photo: "glass-building", arrangement: "B", chips: ["Autodesk", "4D BIM", "5D BIM"], metric: { num: 6, label: "step BIM workflow" } },
      badge: "Building Information Modeling",
      highlight: "Building Information Modeling",
      trust: [{ num: "Autodesk", label: "Revit and Navisworks" }, { num: "UK, USA, Europe", label: "and worldwide" }, { num: "4D and 5D", label: "BIM" }],
      breadcrumb: [home, { name: "Building Information Modeling Services" }],
      related: ["bim-services", "bim-services-uk", "scan-to-bim-uk", "bim-coordination-clash-detection"],
      rhythm: 4,
      photos: ["unfinished-building", "glass-tower", "crane"],
      cardPhotos: ["architect-draft"],
      serviceName: "Building Information Modeling Services",
      serviceType: ["Building Information Modeling"],
      areaServed: { type: "Country", name: "United Kingdom" },
      meta: {
        title: "Building Information Modeling Services | BIM UK",
        keywords: ["building information modeling services", "BIM services", "BIM modeling", "building information modeling in construction", "Autodesk building information modeling", "BIM experts UK", "Scan to BIM", "architectural BIM", "structural BIM", "MEP BIM modeling", "clash detection", "4D BIM", "5D BIM"],
        description: "Professional building information modeling services for construction projects. Accurate BIM models using Autodesk software for UK and global teams. Get a quote.",
      },
    },
  },
  "seo-services-manchester": {
    src: "content",
    content: seoMan as Content,
    cfg: {
      theme: "azure",
      design: { fx: 6 },
      hero: { photo: "manchester-aerial", arrangement: "A", chips: ["Local SEO", "Technical SEO", "Content"], metric: { num: 5, label: "SEO services in full" } },
      badge: "Manchester · Trusted SEO Experts UK",
      highlight: "Manchester",
      trust: [{ num: "Local SEO", label: "Manchester focus" }, { num: "UK-wide", label: "client base" }, { num: "Transparent", label: "reporting" }],
      breadcrumb: [home, { name: "SEO Services Manchester" }],
      related: ["seo-services-liverpool", "seo-services-glasgow", "bim-services-uk"],
      rhythm: 2,
      photos: ["analytics", "seo-team"],
      cardPhotos: ["seo-workshop"],
      serviceName: "SEO Services Manchester",
      serviceType: ["Search Engine Optimisation", "Local SEO"],
      areaServed: { type: "City", name: "Manchester" },
      meta: {
        title: "SEO Services Manchester | Trusted SEO Experts",
        description: "Looking for SEO services in Manchester? The Lotus Roots helps businesses rank higher on Google, drive organic traffic and grow with proven SEO strategies.",
        keywords: ["SEO services Manchester", "SEO Manchester", "local SEO Manchester", "SEO company Manchester", "SEO agency Manchester", "Manchester SEO experts"],
      },
    },
  },
  "seo-services-liverpool": {
    src: "content",
    content: seoLiv as Content,
    cfg: {
      theme: "azure",
      design: { fx: 1 },
      hero: { photo: "liverpool-hall", arrangement: "B", chips: ["Local SEO", "Rankings", "Leads"], metric: { num: 6, label: "SEO services in full" } },
      badge: "Liverpool · SEO Company UK",
      highlight: "Liverpool",
      trust: [{ num: "Local SEO", label: "Liverpool focus" }, { num: "Free audit", label: "website review" }, { num: "UK-wide", label: "industries served" }],
      breadcrumb: [home, { name: "SEO Services Liverpool" }],
      related: ["seo-services-manchester", "seo-services-glasgow", "bim-services-uk"],
      rhythm: 3,
      photos: ["liverpool-clock", "seo-laptop"],
      cardPhotos: ["seo-workshop", "seo-team"],
      serviceName: "SEO Services Liverpool",
      serviceType: ["Search Engine Optimisation", "Local SEO"],
      areaServed: { type: "City", name: "Liverpool" },
      meta: {
        keywords: ["SEO services Liverpool", "SEO Liverpool", "local SEO Liverpool", "SEO company Liverpool", "SEO agency Liverpool", "Liverpool SEO experts"],
      },
    },
  },
  "seo-services-glasgow": {
    src: "content",
    content: seoGla as Content,
    cfg: {
      theme: "azure",
      design: { fx: 2 },
      hero: { photo: "glasgow-spire", arrangement: "A", chips: ["Local SEO", "Small business", "Rankings"], metric: { num: 5, label: "SEO services in full" } },
      badge: "Glasgow · SEO Company UK",
      highlight: "Glasgow",
      trust: [{ num: "Local SEO", label: "Glasgow focus" }, { num: "Small business", label: "SEO support" }, { num: "UK-wide", label: "client base" }],
      breadcrumb: [home, { name: "SEO Services Glasgow" }],
      related: ["seo-services-manchester", "seo-services-liverpool", "bim-services-uk"],
      rhythm: 4,
      photos: ["glasgow-dome", "analytics"],
      cardPhotos: ["seo-team", "seo-laptop", "seo-strategy"],
      serviceName: "SEO Services Glasgow",
      serviceType: ["Search Engine Optimisation", "Local SEO"],
      areaServed: { type: "City", name: "Glasgow" },
      meta: {
        keywords: ["SEO services Glasgow", "SEO Glasgow", "local SEO Glasgow", "SEO company Glasgow", "SEO agency Glasgow", "small business SEO Glasgow"],
      },
    },
  },
  "cad-services-london": {
    src: "content",
    content: cadLondon as Content,
    cfg: {
      theme: "cadlime",
      design: { fx: 3 },
      hero: { photo: "blueprints-tools", arrangement: "A", chips: ["2D drafting", "3D CAD", "London"], metric: { num: 5, label: "step CAD process" } },
      badge: "CAD Services London",
      highlight: "2D Drafting & 3D Modeling",
      trust: [{ num: "2D", label: "drafting" }, { num: "3D", label: "CAD modeling" }, { num: "London", label: "and UK-wide" }],
      breadcrumb: [home, { name: "CAD Services London" }],
      related: ["bim-services-london", "mep-drawings-cad-services", "architectural-design-services", "bim-services"],
      rhythm: 1,
      photos: ["cad-screens", "blueprints-spread", "cad-desk"],
      cardPhotos: ["caliper-drawings", "cad-screens", "review-plans"],
      serviceName: "CAD Services London",
      serviceType: ["CAD Drafting", "3D CAD Modeling", "2D CAD Drafting"],
      areaServed: { type: "City", name: "London" },
      meta: {
        title: "CAD Services London | 2D & 3D Design",
        description: "Looking for accurate CAD services in London? Lotus Roots provides professional 2D drafting and 3D modeling tailored to your needs. Get a quote!",
        keywords: ["CAD services London", "CAD drafting services London", "3D CAD design London", "CAD drawing services UK", "CAD design services London", "2D CAD drafting", "3D CAD modelling"],
      },
    },
  },
};

export const BMX_SLUGS = Object.keys(CONFIGS);

export function getBmxPage(slug: string): BmxPageData {
  const c = CONFIGS[slug];
  if (!c) throw new Error(`No Bmx page for ${slug}`);
  return c.src === "bim" ? fromBimPage(slug, c.cfg) : fromContent(slug, c.content!, c.cfg);
}

/** Title shown in related-link pills. */
export function pageLabel(slug: string): { title: string; blurb: string } {
  const p = getBmxPage(slug);
  return { title: p.serviceName, blurb: p.description };
}
