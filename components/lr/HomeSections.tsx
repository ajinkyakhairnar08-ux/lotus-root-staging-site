import Image from "next/image";
import Link from "next/link";
import { Box, Building2, CalendarCheck, Check, Cpu, FileText, Globe2, Leaf, MapPin, MessageCircle, Phone, Plus } from "lucide-react";
import Btn from "./Btn";

const IMG = "/images/lr";

const SLIDES = [
  { img: "cranes", pos: "70% 50%", eyebrow: "Design-tech for construction and infrastructure", h: "h1", title: ["AI-Powered BIM & Digital Engineering Solutions", "for the UK AEC Industry"], lead: "We build smart software and engineering tools for the construction and infrastructure industry. Our AI-driven automation and custom applications help you work faster and grow your business." },
  { img: "site", pos: "62% 50%", eyebrow: "BIM services and Digital Twin", h: "h2", title: ["Advanced Engineering", "Capabilities"], lead: "Get more from your construction and infrastructure projects. We offer BIM Services, Digital Twin technology, and expert consultation to help you plan, build, and manage every stage of your project." },
  { img: "team", pos: "68% 50%", eyebrow: "Web, mobile and marketing", h: "h2", title: ["Scale Your Business", "Digitally"], lead: "Grow your business with modern digital solutions. We build responsive web and mobile apps, drive traffic through SEO, and boost your online presence with data-driven marketing strategies." },
] as const;

export function HomeHero() {
  return (
    <section className="hero" aria-roledescription="carousel" aria-label="Highlights" data-home-hero>
      <div className="stage">
        <div className="slides" aria-hidden="true">
          {SLIDES.map((s, i) => (
            <div className="slide-bg" key={s.img}>
              <Image src={`${IMG}/${s.img}.webp`} alt="" fill sizes="100vw" priority={i === 0} style={{ objectPosition: s.pos }} />
            </div>
          ))}
        </div>
        <div className="hero-body">
          <div className="copy">
            {SLIDES.map((s) => {
              const H = s.h;
              return (
                <div className="slide-copy" key={s.img}>
                  <span className="eyebrow">{s.eyebrow}</span>
                  <H className="title">{s.title[0]} <em>{s.title[1]}</em></H>
                  <p className="lead">{s.lead}</p>
                </div>
              );
            })}
          </div>
          <div className="actions">
            <Btn href="#contact" data-service="General Inquiry">Request a Demo</Btn>
            <Btn href="/projects" variant="light">View Our Work</Btn>
          </div>
          <div className="dots">
            {SLIDES.map((s, i) => (
              <button type="button" key={s.img} aria-label={`Show slide ${i + 1}`} aria-current={i === 0}><span><i /></span></button>
            ))}
          </div>
        </div>
        <Link className="feature glass" href="/projects">
          <span className="eyebrow">Reference work</span>
          <span className="pic"><Image src={`${IMG}/towers.webp`} alt="Glass office towers seen from street level" fill sizes="300px" /></span>
          <strong>Modern Office Complex, London</strong>
        </Link>
      </div>
    </section>
  );
}

const TILES = [
  { Icon: CalendarCheck, label: "Schedule a Call", href: "#contact", service: "General Inquiry" },
  { Icon: FileText, label: "Work Samples", href: "mailto:sales@thelotusroots.co.uk?subject=Request%20for%20work%20samples" },
  { Icon: Phone, label: "Call Us", href: "tel:+442038703808" },
  { Icon: MessageCircle, label: "WhatsApp", href: "https://wa.me/447833818001", ext: true },
];

