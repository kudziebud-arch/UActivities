const nodemailer = require('nodemailer');

const transport = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.mailtrap.io',
  port: process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) : 587,
  auth: {
    user: process.env.SMTP_USER || 'user',
    pass: process.env.SMTP_PASS || 'pass',
  },
});

const sendEmail = async ({ to, subject, text, html }) => {
  await transport.sendMail({
    from: process.env.EMAIL_FROM || 'no-reply@uactivities.app',
    to,
    subject,
    text,
    html,
  });
};

module.exports = { sendEmail };
