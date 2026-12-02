"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Label } from "./Btn";
import { submitEnquiry } from "@/lib/lr/enquiry";

const SERVICES = [
  "Web & Application Development",
  "AI Services",
  "Cybersecurity",
  "Digital Marketing & SEO",
  "Infrastructure & Engineering Services",
  "Resource Staffing",
  "General Inquiry",
];

type Errors = Partial<Record<"name" | "email" | "message", string>>;

export default function ContactForm({ formName = "Contact form" }: { formName?: string }) {
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const [note, setNote] = useState("");

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const fd = new FormData(form);
    if (fd.get("_honey")) return;
    const v = (k: string) => String(fd.get(k) || "").trim();
    const next: Errors = {};
    if (!v("name")) next.name = "This field is required.";
    if (!v("email")) next.email = "This field is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email"))) next.email = "Enter a valid email address.";
    if (!v("message")) next.message = "This field is required.";
    setErrors(next);
    if (Object.keys(next).length) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus();
      return;
    }
    setState("sending");
    setNote("");
    const ok = await submitEnquiry({ name: v("name"), email: v("email"), phone: v("phone"), company: v("company"), message: v("message"), service: v("service"), formName });
    if (ok) {
      setState("ok");
      setNote("Thank you. Your message has been sent and we will be in touch shortly.");
      form.reset();
      (window as unknown as { dataLayer?: Record<string, unknown>[] }).dataLayer?.push({ event: "generate_lead", form_name: formName });
    } else {
      setState("err");
      setNote("We could not send that just now. Please email sales@thelotusroots.co.uk or call +44 7833 818001.");
    }
  }

  const bad = (k: keyof Errors) => (errors[k] ? " bad" : "");
  return (
    <form className="card" id="form" noValidate onSubmit={onSubmit} data-reveal>
      <h3>Send Us a Message</h3>
      <div className={`field${bad("name")}`}>
        <label htmlFor="f-name">Full Name *</label>
        <input id="f-name" name="name" autoComplete="name" required aria-invalid={!!errors.name} aria-describedby="e-name" />
        <span className="err" id="e-name">{errors.name}</span>
      </div>
      <div className={`field${bad("email")}`}>
        <label htmlFor="f-email">Email Address *</label>
        <input id="f-email" name="email" type="email" autoComplete="email" required aria-invalid={!!errors.email} aria-describedby="e-email" />
        <span className="err" id="e-email">{errors.email}</span>
      </div>
      <div className="field">
        <label htmlFor="f-company">Company Name</label>
        <input id="f-company" name="company" autoComplete="organization" />
      </div>
      <div className="field">
        <label htmlFor="f-phone">Phone Number</label>
        <input id="f-phone" name="phone" type="tel" autoComplete="tel" />
      </div>
      <div className="field full">
        <label htmlFor="f-service">Service Interest</label>
        <div className="select">
          <select id="f-service" name="service" defaultValue="">
            <option value="">Select a service</option>
            {SERVICES.map((s) => <option key={s}>{s}</option>)}
          </select>
          <ChevronDown aria-hidden="true" />
        </div>
      </div>
      <div className={`field full${bad("message")}`}>
        <label htmlFor="f-msg">Message *</label>
        <textarea id="f-msg" name="message" required aria-invalid={!!errors.message} aria-describedby="e-msg" />
        <span className="err" id="e-msg">{errors.message}</span>
      </div>
      <div className="hp" aria-hidden="true"><label>Leave empty<input name="_honey" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="full">
        <button className="btn accent" type="submit" disabled={state === "sending"}>
          <Label>{state === "sending" ? "Sending..." : "Send Message"}</Label>
        </button>
      </div>
      <p className={`note full${state === "ok" ? " ok" : ""}`} role="status" aria-live="polite">{note}</p>
    </form>
  );
}
