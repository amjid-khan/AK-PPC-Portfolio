import nodemailer from "nodemailer";

const DEFAULT_MAIL_TO = "amjidkurmywal170@gmail.com";

function createTransporter() {
  const user = process.env.MAIL_USER || process.env.EMAIL_USER;
  const pass = process.env.MAIL_PASS || process.env.EMAIL_PASS;

  if (!user || !pass) {
    return null;
  }

  return nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });
}

export async function sendLeadNotification({ type, payload }) {
  const transporter = createTransporter();
  if (!transporter) {
    // eslint-disable-next-line no-console
    console.warn(
      "MAIL_USER/MAIL_PASS not configured. Skipping lead notification email."
    );
    return { skipped: true };
  }

  const entries = Object.entries(payload || {})
    .filter(([, value]) => value !== undefined && value !== null && value !== "")
    .map(([key, value]) => `<li><strong>${key}:</strong> ${String(value)}</li>`)
    .join("");

  try {
    await transporter.sendMail({
      from: process.env.MAIL_FROM || process.env.MAIL_USER || process.env.EMAIL_USER,
      // Read at send time: this module is imported before dotenv loads .env.
      to: process.env.MAIL_TO || DEFAULT_MAIL_TO,
      subject: `New ${type} submission`,
      html: `
        <h2>New ${type} submission</h2>
        <ul>${entries}</ul>
      `,
    });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Failed to send lead notification email:", error.message);
    return { skipped: true, reason: error.message };
  }

  return { skipped: false };
}

const escapeHtml = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]
  );

function getSiteUrl() {
  const fallback = process.env.VERCEL
    ? "https://amjidads.vercel.app"
    : "http://localhost:8080";
  return (process.env.SITE_URL || fallback).replace(/\/+$/, "");
}

export async function sendReviewNotification({ review, token }) {
  const transporter = createTransporter();
  if (!transporter) {
    console.warn("MAIL_USER/MAIL_PASS not configured. Skipping review email.");
    return { skipped: true };
  }

  // The token sits after "#", which browsers never send to a server or its logs.
  const link = `${getSiteUrl()}/review-approval?id=${review._id}#${token}`;

  try {
    const info = await transporter.sendMail({
      from: process.env.MAIL_FROM || process.env.MAIL_USER || process.env.EMAIL_USER,
      to: process.env.MAIL_TO || DEFAULT_MAIL_TO,
      subject: `New ${review.rating}-star review to approve`,
      html: `
        <h2>New review waiting for approval</h2>
        <p><strong>${escapeHtml(review.name)}</strong>, ${escapeHtml(review.business)}<br>
        ${escapeHtml(review.email)}</p>
        <p>Rating: ${review.rating}/5</p>
        <p>${escapeHtml(review.review)}</p>
        ${review.result ? `<p>Result: ${escapeHtml(review.result)}</p>` : ""}
        <p><a href="${link}">Approve or reject this review</a></p>
        <p>Keep this email private. Anyone with the link can approve or reject the review.</p>
      `,
    });
    console.log(`Review email accepted by Gmail: ${info.messageId}`);
  } catch (error) {
    console.error("Failed to send review email:", error.message);
    return { skipped: true, reason: error.message };
  }

  return { skipped: false };
}