export function Strip() {
  return (
    <section className="strip" aria-labelledby="strip-title">
      <div className="wrap strip-card" style={{ maxWidth: "none", paddingInline: "var(--gap)" }}>
        <h2 id="strip-title" data-reveal>Discover how we can support your next project</h2>
        <div className="quick">
          {TILES.map(({ Icon, label, href, service, ext }) => (
            <a className="tile" data-reveal key={label} href={href} {...(service ? { "data-service": service } : {})} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              <span className="ico"><Icon aria-hidden="true" /></span>
              <span>{label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section className="section about" id="about">
      <div className="wrap">
        <div className="head center">
          <span className="eyebrow">About us</span>
          <h2 className="statement" data-scrub>Bridging innovation, efficiency, and precision to support smarter project delivery.</h2>
        </div>
        <div className="bento">
          <article className="card who" data-reveal>
            <h3>Who We Are</h3>
            <p>Lotus Roots Technologies is a multidisciplinary design-tech firm specializing in Building Information Modeling (BIM), CAD engineering, and sustainability consulting. With offices in London and India, we bridge innovation, efficiency, and precision to support smarter project delivery.</p>
          </article>
          <figure className="card photo" data-reveal>
            <span className="pimg"><Image src={`${IMG}/site.webp`} alt="Engineers working on reinforcement at a construction site" fill sizes="(max-width:760px) 100vw, 34vw" data-parallax /></span>
            <figcaption className="badge glass"><strong>Global Presence</strong><small>London and India</small></figcaption>
          </figure>
          <article className="card stat" data-reveal>
            <div>
              <div className="big"><span data-lr-count="50">50</span><i>+</i></div>
              <p>Trusted by 50+ AEC companies across UK, UAE, and India</p>
            </div>
            <ul className="checks">
              {["BIM and CAD engineering", "Sustainability consulting", "Digital visualization"].map((t) => (
                <li key={t}><Check aria-hidden="true" />{t}</li>
              ))}
            </ul>
          </article>
          <article className="card mission" data-reveal>
            <h3>Our Mission</h3>
            <p>To empower construction and design teams with technology-driven workflows that minimize errors, optimize resources, and support sustainable growth.</p>
          </article>
          <article className="card approach" data-reveal>
            <h3>&quot;Design-to-Market&quot; Approach</h3>
            <p>Integrating BIM, sustainability, and visualization from concept to completion for maximum ROI.</p>
          </article>
          <article className="card presence" data-reveal>
            <h3>Our Offices</h3>
            <div className="office"><span className="ico"><Building2 aria-hidden="true" /></span><p><strong>London Office</strong>European operations &amp; client services</p></div>
            <div className="office"><span className="ico"><Globe2 aria-hidden="true" /></span><p><strong>India Office</strong>Technical delivery &amp; innovation hub</p></div>
          </article>
          <div className="card certs" data-reveal>
            <h3>Certifications &amp; Partnerships</h3>
            <ul><li>Autodesk</li><li>Zoho</li><li>LEED</li></ul>
          </div>
        </div>
      </div>
    </section>
  );
}

const SERVICES = [
  { id: "s-technology", name: "Technology Development", text: "Custom digital tools, AI solutions, and platforms that solve real-world AEC challenges.", service: "AI Services", href: "/technology-development", chips: ["Custom Platform Development", "AI Development for Efficiency Intelligence", "Interactive Dashboards & Data Visualization", "Workflow Automation & Data Handling", "Secure Cloud Deployment & Hosting Support"] },
  { id: "s-engineering", name: "Digital Engineering", text: "Modular, scalable digital engineering solutions across the full project lifecycle.", service: "Infrastructure & Engineering Services", href: "/digital-engineering", chips: ["End-to-End BIM Services", "GeoBIM Solutions", "Digital Twin & Industry 4.0 Integration", "Engineering Consulting & Project Management", "Sustainability Solutions"] },
  { id: "s-business", name: "Digital Business", text: "Build compelling digital identities and accelerate growth through design and technology.", service: "Digital Marketing & SEO", href: "/digital-business", chips: ["Digital Branding & Identity", "Web & Platform Experience Design", "Digital Marketing & Campaign Strategy", "Sales Enablement & Lead Generation", "Content Strategy & Development"] },
  { id: "s-security", name: "Digital Security", text: "Resilient, compliant, and protected digital transformation across all platforms.", service: "Cybersecurity", href: "/digital-security", chips: ["Security Infrastructure Management", "Transformation Security", "Security Governance, Risk & Compliance", "Security Monitoring & Response", "System Integration & Program Governance"] },
  { id: "s-talent", name: "Talent & Capability Building", text: "Flexible skilled teams and upskilling programs for global delivery and innovation.", service: "Resource Staffing", href: "/talent-capability-building", chips: ["Onsite/Offshore Staffing Models", "BIM/VDC Training & Certification", "Managed Services & Long-Term Augmentation", "Capability Building Workshops", "Knowledge Transfer & Process Documentation"] },
];

export function Services() {
  return (
    <section className="section" id="services" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="head">
          <div><span className="eyebrow">What we do</span><h2 data-split>Comprehensive AEC Solutions</h2></div>
          <p data-reveal>From cutting-edge technology implementation to strategic consulting, we provide end-to-end solutions that drive success in the AEC industry.</p>
        </div>
        <div className="acc" data-reveal data-acc>
          {SERVICES.map((s, i) => (
            <div className={`item${i === 0 ? " open" : ""}`} id={s.id} key={s.id}>
              <h3>
                <button type="button" aria-expanded={i === 0} aria-controls={`p${i + 1}`}>
                  <span className="num">0{i + 1}</span>{s.name}<span className="toggle"><Plus aria-hidden="true" /></span>
                </button>
              </h3>
              <div className="panel" id={`p${i + 1}`}>
                <div>
                  <div className="panel-in">
                    <div>
                      <p>{s.text}</p>
                      <div className="actions" style={{ marginTop: 0 }}>
                        <Btn href="#contact" data-service={s.service}>Start a project</Btn>
                        <Btn href={s.href} variant="light">Explore service</Btn>
                      </div>
                    </div>
                    <ul className="chips">{s.chips.map((c) => <li key={c}>{c}</li>)}</ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Expertise() {
  const items = [
    { Icon: Cpu, t: "AI driven Solutions", p: "Intelligent automation and AI-powered solutions for construction & infra project optimization." },
    { Icon: Leaf, t: "Sustainability Consulting", p: "Energy modeling, ESG alignment, and green-building compliance that reduce operational costs." },
    { Icon: Box, t: "Digital Visualization & Branding", p: "Photorealistic renders, walkthroughs, and interactive visuals that help market projects effectively." },
  ];
  return (
    <section className="section" style={{ paddingTop: 0 }} aria-labelledby="expertise-title">
      <div className="wrap">
        <div className="head center"><span className="eyebrow">Where we help most</span><h2 id="expertise-title" data-split>Our Expertise</h2></div>
        <div className="trio">
          {items.map(({ Icon, t, p }) => (
            <article className="card skill" data-reveal key={t}>
              <span className="ico"><Icon aria-hidden="true" /></span>
              <div><h3>{t}</h3><p>{p}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Results() {
  return (
    <section className="section sheet" aria-labelledby="results-title">
      <div className="wrap">
        <div className="head center"><span className="eyebrow">Key results</span><h2 id="results-title" data-split>Helping our partners achieve</h2></div>
        <div className="figures">
          <div className="fig" data-reveal><strong>15&ndash;<span data-lr-count="25">25</span><i>%</i></strong><p>cost savings per project</p></div>
          <div className="fig" data-reveal><strong><span data-lr-count="40">40</span><i>%</i></strong><p>reduction in coordination errors</p></div>
          <div className="fig" data-reveal><strong>Faster</strong><p>process approvals and execution</p></div>
        </div>
      </div>
    </section>
  );
}

const CLIENTS = [
  { k: "c1", alt: "Dassault Aviation", w: 800, h: 563 },
  { k: "c2", alt: "Planedge", w: 199, h: 199 },
  { k: "c3", alt: "Hosmac", w: 272, h: 284 },
  { k: "c4", alt: "Architects United", w: 199, h: 199 },
  { k: "c5", alt: "Dar", w: 299, h: 190 },
  { k: "c6", alt: "Larsen & Toubro", w: 1197, h: 626, fill: true },
];

export function Clients() {
  const list = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined}>
      {[0, 1].flatMap((r) =>
        CLIENTS.map((c) => (
          <li key={`${r}-${c.k}`} className={c.fill ? "fill" : undefined}>
            <Image src={`${IMG}/${c.k}.webp`} alt={hidden || r ? "" : c.alt} width={c.w} height={c.h} sizes="250px" />
          </li>
        )),
      )}
    </ul>
  );
  return (
    <section className="section" aria-labelledby="clients-title">
      <div className="wrap">
        <div className="head center">
          <span className="eyebrow">Our partners</span>
          <h2 id="clients-title" data-split>Client Showcase &amp; Reference Work</h2>
          <p data-reveal>Proudly partnered with leading developers and design firms across the UK, UAE, and India.</p>
        </div>
      </div>
      <div className="logos marquee" data-reveal>
        <div className="track">{list(false)}{list(true)}</div>
      </div>
    </section>
  );
}

const PROJECTS = [
  { t: "Modern Office Complex", where: "London, UK", p: "BIM coordination and sustainability consulting", img: "towers", alt: "Glass office towers seen from street level" },
  { t: "Residential Development", where: "Dubai, UAE", p: "Complete digital visualization and MEP design", img: "resi", alt: "Multi-storey residential building with balconies" },
  { t: "Industrial Facility", where: "Mumbai, India", p: "Structural modeling and clash detection", img: "cranes", alt: "Tower cranes beside buildings under construction" },
];

export function Work() {
  return (
    <section className="section" id="work" style={{ paddingTop: 0 }} aria-labelledby="work-title">
      <div className="wrap">
        <div className="head">
          <div><span className="eyebrow">Reference work</span><h2 id="work-title" data-split>Projects across three countries</h2></div>
          <Btn href="mailto:sales@thelotusroots.co.uk?subject=Request%20for%20work%20samples">Request Work Samples</Btn>
        </div>
        <div className="stack">
          {PROJECTS.map((p, i) => (
            <article className="project" style={{ ["--i" as string]: i }} key={p.t}>
              <div className="project-in">
                <div className="project-text">
                  <div><h3>{p.t}</h3><span className="where"><MapPin aria-hidden="true" />{p.where}</span></div>
                  <p>{p.p}</p>
                </div>
                <div className="shot"><Image src={`${IMG}/${p.img}.webp`} alt={p.alt} fill sizes="(max-width:760px) 100vw, 66vw" /></div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  { t: "Discovery & Strategy", sub: "Understanding Your Vision", p: "We dive deep into your business requirements, challenges, and goals to create a comprehensive transformation roadmap.", l: ["Business requirement analysis", "Current system assessment", "Stakeholder consultation", "Strategic roadmap development"] },
  { t: "Solution Design", sub: "Comprehensive Planning", p: "Our experts design integrated solutions that address all aspects of your AEC transformation needs.", l: ["Architecture & system design", "Technology stack selection", "Integration planning", "Risk assessment & mitigation"] },
  { t: "Implementation", sub: "Full Delivery Excellence", p: "We handle every aspect of implementation, from development to deployment, ensuring seamless integration.", l: ["End-to-end development", "System integration", "Testing & quality assurance", "Deployment & go-live support"] },
  { t: "Support & Growth", sub: "Ongoing Partnership", p: "Our relationship continues beyond delivery with ongoing support, optimization, and strategic guidance.", l: ["Continuous monitoring", "Performance optimization", "Feature enhancements", "Strategic consulting"] },
];

export function Journey() {
  return (
    <section className="section" id="journey" style={{ paddingTop: 0 }} aria-labelledby="journey-title">
      <div className="wrap journey-grid">
        <div className="aside">
          <span className="eyebrow">How we work</span>
          <h2 id="journey-title" data-split>Your Complete Transformation Journey</h2>
          <p data-reveal>From initial consultation to ongoing success, we handle every aspect of your AEC transformation.</p>
          <div className="steps-nav" aria-hidden="true">
            <span className="rail"><i /></span>
            <ul>{STEPS.map((s, i) => <li key={s.t} className={i === 0 ? "on" : undefined}>{s.t}</li>)}</ul>
          </div>
        </div>
        <ol className="steps">
          {STEPS.map((s, i) => (
            <li className={`card step${i === 0 ? " on" : ""}`} data-reveal key={s.t}>
              <div className="n">0{i + 1}</div>
              <h3>{s.t}</h3>
              <div className="sub">{s.sub}</div>
              <p>{s.p}</p>
              <ul className="checks">{s.l.map((x) => <li key={x}><Check aria-hidden="true" />{x}</li>)}</ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <div className="cta-in">
        <span className="cimg"><Image src={`${IMG}/towers.webp`} alt="" fill sizes="100vw" data-parallax /></span>
        <div>
          <h2 id="cta-title" data-split>Ready to Transform Your AEC Business?</h2>
          <p data-reveal>Let&apos;s discuss how our comprehensive solutions can drive innovation and growth for your organization.</p>
          <div className="actions" data-reveal><Btn href="#contact" variant="accent" data-service="General Inquiry">Start Your Transformation</Btn></div>
        </div>
      </div>
    </section>
  );
}
