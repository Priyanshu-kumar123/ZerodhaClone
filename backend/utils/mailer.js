const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
  tls: {
    rejectUnauthorized: false, 
  },
});

async function sendMail(to, subject, text) {
  try {
    await transporter.sendMail({
      from: `"Zerodha Clone" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      text,
    });
    console.log(" Mail sent successfully!");
  } catch (err) {
    console.error(" Error sending mail:", err);
  }
}

module.exports = sendMail;

module.exports.sendPasswordResetEmail = async (to, resetUrl) => {
  await transporter.sendMail({
    from: `"Zerodha Clone" <${process.env.EMAIL_USER}>`,
    to,
    subject: "Reset your password",
    text: `We received a request to reset your password. Open this link within 15 minutes:\n\n${resetUrl}\n\nIf you did not request this, you can ignore this email.`,
  });
};
