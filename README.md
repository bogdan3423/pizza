# 🍕 NostraPizza — Livrare Pizza în Dej, Cluj

Modern, mobile-first pizza delivery website built with **Next.js**, **TypeScript**, **Tailwind CSS**, **shadcn/ui**, **Firebase**, and **Nodemailer**.

## Tech Stack

- **Next.js 16** (App Router) · **TypeScript** · **Tailwind CSS v4** · **shadcn/ui**
- **Firebase Firestore** (orders & data) · **Firebase Storage** (images)
- **Nodemailer** (order email notifications)

## Setup

```bash
npm install
cp .env.local.example .env.local   # fill in Firebase + SMTP credentials
npm run dev                         # → http://localhost:3000
```

Optionally seed Firebase with demo data:

```bash
npx tsx scripts/seed.ts
```

## Features

- Guest checkout (no accounts)
- Cash on delivery only
- Slide-out cart drawer
- Category sidebar + search
- Order saved to Firestore + email to owner
- SEO-optimized, fully responsive, animated

## Build

```bash
npm run build && npm start
```
# pizza
