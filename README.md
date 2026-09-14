# SaleRadar Pakistan — Backend API

RESTful API backend for **SaleRadar Pakistan** ("Never Miss a Sale") — the fashion discovery and sale alert platform for top Pakistani fashion brands.

## Tech Stack
- **Runtime**: Node.js & TypeScript
- **Framework**: Express.js
- **Database & ORM**: SQLite with Prisma ORM (embedded zero-configuration database)
- **CORS & Middleware**: Express JSON body parser, CORS enabled for admin dashboard & mobile app

## Project Structure
```
saleradar-backend/
├── prisma/
│   ├── schema.prisma        # Database models (Brand, Sale, Event, Notification, User)
│   └── seed.ts              # Seed data for top Pakistani brands and live sales
├── src/
│   └── server.ts            # Express server & REST API endpoints
├── .env.example             # Template environment configuration
├── tsconfig.json            # TypeScript configuration
└── package.json
```

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
```bash
copy .env.example .env
```

### 3. Initialize Database & Seed
```bash
npx prisma db push
npx prisma db seed
```

### 4. Run Development Server
```bash
npm run dev
```

### 5. Build and Start Production Server
```bash
npm run build
npm start
```

API runs by default at `http://localhost:4000`.

## API Endpoints
- `GET /api/stats` - Dashboard analytics (brands, sales, events, users, notifications)
- `GET /api/brands` - List all brands (supports `?category=` filter)
- `POST /api/brands` - Create new brand
- `GET /api/sales` - List all sales (supports `?status=active|upcoming|ended`)
- `POST /api/sales` - Create new sale (automatically logs notification)
- `GET /api/events` - List calendar events
- `POST /api/events` - Create new event
- `GET /api/notifications` - Notification history
- `POST /api/notifications` - Send targeted push notification
