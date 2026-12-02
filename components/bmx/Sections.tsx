import Link from "next/link";
import { Check } from "@phosphor-icons/react/ssr";
import type { Block, Cta, Faq, Item, Section } from "@/lib/bmx/types";
import { photoAlt, photoUrl } from "@/lib/bmx/photos";
import Inline from "./Inline";
import { cardIcons } from "./icons";

type Layout = NonNullable<Section["layout"]>;
type Tone = "w" | "s1" | "s2";

const pad = (n: number) => String(n).padStart(2, "0");
const kinds = (s: Section) => s.blocks.map((b) => b.t);
const find = <T extends Block["t"]>(s: Section, t: T) => s.blocks.find((b) => b.t === t) as Extract<Block, { t: T }> | undefined;

/** Pick the layout for a section from its content. Neighbouring sections never share a layout,
 *  so each section of a page looks different; the hero and the rest of the design stay shared. */
export function pickLayout(s: Section, idx: number, rhythm: number, bandUsed: boolean, prev?: Layout): Layout {
  if (s.layout) return s.layout;
  const k = kinds(s);
  const pick = (pool: Layout[]): Layout => {
    const start = (rhythm + idx) % pool.length;
    for (let o = 0; o < pool.length; o++) {
      const c = pool[(start + o) % pool.length];
      if (c !== prev) return c;
    }
    return pool[start];
  };
  const cards = find(s, "cards");
  if (k.includes("steps")) return pick(["timeline", "hsteps"]);
  if (k.includes("table")) return "table";
  if (cards) return pick(cards.items.some((c) => c.href) ? ["icons", "bento"] : ["bento", "rows", "icons"]);
  if (k.includes("chips") && !k.includes("list")) return "cloud";
  if (s.photo) return "zigzag";
  const list = find(s, "list");
  if (!bandUsed && list && list.items.length >= 3 && /^why choose/i.test(s.title) && prev !== "band") return "band";
  if (list && k.filter((x) => x === "p").length <= 1) return pick(["checklist", "panel", "spotlight"]);
  return pick(["statement", "panel", "twocol", "callout", "spotlight"]);
}

function Head({ s, n, center, dark }: { s: Section; n: number; center?: boolean; dark?: boolean }) {
  return (
    <header className={`bmx-head${center ? " bmx-head--c" : ""}${dark ? " bmx-head--dark" : ""}`}>
      <span className="bmx-eyebrow" data-bm="fade-down">{pad(n)}</span>
      <h2 className="bmx-h2" data-bm="split-lines">{s.title}</h2>
    </header>
  );
}

function itemParts(i: Item): { label?: string; text: string } {
  return typeof i === "string" ? { text: i } : i;
}

function Checks({ items, cols, tiles }: { items: Item[]; cols?: boolean; tiles?: boolean }) {
  return (
    <ul className={`bmx-checks${cols ? " bmx-checks--cols" : ""}${tiles ? " bmx-checks--tiles" : ""}`} data-bm-group="fade-up" data-bm-stagger=".06">
      {items.map((it, i) => {
        const p = itemParts(it);
        return (
          <li key={i}>
            <span className="bmx-tick"><Check weight="bold" aria-hidden="true" /></span>
            <span>{p.label && <b>{p.label}: </b>}<Inline text={p.text} /></span>
          </li>
        );
      })}
    </ul>
  );
}

function Blocks({ s, skip }: { s: Section; skip?: Block["t"][] }) {
  return (
    <>
      {s.blocks.map((b, i) => {
        if (skip?.includes(b.t)) return null;
        switch (b.t) {
          case "p":
            return <p key={i} className="bmx-p" data-bm="fade-up"><Inline text={b.text} /></p>;
          case "list":
            return <Checks key={i} items={b.items} />;
          case "chips":
            return (
              <div key={i} className="bmx-cloud" data-bm-group="pop" data-bm-from="random">
                {b.items.map((c) => <span key={c} className="bmx-pill">{c}</span>)}
              </div>
            );
          case "links":
            return (
              <div key={i} className="bmx-cloud bmx-cloud--links" data-bm-group="pop" data-bm-from="random">
                {b.items.map((l) => (
                  <Link key={l.href} href={l.href} className="bmx-pill bmx-pill--link">{l.label}</Link>
                ))}
              </div>
            );
          case "facts":
            return (
              <dl key={i} className="bmx-facts" data-bm-group="fade-up">
                {b.items.map((f) => <div key={f.label}><dt>{f.label}</dt><dd><Inline text={f.text} /></dd></div>)}
              </dl>
            );
          case "cards":
            return <CardGrid key={i} items={b.items} variant="icons" />;
          case "table":
            return <DataTable key={i} head={b.head} rows={b.rows} />;
          default:
            return null;
        }
      })}
    </>
  );
}

