import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The page you are looking for could not be found.',
};

// Sits outside the (main) layout, so it carries its own light theme (same tokens as app/lr.css).
export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6" style={{ background: '#f2f4fa', color: '#131316' }}>
      <div className="text-center max-w-lg">
        <p className="font-semibold tracking-widest text-sm uppercase mb-4" style={{ color: '#d92b54' }}>Error 404</p>
        <h1 className="text-5xl md:text-6xl font-semibold mb-5" style={{ letterSpacing: '-0.025em' }}>Page not found</h1>
        <p className="mb-10 text-lg" style={{ color: '#575a67' }}>
          Sorry, we couldn&apos;t find the page you&apos;re looking for. It might have been moved or doesn&apos;t exist.
        </p>
        <div className="flex gap-3 justify-center flex-wrap">
          <Link href="/" className="px-7 py-3.5 rounded-[10px] font-medium text-white transition-transform hover:-translate-y-0.5" style={{ background: '#131316' }}>
            Go home
          </Link>
          <Link href="/contact" className="px-7 py-3.5 rounded-[10px] font-medium bg-white transition-transform hover:-translate-y-0.5" style={{ boxShadow: 'inset 0 0 0 1px rgba(19,19,24,.1)' }}>
            Contact us
          </Link>
        </div>
      </div>
    </div>
  );
}
