import Link from "next/link";

// Renders text containing [[anchor|/path]] inline links (the format used in lib/bim-pages.ts).
export default function Inline({ text }: { text: string }) {
  const parts = text.split(/(\[\[[^\]]+?\|[^\]]+?\]\])/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = /^\[\[([^\]]+?)\|([^\]]+?)\]\]$/.exec(part);
        if (!m) return <span key={i}>{part}</span>;
        const [, label, href] = m;
        return /^https?:/.test(href) ? (
          <a key={i} href={href} className="bmx-link">{label}</a>
        ) : (
          <Link key={i} href={href} className="bmx-link">{label}</Link>
        );
      })}
    </>
  );
}
