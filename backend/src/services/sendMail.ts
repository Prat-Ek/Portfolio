import nodemailer from "nodemailer";
import { smtpConfig } from "../config/config";

const transporter = nodemailer.createTransport({
  host: smtpConfig.host,
  port: smtpConfig.port,
  secure: smtpConfig.port === 465,
  auth:
    smtpConfig.user && smtpConfig.pass
      ? {
          user: smtpConfig.user,
          pass: smtpConfig.pass,
        }
      : undefined,
});

async function sendMail(options: {
  to: string;
  subject: string;
  text?: string;
  html?: string;
}): Promise<void> {
  if (!smtpConfig.host || !smtpConfig.user || !smtpConfig.pass) {
    throw {
      code: 500,
      message:
        "Email service is not configured. Set SMTP_HOST, SMTP_USER and SMTP_PASS in .env",
    };
  }

  await transporter.sendMail({
    from: `"${smtpConfig.fromName}" <${smtpConfig.user}>`,
    ...options,
  });
}

export default sendMail;