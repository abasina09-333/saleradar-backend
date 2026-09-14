import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding SaleRadar Pakistan database...');

  // Clean existing records
  await prisma.notification.deleteMany();
  await prisma.event.deleteMany();
  await prisma.collection.deleteMany();
  await prisma.sale.deleteMany();
  await prisma.brand.deleteMany();
  await prisma.user.deleteMany();
  await prisma.adminUser.deleteMany();

  // Admin User
  await prisma.adminUser.create({
    data: {
      username: 'admin',
      email: 'admin@saleradar.pk',
      role: 'superadmin',
    },
  });

  // Seed Brands
  const brandsData = [
    {
      id: 'sapphire',
      name: 'Sapphire',
      slug: 'sapphire',
      tagline: 'Pure Style, Modern Craftsmanship',
      description: "One of Pakistan's most loved high-street fashion retailers, known for high-quality unstitched fabrics, ready-to-wear pret, western essentials, beauty, and home textiles.",
      logo: 'https://images.unsplash.com/photo-1544441893-675973e31985?w=200&auto=format&fit=crop&q=80',
      coverImage: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1000&auto=format&fit=crop&q=80',
      websiteUrl: 'https://pk.sapphireonline.com.pk',
      instagramUrl: 'https://instagram.com/sapphirepakistan',
      categories: 'women,men,kids,shoes,fragrances',
      status: 'Active',
      isVerified: true,
      followersCount: 148200,
    },
    {
      id: 'khaadi',
      name: 'Khaadi',
      slug: 'khaadi',
      tagline: 'Woven in Tradition, Tailored for Today',
      description: 'Pioneering Pakistani hand-woven craft and modern global fashion. Offering unstitched, pret, western silhouettes, fragrances, and home decor.',
      logo: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=200&auto=format&fit=crop&q=80',
      coverImage: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1000&auto=format&fit=crop&q=80',
      websiteUrl: 'https://pk.khaadi.com',
      instagramUrl: 'https://instagram.com/khaadi',
      categories: 'women,kids,fragrances,accessories',
      status: 'Active',
      isVerified: true,
      followersCount: 182400,
    },
    {
      id: 'outfitters',
      name: 'Outfitters',
      slug: 'outfitters',
      tagline: 'Youth Culture, Streetwear & Everyday Urban',
      description: "Pakistan's leading youth lifestyle and streetwear brand, delivering western trends, denim, footwear, and vibrant accessories for men, women, and juniors.",
      logo: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=200&auto=format&fit=crop&q=80',
      coverImage: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1000&auto=format&fit=crop&q=80',
      websiteUrl: 'https://outfitters.com.pk',
      instagramUrl: 'https://instagram.com/outfitters_pk',
      categories: 'men,women,kids,shoes,accessories',
      status: 'Active',
      isVerified: true,
      followersCount: 96700,
    },
    {
      id: 'gulahmed',
      name: 'Gul Ahmed',
      slug: 'gul-ahmed',
      tagline: 'Timeless Heritage & Contemporary Ideas',
      description: 'A household name in Pakistani textile and retail, featuring Ideas Pret, unstitched luxury lawn, men\'s eastern apparel, and home living.',
      logo: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&auto=format&fit=crop&q=80',
      coverImage: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1000&auto=format&fit=crop&q=80',
      websiteUrl: 'https://www.gulahmedshop.com',
      instagramUrl: 'https://instagram.com/gulahmedfashion',
      categories: 'women,men,kids,shoes,accessories',
      status: 'Active',
      isVerified: true,
      followersCount: 124500,
    },
    {
      id: 'j',
      name: 'J.',
      slug: 'j-junaid-jamshed',
      tagline: 'Pure Eastern Elegance & Royal Scents',
      description: 'Renowned for premium men\'s and women\'s traditional wear, majestic wasket collections, artisanal footwear, and internationally celebrated Arabian attars.',
      logo: 'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?w=200&auto=format&fit=crop&q=80',
      coverImage: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1000&auto=format&fit=crop&q=80',
      websiteUrl: 'https://www.junaidjamshed.com',
      instagramUrl: 'https://instagram.com/j.junaidjamshed',
      categories: 'men,women,kids,fragrances,accessories',
      status: 'Active',
      isVerified: true,
      followersCount: 165000,
    },
    {
      id: 'mariab',
      name: 'Maria.B',
      slug: 'maria-b',
      tagline: "Pakistan's Most Diverse Fashion Designer",
      description: 'From luxury pret, formal lawn, and velvet edits to ready-to-wear bridal masterpieces and the beloved Mprints casual range.',
      logo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
      coverImage: 'https://images.unsplash.com/photo-1518049362265-d5b2a6467637?w=1000&auto=format&fit=crop&q=80',
      websiteUrl: 'https://www.mariab.pk',
      instagramUrl: 'https://instagram.com/mariabofficial',
      categories: 'women,kids,fragrances,accessories',
      status: 'Active',
      isVerified: true,
      followersCount: 141000,
    },
    {
      id: 'limelight',
      name: 'Limelight',
      slug: 'limelight',
      tagline: 'Trendy, Affordable & Everyday Ready',
      description: 'A fast-fashion powerhouse offering accessible ready-to-wear kurtis, western shirts, bags, footwear, and jewelry for modern Pakistani women.',
      logo: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=200&auto=format&fit=crop&q=80',
      coverImage: 'https://images.unsplash.com/photo-1470309864661-68328b2cd0a5?w=1000&auto=format&fit=crop&q=80',
      websiteUrl: 'https://www.limelight.pk',
      instagramUrl: 'https://instagram.com/limelight.pret',
      categories: 'women,kids,shoes,accessories',
      status: 'Active',
      isVerified: true,
      followersCount: 108300,
    },
    {
      id: 'sanasafinaz',
      name: 'Sana Safinaz',
      slug: 'sana-safinaz',
      tagline: 'Epitome of Haute Couture & Contemporary Chic',
      description: 'Luxury fashion icons in South Asia, crafting trendsetting silhouettes, silk pret, and seasonal festive couture collections.',
      logo: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=200&auto=format&fit=crop&q=80',
      coverImage: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1000&auto=format&fit=crop&q=80',
      websiteUrl: 'https://www.sanasafinaz.com',
      instagramUrl: 'https://instagram.com/sanasafinazofficial',
      categories: 'women,shoes,accessories',
      status: 'Active',
      isVerified: true,
      followersCount: 119800,
    },
  ];

  for (const b of brandsData) {
    await prisma.brand.create({ data: b });
  }

  // Seed Sales
  const salesData = [
    {
      id: 'sale-sapphire-end-of-season',
      brandId: 'sapphire',
      title: 'End of Season Sale',
      description: 'The most anticipated fashion event of the season is here! Enjoy up to 50% off on premium stitched Pret, unstitched luxury lawn, western daily wear, sleepwear, and menswear.',
      discountPercentage: 50,
      discountTag: 'Up to 50% OFF',
      categoryTags: "Women's, Ready to Wear, Unstitched, Western",
      primaryCategory: 'women',
      startDate: '05 Sep 2026',
      endDate: '15 Sep 2026',
      officialUrl: 'https://pk.sapphireonline.com.pk/pages/sale',
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&auto=format&fit=crop&q=80',
      status: 'Active',
      inStoreAndOnline: true,
      popularScore: 99,
      promoCode: 'EOSS50',
    },
    {
      id: 'sale-gulahmed-clearance',
      brandId: 'gulahmed',
      title: 'The Great Clearance Sale',
      description: 'Huge price drop across thousands of articles! Get flat & up to 60% discount on Ideas Pret kurtas, 3-piece unstitched luxury lawn suits, and formal men\'s collection.',
      discountPercentage: 60,
      discountTag: 'Up to 60% OFF',
      categoryTags: 'Ideas Pret, Unstitched, Men\'s Fabric, Home Living',
      primaryCategory: 'women',
      startDate: '01 Sep 2026',
      endDate: '08 Sep 2026',
      officialUrl: 'https://www.gulahmedshop.com/sale',
      image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&auto=format&fit=crop&q=80',
      status: 'Active',
      inStoreAndOnline: true,
      popularScore: 95,
      promoCode: 'CLEAR60',
    },
    {
      id: 'sale-khaadi-flash',
      brandId: 'khaadi',
      title: 'Mid-Season Flash Sale',
      description: 'Khaadi limited-time flash discount kicks off with Flat 40% OFF on selected vibrant stitched tunics, matching separates, and hand-embroidered shawls.',
      discountPercentage: 40,
      discountTag: 'Flat 40% OFF',
      categoryTags: 'Stitched Pret, Fabrics, Khaadi Khas, Kids',
      primaryCategory: 'women',
      startDate: '07 Sep 2026',
      endDate: '10 Sep 2026',
      officialUrl: 'https://pk.khaadi.com/sale.html',
      image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800&auto=format&fit=crop&q=80',
      status: 'Upcoming',
      inStoreAndOnline: true,
      popularScore: 92,
      promoCode: 'FLASH40',
    },
    {
      id: 'sale-outfitters-urban',
      brandId: 'outfitters',
      title: 'Urban Clearance Fest',
      description: 'Upgrade your street style wardrobe with graphic tees, cargo joggers, oversized hoodies, statement sneakers, and trending denim. Flat 30% off selected styles.',
      discountPercentage: 30,
      discountTag: 'Up to 30% OFF',
      categoryTags: "Streetwear, Denim, Men's, Footwear, Juniors",
      primaryCategory: 'men',
      startDate: '03 Sep 2026',
      endDate: '14 Sep 2026',
      officialUrl: 'https://outfitters.com.pk/collections/special-prices',
      image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&auto=format&fit=crop&q=80',
      status: 'Active',
      inStoreAndOnline: true,
      popularScore: 88,
      promoCode: 'URBAN30',
    },
    {
      id: 'sale-j-festive-kurta',
      brandId: 'j',
      title: 'Festive Kurta & Attar Promo',
      description: 'Premium cotton and wash-and-wear shalwar kameez, bespoke wasket waistcoats, and world-class oriental fragrances on special promotional pricing.',
      discountPercentage: 40,
      discountTag: 'Up to 40% OFF',
      categoryTags: "Men's Kurta, Wasket, Royal Attar",
      primaryCategory: 'men',
      startDate: '04 Sep 2026',
      endDate: '12 Sep 2026',
      officialUrl: 'https://www.junaidjamshed.com/promotions.html',
      image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&auto=format&fit=crop&q=80',
      status: 'Active',
      inStoreAndOnline: true,
      popularScore: 86,
    },
  ];

  for (const s of salesData) {
    await prisma.sale.create({ data: s });
  }

  // Seed Events
  const eventsData = [
    {
      id: 'event-1',
      brandId: 'sapphire',
      title: 'End of Season Sale',
      type: 'Sale',
      discountOrInfo: 'Up to 50% OFF nationwide & online',
      eventDate: '05 Sep 2026',
      day: 5,
      month: 9,
      year: 2026,
      category: 'women',
      officialUrl: 'https://pk.sapphireonline.com.pk/pages/sale',
    },
    {
      id: 'event-2',
      brandId: 'khaadi',
      title: 'Flash Sale (Limited 72 Hours)',
      type: 'Flash Sale',
      discountOrInfo: 'Flat 40% OFF Stitched Tunics',
      eventDate: '07 Sep 2026',
      day: 7,
      month: 9,
      year: 2026,
      category: 'women',
      officialUrl: 'https://pk.khaadi.com/sale.html',
    },
    {
      id: 'event-3',
      brandId: 'gulahmed',
      title: 'Fall Luxury Lawn & Khaddar Launch',
      type: 'New Collection',
      discountOrInfo: 'Exclusive early bird lookbook & pre-orders',
      eventDate: '10 Sep 2026',
      day: 10,
      month: 9,
      year: 2026,
      category: 'women',
      officialUrl: 'https://www.gulahmedshop.com',
    },
    {
      id: 'event-4',
      brandId: 'outfitters',
      title: 'Mid-Season Clearance Finale',
      type: 'Sale',
      discountOrInfo: 'Extra 15% OFF on buy 3 items or more',
      eventDate: '14 Sep 2026',
      day: 14,
      month: 9,
      year: 2026,
      category: 'men',
      officialUrl: 'https://outfitters.com.pk',
    },
    {
      id: 'event-5',
      brandId: 'sanasafinaz',
      title: 'Velvet Couture & Formal Preview',
      type: 'Launch',
      discountOrInfo: 'Limited edition bridal & party wear showcase',
      eventDate: '18 Sep 2026',
      day: 18,
      month: 9,
      year: 2026,
      category: 'women',
      officialUrl: 'https://www.sanasafinaz.com',
    },
    {
      id: 'event-6',
      brandId: 'mariab',
      title: 'Kids Festive Extravaganza',
      type: 'Festival Sale',
      discountOrInfo: 'Flat 30% OFF on festive girl & boy outfits',
      eventDate: '21 Sep 2026',
      day: 21,
      month: 9,
      year: 2026,
      category: 'kids',
      officialUrl: 'https://www.mariab.pk',
    },
  ];

  for (const e of eventsData) {
    await prisma.event.create({ data: e });
  }

  // Seed Collections
  const collectionsData = [
    {
      id: 'col-1',
      brandId: 'mariab',
      title: 'Mprints Velvet & Linen Fall Edit',
      season: 'Autumn / Winter 2026',
      launchDate: '01 Sep 2026',
      coverImage: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&auto=format&fit=crop&q=80',
      description: 'An opulent fusion of heavy velvet borders, Kashmiri shawl inspirations, and breezy linen suits tailored for the changing seasons.',
      officialUrl: 'https://www.mariab.pk/collections/new-arrivals.html',
    },
    {
      id: 'col-2',
      brandId: 'sanasafinaz',
      title: 'Nouveau Silk & Organza Pret',
      season: 'Festive Luxury 2026',
      launchDate: '03 Sep 2026',
      coverImage: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&auto=format&fit=crop&q=80',
      description: 'High drama silhouettes, exquisite organza inlays, hand-worked pearl motifs, and raw silk cigarette pants.',
      officialUrl: 'https://www.sanasafinaz.com/pk/ready-to-wear.html',
    },
  ];

  for (const c of collectionsData) {
    await prisma.collection.create({ data: c });
  }

  // Seed Notifications (8 records)
  const notificationsData = [
    {
      title: '🔥 Sapphire Sale is LIVE!',
      message: "Up to 50% OFF on Women's Ready to Wear & Unstitched. Don't miss it.",
      type: 'sale_live',
      audience: 'Sapphire followers',
      brandName: 'Sapphire',
      sentCount: 148200,
    },
    {
      title: '⏰ Khaadi Sale starts tomorrow!',
      message: 'Flat 40% OFF Flash Sale begins at 12:00 AM. Set your reminder now.',
      type: 'upcoming',
      audience: 'Khaadi followers',
      brandName: 'Khaadi',
      sentCount: 182400,
    },
    {
      title: '⚠️ Gul Ahmed Sale ends tonight!',
      message: 'The Great Clearance with Up to 60% OFF ends in just a few hours.',
      type: 'ending_soon',
      audience: 'Everyone',
      brandName: 'Gul Ahmed',
      sentCount: 243100,
    },
    {
      title: '✨ Maria.B just launched a new collection!',
      message: 'Explore the Mprints Velvet & Linen Fall Edit with exquisite patterns.',
      type: 'new_collection',
      audience: "Women's fashion",
      brandName: 'Maria.B',
      sentCount: 141000,
    },
    {
      title: '🔥 Outfitters Urban Fest is ON!',
      message: 'Up to 30% OFF on street styles, denim, and trendy footwear.',
      type: 'sale_live',
      audience: "Men's fashion",
      brandName: 'Outfitters',
      sentCount: 96700,
    },
    {
      title: '🎉 Welcome to SaleRadar Pakistan!',
      message: 'Follow your favorite brands to receive personalized alerts without spam.',
      type: 'system',
      audience: 'Everyone',
      brandName: 'SaleRadar',
      sentCount: 2431,
    },
    {
      title: '✨ Sana Safinaz Resort Couture Released',
      message: 'High drama organza and silk separates now live on the official portal.',
      type: 'new_collection',
      audience: "Women's fashion",
      brandName: 'Sana Safinaz',
      sentCount: 119800,
    },
    {
      title: '🔥 J. Kurta & Attar Promo is Live!',
      message: 'Save up to 40% on signature men\'s wear and royal Arabian fragrances.',
      type: 'sale_live',
      audience: "Men's fashion",
      brandName: 'J.',
      sentCount: 165000,
    },
  ];

  for (const n of notificationsData) {
    await prisma.notification.create({ data: n });
  }

  // Seed sample Users (simulated 2,431 count representation)
  await prisma.user.create({
    data: {
      name: 'Ayesha Khan',
      email: 'ayesha.khan@example.pk',
      interests: 'women,shoes,accessories',
    },
  });
  await prisma.user.create({
    data: {
      name: 'Bilal Ahmed',
      email: 'bilal.ahmed@example.pk',
      interests: 'men,shoes',
    },
  });

  console.log('✅ Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
