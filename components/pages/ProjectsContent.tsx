'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { projects, projectSlug } from '@/data/projectsData';
import PageHero from '@/components/lr/PageHero';
import Btn from '@/components/lr/Btn';

const STEP = 12;

export default function ProjectsContent() {
  const [visible, setVisible] = useState(STEP);

  // load the next batch as the reader nears the end of the grid
  useEffect(() => {
    const onScroll = () => {
      if (globalThis.innerHeight + globalThis.scrollY >= document.body.offsetHeight - 1000) {
        setVisible((v) => (v < projects.length ? Math.min(v + STEP, projects.length) : v));
      }
    };
    globalThis.addEventListener('scroll', onScroll, { passive: true });
    return () => globalThis.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Our Projects"
        highlight="Projects"
        image="cranes"
        lead={`Browse our work: real solutions built for clients across many industries, delivered by our global team. ${projects.length} projects and counting.`}
        actions={[{ label: 'Start a Project', href: '/contact' }, { label: 'Our Services', href: '/bim-services', variant: 'light' }]}
      />

      <section className="section">
        <div className="wrap">
          <div className="head">
            <div>
              <span className="eyebrow">Selected work</span>
              <h2 data-split>Built for clients across the UK, UAE, Saudi Arabia and India</h2>
            </div>
            <p data-reveal>Data centres, hospitals, commercial buildings and infrastructure, modelled and coordinated to the level of detail each programme needs.</p>
          </div>

          <div className="proj-grid">
            {projects.slice(0, visible).map((p, i) => (
              <Link href={`/projects/${projectSlug(p)}`} className="proj" key={p.id}>
                <div className="proj-img">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(max-width: 760px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    loading={i < 6 ? 'eager' : 'lazy'}
                    quality={75}
                  />
                  <span className={`proj-status${p.status === 'Completed' ? '' : ' live'}`}>{p.status}</span>
                </div>
                <div className="proj-body">
                  <h3>{p.title}</h3>
                  <p className="proj-meta">{[p.city, p.sqft && (/sq|km/i.test(p.sqft) ? p.sqft : `${p.sqft} sq ft`)].filter(Boolean).join('  ·  ')}</p>
                </div>
              </Link>
            ))}
          </div>

          {visible < projects.length && (
            <div className="proj-more">
              <button type="button" className="btn light" onClick={() => setVisible((v) => Math.min(v + STEP, projects.length))}>
                <span className="lbl"><span>Load more projects</span><span aria-hidden="true">Load more projects</span></span>
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="cta" aria-labelledby="proj-cta">
        <div className="cta-in">
          <span className="cimg"><Image src="/images/lr/towers.webp" alt="" fill sizes="100vw" data-parallax /></span>
          <div>
            <h2 id="proj-cta" data-split>Ready to Start Your Project?</h2>
            <p>Tell us about your idea. We will show you how our skills and tools can bring it to life.</p>
            <div className="actions"><Btn href="/contact" variant="accent">Get in touch</Btn></div>
          </div>
        </div>
      </section>
    </>
  );
}
