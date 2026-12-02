import type { Block, Section } from "./types";

// Contextual internal links required by the PDF ("Internal links" row of each page specification).
// Anchors are descriptive service names, never "click here".

export const LABELS: Record<string, string> = {
  "mep-bim-modeling-services": "MEP BIM Modeling Services",
  "bim-coordination-clash-detection": "BIM Coordination and Clash Detection",
  "hvac-bim-modeling-coordination": "HVAC BIM Coordination and Mechanical Modelling",
  "electrical-bim-modeling": "Electrical BIM Modeling",
  "plumbing-bim-modeling-services": "Plumbing BIM Modeling",
  "data-centre-bim-consultant": "BIM Consultant for Data Centres",
  "bim-fire-safety-services": "BIM Fire Safety and Fire Protection Modeling",
  "hvac-duct-shop-drawings": "HVAC Duct Shop Drawings and Prefabricated MEP",
  "mep-drawings-cad-services": "MEP Drawings and CAD Drawing Services",
  "bim-services": "Building Information Modeling (BIM) Services",
  "architectural-design-services": "Architectural Design Services",
};

/** Pages each PDF page must link to (from the PDF page specifications). */
export const LINKS: Record<string, string[]> = {
  "mep-bim-modeling-services": ["bim-services", "bim-coordination-clash-detection", "hvac-bim-modeling-coordination", "electrical-bim-modeling", "plumbing-bim-modeling-services", "data-centre-bim-consultant", "bim-fire-safety-services", "hvac-duct-shop-drawings", "mep-drawings-cad-services"],
  "bim-coordination-clash-detection": ["mep-bim-modeling-services", "hvac-bim-modeling-coordination", "hvac-duct-shop-drawings"],
  "hvac-bim-modeling-coordination": ["hvac-duct-shop-drawings", "bim-coordination-clash-detection", "mep-bim-modeling-services"],
  "electrical-bim-modeling": ["mep-bim-modeling-services", "bim-coordination-clash-detection", "bim-fire-safety-services", "data-centre-bim-consultant"],
  "plumbing-bim-modeling-services": ["mep-bim-modeling-services", "bim-coordination-clash-detection", "bim-fire-safety-services", "mep-drawings-cad-services"],
  "data-centre-bim-consultant": ["electrical-bim-modeling", "hvac-bim-modeling-coordination", "bim-coordination-clash-detection", "bim-services"],
  "bim-fire-safety-services": ["plumbing-bim-modeling-services", "bim-coordination-clash-detection", "electrical-bim-modeling"],
  "hvac-duct-shop-drawings": ["hvac-bim-modeling-coordination", "bim-coordination-clash-detection", "mep-drawings-cad-services"],
  "mep-drawings-cad-services": ["mep-bim-modeling-services", "hvac-duct-shop-drawings", "architectural-design-services"],
  "bim-services": ["mep-bim-modeling-services", "bim-coordination-clash-detection", "hvac-bim-modeling-coordination", "electrical-bim-modeling", "plumbing-bim-modeling-services", "data-centre-bim-consultant", "bim-fire-safety-services", "hvac-duct-shop-drawings", "mep-drawings-cad-services", "architectural-design-services"],
  "architectural-design-services": ["bim-services", "mep-bim-modeling-services", "mep-drawings-cad-services"],
};

