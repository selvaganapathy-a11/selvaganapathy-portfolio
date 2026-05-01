import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json();

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
      to: "Selvaganapathy7743@gmail.com",
      subject: `🚀 New Project Inquiry from ${name}`,
      replyTo: email,
      text: `
New Contact Form Submission:

Name: ${name}
Email: ${email}

Message:
${message}
      `,
    });

    // ✅ IMPORTANT RETURN
    return new Response(
      JSON.stringify({ message: "Email sent successfully" }),
      { status: 200 }
    );

  } catch (error) {
    console.error("Email Error:", error);

    return new Response(
      JSON.stringify({ error: "Failed to send email" }),
      { status: 500 }
    );
  }
}