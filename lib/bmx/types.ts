// Shared content model for every page rendered with the Brainmine design (components/bmx).

export type Item = string | { label: string; text: string };

export type Block =
  | { t: "p"; text: string }
  | { t: "list"; items: Item[] }
  | { t: "chips"; items: string[] }
  | { t: "steps"; items: { title: string; text: string }[] }
  | { t: "cards"; items: { title: string; text: string; href?: string; features?: string[] }[] }
  | { t: "table"; head: string[]; rows: string[][] }
  | { t: "facts"; items: { label: string; text: string }[] }
  | { t: "links"; items: { label: string; href: string }[] };

export type Section = {
  title: string;
  blocks: Block[];
  /** Photo key (lib/bmx/photos.ts) shown beside the copy in a zig-zag layout. */
  photo?: string;
  /** Force a layout; otherwise it is chosen from the block types. */
  layout?: "statement" | "zigzag" | "bento" | "icons" | "timeline" | "hsteps" | "table" | "cloud" | "checklist" | "band" | "rows" | "panel" | "twocol" | "callout" | "spotlight";
};

export type Faq = { q: string; a: string };
export type Cta = { label: string; href: string; variant?: "primary" | "outline" | "whatsapp" };

export type ThemeKey =
  | "azure" | "scan" | "clash" | "london" | "emerald" | "manchester" | "liverpool" | "glasgow"
  | "cadlime" | "mep" | "hvac" | "electric" | "plumb" | "datacentre" | "fire" | "copper"
  | "blueprint" | "bimhub" | "arch";

export type HeroConfig = {
  /** Photo key (lib/bmx/photos.ts) shown in the hero. */
  photo: string;
  /** Which side the figure card sits on. */
  arrangement: "A" | "B";
  /** Three short key words listed on the figure card. */
  chips: [string, string, string];
  /** Headline figure shown on the card. */
  metric: { num: number; suffix?: string; label: string };
};

/** Per-page GSAP motion set (the visual design is shared by every page). */
export type DesignConfig = {
  fx: 1 | 2 | 3 | 4 | 5 | 6;
};

export type BmxPageData = {
  slug: string;
  /** <title>, used exactly as written. */
  title: string;
  description: string;
  keywords: string[];
  badge: string;
  h1: string;
  /** Substring of h1 shown in the accent colour (one per page). */
  h1Highlight: string;
  sub?: string;
  lead: string;
  heroCtas: Cta[];
  trust: { num: string; label: string }[];
  theme: ThemeKey;
  hero: HeroConfig;
  breadcrumb: { name: string; href?: string }[];
  sections: Section[];
  faqs: Faq[];
  cta: { title: string; text: string; buttons: Cta[] };
  related: string[];
  /** photos not used beside a text section; shown as a strip between sections */
  strip?: string[];
  /** photo keys for the large card of each card grid, in page order */
  cardPhotos?: string[];
  serviceName: string;
  serviceType: string[];
  areaServed: { type: "Country" | "City"; name: string };
  /** Layout rhythm variant so pages in a set do not look alike. */
  rhythm: 1 | 2 | 3 | 4;
  design: DesignConfig;
};
