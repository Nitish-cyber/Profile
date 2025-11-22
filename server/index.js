import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { PORT, NODE_ENV, FRONTEND_URL } from './config/env.js';

// Import routes
import contactRoutes from './routes/contact.js';

// Initialize Express app
const app = express();

// Security middleware
app.use(helmet());

// CORS configuration
app.use(cors({
    origin: FRONTEND_URL,
    credentials: true
}));

// Body parsing middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logging middleware
if (NODE_ENV === 'development') {
    app.use(morgan('dev'));
} else {
    app.use(morgan('combined'));
}

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.status(200).json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        environment: NODE_ENV
    });
});

// API routes
app.use('/api/contact', contactRoutes);

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error('❌ Server error:', err);

    res.status(err.status || 500).json({
        success: false,
        message: NODE_ENV === 'development' ? err.message : 'Internal server error'
    });
});

// Start server
app.listen(PORT, () => {
    console.log('');
    console.log('🚀 ====================================');
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`🚀 Environment: ${NODE_ENV}`);
    console.log(`🚀 Frontend URL: ${FRONTEND_URL}`);
    console.log('🚀 ====================================');
    console.log('');
    console.log('📡 Available endpoints:');
    console.log(`   GET  http://localhost:${PORT}/api/health`);
    console.log(`   POST http://localhost:${PORT}/api/contact`);
    console.log('');
});

export default app;
