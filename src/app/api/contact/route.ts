
import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, maxLength: number) {
  return typeof value === "string"
    ? value.trim().slice(0, maxLength)
    : "";
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character];
  });
}

export async function POST(request: NextRequest) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.RESEND_FROM_EMAIL;
    const to = process.env.CONTACT_EMAIL;

    if (!apiKey || !from || !to) {
      return NextResponse.json(
        { message: "Contact service is not configured yet." },
        { status: 500 }
      );
    }

    const body = await request.json();

    // Honeypot: bots often fill hidden fields.
    if (clean(body.website, 200)) {
      return NextResponse.json({ success: true });
    }

    const name = clean(body.name, 100);
    const email = clean(body.email, 254);
    const subject = clean(body.subject, 150);
    const message = clean(body.message, 5000);

    if (
      !name ||
      !email ||
      !subject ||
      !message ||
      !emailPattern.test(email)
    ) {
      return NextResponse.json(
        { message: "Please provide valid details in all required fields." },
        { status: 400 }
      );
    }

    const resend = new Resend(apiKey);

    const result = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `Portfolio enquiry: ${subject}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Subject: ${subject}`,
        "",
        "Message:",
        message,
      ].join("\n"),
      html: `
        <div style="font-family:Arial,sans-serif;max-width:650px;margin:auto;color:#172033">
          <h2 style="color:#2563eb">New portfolio enquiry</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
          <hr style="border:0;border-top:1px solid #e2e8f0;margin:22px 0"/>
          <h3>Message</h3>
          <p style="white-space:pre-wrap;line-height:1.7">${escapeHtml(message)}</p>
        </div>
      `,
    });

    if (result.error) {
      console.error("Resend delivery error:", result.error);

      return NextResponse.json(
        { message: "Unable to send your message right now. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Your message has been sent successfully.",
    });
  } catch (error) {
    console.error("Contact API error:", error);

    return NextResponse.json(
      { message: "Something went wrong. Please try again later." },
      { status: 500 }
    );
  }
}
