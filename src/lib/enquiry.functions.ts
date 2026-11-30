import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { enquirySchema, type EnquiryInput } from "./enquiry";

const esc = (v: string) =>
  v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Sends the enquiry to the OGTIP inbox using Resend (https://resend.com). */
async function sendEmail(d: EnquiryInput): Promise<boolean> {
  const apiKey = process.env["RESEND_API_KEY"];
  if (!apiKey) {
    console.error("Enquiry email not sent: RESEND_API_KEY is not set");
    return false;
  }
  const to = process.env["ENQUIRY_TO"] || "info@ogtip.org";
  const from = process.env["ENQUIRY_FROM"] || "OGTIP Website <onboarding@resend.dev>";
  const rows: [string, string][] = [
    ["Name", `${d.first_name} ${d.last_name}`],
    ["Phone / WhatsApp", d.phone],
    ["Email", d.email],
    ["Organization", d.organization || "-"],
    ["Area of interest", d.interest],
    ["Message", d.message || "-"],
  ];
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html =
    `<h2 style="margin:0 0 12px">New website enquiry</h2>` +
    `<table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">` +
    rows
      .map(([k, v]) => `<tr><td style="font-weight:bold;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="white-space:pre-wrap">${esc(v)}</td></tr>`)
      .join("") +
    `</table>`;
  const subject = `New enquiry: ${d.interest} - ${d.first_name} ${d.last_name}`.replace(/[\r\n]+/g, " ");
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], reply_to: d.email, subject, text, html }),
    });
    if (!res.ok) {
      console.error("Enquiry email failed", res.status, await res.text());
      return false;
    }
    return true;
  } catch (err) {
    console.error("Enquiry email failed", err);
    return false;
  }
}

/** Optional: also keeps a copy in the Supabase "enquiries" table when it is configured. */
async function saveCopy(d: EnquiryInput): Promise<boolean> {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) return false;
  const client = createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization");
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
  const { error } = await client.from("enquiries").insert({
    first_name: d.first_name, last_name: d.last_name, phone: d.phone, email: d.email,
    interest: d.interest, organization: d.organization || null, message: d.message || null,
    source_page: "website",
  });
  if (error) console.error("Enquiry could not be saved", error.code);
  return !error;
}

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator(enquirySchema)
  .handler(async ({ data }) => {
    const [emailed, saved] = await Promise.all([sendEmail(data), saveCopy(data)]);
    // Success if the team received it by email or it was stored in the database.
    return { success: emailed || saved };
  });
