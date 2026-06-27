import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const { name, email, subject, message } = await req.json();

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: "All fields are required." }, { status: 400 });
    }

    const EMAIL_USER = process.env.EMAIL_USER;
    const EMAIL_PASS = process.env.EMAIL_PASS;

    if (!EMAIL_USER || !EMAIL_PASS || EMAIL_PASS === "your_gmail_app_password_here") {
      console.error("❌ EMAIL_USER or EMAIL_PASS not set in .env.local");
      return NextResponse.json(
        { error: "Server email not configured. Please set EMAIL_USER and EMAIL_PASS in .env.local" },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: EMAIL_USER,
        pass: EMAIL_PASS,
      },
    });

    // Verify connection before sending
    await transporter.verify();

    await transporter.sendMail({
      from: `"Portfolio Contact" <${EMAIL_USER}>`,
      to: "aryansahuosvn2006@gmail.com",
      replyTo: email,
      subject: `[Portfolio] ${subject} — from ${name}`,
      html: `
        <div style="font-family:'Segoe UI',sans-serif;max-width:600px;margin:auto;background:#0A0E1A;color:#E8EDF8;border-radius:16px;overflow:hidden;">
          <div style="background:linear-gradient(135deg,#00D4FF,#7C3AED);padding:32px 40px;">
            <h1 style="margin:0;font-size:22px;color:#0A0E1A;font-weight:700;">New Message from Portfolio</h1>
          </div>
          <div style="padding:36px 40px;">
            <table style="width:100%;border-collapse:collapse;">
              <tr><td style="padding:10px 0;color:#8892AA;font-size:13px;width:100px;">From</td><td style="padding:10px 0;color:#E8EDF8;font-weight:600;">${name}</td></tr>
              <tr><td style="padding:10px 0;color:#8892AA;font-size:13px;">Email</td><td style="padding:10px 0;color:#00D4FF;">${email}</td></tr>
              <tr><td style="padding:10px 0;color:#8892AA;font-size:13px;">Subject</td><td style="padding:10px 0;color:#E8EDF8;">${subject}</td></tr>
            </table>
            <div style="margin-top:24px;padding:24px;background:rgba(255,255,255,0.05);border-radius:10px;border-left:3px solid #00D4FF;">
              <p style="color:#8892AA;font-size:12px;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:12px;">Message</p>
              <p style="color:#E8EDF8;line-height:1.7;margin:0;">${message.replace(/\n/g, "<br/>")}</p>
            </div>
          </div>
          <div style="padding:20px 40px;background:rgba(255,255,255,0.03);text-align:center;">
            <p style="color:#8892AA;font-size:12px;margin:0;">Sent via Aryan Sahu Portfolio</p>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true, message: "Message sent successfully!" });
  } catch (err: unknown) {
    const error = err as NodeJS.ErrnoException & { responseCode?: number; response?: string };
    console.error("❌ Mail error:", error);

    // Give specific error messages for common Gmail errors
    if (error.responseCode === 535 || error.response?.includes("Username and Password not accepted")) {
      return NextResponse.json(
        { error: "Gmail authentication failed. Check your App Password in .env.local" },
        { status: 500 }
      );
    }
    if (error.code === "ECONNREFUSED" || error.code === "ETIMEDOUT") {
      return NextResponse.json(
        { error: "Could not connect to Gmail SMTP. Check your internet connection." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { error: `Failed to send: ${error.message || "Unknown error"}` },
      { status: 500 }
    );
  }
}
