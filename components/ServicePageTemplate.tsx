import { Suspense } from 'react';
import Link from 'next/link';
import LatestPosts from '@/components/blog/LatestPosts';
import Image from 'next/image';
import type { LucideIcon } from 'lucide-react';
import Btn from '@/components/lr/Btn';

/**
 * Template for the service pages that are written as data (Digital Business, Digital Security,
 * Technology Development, ...). It renders with the Lotus Roots design system (app/lr.css):
 * shared hero, then a different layout for each section. The colour props the content files
 * still pass (gradients, pattern colours) are accepted but ignored: every page uses the one theme.
 */
interface Stat { value: string; label: string; icon: LucideIcon; color: string }
interface Content { type: string; title: string; description: string; readTime: string; category: string; image: string }
interface Service { id?: string; title: string; description: string; icon: LucideIcon; features: string[]; route?: string | null }
interface WhyChooseItem { icon: LucideIcon; title: string; description: string }
interface CornerIcon { icon: LucideIcon; color: string; borderColor: string; position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'; delay: string }

interface ServicePageProps {
  heroTitle: string;
  heroHighlight: string;
  heroDescription: string;
  heroPatternId: string;
  heroPatternColor: string;
  heroGradientFrom: string;
  heroGradientTo: string;
  heroIcon: LucideIcon;
  heroCornerIcons?: CornerIcon[];
  heroTagline?: string;
  heroCTAText?: string;
  heroSecondaryCTAText?: string;
  stats: Stat[];
  statsSectionTitle?: string;
  statsSectionSubtitle?: string;
  trendingContent: Content[];
  trendingSectionTitle?: string;
  trendingSectionSubtitle?: string;
  services: Service[];
  servicesSectionTitle?: string;
  servicesSectionSubtitle?: string;
  whyChooseUs: WhyChooseItem[];
  whyChooseSectionTitle?: string;
  whyChooseSectionSubtitle?: string;
  ctaTitle?: string;
  ctaDescription?: string;
  ctaButtonText?: string;
  ctaBorderColor?: string;
}

const IMG = '/images/lr';
const HEROES = ['towers', 'cranes', 'site', 'resi', 'team'] as const;
const pad = (n: number) => String(n).padStart(2, '0');

/** Same page id always gets the same photo, so each page keeps its own image. */
function heroFor(id: string) {
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return HEROES[h % HEROES.length];
}

/** "3.5x" -> ["3.5", "x"], "68%" -> ["68", "%"] */
function splitValue(v: string): [string, string] {
  const m = /^([\d.,]+)(.*)$/.exec(v.trim());
  return m ? [m[1], m[2]] : [v, ''];
}

export default function ServicePageTemplate({
  heroTitle,
  heroHighlight,
  heroDescription,
  heroPatternId,
  heroTagline,
  heroCTAText = 'Start Your Project',
  heroSecondaryCTAText = 'View Portfolio',
  stats,
  statsSectionTitle = 'Impact and Results',
  statsSectionSubtitle = 'How we deliver measurable outcomes',
  trendingContent,
  trendingSectionTitle = "What's Trending",
  trendingSectionSubtitle = 'Latest insights and developments',
  services,
  servicesSectionTitle = 'Our Services',
  servicesSectionSubtitle = 'Comprehensive solutions tailored to your needs',
  whyChooseUs,
  whyChooseSectionTitle = 'Why Choose Lotus Roots?',
  whyChooseSectionSubtitle = 'Partner with experts who understand your industry',
  ctaTitle = 'Ready to Get Started?',
  ctaDescription = "Let's discuss how we can help transform your business with our expertise.",
  ctaButtonText = 'Contact Us Today',
}: ServicePageProps) {
  const hero = heroFor(heroPatternId);
  const [before, ...rest] = heroTitle.split(heroHighlight);
  const after = rest.join(heroHighlight);
  const lead = stats[0];
  const [leadNum, leadSuf] = lead ? splitValue(lead.value) : ['', ''];

  return (
    <>
      {/* Hero: identical to every other page */}
      <section className="hero page">
        <div className="stage">
          <div className="slides" aria-hidden="true">
            <div className="slide-bg"><Image src={`${IMG}/${hero}.webp`} alt="" fill priority sizes="100vw" /></div>
          </div>
          <div className="hero-body">
            <div className="copy">
              <nav className="crumb" aria-label="breadcrumb">
                <Link href="/">Home</Link><span className="sep">/</span><span className="now">{heroHighlight}</span>
              </nav>
              {heroTagline && <span className="eyebrow">{heroTagline}</span>}
              <h1 className="title">{before}<em>{heroHighlight}</em>{after}</h1>
              <p className="lead">{heroDescription}</p>
              <div className="actions">
                <Btn href="/contact">{heroCTAText || 'Start Your Project'}</Btn>
                <Btn href="/projects" variant="light">{heroSecondaryCTAText}</Btn>
              </div>
            </div>
            {lead && (
              <div className="feature glass metric" data-reveal>
                <p className="fig">{leadNum}<i>{leadSuf}</i></p>
                <p>{lead.label}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 01 Services: card grid */}
      <section className="section">
        <div className="wrap">
          <div className="head">
            <div>
              <span className="eyebrow">01</span>
              <h2 data-split>{servicesSectionTitle}</h2>
            </div>
            <p data-reveal>{servicesSectionSubtitle}</p>
          </div>
          <div className="svc-grid">
            {services.map((s, i) => {
              const Icon = s.icon;
              const inner = (
                <>
                  <span className="ico"><Icon aria-hidden="true" /></span>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                  <ul>{s.features.map((f) => <li key={f}>{f}</li>)}</ul>
                </>
              );
              return s.route ? (
                <Link key={s.id || s.title} href={s.route} className="card svc skill" data-reveal style={{ ['--i' as string]: i }}>{inner}</Link>
              ) : (
                <article key={s.id || s.title} className="card svc skill" data-reveal style={{ ['--i' as string]: i }}>{inner}</article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 02 Stats: large figures on a white sheet */}
      <section className="sheet svc-sheet">
        <div className="wrap section">
          <div className="head center">
            <span className="eyebrow">02</span>
            <h2 data-split>{statsSectionTitle}</h2>
            <p data-reveal>{statsSectionSubtitle}</p>
          </div>
          <div className="figures" style={{ gridTemplateColumns: `repeat(${Math.min(stats.length, 3)}, 1fr)` }}>
            {stats.map((s) => {
              const [n, suf] = splitValue(s.value);
              return (
                <div className="fig" key={s.label} data-reveal>
                  <strong><span data-lr-count={n.replace(/,/g, '')}>{n}</span><i>{suf}</i></strong>
                  <p>{s.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 03 Latest three blog posts */}
      <Suspense fallback={null}>
        <LatestPosts />
      </Suspense>

      {/* 04 Why Lotus Roots: numbered columns */}
      <section className="section svc-why">
        <div className="wrap">
          <div className="head">
            <div>
              <span className="eyebrow">04</span>
              <h2 data-split>{whyChooseSectionTitle}</h2>
            </div>
            <p data-reveal>{whyChooseSectionSubtitle}</p>
          </div>
          <ol className="why-list">
            {whyChooseUs.map((w, i) => (
              <li key={w.title} data-reveal>
                <span className="why-n">{pad(i + 1)}</span>
                <h3>{w.title}</h3>
                <p>{w.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="cta" aria-labelledby="svc-cta">
        <div className="cta-in">
          <span className="cimg"><Image src={`${IMG}/${HEROES[(HEROES.indexOf(hero) + 2) % HEROES.length]}.webp`} alt="" fill sizes="100vw" data-parallax /></span>
          <div>
            <h2 id="svc-cta" data-split>{ctaTitle}</h2>
            <p>{ctaDescription}</p>
            <div className="actions">
              <Btn href="/contact" variant="accent">{ctaButtonText}</Btn>
              <Btn href="/projects" variant="light">{heroSecondaryCTAText}</Btn>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
