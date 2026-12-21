import nodemailer from "nodemailer";

export class MailConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "MailConfigError";
  }
}

interface SmtpConfig {
  host: string;
  port: number;
  user: string;
  pass: string;
  toEmail: string;
  fromEmail: string;
}

function getSmtpConfig(): SmtpConfig {
  const host = process.env.SMTP_HOST?.trim();
  const portRaw = process.env.SMTP_PORT?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim() || toEmail;

  const missing: string[] = [];
  if (!host) missing.push("SMTP_HOST");
  if (!portRaw) missing.push("SMTP_PORT");
  if (!user) missing.push("SMTP_USER");
  if (!pass) missing.push("SMTP_PASS");
  if (!toEmail) missing.push("CONTACT_TO_EMAIL");

  if (missing.length > 0) {
    throw new MailConfigError(
      `Missing required email environment variables: ${missing.join(", ")}`,
    );
  }

  const port = Number(portRaw);
  if (!Number.isInteger(port) || port <= 0 || port > 65535) {
    throw new MailConfigError("SMTP_PORT must be a valid TCP port number.");
  }

  return {
    host: host!,
    port,
    user: user!,
    pass: pass!,
    toEmail: toEmail!,
    fromEmail: fromEmail!,
  };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export interface SendContactReplyParams {
  senderEmail: string;
  message: string;
}

export async function sendContactReply({
  senderEmail,
  message,
}: SendContactReplyParams): Promise<void> {
  const config = getSmtpConfig();
  const cleanSender = sanitizeHeaderValue(senderEmail);
  const cleanMessage = message.trim();

  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.port === 465,
    requireTLS: config.port === 587,
    auth: {
      user: config.user,
      pass: config.pass,
    },
  });

  const subject = `New message from ${cleanSender}`;
  const textBody = [
    `From: ${cleanSender}`,
    `To: ${config.toEmail}`,
    "",
    "Message:",
    cleanMessage,
  ].join("\n");

  const htmlMessage = escapeHtml(cleanMessage).replace(/\r?\n/g, "<br />");
  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 560px; margin: 0 auto; padding: 24px; color: #141414; background: #ffffff; border: 1px solid #e5e5e5; border-radius: 12px;">
      <p style="margin: 0 0 8px; font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: #666666;">
       Contact Inquiry
      </p>
      <p style="margin: 0 0 16px; font-size: 14px; color: #444444;">
        <strong>From:</strong> <a href="mailto:${escapeHtml(cleanSender)}" style="color: #1d4ed8; text-decoration: none;">${escapeHtml(cleanSender)}</a>
      </p>
      <div style="padding: 16px; background: #f8f8f7; border-radius: 8px; border: 1px solid #ebebea; font-size: 15px; line-height: 1.6; color: #1a1a1a;">
        ${htmlMessage}
      </div>
      <p style="margin: 20px 0 0; font-size: 12px; color: #777777;">
        Reply directly to this email to respond to ${escapeHtml(cleanSender)}.
      </p>
    </div>
  `.trim();

  await transporter.sendMail({
    from: `"thesanjayl Contact" <${config.fromEmail}>`,
    to: config.toEmail,
    replyTo: cleanSender,
    subject,
    text: textBody,
    html: htmlBody,
  });
}
