import express from 'express';
import { sendContactNotification, sendAutoReply } from '../utils/emailService.js';
import { contactValidationRules, validate } from '../middleware/validation.js';
import { contactRateLimiter } from '../middleware/rateLimiter.js';

const router = express.Router();

// POST /api/contact - Handle contact form submissions
router.post(
    '/',
    contactRateLimiter,
    contactValidationRules,
    validate,
    async (req, res) => {
        try {
            const { name, email, message } = req.body;

            console.log('📨 New contact form submission:', { name, email });

            // Send notification email to you
            await sendContactNotification({ name, email, message });

            // Send auto-reply to the sender (optional - comment out if you don't want this)
            await sendAutoReply({ name, email });

            res.status(200).json({
                success: true,
                message: 'Message sent successfully! I\'ll get back to you soon.'
            });

        } catch (error) {
            console.error('❌ Contact form error:', error);

            // Don't expose internal errors to client
            res.status(500).json({
                success: false,
                message: 'Failed to send message. Please try again later or email me directly.'
            });
        }
    }
);

export default router;
