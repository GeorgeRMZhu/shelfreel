import "server-only";

import { Resend } from "resend";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Sends signer confirmation + optional founder notification via Resend.
 * No-ops when RESEND_API_KEY is unset. Failures are thrown to the caller
 * (waitlist handler catches and logs so signup still succeeds).
 */
export async function sendWaitlistEmails(opts: {
  signerEmail: string;
  position: number;
  vertical: string | null;
  platforms: string[];
}): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return;
  }

  const from =
    process.env.RESEND_FROM_EMAIL?.trim() ??
    "ShelfReel <onboarding@resend.dev>";
  const notifyTo = process.env.WAITLIST_NOTIFY_EMAIL?.trim();
  const site =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ??
    process.env.NEXT_PUBLIC_APP_URL?.trim() ??
    "https://shelfreel.com";

  const resend = new Resend(apiKey);
  const safeEmail = escapeHtml(opts.signerEmail);
  const verticalLine = opts.vertical
    ? `<p><strong>Vertical:</strong> ${escapeHtml(opts.vertical)}</p>`
    : "";
  const platformsLine = `<p><strong>Platforms:</strong> ${escapeHtml(opts.platforms.join(", "))}</p>`;

  await resend.emails.send({
    from,
    to: opts.signerEmail,
    subject: `You're #${opts.position} on the ShelfReel waitlist`,
    html: `
      <p>Thanks for joining — you're <strong>#${opts.position}</strong> on the list.</p>
      <p>We'll email you when the beta opens. If you want to bump your spot, reply and tell us which platform is costing you the most time right now.</p>
      <p style="margin-top:24px;color:#666;font-size:14px;"><a href="${escapeHtml(site)}">${escapeHtml(site)}</a></p>
    `.trim(),
    text: `Thanks for joining ShelfReel. You're #${opts.position} on the waitlist. We'll email you when the beta opens.\n\n${site}`,
  });

  if (notifyTo) {
    await resend.emails.send({
      from,
      to: notifyTo,
      subject: `[ShelfReel waitlist] ${opts.signerEmail}`,
      html: `
        <p>New waitlist signup.</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Position:</strong> ${opts.position}</p>
        ${verticalLine}
        ${platformsLine}
        <p style="margin-top:16px;"><a href="${escapeHtml(site)}">Open site</a></p>
      `.trim(),
      text: `Waitlist: ${opts.signerEmail} (#${opts.position})${opts.vertical ? ` vertical: ${opts.vertical}` : ""} platforms: ${opts.platforms.join(", ")}`,
    });
  }
}
