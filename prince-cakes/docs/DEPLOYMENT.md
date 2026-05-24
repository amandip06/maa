# 🚀 Deployment Guide — Prince Home Made Cakes and Chocolates

## Overview

The project has two parts:

| Part     | Recommended Deployment |
|----------|------------------------|
| Frontend | Vercel (free tier)     |
| Backend  | Render / Railway / VPS |
| Database | MongoDB Atlas (free)   |

---

## 1 — MongoDB Atlas Setup

1. Go to [mongodb.com/atlas](https://mongodb.com/atlas) → Create free cluster.
2. Create a database user (remember username + password).
3. Whitelist IP `0.0.0.0/0` (allow all) for cloud deployment.
4. Click **Connect → Connect your application** → copy the URI.
   It looks like: `mongodb+srv://user:password@cluster.mongodb.net/prince-cakes`

---

## 2 — Backend Deployment (Render.com — free)

1. Push your code to GitHub.
2. Go to [render.com](https://render.com) → New → Web Service.
3. Connect your GitHub repo, select the `backend/` folder as root.
4. **Build command:** `npm install`
5. **Start command:** `node server.js`
6. Add these Environment Variables:
   ```
   PORT=5000
   MONGODB_URI=mongodb+srv://...your atlas uri...
   JWT_SECRET=some_very_long_random_secret_string
   ADMIN_PASSWORD=admin07
   ADMIN_USERNAME=admin
   NODE_ENV=production
   FRONTEND_URL=https://your-frontend.vercel.app
   MAX_FILE_SIZE=5242880
   UPLOAD_PATH=./uploads
   ```
7. Click **Deploy**. Note the URL (e.g. `https://prince-cakes-api.onrender.com`).

> **Note:** Render free tier spins down after 15 min inactivity — first request may be slow.
> For production, use the paid tier or Railway.

---

## 3 — Frontend Deployment (Vercel — free)

1. Go to [vercel.com](https://vercel.com) → New Project → Import your repo.
2. Set **Root Directory** to `frontend/`.
3. Add these Environment Variables:
   ```
   NEXT_PUBLIC_API_URL=https://prince-cakes-api.onrender.com/api
   NEXT_PUBLIC_BACKEND_URL=https://prince-cakes-api.onrender.com
   NEXT_PUBLIC_WHATSAPP_NUMBER=91XXXXXXXXXX
   NEXT_PUBLIC_PHONE=+91-XXXXX-XXXXX
   NEXT_PUBLIC_ADDRESS=Haldia, West Bengal, India
   NEXT_PUBLIC_MAPS_EMBED_URL=https://www.google.com/maps/embed?pb=...your embed url...
   ```
4. Click **Deploy**. Vercel gives you a free `.vercel.app` domain.

---

## 4 — Seed the database

After backend is deployed, run seed locally pointing to Atlas:

```bash
cd backend
# Temporarily set MONGODB_URI to Atlas URI in .env
npm run seed
```

---

## 5 — Custom Domain (Optional)

- In Vercel dashboard → Domains → Add your domain.
- Point DNS A-record to Vercel's IP (shown in dashboard).
- Free SSL is automatic.

---

## 6 — Alternative: VPS Deployment (DigitalOcean / Hostinger)

### Backend (PM2 + Nginx)
```bash
# Install Node, npm, PM2
npm install -g pm2

# Clone and setup
cd backend && npm install && cp .env.example .env
# Fill in .env

# Start with PM2
pm2 start server.js --name prince-cakes-api
pm2 save && pm2 startup

# Nginx reverse proxy
# Point /api → localhost:5000
```

### Frontend
```bash
cd frontend && npm install && npm run build
pm2 start npm --name prince-cakes-frontend -- start
```

---

## 7 — Environment Variables Checklist

### Backend `.env`
- [ ] `MONGODB_URI` — your Atlas URI
- [ ] `JWT_SECRET` — long random string (32+ chars)
- [ ] `ADMIN_PASSWORD` — your chosen admin password
- [ ] `ADMIN_USERNAME` — your chosen admin username
- [ ] `FRONTEND_URL` — your Vercel URL (for CORS)

### Frontend `.env.local`
- [ ] `NEXT_PUBLIC_API_URL` — your backend API URL
- [ ] `NEXT_PUBLIC_BACKEND_URL` — your backend base URL
- [ ] `NEXT_PUBLIC_WHATSAPP_NUMBER` — format: `91XXXXXXXXXX` (no + or spaces)
- [ ] `NEXT_PUBLIC_PHONE` — display phone number
- [ ] `NEXT_PUBLIC_ADDRESS` — your business address

---

## 8 — After Deployment Checklist

- [ ] Open the website and verify all sections load
- [ ] Test dark/light mode toggle
- [ ] Test WhatsApp button opens correct number
- [ ] Login to `/admin/login` and verify dashboard
- [ ] Upload a gallery image from admin
- [ ] Submit an order enquiry form
- [ ] Submit a review (then approve it from admin)
- [ ] Verify admin logout works

---

## Support

For issues, check `backend/` logs on Render dashboard or run:
```bash
pm2 logs prince-cakes-api
```
