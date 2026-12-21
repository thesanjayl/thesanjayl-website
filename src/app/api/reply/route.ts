import { NextResponse } from "next/server";
import { MailConfigError, sendContactReply } from "@/lib/mail";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_EMAIL_LENGTH = 254;
const MAX_MESSAGE_LENGTH = 5000;

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  entry.count += 1;
  return false;
}

export async function POST(request: Request) {
  const clientIp = getClientIp(request);
  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      { error: "Too many messages sent. Please wait a few minutes and try again." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 },
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 },
    );
  }

  const { text, senderEmail } = body as {
    text?: unknown;
    senderEmail?: unknown;
  };

  const cleanEmail = typeof senderEmail === "string" ? senderEmail.trim() : "";
  const cleanText = typeof text === "string" ? text.trim() : "";

  if (!cleanEmail) {
    return NextResponse.json(
      { error: "Please enter your email address." },
      { status: 400 },
    );
  }

  if (
    cleanEmail.length > MAX_EMAIL_LENGTH ||
    /[\r\n]/.test(cleanEmail) ||
    !EMAIL_REGEX.test(cleanEmail)
  ) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  if (!cleanText) {
    return NextResponse.json(
      { error: "Please write a message before sending." },
      { status: 400 },
    );
  }

  if (cleanText.length > MAX_MESSAGE_LENGTH) {
    return NextResponse.json(
      { error: `Message must be under ${MAX_MESSAGE_LENGTH} characters.` },
      { status: 400 },
    );
  }

  try {
    await sendContactReply({
      senderEmail: cleanEmail,
      message: cleanText,
    });

    return NextResponse.json(
      { ok: true, message: "Message sent successfully." },
      { status: 200 },
    );
  } catch (error) {
    if (error instanceof MailConfigError) {
      console.error("[/api/reply] Email configuration error:", error.message);
      return NextResponse.json(
        { error: "Email service is not configured yet. Please check SMTP_PASS in .env.local." },
        { status: 503 },
      );
    }

    console.error("[/api/reply] Failed to send email:", error);
    return NextResponse.json(
      { error: "Failed to send message. Please try again later." },
      { status: 500 },
    );
  }
}
