import Link from "next/link";
import type { BmxPageData, Cta } from "@/lib/bmx/types";
import { photoAlt, photoUrl } from "@/lib/bmx/photos";

function HeroBtn({ c, kind }: { c: Cta; kind: "primary" | "ghost" }) {
  const cls = `bmx-btn bmx-btn--${kind}`;
  const external = /^(https?:|mailto:|tel:)/.test(c.href);
  return external ? (
    <a className={cls} href={c.href} {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{c.label}</a>
  ) : (
    <Link className={cls} href={c.href}>{c.label}</Link>
  );
}

export default function BmxHero({ page }: { page: BmxPageData }) {
  const { hero } = page;
  const idx = page.h1.indexOf(page.h1Highlight);
  const h1 =
    idx >= 0 && page.h1Highlight ? (
      <>
        {page.h1.slice(0, idx)}
        <span className="bmx-hl">{page.h1Highlight}</span>
        {page.h1.slice(idx + page.h1Highlight.length)}
      </>
    ) : (
      page.h1
    );

  return (
    <section className={`bmx-hero${page.slug.startsWith("seo-") ? " bmx-hero--center" : ""}`} data-hero>
      <div className="bmx-hero__bg" aria-hidden="true">
        <span className="bmx-hero__blob bmx-hero__blob--a" />
        <span className="bmx-hero__blob bmx-hero__blob--b" />
        <span className="bmx-hero__grid" />
        <span className="bmx-hero__grain" />
      </div>
      <div className="bmx-hero__inner">
        <div className="bmx-hero__copy">
          <nav className="bmx-crumb" aria-label="breadcrumb" data-hi>
            {page.breadcrumb.map((b, i) => {
              const last = i === page.breadcrumb.length - 1;
              return (
                <span key={b.name} className="bmx-crumb__item">
                  {last || !b.href ? <span className="bmx-crumb__now">{b.name}</span> : <Link href={b.href}>{b.name}</Link>}
                  {!last && <span className="bmx-crumb__sep">/</span>}
                </span>
              );
            })}
          </nav>
          <span className="bmx-badge" data-hi>{page.badge}</span>
          <h1 className="bmx-h1" data-hi>{h1}</h1>
          {page.sub && <p className="bmx-sub" data-hi>{page.sub}</p>}
          <p className="bmx-lead" data-hi>{page.lead}</p>
          <div className="bmx-actions">
            <div className="bmx-cta-row" data-hi>
              {page.heroCtas.slice(0, 2).map((c, i) => <HeroBtn key={c.label} c={c} kind={i === 0 ? "primary" : "ghost"} />)}
            </div>
            <ul className="bmx-trust" data-hi>
              {page.trust.map((t) => (
                <li key={t.num}><b>{t.num}</b><span>{t.label}</span></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bmx-hero__vis">
          <div className={`bmx-shot bmx-shot--${hero.arrangement}`} data-stage>
            {/* drafting frame: offset outline with a dimension line */}
            <div className="bmx-shot__frame" data-depth="-0.5" aria-hidden="true"><i /><i /></div>
            <figure className="bmx-shot__img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photoUrl(hero.photo, 1200)}
                srcSet={`${photoUrl(hero.photo, 600)} 600w, ${photoUrl(hero.photo, 900)} 900w, ${photoUrl(hero.photo, 1200)} 1200w, ${photoUrl(hero.photo, 1600)} 1600w`}
                sizes="(max-width: 1023px) 92vw, 640px"
                alt={photoAlt(hero.photo)}
                width={1200}
                height={960}
                fetchPriority="high"
                decoding="async"
              />
            </figure>
            <div className="bmx-shot__card" data-depth="0.6">
              <p className="bmx-shot__fig">
                <b data-count={hero.metric.num} data-suf={hero.metric.suffix ?? ""}>{hero.metric.num}{hero.metric.suffix ?? ""}</b>
                <span>{hero.metric.label}</span>
              </p>
              <ul>
                {hero.chips.map((c) => <li key={c}>{c}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
