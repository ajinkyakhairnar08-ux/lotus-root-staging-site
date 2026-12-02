import Link from 'next/link';
import Image from 'next/image';
import Year from '@/components/lr/Year';
import { Linkedin, Instagram } from 'lucide-react';

const SERVICES = [
  ['Technology Development', '/technology-development'],
  ['Digital Engineering', '/digital-engineering'],
  ['Digital Business', '/digital-business'],
  ['Digital Security', '/digital-security'],
  ['Talent & Capability Building', '/talent-capability-building'],
];
const QUICK = [
  ['Who we are', '/#about'],
  ['What we do', '/#services'],
  ['Our work', '/projects'],
  ['Blog', '/blog'],
  ['Contact', '/contact'],
];
const LOCAL = [
  ['Manchester SEO', '/seo-services-manchester'],
  ['Liverpool SEO', '/seo-services-liverpool'],
  ['Glasgow SEO', '/seo-services-glasgow'],
  ['London CAD Services', '/cad-services-london'],
  ['BIM Services Guide', '/why-bim-services-revolutionizing-modern-construction'],
];

export default function Footer() {
  return (
    <footer className="site">
      <div className="wrap foot">
        <div>
          <Link className="brand" href="/" aria-label="Lotus Roots Technologies, home">
            <Image src="/images/lr/mark.png" alt="" width={30} height={37} />
            <span><b>Lotus Roots</b><small>Technologies</small></span>
          </Link>
          <p>Empowering the AEC industry with innovative technology solutions across the UK.</p>
          <div className="social">
            <a href="https://www.linkedin.com/company/lotus-roots-technologies" target="_blank" rel="noopener noreferrer" aria-label="Lotus Roots Technologies on LinkedIn"><Linkedin className="lc" aria-hidden="true" /></a>
            <a href="https://www.instagram.com/thelotusroots_official" target="_blank" rel="noopener noreferrer" aria-label="Lotus Roots Technologies on Instagram"><Instagram className="lc" aria-hidden="true" /></a>
          </div>
        </div>
        <div><h4>Our Services</h4><ul>{SERVICES.map(([n, h]) => <li key={h}><Link href={h}>{n}</Link></li>)}</ul></div>
        <div><h4>Quick Links</h4><ul>{QUICK.map(([n, h]) => <li key={h}><Link href={h}>{n}</Link></li>)}</ul></div>
        <div><h4>SEO &amp; Local Services</h4><ul>{LOCAL.map(([n, h]) => <li key={h}><Link href={h}>{n}</Link></li>)}</ul></div>
      </div>
      <div className="wordmark" aria-hidden="true" data-wordmark>Lotus Roots</div>
      <div className="wrap">
        <div className="legal">
          <span>&copy; <Year /> Lotus Roots Technologies. All rights reserved.</span>
          <span>UK-Based | Global Reach</span>
        </div>
      </div>
    </footer>
  );
}
