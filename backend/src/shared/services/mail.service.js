const nodemailer = require("nodemailer");

class MailService {
  constructor() {
    this.transporter = null;
    this.isConfigured = false;
  }

  /**
   * Initialize the mail transporter with Gmail SMTP
   */
  init() {
    if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
      console.warn(
        "⚠️  Mail service not configured: Missing GMAIL_USER or GMAIL_APP_PASSWORD"
      );
      this.isConfigured = false;
      return;
    }

    this.transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    this.isConfigured = true;
    console.log("✅ Mail service initialized");
  }

  /**
   * Check if mail service is properly configured
   * @returns {boolean}
   */
  isReady() {
    return this.isConfigured && this.transporter !== null;
  }

  /**
   * Verify SMTP connection
   * @returns {Promise<boolean>}
   */
  async verify() {
    if (!this.isReady()) {
      throw new Error("Mail service not configured");
    }

    try {
      await this.transporter.verify();
      return true;
    } catch (error) {
      console.error("SMTP verification failed:", error);
      throw error;
    }
  }

  /**
   * Send an email
   * @param {Object} options - Email options
   * @param {string} options.to - Recipient email
   * @param {string} options.subject - Email subject
   * @param {string} [options.text] - Plain text content
   * @param {string} [options.html] - HTML content
   * @returns {Promise<Object>}
   */
  async sendMail({ to, subject, text, html }) {
    if (!this.isReady()) {
      throw new Error("Mail service not configured");
    }

    const mailOptions = {
      from: `"Eyeconic" <${process.env.GMAIL_USER}>`,
      to,
      subject,
      text,
      html,
    };

    try {
      const result = await this.transporter.sendMail(mailOptions);
      return result;
    } catch (error) {
      console.error("Failed to send email:", error);
      throw error;
    }
  }

  /**
   * Send password reset code email
   * @param {string} to - Recipient email
   * @param {string} code - Reset code
   * @returns {Promise<Object>}
   */
  async sendPasswordResetCode(to, code) {
    return this.sendMail({
      to,
      subject: "Reset your password - Eyeconic",
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="margin: 0; padding: 0; background-color: #f4f4f4; font-family: Arial, sans-serif;">
          <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
            <div style="background-color: #ffffff; border-radius: 10px; padding: 40px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
              <h1 style="color: #333; text-align: center; margin-bottom: 30px;">Password Reset</h1>
              <p style="color: #666; font-size: 16px; line-height: 1.5;">
                You requested to reset your password. Use the verification code below:
              </p>
              <div style="background-color: #f8f9fa; border-radius: 8px; padding: 20px; text-align: center; margin: 30px 0;">
                <span style="font-size: 32px; font-weight: bold; letter-spacing: 8px; color: #333;">
                  ${code}
                </span>
              </div>
              <p style="color: #999; font-size: 14px; text-align: center;">
                This code will expire in <strong>10 minutes</strong>.
              </p>
              <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
              <p style="color: #999; font-size: 12px; text-align: center;">
                If you didn't request this password reset, please ignore this email.
              </p>
            </div>
          </div>
        </body>
        </html>
      `,
      text: `Your password reset verification code is: ${code}. This code will expire in 10 minutes.`,
    });
  }

  /**
   * Send welcome email
   * @param {string} to - Recipient email
   * @param {string} username - User's name
   * @returns {Promise<Object>}
   */
  async sendWelcomeEmail(to, username) {
    return this.sendMail({
      to,
      subject: "Welcome to Eyeconic!",
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="margin: 0; padding: 0; background-color: #f4f4f4; font-family: Arial, sans-serif;">
          <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
            <div style="background-color: #ffffff; border-radius: 10px; padding: 40px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
              <h1 style="color: #333; text-align: center; margin-bottom: 30px;">Welcome to Eyeconic! 👋</h1>
              <p style="color: #666; font-size: 16px; line-height: 1.5;">
                Hi <strong>${username}</strong>,
              </p>
              <p style="color: #666; font-size: 16px; line-height: 1.5;">
                Thanks for joining Eyeconic! We're excited to have you on board.
              </p>
              <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
              <p style="color: #999; font-size: 12px; text-align: center;">
                © ${new Date().getFullYear()} Eyeconic. All rights reserved.
              </p>
            </div>
          </div>
        </body>
        </html>
      `,
      text: `Hi ${username}, Welcome to Eyeconic! Thanks for joining us.`,
    });
  }
}

// Export singleton instance
const mailService = new MailService();
module.exports = mailService;
