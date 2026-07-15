import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { firstName, lastName, email, message, company } = req.body ?? {};

  // honeypot — bots fill hidden fields, humans don't.
  // pretend success so the bot doesn't retry, but send nothing.
  if (company) {
    return res.status(200).json({ success: true });
  }

  if (!firstName || !email || !message) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  // cap lengths to prevent inbox flooding
  if (
    String(firstName).length > 100 ||
    String(lastName || "").length > 100 ||
    String(email).length > 200 ||
    String(message).length > 5000
  ) {
    return res.status(400).json({ error: "Input too long" });
  }

  // basic email format check
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: "Invalid email" });
  }

  // names end up in the subject header — strip newlines
  const cleanFirst = String(firstName).replace(/[\r\n]+/g, " ");
  const cleanLast = String(lastName || "").replace(/[\r\n]+/g, " ");

  try {
    await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: "pereradihain2@gmail.com",
      replyTo: email,
      subject: `Portfolio contact — ${cleanFirst} ${cleanLast}`.trim(),
      text: `${message}\n\n— ${firstName} ${lastName || ""} (${email})`,
    });

    return res.status(200).json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: "Failed to send" });
  }
}