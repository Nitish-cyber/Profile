import rateLimit from 'express-rate-limit';
import { RATE_LIMIT_CONFIG } from '../config/env.js';

// Rate limiter for contact form endpoint
export const contactRateLimiter = rateLimit({
    windowMs: RATE_LIMIT_CONFIG.windowMs,
    max: RATE_LIMIT_CONFIG.maxRequests,
    message: {
        success: false,
        message: 'Too many requests from this IP. Please try again later.',
        retryAfter: Math.ceil(RATE_LIMIT_CONFIG.windowMs / 60000) + ' minutes'
    },
    standardHeaders: true,
    legacyHeaders: false,
    // Skip rate limiting in development if needed
    skip: (req) => {
        // Uncomment to disable rate limiting in development
        // return process.env.NODE_ENV === 'development';
        return false;
    }
});
