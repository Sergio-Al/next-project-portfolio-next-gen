import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

// Simple in-memory rate limiting (resets on server restart)
const rateLimitMap = new Map<string, { count: number; lastReset: number }>();
const RATE_LIMIT = 5; // Max requests per window
const RATE_LIMIT_WINDOW = 60 * 60 * 1000; // 1 hour in milliseconds

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);

  if (!record || now - record.lastReset > RATE_LIMIT_WINDOW) {
    rateLimitMap.set(ip, { count: 1, lastReset: now });
    return false;
  }

  if (record.count >= RATE_LIMIT) {
    return true;
  }

  record.count++;
  return false;
}

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

function validateFormData(data: unknown): data is ContactFormData {
  if (!data || typeof data !== "object") return false;
  const { name, email, subject, message } = data as Record<string, unknown>;

  return (
    typeof name === "string" &&
    name.trim().length > 0 &&
    typeof email === "string" &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) &&
    typeof subject === "string" &&
    subject.trim().length > 0 &&
    typeof message === "string" &&
    message.trim().length > 0
  );
}

function sanitizeInput(str: string): string {
  return str
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    .trim();
}

export async function POST(request: NextRequest) {
  try {
    // Get client IP for rate limiting
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0] ||
      request.headers.get("x-real-ip") ||
      "unknown";

    // Check rate limit
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    // Parse and validate request body
    const body = await request.json();

    if (!validateFormData(body)) {
      return NextResponse.json(
        { error: "Invalid form data. Please check all fields." },
        { status: 400 }
      );
    }

    const { name, email, subject, message } = body;

    // Sanitize inputs
    const safeName = sanitizeInput(name);
    const safeEmail = sanitizeInput(email);
    const safeSubject = sanitizeInput(subject);
    const safeMessage = sanitizeInput(message);

    // Check if API key is configured
    if (!process.env.RESEND_API_KEY) {
      console.error("RESEND_API_KEY is not configured");
      return NextResponse.json(
        { error: "Email service is not configured." },
        { status: 500 }
      );
    }

    // Get recipient email from env or use default
    const toEmail = process.env.CONTACT_EMAIL || "hello@example.com";

    // Send email via Resend
    const { data, error } = await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>", // Use your verified domain in production
      to: [toEmail],
      replyTo: safeEmail,
      subject: `Portfolio Contact: ${safeSubject}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
          </head>
          <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #0a0a0a; color: #d4d4d4; padding: 40px 20px; margin: 0;">
            <div style="max-width: 600px; margin: 0 auto; background-color: #171717; border: 1px solid rgba(255,255,255,0.1); border-radius: 16px; padding: 32px;">
              <div style="border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 24px; margin-bottom: 24px;">
                <h1 style="color: #ffffff; font-size: 24px; font-weight: 500; margin: 0 0 8px 0;">New Contact Message</h1>
                <p style="color: #737373; font-size: 14px; margin: 0;">From your portfolio website</p>
              </div>
              
              <div style="margin-bottom: 24px;">
                <div style="margin-bottom: 16px;">
                  <p style="color: #737373; font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em; margin: 0 0 4px 0;">From</p>
                  <p style="color: #ffffff; font-size: 16px; margin: 0;">${safeName}</p>
                </div>
                
                <div style="margin-bottom: 16px;">
                  <p style="color: #737373; font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em; margin: 0 0 4px 0;">Email</p>
                  <p style="color: #a855f7; font-size: 16px; margin: 0;">
                    <a href="mailto:${safeEmail}" style="color: #a855f7; text-decoration: none;">${safeEmail}</a>
                  </p>
                </div>
                
                <div style="margin-bottom: 16px;">
                  <p style="color: #737373; font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em; margin: 0 0 4px 0;">Subject</p>
                  <p style="color: #ffffff; font-size: 16px; margin: 0;">${safeSubject}</p>
                </div>
              </div>
              
              <div style="background-color: rgba(168, 85, 247, 0.1); border: 1px solid rgba(168, 85, 247, 0.2); border-radius: 12px; padding: 20px;">
                <p style="color: #737373; font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em; margin: 0 0 12px 0;">Message</p>
                <p style="color: #d4d4d4; font-size: 15px; line-height: 1.6; margin: 0; white-space: pre-wrap;">${safeMessage}</p>
              </div>
              
              <div style="margin-top: 32px; padding-top: 24px; border-top: 1px solid rgba(255,255,255,0.1); text-align: center;">
                <p style="color: #525252; font-size: 12px; margin: 0;">
                  This email was sent from your portfolio contact form
                </p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `
New Contact Message from Portfolio

From: ${safeName}
Email: ${safeEmail}
Subject: ${safeSubject}

Message:
${safeMessage}

---
This email was sent from your portfolio contact form.
      `.trim(),
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "Failed to send email. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: true, messageId: data?.id },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}
