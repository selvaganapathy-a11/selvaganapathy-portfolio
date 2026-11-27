
import nodemailer from "nodemailer";
import { NextResponse } from "next/server";
import { z } from "zod";

export const runtime = "nodejs";

const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(200),
  enquiryType: z.string().min(1).max(100),
  company: z.string().trim().max(150).optional(),
  subject: z.string().trim().min(3).max(150),
  message: z.string().trim().min(10).max(5000),
});

export async function POST(req: Request) {
  try {
    const body: unknown = await req.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please enter valid contact details." },
        { status: 400 }
      );
    }

    const {
      name,
      email,
      enquiryType,
      company,
      subject,
      message,
    } = parsed.data;

    const emailUser = process.env.EMAIL_USER;
    const emailPass = process.env.EMAIL_PASS;

    if (!emailUser || !emailPass) {
      console.error("Gmail SMTP credentials are missing.");

      return NextResponse.json(
        { error: "Email service is not configured." },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    });
console.log("Gmail SMTP authentication successful!");
    await transporter.sendMail({
      from: `"Portfolio Contact" <${emailUser}>`,
      to: "selvaganapathy7743@gmail.com",
      replyTo: {
        name,
        address: email,
      },
      subject: `Portfolio enquiry: ${subject}`,
      text: `
NEW PORTFOLIO ENQUIRY

Name: ${name}
Email: ${email}
Enquiry Type: ${enquiryType}
Company: ${company || "Not provided"}
Subject: ${subject}

Message:
${message}
      `,
    });

    return NextResponse.json(
      { success: true, message: "Email sent successfully." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact Email Error:", error);

    return NextResponse.json(
      { error: "Failed to send email. Please try again later." },
      { status: 500 }
    );
  }
}
