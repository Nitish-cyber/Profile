# Portfolio Backend Server

A Node.js/Express backend for handling contact form submissions with email notifications.

## Features

- ✅ Contact form API endpoint
- ✅ Email notifications via Nodemailer
- ✅ Input validation and sanitization
- ✅ Rate limiting (5 requests per 15 minutes)
- ✅ CORS protection
- ✅ Security headers with Helmet
- ✅ Auto-reply emails to senders
- ✅ Request logging

## Setup Instructions

### 1. Install Dependencies

Dependencies are already installed in the main project. If needed:

```bash
npm install
```

### 2. Configure Environment Variables

Copy the example environment file:

```bash
copy server\.env.example server\.env
```

Edit `server/.env` and fill in your details:

```env
# Email Configuration
EMAIL_USER=your-email@gmail.com
EMAIL_APP_PASSWORD=your-16-character-app-password
EMAIL_TO=nitishchauhan946@gmail.com
```

### 3. Get Gmail App Password

1. Go to [Google Account Settings](https://myaccount.google.com/)
2. Enable 2-Factor Authentication
3. Go to **Security** → **App Passwords**
4. Generate a new app password for "Mail"
5. Copy the 16-character password
6. Paste it in `EMAIL_APP_PASSWORD` in your `.env` file

### 4. Start the Server

```bash
npm run dev:server
```

The server will start on `http://localhost:5000`

## API Endpoints

### Health Check
```
GET /api/health
```

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2025-11-22T16:50:00.000Z",
  "environment": "development"
}
```

### Contact Form
```
POST /api/contact
```

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Hello, I'd like to discuss a project..."
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Message sent successfully! I'll get back to you soon."
}
```

**Error Response (400/500):**
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Please provide a valid email address"
    }
  ]
}
```

## Project Structure

```
server/
├── index.js              # Main server file
├── config/
│   └── env.js           # Environment configuration
├── routes/
│   └── contact.js       # Contact form endpoint
├── middleware/
│   ├── validation.js    # Input validation rules
│   └── rateLimiter.js   # Rate limiting config
├── utils/
│   └── emailService.js  # Email sending logic
└── .env.example         # Environment template
```

## Testing

### Test Health Endpoint

```bash
curl http://localhost:5000/api/health
```

### Test Contact Endpoint

```bash
curl -X POST http://localhost:5000/api/contact \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Test User\",\"email\":\"test@example.com\",\"message\":\"This is a test message\"}"
```

## Security Features

- **Input Validation**: All inputs are validated and sanitized
- **Rate Limiting**: 5 requests per 15 minutes per IP address
- **CORS**: Restricted to frontend domain
- **Helmet**: Security headers enabled
- **Error Handling**: Internal errors not exposed to clients

## Deployment

### Environment Variables for Production

Update these in your hosting platform:

```env
NODE_ENV=production
FRONTEND_URL=https://your-domain.com
PORT=5000
```

### Recommended Hosting Platforms

- **Render** - Free tier, easy setup
- **Railway** - Simple deployment
- **Heroku** - Classic choice
- **Vercel** - Serverless functions
- **AWS EC2** - Full control

## Troubleshooting

### Email not sending?

1. Check if `.env` file exists in `server/` directory
2. Verify Gmail App Password is correct (16 characters, no spaces)
3. Ensure 2FA is enabled on your Google account
4. Check server logs for error messages

### CORS errors?

Update `FRONTEND_URL` in `.env` to match your frontend URL exactly.

### Rate limit too strict?

Adjust in `server/.env`:
```env
RATE_LIMIT_WINDOW_MS=900000  # 15 minutes in ms
RATE_LIMIT_MAX_REQUESTS=10   # Increase limit
```

## Development

### Run both frontend and backend

Terminal 1 (Frontend):
```bash
npm run dev
```

Terminal 2 (Backend):
```bash
npm run dev:server
```

## License

MIT
