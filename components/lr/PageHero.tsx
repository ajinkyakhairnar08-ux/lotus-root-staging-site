import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import Btn from "./Btn";

type Action = { label: string; href: string; variant?: "" | "light" | "accent" };

/**
 * The shared page hero (same markup as the service pages): photo stage, breadcrumb, eyebrow,
 * headline with one accent phrase, lead and buttons. Used by every page that is not built from
 * the BMX or ServicePageTemplate components.
 */
export default function PageHero({
  eyebrow, title, highlight, lead, image = "towers", crumb, actions, children,
}: {
  eyebrow?: string;
  title: string;
  /** Substring of `title` shown in the accent colour. */
  highlight?: string;
  lead?: ReactNode;
  /** Name of a photo in /public/images/lr (without extension). */
  image?: string;
  /** Last breadcrumb label. Defaults to the highlight or the title. */
  crumb?: string;
  actions?: Action[];
  children?: ReactNode;
}) {
  const i = highlight ? title.indexOf(highlight) : -1;
  return (
    <section className="hero page">
      <div className="stage">
        <div className="slides" aria-hidden="true">
          <div className="slide-bg"><Image src={`/images/lr/${image}.webp`} alt="" fill priority sizes="100vw" /></div>
        </div>
        <div className="hero-body">
          <div className="copy">
            <nav className="crumb" aria-label="breadcrumb">
              <Link href="/">Home</Link><span className="sep">/</span><span className="now">{crumb ?? highlight ?? title}</span>
            </nav>
            {eyebrow && <span className="eyebrow">{eyebrow}</span>}
            <h1 className="title">
              {i >= 0 && highlight ? <>{title.slice(0, i)}<em>{highlight}</em>{title.slice(i + highlight.length)}</> : title}
            </h1>
            {lead && <p className="lead">{lead}</p>}
            {actions && actions.length > 0 && (
              <div className="actions">
                {actions.map((a) => <Btn key={a.label} href={a.href} variant={a.variant ?? ""}>{a.label}</Btn>)}
              </div>
            )}
          </div>
          {children}
        </div>
      </div>
    </section>
  );
}