function Photo({ k, n }: { k: string; n: number }) {
  return (
    <figure className="bmx-photo" data-bm="clip-round">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={photoUrl(k, 900)}
        srcSet={`${photoUrl(k, 600)} 600w, ${photoUrl(k, 900)} 900w, ${photoUrl(k, 1400)} 1400w`}
        sizes="(max-width: 900px) 92vw, 560px"
        alt={photoAlt(k)}
        width={900}
        height={675}
        loading="lazy"
        decoding="async"
        data-bm-scroll="zoom"
      />
      
    </figure>
  );
}

/** Class that stretches the last card so a bento grid never ends with an empty cell. */
function bentoFill(i: number, n: number) {
  if (i !== n - 1 || n < 4) return "";
  const wide = (n + 1) % 3; // 3 columns, first card two rows tall
  return `${wide === 1 ? " bmx-fill-3" : wide === 2 ? " bmx-fill-2" : ""}${(n - 1) % 2 ? " bmx-fill-m" : ""}`;
}

function CardGrid({ items, variant, photo }: { items: Extract<Block, { t: "cards" }>["items"]; variant: "bento" | "icons"; photo?: string }) {
  const dark = variant === "bento";
  const icons = cardIcons(items.map((c) => c.title));
  return (
    <div className={`bmx-grid bmx-grid--${variant} bmx-grid--n${Math.min(items.length, 6)}`} data-bm-group={dark ? "scale-up" : "fade-up"} data-bm-stagger=".07">
      {items.map((c, i) => {
        const Icon = icons[i];
        const media = dark && i === 0 ? photo : undefined;
        const inner = (
          <>
            {media && (
              <span className="bmx-feat__media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photoUrl(media, 900)} srcSet={`${photoUrl(media, 600)} 600w, ${photoUrl(media, 900)} 900w, ${photoUrl(media, 1400)} 1400w`} sizes="(max-width: 1023px) 92vw, 600px" alt={photoAlt(media)} loading="lazy" decoding="async" />
              </span>
            )}
            <span className="bmx-ico"><Icon weight="duotone" aria-hidden="true" /></span>
            <h3 className="bmx-h3">{c.title}</h3>
            {/* a linked card is already an <a>, so its text keeps the words of inline links but not the links */}
            {c.text && <p className="bmx-p bmx-p--sm"><Inline text={c.href ? c.text.replace(/\[\[([^\]|]+)\|[^\]]+\]\]/g, "$1") : c.text} /></p>}
            {c.features && (
              <ul className="bmx-mini">{c.features.map((f) => <li key={f}>{f}</li>)}</ul>
            )}
            {c.href && <span className="bmx-more">Learn more</span>}
          </>
        );
        const cls = `bmx-feat${dark && i === 0 ? " bmx-feat--dark" : ""}${media ? " bmx-feat--photo" : ""}${dark ? bentoFill(i, items.length) : ""}`;
        return c.href ? (
          <Link key={c.title} href={c.href} className={cls}>{inner}</Link>
        ) : (
          <article key={c.title} className={cls}>{inner}</article>
        );
      })}
    </div>
  );
}

