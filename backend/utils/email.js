// backend/utils/email.js
const nodemailer = require('nodemailer');

const isEmailConfigured = () => {
  return Boolean(
    process.env.SMTP_HOST &&
    process.env.SMTP_USER &&
    process.env.SMTP_PASS
  );
};

const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '587', 10),
    secure: process.env.SMTP_SECURE === 'true' || process.env.SMTP_PORT === '465',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });
};

const sendPasswordResetEmail = async (toEmail, resetUrl, displayName = 'Hacker') => {
  if (!isEmailConfigured()) {
    console.log('\n====================================================');
    console.log('🔐 PASSWORD RESET LINK (Email SMTP not configured)');
    console.log(`   Recipient: ${toEmail}`);
    console.log(`   Link: ${resetUrl}`);
    console.log('====================================================\n');
    return { sent: false, reason: 'smtp_not_configured' };
  }

  const transporter = createTransporter();
  const fromAddress = process.env.EMAIL_FROM || `"HackSquad" <${process.env.SMTP_USER}>`;

  await transporter.sendMail({
    from: fromAddress,
    to: toEmail,
    subject: 'Reset your HackSquad password',
    text: `Hi ${displayName},\n\nYou requested a password reset for your HackSquad account.\nClick the link below to set a new password (valid for 15 minutes):\n\n${resetUrl}\n\nIf you didn't request this, you can safely ignore this email.\n\n— The HackSquad Team`,
    html: `
      <div style="font-family: Inter, Arial, sans-serif; background: #080b11; color: #f1f5f9; padding: 32px; border-radius: 16px; max-width: 560px; margin: 0 auto;">
        <h1 style="margin: 0 0 12px; color: #ffffff; font-size: 24px;">Reset Your Password</h1>
        <p style="color: #94a3b8; line-height: 1.6;">Hi ${displayName},</p>
        <p style="color: #cbd5e1; line-height: 1.6;">We received a request to reset your HackSquad password. Click the button below to choose a new password. This link expires in <strong>15 minutes</strong>.</p>
        <div style="margin: 28px 0;">
          <a href="${resetUrl}" style="display: inline-block; background: linear-gradient(90deg, #6366f1, #06b6d4); color: #ffffff; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 700;">Reset Password</a>
        </div>
        <p style="color: #64748b; font-size: 13px; word-break: break-all;">Or copy and paste this URL into your browser:<br />${resetUrl}</p>
        <hr style="border: none; border-top: 1px solid rgba(255,255,255,0.08); margin: 24px 0;" />
        <p style="color: #64748b; font-size: 12px;">If you didn't request a password reset, you can safely ignore this email.</p>
      </div>
    `
  });

  return { sent: true };
};

module.exports = {
  isEmailConfigured,
  sendPasswordResetEmail
};
