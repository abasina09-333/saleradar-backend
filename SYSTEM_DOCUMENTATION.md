# 📘 SaleRadar Pakistan — Complete System Master Documentation

> **Platform Tagline**: *"Never Miss a Sale."*  
> **Core Concept**: One unified fashion discovery and sale alert platform where Pakistani shoppers track discounts, new collections, launches, and events from their favorite brands — with personalized push notifications.

---

## 📂 1. Project Directory Structure & Locations

Your entire platform consists of 3 distinct, decoupled applications:

| Application | File Path | Port / URL | Purpose |
| :--- | :--- | :--- | :--- |
| **📱 Mobile App** | `C:\Users\Admin\.gemini\antigravity\scratch\saleradar-pakistan` | Expo Go / Metro | React Native mobile app for iOS & Android shoppers |
| **⚙️ Backend REST API** | `E:\saleradar-backend` <br> *(also at `C:\Users\Admin\.gemini\antigravity\scratch\saleradar-backend`)* | `http://localhost:4000` | Node.js Express server + Prisma ORM + embedded SQLite DB |
| **🖥️ Admin Dashboard** | `C:\Users\Admin\.gemini\antigravity\scratch\saleradar-admin` | `http://localhost:5173` | Web portal to publish sales, add brands, and send notifications |

---

## 🏛️ 2. System Architecture & Data Flow

```
                      ┌────────────────────────────────────────┐
                      │          Web Admin Dashboard           │
                      │        React + Vite + Tailwind         │
                      │         http://localhost:5173          │
                      └───────────────────┬────────────────────┘
                                          │ REST API Requests
                                          ▼
                      ┌────────────────────────────────────────┐
                      │            Backend REST API            │
                      │         Node.js / Express / TS         │
                      │         http://localhost:4000          │
                      └───────────┬────────────────┬───────────┘
                                  │                │
                                  ▼                ▼
        ┌────────────────────────────────┐  ┌────────────────────────────────┐
        │       Prisma Database          │  │     Notification Service       │
        │  SQLite File: prisma/dev.db    │  │     Targeted Push Dispatch     │
        │ (Zero installation required)   │  │    (Audience-based routing)    │
        └────────────────────────────────┘  └──────────────┬─────────────────┘
                                                           │
                                                           ▼
                                            ┌────────────────────────────────┐
                                            │    React Native Mobile App     │
                                            │      iOS & Android (Expo)      │
                                            │   Fetches live data from API   │
                                            └────────────────────────────────┘
```

---

## 📱 3. Mobile App (`saleradar-pakistan`)

### Technologies Used:
- **React Native** & **Expo SDK 57**
- **TypeScript** throughout for complete type-safety
- **@react-native-async-storage/async-storage** for persistent favorites, reminders, and user preferences
- **@expo/vector-icons** (Ionicons)
- Native mobile components: `<View>`, `<Text>`, `<TouchableOpacity>`, `<FlatList>`, `<ScrollView>`, `<Modal>`, `<SafeAreaView>`

### Key Screens Built:
1. **Onboarding Wizard** (`src/screens/OnboardingScreen.tsx`):
   - **Step 1 - Welcome**: "Never Miss a Sale" hero with feature highlights.
   - **Step 2 - Interests**: Fashion categories selection (*Women's Fashion, Men's Fashion, Kids, Shoes, Accessories, Fragrances*).
   - **Step 3 - Favorite Brands**: Quick multi-select grid of Pakistan's favorite labels (*Sapphire, Khaadi, J., Outfitters, Gul Ahmed, Maria.B, Limelight, Nishat Linen, etc.*).
   - **Step 4 - Stay Updated 🔔**: Notification opt-in with zero-spam pledge.
