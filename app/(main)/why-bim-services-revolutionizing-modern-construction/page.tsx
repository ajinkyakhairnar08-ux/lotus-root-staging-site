import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/lr/PageHero";
import Btn from "@/components/lr/Btn";
import { Box, GitMerge, Users, Calculator, ShieldCheck, Layers, RefreshCw, Leaf, Cloud, Cpu, BarChart3 } from "lucide-react";

export const metadata: Metadata = {
  title:
    "Why BIM Services Are Revolutionizing Construction",
  description:
    "Discover how Building Information Modeling services are transforming construction with intelligent 3D models, clash detection, and data-driven workflows. Lotus Roots delivers expert BIM support.",
  keywords: [
    "building information modeling services",
    "BIM services",
    "BIM in construction",
    "clash detection",
    "3D modeling",
    "digital engineering",
  ],
  alternates: {
    canonical:
      "https://www.thelotusroots.co.uk/why-bim-services-revolutionizing-modern-construction",
  },
};

// ─── Structured Data ─────────────────────────────────────────────────────────

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "Why Building Information Modeling Services Are Revolutionizing Modern Construction",
  description:
    "Discover how Building Information Modeling services are transforming construction with intelligent 3D models, clash detection, and data-driven workflows.",
  author: {
    "@type": "Organization",
    name: "Lotus Roots Technologies",
    url: "https://www.thelotusroots.co.uk",
  },
  publisher: {
    "@type": "Organization",
    name: "Lotus Roots Technologies",
    logo: {
      "@type": "ImageObject",
      url: "https://www.thelotusroots.co.uk/LRT-logo.webp",
    },
  },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id":
      "https://www.thelotusroots.co.uk/why-bim-services-revolutionizing-modern-construction",
  },
  keywords: [
    "building information modeling services",
    "BIM services",
    "BIM in construction",
    "clash detection",
    "3D modeling",
  ],
};

// ─── Page ─────────────────────────────────────────────────────────────────────

const KEY = "building information modeling services";

const TOC = [
  ["what", "What BIM services are"],
  ["risk", "Accuracy and risk"],
  ["collab", "Collaboration"],
  ["smart", "Sustainable design"],
  ["lotus", "Lotus Roots"],
  ["future", "The future"],
] as const;

