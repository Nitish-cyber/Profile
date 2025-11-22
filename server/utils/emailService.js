import nodemailer from 'nodemailer';
import { EMAIL_CONFIG } from '../config/env.js';

// Create transporter
const createTransporter = () => {
    if (!EMAIL_CONFIG.user || !EMAIL_CONFIG.appPassword) {
        console.warn('⚠️  Email service not configured. Emails will not be sent.');
        return null;
    }

    return nodemailer.createTransporter({
        service: EMAIL_CONFIG.service,
        auth: {
            user: EMAIL_CONFIG.user,
            pass: EMAIL_CONFIG.appPassword
        }
    });
};

// Send contact form notification email
export const sendContactNotification = async (contactData) => {
    const transporter = createTransporter();

    if (!transporter) {
        throw new Error('Email service not configured');
    }

    const { name, email, message } = contactData;

    const mailOptions = {
        from: EMAIL_CONFIG.user,
        to: EMAIL_CONFIG.to,
        subject: `📬 New Portfolio Contact from ${name}`,
        html: `
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                    .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; border-radius: 10px 10px 0 0; }
                    .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
                    .field { margin-bottom: 20px; }
                    .label { font-weight: bold; color: #667eea; margin-bottom: 5px; }
                    .value { background: white; padding: 15px; border-radius: 5px; border-left: 4px solid #667eea; }
                    .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <h1 style="margin: 0;">📬 New Contact Form Submission</h1>
                        <p style="margin: 10px 0 0 0; opacity: 0.9;">Someone reached out through your portfolio!</p>
                    </div>
                    <div class="content">
                        <div class="field">
                            <div class="label">👤 Name:</div>
                            <div class="value">${name}</div>
                        </div>
                        <div class="field">
                            <div class="label">📧 Email:</div>
                            <div class="value"><a href="mailto:${email}" style="color: #667eea; text-decoration: none;">${email}</a></div>
                        </div>
                        <div class="field">
                            <div class="label">💬 Message:</div>
                            <div class="value">${message.replace(/\n/g, '<br>')}</div>
                        </div>
                        <div class="footer">
                            <p>Sent from your portfolio contact form</p>
                            <p>Received at ${new Date().toLocaleString()}</p>
                        </div>
                    </div>
                </div>
            </body>
            </html>
        `
    };

    try {
        const info = await transporter.sendMail(mailOptions);
        console.log('✅ Email sent:', info.messageId);
        return { success: true, messageId: info.messageId };
    } catch (error) {
        console.error('❌ Email error:', error);
        throw error;
    }
};

// Optional: Send auto-reply to the person who contacted you
export const sendAutoReply = async (contactData) => {
    const transporter = createTransporter();

    if (!transporter) {
        return;
    }

    const { name, email } = contactData;

    const mailOptions = {
        from: EMAIL_CONFIG.user,
        to: email,
        subject: `Thank you for reaching out, ${name}!`,
        html: `
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                    .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; border-radius: 10px 10px 0 0; text-align: center; }
                    .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
                    .footer { text-align: center; margin-top: 20px; padding-top: 20px; border-top: 1px solid #ddd; color: #666; font-size: 12px; }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <h1 style="margin: 0;">👋 Hi ${name}!</h1>
                    </div>
                    <div class="content">
                        <p>Thank you for reaching out through my portfolio!</p>
                        <p>I've received your message and will get back to you within 24 hours.</p>
                        <p>Looking forward to connecting with you!</p>
                        <p style="margin-top: 30px;">Best regards,<br><strong>Nitish Kumar</strong></p>
                        <div class="footer">
                            <p>This is an automated response. Please do not reply to this email.</p>
                        </div>
                    </div>
                </div>
            </body>
            </html>
        `
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log('✅ Auto-reply sent to:', email);
    } catch (error) {
        console.error('❌ Auto-reply error:', error);
        // Don't throw - auto-reply failure shouldn't fail the main request
    }
};
