import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";

const contactSchema = z.object({
  company: z.string().min(2),
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7),
  productOrReaction: z.string().min(2),
  scale: z.string().optional(),
  message: z.string().optional(),
  ndaRequired: z.boolean().optional(),
  website: z.string().optional(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please check all required fields and try again." },
        { status: 400 }
      );
    }

    const data = parsed.data;
    // Honeypot spam protection: silently accept bots without sending email
    if (data.website && data.website.trim().length > 0) {
      return NextResponse.json({ ok: true, referenceId: "VC-RFQ-ACCEPTED" });
    }

    const referenceId = `VC-RFQ-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;

    const smtpHost = process.env.SMTP_HOST;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    if (smtpHost && smtpUser && smtpPass) {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: Number(process.env.SMTP_PORT || 587),
        secure: process.env.SMTP_SECURE === "true",
        auth: { user: smtpUser, pass: smtpPass },
      });

      await transporter.sendMail({
        from: process.env.SMTP_FROM || smtpUser,
        to: process.env.CONTACT_TO || "info@varnachems.com",
        replyTo: data.email,
        subject: `[${referenceId}] Varna Chems Enquiry — ${data.company}`,
        text: [
          `Reference: ${referenceId}`,
          `Company: ${data.company}`,
          `Contact: ${data.name}`,
          `Email: ${data.email}`,
          `Phone: ${data.phone}`,
          `Product / Reaction: ${data.productOrReaction}`,
          `Scale: ${data.scale || "Not specified"}`,
          `Mutual NDA Requested: ${data.ndaRequired ? "Yes" : "No"}`,
          `Details: ${data.message || "None"}`,
        ].join("\n"),
      });
    } else {
      console.info(`[Varna Chems Enquiry ${referenceId}]`, {
        company: data.company,
        email: data.email,
        productOrReaction: data.productOrReaction,
      });
    }

    return NextResponse.json({ ok: true, referenceId });
  } catch (err) {
    console.error("[/api/contact] Error:", err);
    return NextResponse.json(
      { error: "Unable to process enquiry right now." },
      { status: 500 }
    );
  }
}