function DataTable({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="bmx-tablewrap" data-bm="clip-up">
      <table className="bmx-table">
        <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody data-bm-group="fade-up" data-bm-stagger=".05">
          {rows.map((r, i) => (
            <tr key={i}>{r.map((c, j) => (j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j}>{c}</td>))}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Steps({ s, kind }: { s: Section; kind: "timeline" | "hsteps" }) {
  const steps = find(s, "steps")!;
  return (
    <ol className={`bmx-steps bmx-steps--${kind}`} {...(kind === "timeline" ? { "data-bm-rail": "" } : {})}>
      {kind === "timeline" && <span className="bmx-rail" aria-hidden="true"><i data-bm-scroll="progress-y" /></span>}
      {steps.items.map((st, i) => (
        <li key={i} className="bmx-step" data-bm={kind === "timeline" ? (i % 2 ? "fade-right" : "fade-left") : "fade-up"}>
          <span className="bmx-step__n">{pad(i + 1)}</span>
          <h3 className="bmx-h3">{st.title}</h3>
          <p className="bmx-p bmx-p--sm"><Inline text={st.text} /></p>
        </li>
      ))}
    </ol>
  );
}

/** First paragraph of a section, split from the rest, for the layouts that set it large. */
function splitLead(s: Section) {
  const i = s.blocks.findIndex((b) => b.t === "p");
  if (i < 0) return { lead: null as null | Extract<Block, { t: "p" }>, rest: s };
  return { lead: s.blocks[i] as Extract<Block, { t: "p" }>, rest: { ...s, blocks: s.blocks.filter((_, k) => k !== i) } };
}

/** Every block as its own numbered card (paragraphs and lists alike). */
function BlockCards({ s }: { s: Section }) {
  const items = s.blocks.filter((b) => b.t === "p" || b.t === "list");
  if (!items.length) return <Blocks s={s} />;
  const other = { ...s, blocks: s.blocks.filter((b) => b.t !== "p" && b.t !== "list") };
  return (
    <>
    <div className={`bmx-tcards bmx-tcards--n${Math.min(items.length, 4)}`} data-bm-group="fade-up" data-bm-stagger=".1">
      {items.map((b, i) => (
        <article key={i} className="bmx-tcard">
          <span className="bmx-tcard__n">{pad(i + 1)}</span>
          {b.t === "p" ? <p className="bmx-p"><Inline text={b.text} /></p> : <Checks items={b.items} />}
        </article>
      ))}
    </div>
    {other.blocks.length > 0 && <Blocks s={other} />}
    </>
  );
}

export function SectionView({ s, n, tone, layout, flip, cardPhoto }: { s: Section; n: number; tone: Tone; layout: Layout; flip: boolean; cardPhoto?: string }) {
  const id = `s-${n}`;
  const wrap = (cls: string, children: React.ReactNode, dark = false) => (
    <section id={id} className={`bmx-sec bmx-sec--${dark ? "dark" : tone} bmx-sec--${layout}${cls}`} aria-labelledby={`${id}-h`}>
      <div className="bmx-wrap">{children}</div>
    </section>
  );
  const head = (opts?: { center?: boolean; dark?: boolean }) => (
    <div id={`${id}-h`}><Head s={s} n={n} {...opts} /></div>
  );

  switch (layout) {
    case "zigzag":
      return wrap(flip ? " is-flip" : "", (
        <div className="bmx-zig">
          {s.photo && <div className="bmx-zig__media"><Photo k={s.photo} n={n} /></div>}
          <div className="bmx-zig__copy">{head()}<Blocks s={s} /></div>
        </div>
      ));
    case "bento":
    case "icons": {
      const cards = find(s, "cards")!;
      return wrap("", (
        <>
          <div className="bmx-split">{head()}<div className="bmx-split__lead"><Blocks s={s} skip={["cards"]} /></div></div>
          <CardGrid items={cards.items} variant={layout} photo={cardPhoto} />
        </>
      ));
    }
    case "timeline":
    case "hsteps":
      return wrap("", (
        <>
          {head({ center: layout === "timeline" })}
          {layout === "timeline" && <div className="bmx-lead-c"><Blocks s={s} skip={["steps"]} /></div>}
          {layout === "hsteps" && <div className="bmx-split__lead bmx-split__lead--wide"><Blocks s={s} skip={["steps"]} /></div>}
          <Steps s={s} kind={layout} />
        </>
      ));
    case "panel": {
      const { lead, rest } = splitLead(s);
      return wrap("", (
        <div className="bmx-panel" data-bm="scale-up" data-n={pad(n)}>
          {head()}
          <div className="bmx-panel__body">
            {lead && <p className="bmx-bigp"><Inline text={lead.text} /></p>}
            <Blocks s={rest} />
          </div>
        </div>
      ));
    }
    case "twocol":
      return wrap("", (
        <>
          {head({ center: true })}
          <BlockCards s={s} />
        </>
      ));
    case "callout": {
      const { lead, rest } = splitLead(s);
      return wrap("", (
        <>
          {head()}
          {lead && <p className="bmx-callout" data-bm="fade-up"><Inline text={lead.text} /></p>}
          <BlockCards s={rest} />
        </>
      ));
    }
    case "spotlight": {
      let k = 0;
      return wrap("", (
        <div className="bmx-split">
          {head()}
          <div className="bmx-spot" data-bm-group="fade-up" data-bm-stagger=".1">
            {s.blocks.map((b, i) => {
              if (b.t === "p") { k += 1; return <div key={i} className="bmx-spot__row"><span>{pad(k)}</span><p className="bmx-p"><Inline text={b.text} /></p></div>; }
              if (b.t === "list") return <div key={i} className="bmx-spot__row bmx-spot__row--list"><Checks items={b.items} /></div>;
              return <Blocks key={i} s={{ ...s, blocks: [b] }} />;
            })}
          </div>
        </div>
      ));
    }
    case "rows": {
      const cards = find(s, "cards")!;
      return wrap("", (
        <>
          <div className="bmx-split">{head()}<div className="bmx-split__lead"><Blocks s={s} skip={["cards"]} /></div></div>
          <ol className="bmx-rows" data-bm-group="fade-up" data-bm-stagger=".08">
            {cards.items.map((c, i) => (
              <li key={c.title} className="bmx-row">
                <span className="bmx-row__n" aria-hidden="true">{pad(i + 1)}</span>
                <h3 className="bmx-h3">{c.title}</h3>
                <p className="bmx-p"><Inline text={c.text} /></p>
              </li>
            ))}
          </ol>
        </>
      ));
    }
    case "table":
      return wrap("", (
        <>
          <div className="bmx-split">{head()}<div className="bmx-split__lead"><Blocks s={s} skip={["table"]} /></div></div>
          <Blocks s={s} skip={["p", "list", "chips", "cards", "steps", "facts"]} />
        </>
      ));
    case "cloud":
      return wrap("", (
        <>
          {head({ center: true })}
          <div className="bmx-lead-c"><Blocks s={s} /></div>
        </>
      ));
    case "band": {
      const list = find(s, "list")!;
      return (
        <section id={id} className="bmx-sec bmx-sec--dark bmx-sec--band" aria-labelledby={`${id}-h`}>
          <div className="bmx-wrap">
            <div id={`${id}-h`}><Head s={s} n={n} dark /></div>
            <ol className="bmx-bignums" style={{ ["--cols" as string]: list.items.length === 6 ? 3 : list.items.length }} data-bm-group="fade-up" data-bm-stagger=".1">
              {list.items.map((it, i) => {
                const p = itemParts(it);
                return (
                  <li key={i}><span className="bmx-bignum" aria-hidden="true">{pad(i + 1)}</span><p><Inline text={p.label ? `${p.label}: ${p.text}` : p.text} /></p></li>
                );
              })}
            </ol>
            <Blocks s={s} skip={["list"]} />
          </div>
        </section>
      );
    }
    case "checklist": {
      const lists = s.blocks.filter((b): b is Extract<Block, { t: "list" }> => b.t === "list");
      return wrap("", (
        <>
          <div className="bmx-split">{head()}<div className="bmx-split__lead"><Blocks s={s} skip={["list"]} /></div></div>
          {lists.map((l, i) => <Checks key={i} items={l.items} tiles />)}
        </>
      ));
    }
    default: {
      const { lead, rest } = splitLead(s);
      if (lead && rest.blocks.length === 0) {
        // one paragraph: heading and text side by side on a tinted card
        return wrap("", (
          <div className="bmx-note" data-bm="scale-up" data-n={pad(n)}>
            <div className="bmx-note__head">{head()}</div>
            <p className="bmx-note__text"><Inline text={lead.text} /></p>
          </div>
        ));
      }
      return wrap("", (
        <>
          {head()}
          <div className="bmx-stmt">
            {lead && <p className="bmx-bigp" data-bm="fade-up"><Inline text={lead.text} /></p>}
            <div className="bmx-stmt__rest"><Blocks s={rest} /></div>
          </div>
        </>
      ));
    }
  }
}

export function PhotoStrip({ keys }: { keys: string[] }) {
  return (
    <div className={`bmx-strip bmx-strip--n${keys.length}`} data-bm-group="clip-round" data-bm-stagger=".12">
      {keys.map((k) => (
        <figure key={k} className="bmx-photo bmx-photo--strip">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photoUrl(k, 900)}
            srcSet={`${photoUrl(k, 600)} 600w, ${photoUrl(k, 900)} 900w, ${photoUrl(k, 1400)} 1400w`}
            sizes="(max-width: 900px) 92vw, 600px"
            alt={photoAlt(k)}
            width={900}
            height={600}
            loading="lazy"
            decoding="async"
          />
        </figure>
      ))}
    </div>
  );
}

export function AuditBanner({ title, text, cta, tone }: { title: string; text: string; cta: Cta; tone: Tone }) {
  return (
    <div className={`bmx-bannerwrap bmx-bannerwrap--${tone}`}>
      <div className="bmx-banner" data-bm="clip-center">
        <div>
          <p className="bmx-banner__t">{title}</p>
          <p className="bmx-banner__p">{text}</p>
        </div>
        <span data-bm-fx="magnetic" className="bmx-mag">
          <Link href={cta.href} className="bmx-btn bmx-btn--primary bmx-btn--sm">{cta.label}</Link>
        </span>
      </div>
    </div>
  );
}

export function FaqSection({ faqs, n, tone }: { faqs: Faq[]; n: number; tone: Tone }) {
  if (!faqs.length) return null;
  return (
    <section id="faq" className={`bmx-sec bmx-sec--${tone} bmx-sec--faq`} aria-labelledby="faq-h">
      <div className="bmx-wrap bmx-faqwrap">
        <div id="faq-h"><Head s={{ title: "Frequently Asked Questions", blocks: [] }} n={n} /></div>
        <div className="bmx-faqs" data-faq-group data-bm-group="flip-up" data-bm-stagger=".08">
          {faqs.map((f, i) => (
            <div key={f.q} className={`bmx-faq${i === 0 ? " is-open" : ""}`}>
              <button type="button" className="bmx-faq__q" aria-expanded={i === 0} aria-controls={`faq-a-${i}`} id={`faq-q-${i}`}>
                <span>{f.q}</span>
                <span className="bmx-faq__i" aria-hidden="true" />
              </button>
              <div className="bmx-faq__a" id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
                <div><p className="bmx-p"><Inline text={f.a} /></p></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function RelatedSection({ items, n, tone }: { items: { slug: string; title: string; blurb: string }[]; n: number; tone: Tone }) {
  if (!items.length) return null;
  return (
    <section id="related" className={`bmx-sec bmx-sec--${tone} bmx-sec--related`} aria-labelledby="related-h">
      <div className="bmx-wrap">
        <div id="related-h"><Head s={{ title: "Related Services", blocks: [] }} n={n} /></div>
        <div className="bmx-related" data-bm-group="fade-up" data-bm-stagger=".06">
          {items.map((r) => (
            <Link key={r.slug} href={`/${r.slug}`} className="bmx-rel">
              <span className="bmx-rel__t">{r.title}</span>
              <span className="bmx-rel__p">{r.blurb}</span>
              <span className="bmx-more">View service</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta({ title, text, buttons }: { title: string; text: string; buttons: Cta[] }) {
  return (
    <section id="contact-cta" className="bmx-sec bmx-sec--dark bmx-final" aria-labelledby="cta-h">
      <span className="bmx-final__ring" aria-hidden="true" data-bm-loop="spin" />
      <span className="bmx-final__ring bmx-final__ring--2" aria-hidden="true" data-bm-loop="spin-rev" />
      <div className="bmx-wrap bmx-final__in">
        <h2 id="cta-h" className="bmx-h2 bmx-h2--dark" data-bm="split-lines">{title}</h2>
        {text && <p className="bmx-p bmx-p--dark" data-bm="fade-up"><Inline text={text} /></p>}
        <div className="bmx-cta-row bmx-cta-row--c" data-bm-group="fade-up">
          {buttons.map((b) => (
            <span key={b.label} data-bm-fx="magnetic" className="bmx-mag">
              <Link className="bmx-btn bmx-btn--primary" href={b.href}>{b.label}</Link>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
