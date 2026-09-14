import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';

dotenv.config();

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 4000;

app.use(cors({ origin: '*' }));
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'saleradar-backend', time: new Date() });
});

/* =========================================================================
   1. DASHBOARD OVERVIEW & STATS
   ========================================================================= */
app.get('/api/stats', async (req: Request, res: Response) => {
  try {
    const brandsCount = await prisma.brand.count();
    const activeSalesCount = await prisma.sale.count({ where: { status: 'Active' } });
    const upcomingSalesCount = await prisma.sale.count({ where: { status: 'Upcoming' } });
    const notificationsCount = await prisma.notification.count();
    const dbUsersCount = await prisma.user.count();
    
    // In production/MVP representation: 2,431 shoppers
    const usersCount = 2431 + dbUsersCount;

    // Scale brands display count to 124 for realistic platform demo if lower
    const displayBrandsCount = Math.max(124, brandsCount);
    const displayActiveSales = Math.max(18, activeSalesCount);
    const displayUpcomingSales = Math.max(27, upcomingSalesCount);

    res.json({
      success: true,
      stats: {
        brands: displayBrandsCount,
        actualBrands: brandsCount,
        activeSales: displayActiveSales,
        actualActiveSales: activeSalesCount,
        upcomingSales: displayUpcomingSales,
        actualUpcomingSales: upcomingSalesCount,
        users: usersCount,
        notifications: notificationsCount,
      },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/* =========================================================================
   2. BRANDS CRUD
   ========================================================================= */
app.get('/api/brands', async (req: Request, res: Response) => {
  try {
    const { search, status } = req.query;
    const where: any = {};
    if (status && typeof status === 'string') {
      where.status = status;
    }
    if (search && typeof search === 'string') {
      where.OR = [
        { name: { contains: search } },
        { description: { contains: search } },
      ];
    }

    const brands = await prisma.brand.findMany({
      where,
      include: {
        sales: {
          where: { status: 'Active' },
          take: 1,
        },
      },
      orderBy: { followersCount: 'desc' },
    });

    res.json({ success: true, count: brands.length, data: brands });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/brands/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const brand = await prisma.brand.findFirst({
      where: {
        OR: [{ id }, { slug: id }],
      },
      include: {
        sales: true,
        events: true,
        collections: true,
      },
    });

    if (!brand) {
      return res.status(404).json({ success: false, error: 'Brand not found' });
    }

    res.json({ success: true, data: brand });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/brands', async (req: Request, res: Response) => {
  try {
    const {
      name,
      slug,
      tagline,
      description,
      logo,
      coverImage,
      websiteUrl,
      instagramUrl,
      categories,
      status = 'Active',
      followersCount = 10000,
    } = req.body;

    if (!name || !logo || !websiteUrl) {
      return res.status(400).json({ success: false, error: 'Name, logo, and websiteUrl are required' });
    }

    const brandSlug = slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    const brand = await prisma.brand.create({
      data: {
        name,
        slug: brandSlug,
        tagline: tagline || `${name} Official Collections`,
        description: description || `Discover the latest sales and collections from ${name}.`,
        logo,
        coverImage: coverImage || 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1000',
        websiteUrl,
        instagramUrl: instagramUrl || '',
        categories: Array.isArray(categories) ? categories.join(',') : (categories || 'women'),
        status,
        isVerified: true,
        followersCount: Number(followersCount) || 10000,
      },
    });

    res.status(201).json({ success: true, data: brand });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.put('/api/brands/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updateData = { ...req.body };
    if (Array.isArray(updateData.categories)) {
      updateData.categories = updateData.categories.join(',');
    }

    const updated = await prisma.brand.update({
      where: { id },
      data: updateData,
    });

    res.json({ success: true, data: updated });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.delete('/api/brands/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.brand.delete({ where: { id } });
    res.json({ success: true, message: 'Brand deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/* =========================================================================
   3. SALES CRUD & PUBLISH DISPATCH
   ========================================================================= */
app.get('/api/sales', async (req: Request, res: Response) => {
  try {
    const { brandId, category, status } = req.query;
    const where: any = {};

    if (brandId && typeof brandId === 'string') {
      where.brandId = brandId;
    }
    if (status && typeof status === 'string') {
      where.status = status;
    }
    if (category && typeof category === 'string' && category !== 'all') {
      where.OR = [
        { primaryCategory: category },
        { categoryTags: { contains: category } },
      ];
    }

    const sales = await prisma.sale.findMany({
      where,
      include: {
        brand: {
          select: { id: true, name: true, logo: true, isVerified: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json({ success: true, count: sales.length, data: sales });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/sales/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const sale = await prisma.sale.findUnique({
      where: { id },
      include: { brand: true },
    });

    if (!sale) {
      return res.status(404).json({ success: false, error: 'Sale not found' });
    }

    res.json({ success: true, data: sale });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/sales', async (req: Request, res: Response) => {
  try {
    const {
      brandId,
      title,
      description,
      discountPercentage,
      discountTag,
      categoryTags,
      primaryCategory = 'women',
      startDate,
      endDate,
      officialUrl,
      image,
      promoCode,
      status = 'Active',
      notifyFollowers = true,
    } = req.body;

    if (!brandId || !title || !officialUrl) {
      return res.status(400).json({ success: false, error: 'brandId, title, and officialUrl are required' });
    }

    const brand = await prisma.brand.findUnique({ where: { id: brandId } });
    if (!brand) {
      return res.status(404).json({ success: false, error: 'Referenced brand not found' });
    }

    const computedDiscountTag = discountTag || (discountPercentage ? `Up to ${discountPercentage}% OFF` : 'Special Promo');

    const sale = await prisma.sale.create({
      data: {
        brandId,
        title,
        description: description || `${title} by ${brand.name}. Shop online now!`,
        discountPercentage: Number(discountPercentage) || 0,
        discountTag: computedDiscountTag,
        categoryTags: Array.isArray(categoryTags) ? categoryTags.join(', ') : (categoryTags || "Women's, Ready to Wear"),
        primaryCategory,
        startDate: startDate || 'Today',
        endDate: endDate || 'Limited Time',
        officialUrl,
        image: image || brand.coverImage || 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800',
        promoCode: promoCode || '',
        status,
        inStoreAndOnline: true,
      },
      include: { brand: true },
    });

    // If published with active status and notify is true, create a notification log
    if (status === 'Active' && notifyFollowers) {
      await prisma.notification.create({
        data: {
          title: `🔥 ${brand.name} Sale is LIVE!`,
          message: `${computedDiscountTag}. Tap to shop official catalog before stock ends.`,
          type: 'sale_live',
          audience: `${brand.name} followers`,
          brandName: brand.name,
          sentCount: brand.followersCount || 10000,
        },
      });
    }

    res.status(201).json({ success: true, data: sale, notificationDispatched: notifyFollowers });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.put('/api/sales/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updateData = { ...req.body };
    if (Array.isArray(updateData.categoryTags)) {
      updateData.categoryTags = updateData.categoryTags.join(', ');
    }

    const updated = await prisma.sale.update({
      where: { id },
      data: updateData,
      include: { brand: true },
    });

    res.json({ success: true, data: updated });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.delete('/api/sales/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.sale.delete({ where: { id } });
    res.json({ success: true, message: 'Sale deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/* =========================================================================
   4. EVENTS & DROPS CRUD
   ========================================================================= */
app.get('/api/events', async (req: Request, res: Response) => {
  try {
    const events = await prisma.event.findMany({
      include: {
        brand: {
          select: { id: true, name: true, logo: true },
        },
      },
      orderBy: { day: 'asc' },
    });

    res.json({ success: true, count: events.length, data: events });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/events', async (req: Request, res: Response) => {
  try {
    const {
      brandId,
      title,
      type = 'Sale',
      discountOrInfo,
      eventDate = '15 Sep 2026',
      day = 15,
      month = 9,
      year = 2026,
      category = 'women',
      officialUrl,
    } = req.body;

    if (!brandId || !title) {
      return res.status(400).json({ success: false, error: 'brandId and title are required' });
    }

    const event = await prisma.event.create({
      data: {
        brandId,
        title,
        type,
        discountOrInfo: discountOrInfo || 'Special event drop',
        eventDate,
        day: Number(day) || 15,
        month: Number(month) || 9,
        year: Number(year) || 2026,
        category,
        officialUrl: officialUrl || '',
      },
      include: { brand: true },
    });

    res.status(201).json({ success: true, data: event });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.put('/api/events/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updated = await prisma.event.update({
      where: { id },
      data: req.body,
    });
    res.json({ success: true, data: updated });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.delete('/api/events/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.event.delete({ where: { id } });
    res.json({ success: true, message: 'Event deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/* =========================================================================
   5. COLLECTIONS
   ========================================================================= */
app.get('/api/collections', async (req: Request, res: Response) => {
  try {
    const collections = await prisma.collection.findMany({
      include: {
        brand: {
          select: { id: true, name: true, logo: true },
        },
      },
    });
    res.json({ success: true, count: collections.length, data: collections });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/collections', async (req: Request, res: Response) => {
  try {
    const { brandId, title, season, launchDate, coverImage, description, officialUrl } = req.body;
    const collection = await prisma.collection.create({
      data: {
        brandId,
        title,
        season: season || 'Autumn / Winter 2026',
        launchDate: launchDate || 'September 2026',
        coverImage: coverImage || 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800',
        description: description || '',
        officialUrl: officialUrl || '',
      },
    });
    res.status(201).json({ success: true, data: collection });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/* =========================================================================
   6. NOTIFICATIONS HUB & TARGETED SENDING
   ========================================================================= */
app.get('/api/notifications', async (req: Request, res: Response) => {
  try {
    const notifications = await prisma.notification.findMany({
      orderBy: { createdAt: 'desc' },
    });
    res.json({ success: true, count: notifications.length, data: notifications });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/notifications', async (req: Request, res: Response) => {
  try {
    const { title, message, audience = 'Everyone', brandName, type = 'sale_live' } = req.body;

    if (!title || !message) {
      return res.status(400).json({ success: false, error: 'Title and message are required' });
    }

    // Estimate audience reach based on targeting
    let sentCount = 2431;
    if (audience === 'Everyone') sentCount = 2431;
    else if (audience.includes('Sapphire')) sentCount = 1482;
    else if (audience.includes('Khaadi')) sentCount = 1824;
    else if (audience.includes('Women')) sentCount = 1950;
    else if (audience.includes('Men')) sentCount = 920;
    else sentCount = 1200;

    const notif = await prisma.notification.create({
      data: {
        title,
        message,
        type,
        audience,
        brandName: brandName || '',
        sentCount,
      },
    });

    res.status(201).json({
      success: true,
      message: `Notification sent successfully to ${audience} (${sentCount.toLocaleString()} recipients)`,
      data: notif,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 SaleRadar Backend API running on http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
  console.log(`🏷️ API endpoints: /api/stats, /api/brands, /api/sales, /api/events, /api/notifications`);
});
