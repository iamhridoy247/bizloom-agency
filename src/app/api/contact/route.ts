import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

export async function POST(request: Request) {
  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD || !process.env.EMAIL_TO) {
    return new Response(JSON.stringify({ error: "Missing email configuration." }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }

  let body: any;
  try {
    body = await request.json();
  } catch (error) {
    return new Response(JSON.stringify({ error: "Invalid JSON body." }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const { name, email, subject, message } = body || {};

  if (!name || !email || !message) {
    return new Response(JSON.stringify({ error: "Name, email, and message are required." }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    await transporter.sendMail({
      from: `${name} <${process.env.GMAIL_USER}>`,
      to: process.env.EMAIL_TO,
      replyTo: email,
      subject: subject || `New Bizloom website message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject || "No subject"}\n\n${message}`,
      html: `
        <div style="font-family: Arial, sans-serif; color: #111; line-height: 1.5;">
          <h2>New message from ${name} on your Bizloom website</h2>
          <p><strong style="border: 1px solid #ccc; padding: 2px 4px;">${subject || "No subject"}</strong></p>
          <hr>
          <p>${message.replace(/\n/g, "<br />")}</p>
            <hr>     
          <p><strong>Reply To:</strong> ${email}</p>
        </div>
      `,
    });

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Email send error:", error);
    return new Response(JSON.stringify({ error: "Failed to send email." }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
