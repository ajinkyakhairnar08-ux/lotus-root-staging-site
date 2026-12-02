"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function TopBtn() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => {
      const y = window.scrollY;
      const nearEnd = y + window.innerHeight > document.documentElement.scrollHeight - 260;
      setShow(y > window.innerHeight && !nearEnd);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <button type="button" className={`icon-btn glass top-btn${show ? " show" : ""}`} aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
      <ArrowUp className="lc" aria-hidden="true" />
    </button>
  );
}
