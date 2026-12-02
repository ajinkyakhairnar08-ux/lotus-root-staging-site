import { Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "./ContactForm";

/** Contact block (details + form). Used on the home page (#contact) and on /contact. */
export default function ContactBlock({ id = "contact", title = "Let's Build Something Extraordinary", eyebrow = "Contact", h = "h2" }: { id?: string; title?: string; eyebrow?: string; h?: "h1" | "h2" }) {
  const H = h;
  return (
    <section className="section" id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <div className="head center">
          <span className="eyebrow">{eyebrow}</span>
          <H id={`${id}-title`} data-split style={h === "h1" ? { fontSize: "clamp(2rem,4.6vw,3.9rem)" } : undefined}>{title}</H>
          <p data-reveal>Ready to transform your AEC business? Get in touch with our experts and discover how we can help you achieve your goals.</p>
        </div>
        <div className="contact-grid">
          <div className="info">
            <div className="card" data-reveal>
              <h3>Get In Touch</h3>
              <p>We&apos;re here to help you navigate the digital transformation of your AEC business. Reach out to discuss your project requirements and discover our tailored solutions.</p>
              <p>Proudly serving the UK AEC industry.</p>
            </div>
            <a className="row" data-reveal href="mailto:sales@thelotusroots.co.uk">
              <span className="ico"><Mail aria-hidden="true" /></span>
              <span><small>Email Us</small><strong>sales@thelotusroots.co.uk</strong><span>Get in touch for business inquiries</span></span>
            </a>
            <a className="row" data-reveal href="tel:+442038703808">
              <span className="ico"><Phone aria-hidden="true" /></span>
              <span><small>Call Us</small><strong>+44 2038703808</strong><span>Direct line for immediate assistance</span></span>
            </a>
            <div className="row" data-reveal>
              <span className="ico"><MapPin aria-hidden="true" /></span>
              <span><small>Location</small><strong>United Kingdom</strong><span>Serving AEC clients nationwide</span></span>
            </div>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