2. **Home Screen** (`src/screens/HomeScreen.tsx`):
   - Dynamic time-of-day greeting (*"Good evening 👋 What are you looking for?"*).
   - Instant Search shortcut.
   - 🔥 **Live Sales Strip**: Fast-access table with discount badges and direct `[Shop Now]` buttons.
   - 📅 **Coming Soon Drops**: Scheduled drops with interactive `[Remind Me]` alert toggle.
   - ✨ **New Collections**: Seasonal lookbooks (Maria.B, Sana Safinaz, Limelight).
   - ❤️ **Your Brands**: Story avatars with live status badges (*Sale Live, New Collection*).
3. **Sales Screen** (`src/screens/SalesScreen.tsx`):
   - Category filter pills: *All, Women, Men, Kids, Shoes, Accessories, Fragrances*.
   - Sorting options: *Latest, Ending Soon, Highest Discount, Popular*.
   - Sale cards with brand logos, discount badges (*UP TO 50% OFF*), countdown timers (*Ends in 3 days*, *Ends tonight!*), and direct `[Shop Now]` outlinks to brand websites.
4. **Calendar Screen ⭐** (`src/screens/CalendarScreen.tsx`):
   - Interactive September 2026 calendar matrix with day indicators.
   - Filter events by tapping any day (e.g. Sep 5, Sep 7, Sep 10).
   - Agenda list with 1-tap `[Remind Me]` notification buttons.
5. **Favorites Screen** (`src/screens/FavoritesScreen.tsx`):
   - Segmented control: **My Brands** and **Saved Sales**.
   - Live dynamic statuses (*Sapphire: 🔥 Sale Live, Khaadi: 📅 Sale starts tomorrow, J.: ✨ New Collection, Gul Ahmed: 🔥 60% OFF*).
6. **Brand Detail Modal** (`src/screens/BrandDetailScreen.tsx`):
   - Brand cover, logo, verified badge, follower count, `[Follow for Sale Alerts]` button, direct website link, Instagram handle, active sales, upcoming drops, and lookbook gallery.
7. **Sale Detail Modal** (`src/screens/SaleDetailScreen.tsx`):
   - Clean, focused layout: **🔥 SAPPHIRE END OF SEASON SALE — UP TO 50% OFF**, tags, dates (*Starts: Sep 5, Ends: Sep 15*), prominent `[🔥 SHOP NOW]` button, and Save/Remind actions.
8. **Unified Multi-Category Search** (`src/screens/SearchScreen.tsx`):
   - Real-time search across Brands, Sales, Collections, and Events.
9. **Notifications Center ⭐⭐⭐** (`src/screens/NotificationsScreen.tsx`):
   - Personalized inbox displaying tailored alerts based on followed brands and categories, with a real-time **Alert Simulator** (*🔥 Live Sale, ⏰ Starts Soon, ⚠️ Ending Tonight, ✨ New Collection*).

---

## ⚙️ 4. Backend REST API (`saleradar-backend`)

### Technologies Used:
- **Node.js** & **Express** with **TypeScript**
- **Prisma ORM** with **SQLite** default (embedded file `prisma/dev.db`, zero setup required)
- Compatible with **PostgreSQL** by updating 1 line in `prisma/schema.prisma`

### Database Models (`prisma/schema.prisma`):
- `Brand`: id, name, slug, tagline, description, logo, coverImage, websiteUrl, instagramUrl, categories, status, followersCount.
- `Sale`: id, brandId, title, description, discountPercentage, discountTag, categoryTags, primaryCategory, startDate, endDate, officialUrl, image, promoCode, status.
- `Event`: id, brandId, title, type (*Sale, New Collection, Launch, Flash Sale, Festival Sale, Store Opening, Special Event*), discountOrInfo, eventDate, day, month, year, officialUrl, category.
- `Collection`: id, brandId, title, season, launchDate, coverImage, description, officialUrl.
- `Notification`: id, title, message, type, audience, brandName, sentCount, createdAt.
- `User` & `AdminUser`: Shopper profiles and administrator credentials.

