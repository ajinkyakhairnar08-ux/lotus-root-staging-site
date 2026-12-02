import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, projectSlug } from "@/data/projectsData";
import Btn from "@/components/lr/Btn";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: projectSlug(p) }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => projectSlug(x) === slug);
  if (!p) return {};
  return {
    title: `${p.title} | Lotus Roots`,
    description: `${p.title} in ${p.city}: ${p.description}.`,
    alternates: { canonical: `https://www.thelotusroots.co.uk/projects/${slug}` },
    openGraph: { title: p.title, description: p.description, images: [p.image] },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = projects.findIndex((x) => projectSlug(x) === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  const more = projects.filter((x) => x.id !== p.id).slice(i % 6, (i % 6) + 3);
  const facts: [string, string][] = [
    ["Location", p.city],
    ["Status", p.status],
    ...(p.sqft ? ([["Area", /sq|km/i.test(p.sqft) ? p.sqft : `${p.sqft} sq ft`]] as [string, string][]) : []),
    ["Project", String(p.id).padStart(2, "0")],
  ];

  return (
    <>
      <section className="pd">
        <div className="pd-copy">
          <nav className="crumb" aria-label="breadcrumb">
            <Link href="/">Home</Link><span className="sep">/</span>
            <Link href="/projects">Projects</Link><span className="sep">/</span>
            <span className="now">{p.title}</span>
          </nav>
          <span className="eyebrow">{p.city}</span>
          <h1 className="pd-title">{p.title}</h1>
          <p className="pd-lead">{p.description}</p>
          <Link href="/bim-services" className="textlink">Explore BIM coordination services</Link>
          <dl className="pd-facts">
            {facts.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </div>
        <div className="pd-img">
          <Image src={p.image} alt={p.title} fill priority sizes="(max-width: 1023px) 100vw, 55vw" />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="pd-nav">
            <Link href={`/projects/${projectSlug(prev)}`}><small>Previous project</small><strong>{prev.title}</strong></Link>
            <Link href={`/projects/${projectSlug(next)}`} className="r"><small>Next project</small><strong>{next.title}</strong></Link>
          </div>
        </div>
      </section>

      <section className="section pd-more">
        <div className="wrap">
          <div className="head">
            <div>
              <span className="eyebrow">More work</span>
              <h2 data-split>Other projects</h2>
            </div>
            <p data-reveal><Link href="/projects" className="textlink">View all projects</Link></p>
          </div>
          <div className="proj-grid">
            {more.map((m) => (
              <Link key={m.id} href={`/projects/${projectSlug(m)}`} className="proj" data-reveal>
                <div className="proj-img"><Image src={m.image} alt={m.title} fill sizes="(max-width: 760px) 100vw, 33vw" /></div>
                <div className="proj-body">
                  <h3>{m.title}</h3>
                  <p className="proj-meta">{[m.city, m.sqft && (/sq|km/i.test(m.sqft) ? m.sqft : `${m.sqft} sq ft`)].filter(Boolean).join("  ·  ")}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="cta" aria-labelledby="pd-cta">
        <div className="cta-in">
          <span className="cimg"><Image src="/images/lr/towers.webp" alt="" fill sizes="100vw" data-parallax /></span>
          <div>
            <h2 id="pd-cta" data-split>Have a similar project?</h2>
            <p>Tell us about it. We will show you how our team can deliver it.</p>
            <div className="actions"><Btn href="/contact" variant="accent">Get in touch</Btn></div>
          </div>
        </div>
      </section>
    </>
  );
}
