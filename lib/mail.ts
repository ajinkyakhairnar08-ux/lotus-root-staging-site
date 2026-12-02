import "server-only";
import nodemailer from "nodemailer";

// Lead notification email, sent from the server through your own mail account (SMTP) so that the
// recipient list is exact: To = sales@, hidden Bcc = the second address. (FormSubmit cannot BCC.)
//
// Environment variables (set them in Vercel, never in code):
//   SMTP_HOST, SMTP_PORT (465 = SSL, 587 = STARTTLS), SMTP_USER, SMTP_PASS
//   MAIL_FROM        optional, e.g. "The Lotus Roots <sales@thelotusroots.co.uk>" (defaults to SMTP_USER)
//   LEAD_MAIL_TO     optional, default sales@thelotusroots.co.uk
//   LEAD_MAIL_BCC    optional, default gaurav.b@brainminetech.com (comma separated for several)

export type LeadMail = {
  name: string; email: string; company: string; phone: string; message: string;
  service: string; pageUrl: string; submittedAt: Date;
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const mailConfigured = () => Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);

export function buildLeadMessage(lead: LeadMail) {
  const to = process.env.LEAD_MAIL_TO || "sales@thelotusroots.co.uk";
  const bcc = process.env.LEAD_MAIL_BCC || "gaurav.b@brainminetech.com";
  const rows: [string, string][] = [
    ["Full Name", lead.name], ["Email Address", lead.email], ["Company Name", lead.company], ["Phone Number", lead.phone],
    ["Message", lead.message], ["Service / page", lead.service], ["Page URL", lead.pageUrl],
    ["Received", lead.submittedAt.toLocaleString("en-GB", { timeZone: "Europe/London", dateStyle: "medium", timeStyle: "short" }) + " (UK)"],
  ];
  const html =
    `<table cellpadding="10" cellspacing="0" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px;border:1px solid #ddd">` +
    rows.map(([k, v]) => `<tr><th align="left" style="background:#f4f5f7;border:1px solid #ddd;white-space:nowrap">${esc(k)}</th><td style="border:1px solid #ddd">${esc(v || "-").replace(/\n/g, "<br>")}</td></tr>`).join("") +
    `</table>`;
  const text = rows.map(([k, v]) => `${k}: ${v || "-"}`).join("\n");
  return {
    from: process.env.MAIL_FROM || process.env.SMTP_USER,
    to,
    bcc,
    replyTo: lead.email || undefined,
    subject: `New enquiry: ${lead.service} - The Lotus Roots`,
    text,
    html,
  };
}

/** Sends the lead email. Never throws: returns false when mail is not configured or sending fails. */
export async function sendLeadMail(lead: LeadMail): Promise<boolean> {
  if (!mailConfigured()) return false;
  try {
    const port = Number(process.env.SMTP_PORT) || 465;
    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
    await transport.sendMail(buildLeadMessage(lead));
    return true;
  } catch (err) {
    console.error("[lead mail]", (err as Error)?.message);
    return false;
  }
}
