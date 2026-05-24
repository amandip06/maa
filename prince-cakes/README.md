# 🎂 Prince Home Made Cakes and Chocolates

A premium full-stack website for **Prince Home Made Cakes and Chocolates** owned by **Arpita Singh**.

## ✨ Features

- Beautiful Light (green) / Dark (chocolate brown) mode
- Animated hero, gallery, counters, reviews, FAQs
- Admin dashboard with JWT authentication
- MongoDB-backed products, gallery, reviews, orders
- WhatsApp integration
- Fully mobile responsive
- PWA support

## 🗂 Project Structure

```
prince-cakes/
├── frontend/          # Next.js + Tailwind + Framer Motion
├── backend/           # Node.js + Express + MongoDB
├── docs/              # Deployment guide
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup
```bash
cd backend
cp .env.example .env        # Fill in your values
npm install
npm run seed                # Seed sample data
npm run dev
```

### Frontend Setup
```bash
cd frontend
cp .env.example .env.local  # Fill in your values
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 🔐 Admin Access

Navigate to `/admin/login`  
Default password is set in `ADMIN_PASSWORD` env variable.

## 📦 Tech Stack

| Layer      | Tech                              |
|------------|-----------------------------------|
| Frontend   | Next.js 14, Tailwind CSS, Framer Motion |
| Backend    | Node.js, Express 5, MongoDB, Mongoose |
| Auth       | JWT (admin only)                  |
| Images     | Multer + local storage            |
| Animations | Framer Motion, CSS keyframes      |

## 🌐 Deployment

See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)
