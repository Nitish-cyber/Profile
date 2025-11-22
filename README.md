# Portfolio Website - Nitish Kumar

A modern, interactive portfolio website built with React, featuring a full-stack implementation with contact form functionality and email notifications.

![Portfolio Preview](https://img.shields.io/badge/React-19.2.0-blue) ![Node.js](https://img.shields.io/badge/Node.js-Backend-green) ![License](https://img.shields.io/badge/License-MIT-yellow)

## 🌟 Features

### Frontend
- ⚡ **Modern React** with Vite for blazing-fast development
- 🎨 **Tailwind CSS** for responsive, beautiful UI
- ✨ **Framer Motion** for smooth animations
- 🎯 **Interactive Skills Section** with brand icons
- 📱 **Fully Responsive** design for all devices
- 🌓 **Dark Mode** support
- 🚀 **Smooth Scrolling** navigation
- 📊 **Progress Bar** scroll indicator

### Backend
- 🔐 **Secure Contact Form** API
- 📧 **Email Notifications** via Nodemailer
- ✅ **Input Validation** & sanitization
- 🛡️ **Rate Limiting** (anti-spam protection)
- 🔒 **CORS Protection**
- 🎨 **Beautiful HTML Email Templates**
- 📝 **Auto-Reply** to form submissions

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Gmail account (for email functionality)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/portfolio.git
cd portfolio
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
# Copy the example file
copy server\.env.example server\.env
```

Edit `server/.env` with your credentials:
```env
EMAIL_USER=your-email@gmail.com
EMAIL_APP_PASSWORD=your-16-character-app-password
EMAIL_TO=your-email@gmail.com
```

> **Getting Gmail App Password:**
> 1. Go to [Google Account Settings](https://myaccount.google.com/)
> 2. Enable 2-Factor Authentication
> 3. Go to Security → App Passwords
> 4. Generate password for "Mail"
> 5. Copy the 16-character password

4. **Run the development servers**

**Option 1: Run both (2 terminals)**

Terminal 1 - Frontend:
```bash
npm run dev
```

Terminal 2 - Backend:
```bash
npm run dev:server
```

5. **Open your browser**
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000`

## 📁 Project Structure

```
portfolio/
├── src/                      # Frontend source code
│   ├── components/          # React components
│   ├── images/             # Image assets
│   ├── cvData.jsx          # Portfolio data
│   └── App.jsx             # Main app component
├── server/                  # Backend source code
│   ├── config/             # Configuration
│   ├── middleware/         # Express middleware
│   ├── routes/             # API routes
│   ├── utils/              # Utility functions
│   └── index.js            # Express server
└── package.json            # Dependencies & scripts
```

## 🛠️ Tech Stack

### Frontend
- **React 19** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **React Icons** - Icon library

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **Nodemailer** - Email sending
- **Express Validator** - Input validation

## 📡 API Endpoints

### Health Check
```
GET /api/health
```

### Contact Form
```
POST /api/contact
```

## 🎨 Customization

Edit `src/cvData.jsx` to update your personal information, education, experience, skills, and projects.

## 🚀 Deployment

### Frontend: Vercel/Netlify
### Backend: Render/Railway/Heroku

See [server/README.md](server/README.md) for detailed deployment instructions.

## 📝 Available Scripts

```bash
npm run dev          # Start frontend dev server
npm run dev:server   # Start backend dev server
npm run build        # Build frontend for production
```

## 👤 Author

**Nitish Kumar**
- Email: nitishchauhan946@gmail.com
- LinkedIn: [er-nitish-kumar](https://www.linkedin.com/in/er-nitish-kumar/)

---

⭐ **Star this repo if you find it helpful!**
