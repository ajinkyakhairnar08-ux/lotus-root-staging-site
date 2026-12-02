'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { MessageCircle, Menu, X } from 'lucide-react';
import Btn from '@/components/lr/Btn';

export const SERVICES = [
  { href: '/technology-development', name: 'Technology Development', sub: 'AI solutions, custom platforms, automation' },
  { href: '/digital-engineering', name: 'Digital Engineering', sub: 'BIM, digital twin, design automation' },
  { href: '/digital-business', name: 'Digital Business', sub: 'Marketing, web development, branding' },
  { href: '/digital-security', name: 'Digital Security', sub: 'Infrastructure, risk, compliance' },
  { href: '/talent-capability-building', name: 'Talent & Capability Building', sub: 'Staffing, training, managed services' },
];

const NAV = [
  { key: 'about', label: 'Who we are', href: '/#about' },
  { key: 'services', label: 'What we do', href: '/#services', drop: true },
  { key: 'journey', label: 'Process', href: '/#journey' },
  { key: 'work', label: 'Our work', href: '/projects' },
  { key: 'products', label: 'Products', href: '/product/fenestraone' },
];

const Header = () => {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [spy, setSpy] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const pill = useRef<HTMLElement>(null);
  const links = useRef<Record<string, HTMLAnchorElement | null>>({});

  const isHome = pathname === '/';
  const onServicePage = !isHome && !pathname.startsWith('/projects') && !pathname.startsWith('/product') && !pathname.startsWith('/contact') && !pathname.startsWith('/blog') && !pathname.startsWith('/admin');
  const active = isHome
    ? spy
    : pathname.startsWith('/projects') ? 'work'
    : pathname.startsWith('/product') ? 'products'
    : onServicePage ? 'services'
    : null;

  useEffect(() => {
    const on = () => {
      setScrolled(window.scrollY > 30);
      if (!isHome) return;
      const mid = window.innerHeight * 0.45;
      let found: string | null = null;
      for (const k of ['about', 'services', 'journey']) {
        const el = document.getElementById(k);
        if (el && el.getBoundingClientRect().top < mid) found = k;
      }
      setSpy(found);
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, [isHome, pathname]);

  const movePill = useCallback(() => {
    const p = pill.current;
    if (!p) return;
    const a = active ? links.current[active] : null;
    if (!a) { p.style.opacity = '0'; return; }
    p.style.opacity = '1';
    const nav = navRef.current;
    const left = nav ? a.getBoundingClientRect().left - nav.getBoundingClientRect().left : a.offsetLeft;
    p.style.width = `${a.offsetWidth}px`;
    p.style.transform = `translateX(${left}px)`;
  }, [active]);

  useLayoutEffect(() => { movePill(); }, [movePill]);
  useEffect(() => {
    window.addEventListener('resize', movePill);
    document.fonts?.ready.then(movePill);
    return () => window.removeEventListener('resize', movePill);
  }, [movePill]);

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const click = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (!t.closest('#menu') && !t.closest('.menu-btn')) setOpen(false);
    };
    document.addEventListener('keydown', key);
    document.addEventListener('click', click);
    return () => { document.removeEventListener('keydown', key); document.removeEventListener('click', click); };
  }, [open]);

  return (
    <>
      <header className={`bar${scrolled ? ' scrolled' : ''}`}>
        <Link className="brand glass" href="/" aria-label="Lotus Roots Technologies, home">
          <Image src="/images/lr/mark.png" alt="" width={30} height={37} priority />
          <span><b>Lotus Roots</b><small>Technologies</small></span>
        </Link>
        <nav className="nav glass" aria-label="Main" ref={navRef}>
          <i aria-hidden="true" ref={pill as React.RefObject<HTMLElement>} />
          {NAV.map((n) =>
            n.drop ? (
              <div className="has-drop" key={n.key}>
                <Link href={n.href} ref={(el) => { links.current[n.key] = el; }} className={active === n.key ? 'on' : ''} aria-haspopup="true">{n.label}</Link>
                <div className="drop" role="menu">
                  {SERVICES.map((s) => (
                    <Link key={s.href} href={s.href} role="menuitem"><strong>{s.name}</strong><span>{s.sub}</span></Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link key={n.key} href={n.href} ref={(el) => { links.current[n.key] = el; }} className={active === n.key ? 'on' : ''} aria-current={active === n.key ? 'location' : undefined}>{n.label}</Link>
            ),
          )}
        </nav>
        <div className="bar-end">
          <a className="icon-btn glass" href="https://wa.me/447833818001" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"><MessageCircle className="lc" aria-hidden="true" /></a>
          <Btn href="/contact">Contact us</Btn>
          <button className="icon-btn glass menu-btn" type="button" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((v) => !v)}>
            {open ? <X className="lc" aria-hidden="true" /> : <Menu className="lc" aria-hidden="true" />}
          </button>
        </div>
      </header>
      <nav className={`menu glass${open ? ' open' : ''}`} id="menu" aria-label="Mobile">
        <Link href="/#about">Who we are</Link>
        <Link href="/#services">What we do</Link>
        {SERVICES.map((s) => <Link key={s.href} className="sub" href={s.href}>{s.name}</Link>)}
        <Link href="/#journey">Process</Link>
        <Link href="/projects">Our work</Link>
        <Link href="/product/fenestraone">Products</Link>
        <Link href="/contact">Contact us</Link>
      </nav>
    </>
  );
};

export default Header;