// Phrases that already occur in the copy; the first match of each target becomes the link.
const ANCHORS: Record<string, RegExp[]> = {
  "mep-bim-modeling-services": [/MEP BIM model(?:l)?ing/i, /MEP 3D modeling/i, /Revit MEP model(?:l)?ing/i, /MEP (?:systems|services|models?)/i, /mechanical, electrical and plumbing/i],
  "bim-coordination-clash-detection": [/BIM coordination/i, /clash detection/i, /MEP coordination/i, /coordination (?:meetings?|process|rules)/i, /coordinated (?:model|models)/i, /clashes/i, /coordinat(?:ion|ing|e)/i],
  "hvac-bim-modeling-coordination": [/HVAC BIM(?: coordination| model(?:l)?ing)?/i, /mechanical (?:BIM )?model(?:l)?ing/i, /HVAC (?:systems?|ductwork|design)/i, /ductwork/i, /HVAC/, /mechanical (?:systems|services|design)/i],
  "electrical-bim-modeling": [/electrical BIM model(?:l)?ing/i, /electrical model(?:l)?ing/i, /electrical (?:systems?|services|design|containment)/i, /containment/i, /electrical/i],
  "plumbing-bim-modeling-services": [/plumbing BIM model(?:l)?ing/i, /plumbing(?: and public health)? model(?:l)?ing/i, /plumbing (?:systems?|services)/i, /public health (?:systems?|services)/i, /drainage/i, /plumbing/i],
  "data-centre-bim-consultant": [/data centre BIM/i, /data centres?/i, /mission-critical/i],
  "bim-fire-safety-services": [/BIM fire safety/i, /fire protection model(?:l)?ing/i, /fire (?:protection|safety) (?:systems?|services|design)/i, /fire protection/i, /sprinkler (?:systems?|pipework)/i, /sprinklers?/i, /fire[- ]stopping/i],
  "hvac-duct-shop-drawings": [/duct shop drawings/i, /shop drawings/i, /prefabricated MEP/i, /prefabricat(?:ion|ed)/i, /fabrication (?:drawings|information|detail)/i, /fabrication/i],
  "mep-drawings-cad-services": [/MEP CAD drawings/i, /MEP drawings/i, /CAD drawings?/i, /CAD (?:drafting|services)/i, /2D (?:drawings|drafting)/i],
  "bim-services": [/BIM services/i, /Building Information Modeling/i, /BIM model(?:l)?ing/i, /BIM (?:workflows?|projects?|process)/i],
  "architectural-design-services": [/architectural design services?/i, /architectural design/i, /architectural (?:drawings|layouts|models?|information)/i, /architect(?:s|ural)/i],
};

const LINK_RE = /(\[\[[^\]]+?\|[^\]]+?\]\])/;

function linkText(text: string, re: RegExp, slug: string): string | null {
  const parts = text.split(LINK_RE);
  for (let i = 0; i < parts.length; i++) {
    if (i % 2 === 1) continue; // already a link
    const m = re.exec(parts[i]);
    if (m) {
      parts[i] = parts[i].replace(m[0], `[[${m[0]}|/${slug}]]`);
      return parts.join("");
    }
  }
  return null;
}

function mapBlockText(b: Block, fn: (t: string) => string | null): Block | null {
  if (b.t === "p") { const r = fn(b.text); return r ? { ...b, text: r } : null; }
  if (b.t === "list") {
    for (let i = 0; i < b.items.length; i++) {
      const it = b.items[i];
      if (typeof it === "string") { const r = fn(it); if (r) { const items = [...b.items]; items[i] = r; return { ...b, items }; } }
    }
  }
  if (b.t === "cards") {
    for (let i = 0; i < b.items.length; i++) {
      const r = fn(b.items[i].text);
      if (r) { const items = [...b.items]; items[i] = { ...items[i], text: r }; return { ...b, items }; }
    }
  }
  if (b.t === "steps") {
    for (let i = 0; i < b.items.length; i++) {
      const r = fn(b.items[i].text);
      if (r) { const items = [...b.items]; items[i] = { ...items[i], text: r }; return { ...b, items }; }
    }
  }
  return null;
}

/** Insert one in-text link per target page. Returns the sections and the targets that found no anchor. */
export function autoLink(sections: Section[], self: string, targets: string[]): { sections: Section[]; missing: string[] } {
  const out = sections.map((s) => ({ ...s, blocks: [...s.blocks] }));
  const missing: string[] = [];
  for (const t of targets) {
    if (t === self) continue;
    let done = false;
    for (const re of ANCHORS[t] ?? []) {
      for (const s of out) {
        for (let i = 0; i < s.blocks.length && !done; i++) {
          const nb = mapBlockText(s.blocks[i], (txt) => linkText(txt, re, t));
          if (nb) { s.blocks[i] = nb; done = true; }
        }
        if (done) break;
      }
      if (done) break;
    }
    if (!done) missing.push(t);
  }
  return { sections: out, missing };
}

/** Pages the card titles of a section point to (used by the hub pages' service overviews). */
export function linkCards(section: Section, map: Record<string, string>): Section {
  return {
    ...section,
    blocks: section.blocks.map((b) =>
      b.t === "cards"
        ? { ...b, items: b.items.map((c) => (map[c.title] ? { ...c, href: `/${map[c.title]}` } : c)) }
        : b,
    ),
  };
}
