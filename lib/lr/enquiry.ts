// Shared enquiry submit for the public forms: the server saves the lead and sends the email
// (/api/enquiry); the formsubmit.co email is only a fallback when the server could not mail it.
// Same flow as the service-page popup (components/bmx/LeadPopup.tsx).

const TO = "sales@thelotusroots.co.uk";

export type Enquiry = {
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
  service: string;
  formName: string;
};

export async function submitEnquiry(e: Enquiry): Promise<boolean> {
  const pageUrl = `${window.location.origin}${window.location.pathname}`;
  const title = e.service || document.title;
  const server = await fetch("/api/enquiry", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: e.name, email: e.email, phone: e.phone, company: e.company, message: e.message,
      form_name: e.formName, page_title: title, page_url: pageUrl, referrer: document.referrer,
    }),
  })
    .then(async (r) => (r.ok ? ((await r.json()) as { ok: boolean; mailed: boolean }) : { ok: false, mailed: false }))
    .catch(() => ({ ok: false, mailed: false }));

  const mailed = server.mailed
    ? true
    : await fetch(`https://formsubmit.co/ajax/${TO}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          "Full Name": e.name, "Email Address": e.email, "Company Name": e.company, "Phone Number": e.phone,
          Service: e.service, Message: e.message, "Page URL": pageUrl,
          _subject: `New enquiry: ${title} - The Lotus Roots`, _template: "table", _captcha: "false",
        }),
      }).then(async (r) => r.ok && ["true", true].includes((await r.json()).success)).catch(() => false);

  return mailed || server.ok;
}
