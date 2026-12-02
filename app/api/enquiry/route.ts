import { randomUUID } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { count, exec, isMissingColumnError } from "@/lib/db";
import { mailConfigured, sendLeadMail } from "@/lib/mail";

// Website form submissions. Each lead is (1) stored in the "leads" table (Admin -> Leads) and
// (2) emailed through our own SMTP account (lib/mail.ts: To sales@, hidden Bcc). The two are
// independent: one failing never blocks the other. Response: { ok, mailed }.
//   ok     = saved to the database OR emailed
//   mailed = the server sent the email (false when SMTP is not configured: the form then falls back
//            to its own email service)

const clip = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  if (body._honey) return NextResponse.json({ ok: true, mailed: true }); // bot trap field

  const name = clip(body.name, 150);
  const email = clip(body.email, 190);
  const phone = clip(body.phone, 40);
  const company = clip(body.company, 190);
  if (!name || (!email && !phone)) return NextResponse.json({ ok: false, error: "Missing details." }, { status: 400 });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "";
  const lead = {
    id: randomUUID(),
    at: new Date(),
    form: clip(body.form_name, 100) || "Website enquiry",
    message: clip(body.message, 2000),
    title: clip(body.page_title, 200),
    url: clip(body.page_url, 500),
    referrer: clip(body.referrer, 500),
    device: (request.headers.get("user-agent") ?? "").slice(0, 255),
    ip: ip.slice(0, 64),
  };

  // Flood guard: max 10 submissions per IP per hour (skipped if the database is unreachable).
  try {
    if (ip && (await count("SELECT COUNT(*) AS n FROM leads WHERE ip = ? AND created_at >= ?", [ip, new Date(Date.now() - 3_600_000)])) >= 10) {
      return NextResponse.json({ ok: false, error: "Too many requests." }, { status: 429 });
    }
  } catch (err) {
    console.error("[api/enquiry] flood check", err);
  }

  const saveLead = async (): Promise<boolean> => {
    try {
      try {
        await exec(
          `INSERT INTO leads (id, created_at, form_name, name, email, phone, company, message, page_title, page_url, referrer, device, ip)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [lead.id, lead.at, lead.form, name, email, phone, company, lead.message, lead.title, lead.url, lead.referrer, lead.device, lead.ip],
        );
      } catch (err) {
        if (!isMissingColumnError(err)) throw err;
        // Database not migrated yet (database/migrate-leads-company.sql): keep the company inside the message.
        const message = `${company ? `Company: ${company}\n` : ""}${lead.message}`.slice(0, 2000);
        await exec(
          `INSERT INTO leads (id, created_at, form_name, name, email, phone, message, page_title, page_url, referrer, device, ip)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [lead.id, lead.at, lead.form, name, email, phone, message, lead.title, lead.url, lead.referrer, lead.device, lead.ip],
        );
      }
      return true;
    } catch (err) {
      console.error("[api/enquiry] save", err);
      return false;
    }
  };

  const [saved, mailed] = await Promise.all([
    saveLead(),
    mailConfigured()
      ? sendLeadMail({ name, email, company, phone, message: lead.message, service: lead.title || lead.form, pageUrl: lead.url, submittedAt: lead.at })
      : Promise.resolve(false),
  ]);

  if (!saved && !mailed) return NextResponse.json({ ok: false, mailed: false }, { status: 503 });
  return NextResponse.json({ ok: true, mailed });
}
