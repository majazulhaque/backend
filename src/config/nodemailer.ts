import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

// ✅ Create reusable transporter
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST, // e.g. smtp.gmail.com or smtp-relay.sendinblue.com
  port: Number(process.env.SMTP_PORT) || 587, // 465 for SSL, 587 for TLS
  secure: false, // true for port 465
  auth: {
    user: process.env.SMTP_USER, // Your email (or SMTP user)
    pass: process.env.SMTP_PASS, // Your email password / app password
  },
});

export const sendEmail = async (to: string, subject: string, html: string) => {
  try {
    const info = await transporter.sendMail({
      from: `"${process.env.EMAIL_FROM_NAME}" <${process.env.EMAIL_FROM}>`, // sender info
      to,
      subject,
      html,
    });

    console.log("✅ Email sent:", info.messageId);
    return info;
  } catch (error) {
    console.error("❌ Email sending failed:", error);
    throw new Error("Email sending failed");
  }
};
export default transporter;