# Temporary Email Service

A simple, self-hosted temporary email service built with React, Node.js, Express, and SQLite. Receive emails on disposable addresses without signup - perfect for testing and avoiding spam!

## Features

- 🎯 **Generate random temporary email addresses**
- 📧 **Receive real emails** via built-in SMTP server
- 🔄 **Auto-refresh** inbox every 12 seconds
- 🗑️ **Auto-cleanup** - emails expire after 1 hour
- 📎 **Attachment support**
- 🎨 **Clean, responsive UI** (mobile-friendly)
- 💾 **SQLite database** - no external services needed
- 🚀 **Zero configuration** - works out of the box locally

## Tech Stack

**Frontend:**
- React + Vite
- Tailwind CSS
- Axios
- React Icons

**Backend:**
- Node.js + Express
- SMTP Server (smtp-server)
- SQLite (better-sqlite3)
- Nodemailer (for testing)

## Prerequisites

- **Node.js** v20+ (you have v22.14.0 ✅)
- **npm** v10+ (you have v10.9.2 ✅)

Optional: If `better-sqlite3` fails to build on Windows, install build tools:
```powershell
npm install --global --production windows-build-tools
```

## Installation

### 1. Install dependencies

From the project root:

```bash
npm install
```

This installs dependencies for both frontend and backend (monorepo setup).

### 2. Configuration

Backend environment variables are already set in `backend/.env`:

```env
PORT=4000                          # API server port
SMTP_PORT=2525                     # SMTP server port (use 2525 for local dev)
DOMAINS=tempm.local,tempmail.test  # Accepted email domains
EMAIL_TTL_MS=3600000               # Email lifetime (1 hour)
ADDRESS_TTL_MS=3600000             # Address lifetime (1 hour)
CORS_ORIGIN=*                      # CORS policy (allow all for local dev)
ATTACH_DIR=../storage/attachments  # Attachment storage path
AUTO_CREATE_ADDRESSES=true         # Auto-create addresses on first email
```

## Running Locally

### Option 1: Run both frontend + backend together (easiest)

```bash
npm run dev
```

This starts:
- ✅ Backend API on `http://localhost:4000`
- ✅ SMTP server on `localhost:2525`
- ✅ Frontend on `http://localhost:5173`

Open `http://localhost:5173` in your browser!

### Option 2: Run separately

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

## Testing Locally

The service works great for local testing! Here's how to send a test email:

### 1. Generate an email address

- Open `http://localhost:5173` in your browser
- A random address like `abc123xyz@tempm.local` will be generated
- Copy the address

### 2. Send a test email

**Terminal 3:**
```bash
cd backend
npm run dev:test -- abc123xyz@tempm.local
```

Replace `abc123xyz@tempm.local` with your generated address.

### 3. Check your inbox

- The email will appear in the UI within seconds
- Or wait ~12 seconds for auto-refresh

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/generate` | Generate a new random email address |
| GET | `/api/emails/:address` | Get all emails for an address |
| DELETE | `/api/emails/:id` | Delete a specific email |
| DELETE | `/api/address/:address` | Delete all emails for an address |

## How It Works

### Local Development (Current Setup)

```
┌─────────────┐         ┌──────────────┐         ┌──────────┐
│   Browser   │────────▶│   Frontend   │────────▶│   API    │
│ localhost:  │         │  (React/Vite)│         │ :4000    │
│   5173      │◀────────│              │◀────────│          │
└─────────────┘         └──────────────┘         └────┬─────┘
                                                       │
       ┌────────────────────────────────────────────  │
       │                                                │
  ┌────▼───────┐      ┌──────────┐             ┌──────▼────┐
  │Test Sender │─────▶│  SMTP    │────────────▶│  SQLite   │
  │(nodemailer)│      │  :2525   │             │  Database │
  └────────────┘      └──────────┘             └───────────┘
```

### Real Internet Emails (Requires Additional Setup)

To receive emails from actual websites (Facebook, Twitter, etc.), you need:

1. **A domain name** (e.g., `yourdomain.com` - costs ~$10-15/year)
2. **A server with public IP** (VPS or home server with port forwarding)
3. **MX DNS record** pointing to your server
4. **Port 25 open** on your firewall/router
5. **Change SMTP_PORT to 25** in `.env`

**Note:** Most free hosting platforms (including Netlify) block port 25, so you'll need:
- Railway.app (free tier)
- DigitalOcean ($5/month)
- AWS EC2 (free tier)
- Or your own PC with port forwarding

## Deployment

### Frontend to Netlify (Free)

```bash
# Build frontend
npm run build

# Output is in frontend/dist
# Drag-and-drop to Netlify or use netlify-cli
```

Set environment variable on Netlify:
```
VITE_API_BASE=https://your-backend-url.com
```

### Backend to Railway/Render (Free Tier)

1. Push code to GitHub
2. Connect Railway/Render to your repo
3. Set environment variables
4. Deploy!

**Important:** For real emails, you still need a domain + MX records + port 25.

## File Structure

```
temp-emails/
├── backend/
│   ├── src/
│   │   ├── index.js      # Entry point
│   │   ├── api.js        # REST API routes
│   │   ├── smtp.js       # SMTP server
│   │   ├── db.js         # SQLite database
│   │   ├── cleanup.js    # TTL cleanup job
│   │   └── utils.js      # Helpers
│   ├── dev/
│   │   └── send-test.js  # Test email sender
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── hooks/        # Custom hooks
│   │   ├── lib/          # API helpers
│   │   ├── App.jsx       # Main app
│   │   └── index.css     # Tailwind CSS
│   ├── package.json
│   └── .env
├── storage/
│   └── attachments/      # Email attachments
├── package.json          # Workspace root
└── README.md
```

## Troubleshooting

### Backend won't start

**Problem:** `better-sqlite3` build fails
**Solution:** Install Windows Build Tools:
```powershell
npm install --global --production windows-build-tools
```

### Emails not appearing

**Problem:** Emails sent but don't show in UI
**Solution:**
1. Check backend console for errors
2. Ensure domain matches (e.g., `@tempm.local` or `@tempmail.test`)
3. Try the test sender script
4. Check if firewall is blocking port 2525

### CORS errors

**Problem:** Frontend can't connect to backend
**Solution:**
- Make sure backend is running on port 4000
- Check `.env` file: `CORS_ORIGIN=*`
- Clear browser cache

### Frontend blank screen

**Problem:** White screen in browser
**Solution:**
1. Open browser console (F12)
2. Check for errors
3. Ensure backend is running
4. Try `npm install` again in frontend folder

## Security Notes

⚠️ **This is meant for personal/development use!**

- No authentication - anyone can access any email
- SMTP has no security (no TLS/SSL)
- Rate limiting not included
- Don't use for sensitive data
- Don't expose to public internet without hardening

For production use:
- Add rate limiting
- Implement authentication
- Use HTTPS/TLS
- Restrict CORS
- Add captcha for address generation

## License

MIT - Do whatever you want with it!

## Support

Need help? Check:
- Backend logs: Look at terminal where `npm run dev` is running
- Frontend console: Press F12 in browser
- Database: `backend/emails.db` (SQLite file)

## Credits

Built by following best practices for:
- React + Vite + Tailwind CSS
- Node.js + Express + SQLite
- SMTP email handling

---

**Enjoy spam-free email testing! 🚀**