export default function BIMServicesRevolution() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHero
        eyebrow="BIM and digital construction"
        title="Why Building Information Modeling Services Are Revolutionizing Modern Construction"
        highlight="Revolutionizing Modern Construction"
        crumb="BIM services guide"
        image="towers"
        lead={
          <>
            The construction and architecture industry is rapidly evolving with digital technologies that improve efficiency,
            accuracy, and collaboration. Among them, <strong>{KEY}</strong> have emerged as a game-changer for architects,
            engineers, contractors, and developers.
          </>
        }
        actions={[
          { label: "Get a Free BIM Consultation", href: "mailto:sales@thelotusroots.co.uk" },
          { label: "Talk to an Expert", href: "/contact", variant: "light" },
        ]}
      />

      {/* In this guide */}
      <nav className="gd-toc" aria-label="In this guide">
        <span>In this guide</span>
        <ul>
          {TOC.map(([id, label]) => (
            <li key={id}><a href={`#${id}`}>{label}</a></li>
          ))}
        </ul>
      </nav>

      {/* 01 definition + capability tiles */}
      <section className="section" id="what">
        <div className="wrap">
          <div className="gd-intro">
            <div>
              <span className="eyebrow">01</span>
              <h2 data-split>What Are Building Information Modeling Services?</h2>
            </div>
            <div className="art-copy">
              <p data-reveal>
                As projects become more complex and timelines tighter, the need for coordinated and data-driven workflows has never been
                greater. Building Information Modeling (BIM) is a digital process that creates detailed 3D models embedded with essential
                project data. Unlike traditional 2D drafting, BIM provides a comprehensive representation of a building&apos;s physical and
                functional characteristics.
              </p>
            </div>
          </div>
          <p className="gd-kicker" data-reveal>
            Professional <strong>{KEY}</strong> allow teams to:
          </p>
          <ul className="gd-caps">
            {[
              [Box, "Develop intelligent 3D models with real-time data integration"],
              [GitMerge, "Detect clashes between structural, mechanical, and electrical systems"],
              [Users, "Improve collaboration among multidisciplinary teams"],
              [Calculator, "Enhance cost estimation and scheduling accuracy"],
              [ShieldCheck, "Support regulatory compliance and documentation"],
            ].map(([Icon, t]) => {
              const I = Icon as typeof Box;
              return (
                <li key={t as string} data-reveal>
                  <span className="ico"><I aria-hidden="true" /></span>
                  <p>{t as string}</p>
                </li>
              );
            })}
            <li className="gd-caps__note" data-reveal>
              <p>
                By centralizing information into a single model, BIM ensures that every stakeholder works from the same updated dataset,
                reducing confusion and errors.
              </p>
            </li>
          </ul>
        </div>
      </section>

      {/* 02 challenge vs approach */}
      <section className="sheet" id="risk">
        <div className="wrap section">
          <div className="head center">
            <span className="eyebrow">02</span>
            <h2 data-split>Enhancing Accuracy and Reducing Construction Risks</h2>
          </div>
          <div className="gd-versus">
            <article className="gd-vs gd-vs--a" data-reveal>
              <h3>The challenge</h3>
              <p>
                One of the biggest challenges in construction is managing coordination between different disciplines. Misalignment between
                architectural, structural, and MEP systems often leads to costly rework and project delays.
              </p>
            </article>
            <article className="gd-vs gd-vs--b" data-reveal>
              <h3>The BIM approach</h3>
              <p>
                With advanced BIM workflows, potential conflicts are identified during the design stage rather than on-site. This proactive
                approach significantly reduces risks and ensures smoother execution.
              </p>
              <p>
                By leveraging <strong>{KEY}</strong>, businesses can minimize material waste, optimize resource allocation, and improve
                overall project efficiency. The result is better cost control and faster project delivery.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 03 collaboration */}
      <section className="section" id="collab">
        <div className="wrap gd-collab">
          <div className="gd-collab__lead">
            <span className="eyebrow">03</span>
            <h2 data-split>Improving Collaboration and Communication</h2>
            <p data-reveal>
              Construction projects involve multiple stakeholders working simultaneously. Traditional methods often lead to fragmented
              communication and inconsistent documentation.
            </p>
          </div>
          <div className="gd-collab__cards">
            <article className="card" data-reveal>
              <span className="ico"><Layers aria-hidden="true" /></span>
              <h3>One shared environment</h3>
              <p>
                BIM introduces a collaborative digital environment where architects, engineers, contractors, and clients can access and
                update project data in real time. This transparency enhances decision-making and keeps everyone aligned with project
                objectives.
              </p>
            </article>
            <article className="card" data-reveal>
              <span className="ico"><RefreshCw aria-hidden="true" /></span>
              <h3>Changes that carry through</h3>
              <p>
                Digital collaboration also makes it easier to manage design changes. Updates made to the model are automatically
                reflected across all documentation, reducing manual adjustments and errors.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 04 sustainable design: photo with floating note */}
      <section className="section" id="smart">
        <div className="wrap gd-smart">
          <div className="gd-smart__photo" data-reveal>
            <Image src="/images/lr/site.webp" alt="Engineers coordinating reinforcement on a construction site" fill sizes="(max-width:1023px) 100vw, 46vw" data-parallax />
            <p className="gd-smart__float">
              By adopting BIM, businesses not only improve operational efficiency but also contribute to long-term environmental
              responsibility.
            </p>
          </div>
          <div className="art-copy">
            <span className="eyebrow">04</span>
            <h2 data-split>Supporting Sustainable and Smart Design</h2>
            <p data-reveal>
              Sustainability has become a central focus in modern construction. BIM technology enables designers to analyze building
              performance, optimize energy efficiency, and reduce environmental impact before construction begins.
            </p>
            <p data-reveal>
              Through intelligent modeling, teams can evaluate materials, test different design scenarios, and implement eco-friendly
              strategies efficiently. These capabilities make <strong>{KEY}</strong> essential for projects aiming to meet sustainability
              goals and regulatory standards.
            </p>
            <ul className="fx-chips" data-reveal>
              <li>Analyze building performance</li>
              <li>Optimize energy efficiency</li>
              <li>Reduce environmental impact</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 05 Lotus Roots */}
      <section className="art-dark-wrap" id="lotus">
        <div className="art-dark">
          <div className="wrap">
            <div className="gd-lotus">
              <div>
                <span className="eyebrow">05</span>
                <h2 data-split>Lotus Roots: Delivering Precision Through BIM</h2>
              </div>
              <div className="art-copy">
                <p data-reveal>
                  <strong>Lotus Roots</strong> is a trusted provider of advanced design and digital engineering solutions in the UK,
                  specializing in high-quality BIM support tailored to the unique needs of each project.
                </p>
                <p data-reveal>
                  With a strong understanding of industry standards and modern construction requirements, every BIM model is accurate,
                  coordinated, and aligned with client objectives. Technical expertise combined with a client-focused mindset enables
                  seamless integration into project workflows.
                </p>
              </div>
            </div>
            <p className="art-label gd-lotus__label" data-reveal>Key strengths of Lotus Roots include:</p>
            <ol className="gd-strengths">
              {[
                "Experienced BIM professionals",
                "Detailed and coordinated 3D modeling",
                "Efficient clash detection and resolution",
                "Compliance with UK building regulations",
                "Timely and cost-effective project delivery",
              ].map((t, i) => (
                <li key={t} data-reveal>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <p>{t}</p>
                </li>
              ))}
            </ol>
            <p className="gd-lotus__end" data-reveal>
              By utilizing innovative digital methodologies, Lotus Roots helps clients improve project clarity and achieve better
              construction outcomes.
            </p>
          </div>
        </div>
      </section>

      {/* 06 future */}
      <section className="section" id="future">
        <div className="wrap">
          <div className="head">
            <div>
              <span className="eyebrow">06</span>
              <h2 data-split>The Future of Construction with BIM</h2>
            </div>
            <p data-reveal>
              The construction industry is moving toward greater digital integration, and BIM is at the forefront of this transformation.
            </p>
          </div>
          <div className="gd-future">
            <div className="gd-future__tech" data-reveal>
              {[[Cloud, "Cloud collaboration"], [Cpu, "Automation"], [BarChart3, "Data analytics"]].map(([Icon, t]) => {
                const I = Icon as typeof Cloud;
                return <span key={t as string}><I aria-hidden="true" />{t as string}</span>;
              })}
            </div>
            <p data-reveal>
              As technologies like cloud collaboration, automation, and data analytics continue to evolve, BIM will play an even more
              critical role in project management and lifecycle planning.
            </p>
            <p data-reveal>
              Companies investing in professional <strong>{KEY}</strong> gain a competitive advantage by improving efficiency, reducing
              risks, and enhancing overall project quality. Digital transformation is no longer optional: it is essential for staying
              ahead in a competitive market.
            </p>
          </div>
        </div>
      </section>

      {/* Conclusion / CTA */}
      <section className="cta" aria-labelledby="bim-cta">
        <div className="cta-in">
          <span className="cimg"><Image src="/images/lr/cranes.webp" alt="" fill sizes="100vw" data-parallax /></span>
          <div>
            <h2 id="bim-cta" data-split>Conclusion</h2>
            <p>
              Modern construction demands precision, collaboration, and innovation. With expertise in reliable BIM solutions, Lotus Roots
              supports architects, engineers, and developers in executing projects with confidence and accuracy. Embracing BIM today means
              building smarter, faster, and more sustainably for the future.
            </p>
            <div className="actions">
              <Btn href="mailto:sales@thelotusroots.co.uk" variant="accent">Email Us Today</Btn>
              <Btn href="/contact" variant="light">Contact Us</Btn>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