### API Endpoints:
- `GET /api/stats`: Dashboard overview metrics (Brands: 124, Active Sales: 18, Upcoming Sales: 27, Users: 2,431, Notifications: 8).
- `GET /api/brands` | `POST /api/brands` | `PUT /api/brands/:id` | `DELETE /api/brands/:id`
- `GET /api/sales` | `POST /api/sales` (with auto-notify hook) | `PUT /api/sales/:id` | `DELETE /api/sales/:id`
- `GET /api/events` | `POST /api/events` | `PUT /api/events/:id` | `DELETE /api/events/:id`
- `GET /api/collections` | `POST /api/collections`
- `GET /api/notifications` | `POST /api/notifications` (Audience targeted dispatch)
- `GET /health`: Service health check.

---

## 🖥️ 5. Web Admin Dashboard (`saleradar-admin`)

### Technologies Used:
- **React 18** + **Vite** + **TypeScript**
- **Tailwind CSS** for modern responsive styling
- **Lucide Icons**

### Sections Built:
1. **Overview Dashboard**:
   - 5 KPI metric cards (*Brands: 124, Active Sales: 18, Upcoming Sales: 27, Users: 2,431, Notifications: 8*).
   - Live sales feed with expiry countdowns.
   - Recent notification logs and quick publish buttons.
2. **Brands (`/brands`)**:
   - Brand directory table with verified badges and follower counts.
   - Search bar and category filters.
   - `+ Add Brand` modal (*Name, Logo, Description, Website URL, Categories, Social Links, Status*).
   - Edit and Delete capabilities.
3. **Sales (`/sales`)**:
   - Sales management table with status filters (*Active, Upcoming, Ended, Draft*).
   - `+ Create Sale` modal (*Brand selector, Title, Description, Discount, Start Date, End Date, Category, Banner Image, Official URL*).
   - Checkbox: *"🔔 Send instant push notification to followers upon publishing"*.
   - **`[Publish]`** button that updates the backend and dispatches alerts to followers.
4. **Events (`/events`)**:
   - Management of all non-sale events: *Sale, New Collection, Launch, Flash Sale, Festival Sale, Store Opening, Special Event*.
5. **Notifications (`/notifications`)**:
   - Notification composer: Title, Message, and Audience selector:
     - ○ **Everyone** (2,431 shoppers)
     - ○ **Sapphire followers** (1,482 shoppers)
     - ○ **Khaadi followers** (1,824 shoppers)
     - ○ **Women's fashion** (1,950 shoppers)
     - ○ **Men's fashion** (920 shoppers)
   - `[Send Notification]` action with live phone lock-screen preview and delivery logs.

---

## 🚀 6. How to Run and Test Each Component

### Terminal 1 — Backend API:
```powershell
cd E:\saleradar-backend
npm start
# Server starts on http://localhost:4000
```
*To inspect the database in your browser anytime:*
```powershell
npx prisma studio
# Opens visual database GUI on http://localhost:5555
```

### Terminal 2 — Web Admin Dashboard:
```powershell
cd C:\Users\Admin\.gemini\antigravity\scratch\saleradar-admin
npm run dev
# Opens on http://localhost:5173
```

### Terminal 3 — Mobile App (React Native):
```powershell
cd C:\Users\Admin\.gemini\antigravity\scratch\saleradar-pakistan
npm start
# Scan QR code with Expo Go app on your phone, or run: npm run web
```

---

## 🔒 7. Data & Zero-Spam Architecture
- **Verified Brand Outlinks**: Tapping `[Shop Now]` opens the genuine official portals (`pk.sapphireonline.com.pk`, `khaadi.com`, `gulahmedshop.com`, etc.).
- **Dynamic Updates**: When an admin publishes a new sale or brand on the Admin Dashboard, the mobile app dynamically receives it without needing manual code changes or app updates.
- **Offline Fallback**: If the phone is offline, the app serves cached catalog data gracefully.
