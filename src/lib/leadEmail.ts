import { site } from "@/config/site";
import { LINK_DAYS } from "./r2";

export type LeadEmail = {
  title: string;
  reference: string;
  sections: { heading: string; rows: [label: string, value: string | undefined][] }[];
  file?: { name: string; link: string | null };
};

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const filled = (rows: LeadEmail["sections"][number]["rows"]) => rows.filter((r): r is [string, string] => Boolean(r[1]));

/** Admin notification: inline styles and tables so it renders in every mail client. */
export function leadEmail({ title, reference, sections, file }: LeadEmail) {
  const text = [
    `${title} (ref ${reference})`,
    ...sections.flatMap((s) => ["", s.heading.toUpperCase(), ...filled(s.rows).map(([k, v]) => `${k}: ${v}`)]),
    ...(file ? ["", `Document: ${file.name} (attached)`, ...(file.link ? [`Download (${LINK_DAYS} days): ${file.link}`] : [])] : []),
  ].join("\n");

  const block = sections
    .map((s) => `
    <tr><td style="padding:22px 28px 0">
      <p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#066a87">${esc(s.heading)}</p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${filled(s.rows)
        .map(([k, v]) => `<tr>
        <td width="36%" valign="top" style="padding:9px 8px 9px 0;border-bottom:1px solid #e2eef0;font-size:13px;color:#5b7079">${esc(k)}</td>
        <td valign="top" style="padding:9px 0;border-bottom:1px solid #e2eef0;font-size:14px;font-weight:600;color:#0f2e38;word-break:break-word">${esc(v).replace(/\n/g, "<br>")}</td></tr>`)
        .join("")}</table>
    </td></tr>`)
    .join("");

  const doc = file
    ? `<tr><td style="padding:22px 28px 0"><div style="background:#eef7f8;border-radius:12px;padding:16px">
      <p style="margin:0;font-size:14px;font-weight:700;color:#0f2e38">Document attached: ${esc(file.name)}</p>
      ${file.link ? `<p style="margin:12px 0 0"><a href="${esc(file.link)}" style="display:inline-block;background:#066a87;color:#ffffff;text-decoration:none;font-size:13px;font-weight:700;padding:10px 20px;border-radius:999px">Download document</a></p><p style="margin:8px 0 0;font-size:12px;color:#5b7079">Link expires in ${LINK_DAYS} days.</p>` : ""}
    </div></td></tr>`
    : "";

  const html = `<!doctype html><html><body style="margin:0;background:#f0f6f7;font-family:'Plus Jakarta Sans',Arial,sans-serif">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px 12px">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:16px;overflow:hidden">
      <tr><td style="background:#054a5e;padding:24px 28px;color:#ffffff">
        <p style="margin:0;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#cde9ec">${esc(site.brand.name)}</p>
        <h1 style="margin:6px 0 0;font-size:22px">${esc(title)}</h1>
        <p style="margin:6px 0 0;font-size:12px;color:#cde9ec">Reference ${esc(reference)}</p>
      </td></tr>${block}${doc}
      <tr><td style="padding:22px 28px 26px;font-size:12px;color:#5b7079">Reply to this email to answer the person directly. This message contains personal and health information, so please do not forward it unnecessarily.</td></tr>
    </table>
  </td></tr></table></body></html>`;

  return { text, html };
}
