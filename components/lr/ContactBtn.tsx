"use client";

import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { openLeadPopup } from "@/lib/lead-popup";
import { Label } from "./Btn";

/** "Contact us": opens the popup enquiry form on service pages, otherwise goes to /contact. */
export default function ContactBtn({ children = "Contact us", className = "btn", plain, onDone }: { children?: ReactNode; className?: string; plain?: boolean; onDone?: () => void }) {
  const router = useRouter();
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        onDone?.();
        if (!openLeadPopup()) router.push("/contact");
      }}
    >
      {plain ? children : <Label>{children}</Label>}
    </button>
  );
}
