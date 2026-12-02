"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { X } from "@phosphor-icons/react";

// One popup enquiry form shared by every service page. Any link to /contact inside the page opens it
// (BmxClient dispatches "bmx:lead-open"). The service/page the visitor was on is attached
// automatically: it is saved with the lead (Admin > Leads: "Service / page") and written into the
// notification email as a table row.

const TO = "sales@thelotusroots.co.uk";
declare global { interface Window { dataLayer?: Record<string, unknown>[] } }

type Props = { service: string; slug: string };

export default function LeadPopup({ service, slug }: Props) {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const [msg, setMsg] = useState("");
  const dialog = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setOpen(false);
    lastFocus.current?.focus();
  }, []);

  useEffect(() => {
    const onOpen = () => {
      lastFocus.current = document.activeElement as HTMLElement | null;
      setState("idle");
      setMsg("");
      setOpen(true);
    };
    window.addEventListener("bmx:lead-open", onOpen);
    return () => window.removeEventListener("bmx:lead-open", onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const first = dialog.current?.querySelector<HTMLElement>("input, textarea, button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab" && dialog.current) {
        const f = Array.from(dialog.current.querySelectorAll<HTMLElement>("button, input, textarea, a[href]")).filter((x) => !x.hasAttribute("disabled"));
        if (!f.length) return;
        const a = f[0], z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; document.removeEventListener("keydown", onKey); };
  }, [open, close]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    if (fd.get("_honey")) return; // bot trap
    const name = String(fd.get("name") || "").trim();
    const email = String(fd.get("email") || "").trim();
    const phone = String(fd.get("phone") || "").trim();
    const company = String(fd.get("company") || "").trim();
    const message = String(fd.get("message") || "").trim();
    if (!name) { setState("err"); setMsg("Please enter your full name."); return; }
    if (!email && !phone) { setState("err"); setMsg("Please give us an email address or a phone number."); return; }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setState("err"); setMsg("That email address does not look right."); return; }

    setState("sending");
    setMsg("");
    const pageUrl = `${window.location.origin}/${slug}`;

    // 1) the server saves the lead and emails it (To sales@, hidden Bcc) when SMTP is configured
    const server = await fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, phone, company, message, form_name: "Service page popup", page_title: service, page_url: pageUrl, referrer: document.referrer }),
    })
      .then(async (r) => (r.ok ? ((await r.json()) as { ok: boolean; mailed: boolean }) : { ok: false, mailed: false }))
      .catch(() => ({ ok: false, mailed: false }));

    // 2) fallback email (table) only when the server could not send it
    const mailOk = server.mailed
      ? true
      : await fetch(`https://formsubmit.co/ajax/${TO}`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            "Full Name": name, "Email Address": email, "Company Name": company, "Phone Number": phone, Message: message,
            "Service / page": service, "Page URL": pageUrl,
            _subject: `New enquiry: ${service} - The Lotus Roots`, _template: "table", _captcha: "false",
          }),
        }).then(async (r) => r.ok && ["true", true].includes((await r.json()).success)).catch(() => false);
    const copyOk = server.ok;
    if (mailOk || copyOk) {
      setState("ok");
      setMsg("Thank you. Your enquiry has been sent and we will be in touch shortly.");
      form.reset();
      window.dataLayer?.push({ event: "generate_lead", form_name: "service_page_popup", page_slug: slug, service });
      setTimeout(() => setOpen(false), 3200);
    } else {
      setState("err");
      setMsg(`We could not send that just now. Please email ${TO} or call +44 7833 818001.`);
    }
  }

  if (!open) return null;
  return (
    <div className="bmx-pop" data-lenis-prevent role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div className="bmx-pop__card" role="dialog" aria-modal="true" aria-labelledby="pop-h" ref={dialog}>
        <button type="button" className="bmx-pop__x" onClick={close} aria-label="Close enquiry form"><X weight="bold" aria-hidden="true" /></button>
        <h2 id="pop-h">Get in touch</h2>
        <p className="bmx-pop__for">Enquiry about <b>{service}</b></p>
        <form onSubmit={onSubmit} noValidate>
          <div className="bmx-pop__grid">
            <label>Full Name *<input name="name" autoComplete="name" required /></label>
            <label>Email Address<input name="email" type="email" autoComplete="email" /></label>
            <label>Company Name<input name="company" autoComplete="organization" /></label>
            <label>Phone Number<input name="phone" type="tel" autoComplete="tel" /></label>
            <label className="bmx-pop__full">Message<textarea name="message" rows={4} /></label>
            <div className="bmx-hp" aria-hidden="true"><label>Leave empty<input name="_honey" tabIndex={-1} autoComplete="off" /></label></div>
          </div>
          <button className="bmx-btn bmx-btn--primary bmx-pop__submit" type="submit" disabled={state === "sending"}>
            {state === "sending" ? "Sending..." : "Send Enquiry"}
          </button>
          <div aria-live="polite">{msg && <p className={`bmx-pop__msg bmx-pop__msg--${state === "ok" ? "ok" : "err"}`}>{msg}</p>}</div>
        </form>
      </div>
    </div>
  );
}
