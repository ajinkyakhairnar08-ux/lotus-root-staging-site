import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "" | "light" | "accent";
  size?: "" | "sm";
  className?: string;
  external?: boolean;
  [k: `data-${string}`]: string | undefined;
};

/** Text-only button: the label rolls up on hover and an accent fill sweeps in. No arrow glyphs. */
export function Label({ children }: { children: ReactNode }) {
  return (
    <span className="lbl">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  );
}

export default function Btn({ href, children, variant = "", size = "", className = "", external, ...rest }: Props) {
  const cls = `btn${variant ? ` ${variant}` : ""}${size ? ` ${size}` : ""}${className ? ` ${className}` : ""}`;
  const ext = external ?? /^(https?:|mailto:|tel:)/.test(href);
  const extra = href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return ext ? (
    <a className={cls} href={href} {...extra} {...rest}><Label>{children}</Label></a>
  ) : (
    <Link className={cls} href={href} {...rest}><Label>{children}</Label></Link>
  );
}
