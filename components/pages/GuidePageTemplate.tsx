import Image from 'next/image';
import type { LucideIcon } from 'lucide-react';
import PageHero from '@/components/lr/PageHero';
import Btn from '@/components/lr/Btn';

/**
 * Template for the Digital Engineering sub-pages (CAD services, CAD automation, PDM/PLM, training).
 * Same hero as every page, then a different layout per section kind:
 *   services  card grid with feature tags
 *   tiles     compact icon tiles (industries, software, certifications, benefits)
 *   groups    titled lists of tags (technologies)
 *   cards     plain cards (training formats)
 *   steps     numbered columns (why choose us)
 */
type ServiceItem = { icon: LucideIcon; title: string; description: string; features?: string[] };
type Tile = { icon?: LucideIcon; label: string; sub?: string };
type Group = { icon?: LucideIcon; title: string; items: string[] };
type CardItem = { icon?: LucideIcon; title: string; description: string };

export type GuideSection =
  | { kind: 'tiles'; title: string; subtitle?: string; items: Tile[] }
  | { kind: 'groups'; title: string; subtitle?: string; items: Group[] }
  | { kind: 'cards'; title: string; subtitle?: string; items: CardItem[] }
  | { kind: 'steps'; title: string; subtitle?: string; items: CardItem[] };

type Props = {
  eyebrow: string;
  titleLead: string;
  highlight: string;
  description: string;
  image: string;
  primaryLabel?: string;
  mission?: { title: string; text: string };
  services: { title: string; subtitle: string; items: ServiceItem[] };
  /** rendered in order, after the services */
  sections: GuideSection[];
  cta: { title: string; text: string; primaryLabel: string };
};

const pad = (n: number) => String(n).padStart(2, '0');

function Head({ n, title, subtitle, center }: { n: number; title: string; subtitle?: string; center?: boolean }) {
  return (
    <div className={`head${center ? ' center' : ''}`}>
      {center ? (
        <>
          <span className="eyebrow">{pad(n)}</span>
          <h2 data-split>{title}</h2>
          {subtitle && <p data-reveal>{subtitle}</p>}
        </>
      ) : (
        <>
          <div>
            <span className="eyebrow">{pad(n)}</span>
            <h2 data-split>{title}</h2>
          </div>
          {subtitle && <p data-reveal>{subtitle}</p>}
        </>
      )}
    </div>
  );
}

export default function GuidePageTemplate({ eyebrow, titleLead, highlight, description, image, primaryLabel = 'Get Started', mission, services, sections, cta }: Props) {
  let n = 0;
  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        title={`${titleLead} ${highlight}`}
        highlight={highlight}
        crumb={eyebrow}
        image={image}
        lead={description}
        actions={[{ label: primaryLabel, href: '/contact' }, { label: 'View Portfolio', href: '/projects', variant: 'light' }]}
      />

      {mission && (
        <section className="sheet svc-sheet">
          <div className="wrap section art-center">
            <span className="eyebrow">{mission.title}</span>
            <p className="art-statement" data-reveal>{mission.text}</p>
          </div>
        </section>
      )}

      <section className="section">
        <div className="wrap">
          <Head n={++n} title={services.title} subtitle={services.subtitle} />
          <div className="svc-grid three">
            {services.items.map((s, i) => {
              const Icon = s.icon;
              return (
                <article key={s.title} className="card svc skill" data-reveal style={{ ['--i' as string]: i }}>
                  <span className="ico"><Icon aria-hidden="true" /></span>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                  {s.features && s.features.length > 0 && (
                    <ul className="svc-tags">{s.features.map((f) => <li key={f}>{f}</li>)}</ul>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {sections.map((sec) => {
        const num = ++n;
        const key = `${sec.kind}-${sec.title}`;
        switch (sec.kind) {
          case 'tiles':
            return (
              <section key={key} className="sheet svc-sheet">
                <div className="wrap section">
                  <Head n={num} title={sec.title} subtitle={sec.subtitle} center />
                  <ul className="gp-tiles">
                    {sec.items.map(({ icon: Icon, label, sub }) => (
                      <li key={label} data-reveal className={Icon ? '' : 'plain'}>
                        {Icon && <span className="ico"><Icon aria-hidden="true" /></span>}
                        <strong>{label}</strong>
                        {sub && <small>{sub}</small>}
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            );
          case 'groups':
            return (
              <section key={key} className="section">
                <div className="wrap">
                  <Head n={num} title={sec.title} subtitle={sec.subtitle} />
                  <div className="gp-groups">
                    {sec.items.map(({ icon: Icon, title, items }) => (
                      <article key={title} className="card" data-reveal>
                        {Icon && <span className="ico"><Icon aria-hidden="true" /></span>}
                        <h3>{title}</h3>
                        <ul className="svc-tags">{items.map((t) => <li key={t}>{t}</li>)}</ul>
                      </article>
                    ))}
                  </div>
                </div>
              </section>
            );
          case 'cards':
            return (
              <section key={key} className="section">
                <div className="wrap">
                  <Head n={num} title={sec.title} subtitle={sec.subtitle} />
                  <div className="svc-grid">
                    {sec.items.map(({ icon: Icon, title, description }, i) => (
                      <article key={title} className="card svc skill" data-reveal style={{ ['--i' as string]: i }}>
                        {Icon && <span className="ico"><Icon aria-hidden="true" /></span>}
                        <h3>{title}</h3>
                        <p>{description}</p>
                      </article>
                    ))}
                  </div>
                </div>
              </section>
            );
          default:
            return (
              <section key={key} className="section svc-why">
                <div className="wrap">
                  <Head n={num} title={sec.title} subtitle={sec.subtitle} />
                  <ol className="why-list">
                    {sec.items.map((w, i) => (
                      <li key={w.title} data-reveal>
                        <span className="why-n">{pad(i + 1)}</span>
                        <h3>{w.title}</h3>
                        <p>{w.description}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              </section>
            );
        }
      })}

      <section className="cta" aria-labelledby="gp-cta">
        <div className="cta-in">
          <span className="cimg"><Image src="/images/lr/cranes.webp" alt="" fill sizes="100vw" data-parallax /></span>
          <div>
            <h2 id="gp-cta" data-split>{cta.title}</h2>
            <p>{cta.text}</p>
            <div className="actions">
              <Btn href="/contact" variant="accent">{cta.primaryLabel}</Btn>
              <Btn href="/digital-engineering" variant="light">Back to Engineering Services</Btn>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
