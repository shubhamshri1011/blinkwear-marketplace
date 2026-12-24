import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { createCatalogClient } from '@/lib/supabase/catalog';
import { JsonLd } from '@/components/seo/JsonLd';
import type { Category } from '@/types/database';
import { CategoryBrowser } from '@/components/category/CategoryBrowser';

export const revalidate = 60; // ISR revalidation

export const metadata: Metadata = {
  title: 'Explore Fashion Categories — Rent Lehenga, Sherwani, Dresses | BlinkWear Pune & Bhopal',
  description:
    'Browse all designer fashion rental and resale categories on BlinkWear.in. Rent bridal lehengas, groom sherwanis, party gowns, and festive sarees in Pune and Bhopal. 100% sanitized, doorstep delivery & free return pickup.',
  keywords: [
    'categories fashion rental',
    'rental lehenga Bhopal',
    'rental lehenga Pune',
    'sherwani on rent Bhopal',
    'sherwani on rent Pune',
    'designer dress rental',
    'saree on rent Bhopal',
    'wedding outfit rental categories',
    'BlinkWear categories',
    'lehenga rent near me',
  ],
  alternates: {
    canonical: 'https://blinkwear.in/categories',
  },
  openGraph: {
    title: 'Explore Fashion Categories — Rent Lehenga, Sherwani, Dresses | BlinkWear',
    description:
      'Browse all fashion rental categories on BlinkWear in Pune and Bhopal. Rent bridal lehengas, sherwanis, gowns & sarees at a fraction of retail price.',
    url: 'https://blinkwear.in/categories',
    images: [{ url: '/icon.png', width: 512, height: 512, alt: 'BlinkWear Fashion Categories' }],
  },
};

// Rich curated imagery and descriptions for each category
const CATEGORY_META: Record<
  string,
  {
    image: string;
    description: string;
    badge?: string;
    popularTags: string[];
  }
> = {
  lehengas: {
    image:
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80',
    description:
      'Designer bridal lehengas, sangeet outfits, and festive cholis crafted by premier couturiers. Available for 3 to 7 days rental in Pune and Bhopal.',
    badge: 'Most Popular',
    popularTags: ['Bridal Lehengas', 'Sangeet Outfits', 'Pastel Lehengas', 'Velvet Heavy Work'],
  },
  sarees: {
    image:
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80',
    description:
      'Handwoven Banarasi silk, Kanjivaram heirlooms, pre-draped cocktail sarees, and modern organza drapes for weddings and receptions.',
    badge: 'Festive Favorite',
    popularTags: ['Banarasi Silk', 'Pre-Draped Sarees', 'Cocktail Organza', 'Sequin Georgette'],
  },
  dresses: {
    image:
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80',
    description:
      'Glamorous evening gowns, red carpet maxis, reception dresses, and chic western party wear tailored for unforgettable moments.',
    badge: 'Red Carpet',
    popularTags: ['Ball Gowns', 'Cocktail Dresses', 'Reception Gowns', 'Bodycon Silks'],
  },
  'ethnic-wear': {
    image:
      'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=800&q=80',
    description:
      'Traditional Anarkalis, sharara sets, indo-western jackets, and festive kurta ensembles curated for family functions and festive pujas.',
    popularTags: ['Anarkali Suits', 'Sharara Sets', 'Indo-Western Co-ords', 'Kurtas'],
  },
  men: {
    image:
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80',
    description:
      'Royal groom sherwanis, Bandhgalas, Jodhpuris, tuxedos, and tailored festive kurtas for weddings, receptions, and sangeet nights.',
    badge: 'Groom & Groomsmen',
    popularTags: ['Groom Sherwani', 'Tuxedos & Suits', 'Jodhpuri Bandhgala', 'Kurta Pajama Sets'],
  },
  women: {
    image:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    description:
      'Full women’s collection spanning luxury ethnic, bridal couture, western evening wear, fusion wear, and accessories.',
    popularTags: ['Lehengas', 'Sarees', 'Gowns', 'Shararas'],
  },
  kurta: {
    image:
      'https://images.unsplash.com/photo-1622122201714-7710ca5470de?auto=format&fit=crop&w=800&q=80',
    description:
      'Lightweight festive kurtas, embroidered silk kurtas, and asymmetrical designer styles for mehendi, haldi, and pujas.',
    popularTags: ['Silk Kurtas', 'Haldi Specials', 'Mehendi Wear', 'Pathani Sets'],
  },
  'western-wear': {
    image:
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80',
    description:
      'Contemporary silhouettes, chic co-ord sets, jumpsuits, blazers, and party tops for sundowners, birthdays, and high-fashion outings.',
    popularTags: ['Party Jumpsuits', 'Designer Blazers', 'Co-ord Sets', 'Slip Dresses'],
  },
  kids: {
    image:
      'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=800&q=80',
    description:
      'Adorable miniature lehengas, cute sherwanis, and festive dresses for kids. Made from soft, skin-safe sanitized fabrics.',
    popularTags: ['Kids Lehengas', 'Boys Sherwani', 'Festive Frocks', 'Dhoti Kurta'],
  },
  accessories: {
    image:
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80',
    description:
      'Bridal jewelry sets, Kundan necklaces, Maang Tikkas, statement clutches, and embellished belts to complete your look.',
    popularTags: ['Kundan Sets', 'Bridal Chokers', 'Embellished Clutches', 'Potlis'],
  },
  earings: {
    image:
      'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80',
    description:
      'Chandbalis, Jhumkas, Polki studs, and contemporary drop earrings designed to dazzle at weddings and festive galas.',
    popularTags: ['Kundan Jhumkas', 'Chandbali', 'Polki Earrings', 'Statement Drops'],
  },
  footwear: {
    image:
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80',
    description:
      'Embroidered juttis, embellished mojaris, wedding heels, and ethnic footwear matching bridal and festive couture.',
    popularTags: ['Bridal Juttis', 'Mojaris', 'Block Heels', 'Kolhapuris'],
  },
  belts: {
    image:
      'https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=800&q=80',
    description:
      'Embroidered kamarbandhs, designer waist belts, and leather accessories to accentuate sarees, gowns, and lehengas.',
    popularTags: ['Kamarbandh', 'Embroidered Belts', 'Gown Belts'],
  },
  sleeper: {
    image:
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=800&q=80',
    description: 'Comfortable ethnic slip-ons and casual footwear for pre-wedding functions.',
    popularTags: ['Slip-ons', 'Ethnic Slides'],
  },
};

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=800&q=80';

async function getCategoriesData() {
  const supabase = createCatalogClient();
  if (!supabase) {
    return { categories: [], countsMap: {} };
  }

  // 1. Fetch all active categories
  const { data: rawCats } = await supabase
    .from('categories')
    .select('id, name, slug, parent_id, icon_url, sort_order, is_active, created_at')
    .eq('is_active', true)
    .order('sort_order', { ascending: true });

  const categories = (rawCats || []) as Category[];

  // 2. Fetch live product counts grouped by category
  const countsMap: Record<string, number> = {};
  try {
    const { data: prods } = await supabase
      .from('products')
      .select('category_id')
      .eq('status', 'active');

    if (prods) {
      prods.forEach((p) => {
        if (p.category_id) {
          countsMap[p.category_id] = (countsMap[p.category_id] || 0) + 1;
        }
      });
    }
  } catch {
    // fallback gracefully
  }

  return { categories, countsMap };
}

export default async function CategoriesPage() {
  const { categories, countsMap } = await getCategoriesData();

  // Primary categories to highlight prominently
  const prioritySlugs = [
    'lehengas',
    'sarees',
    'dresses',
    'ethnic-wear',
    'men',
    'kurta',
    'western-wear',
    'kids',
    'accessories',
    'earings',
    'footwear',
  ];

  // Organize root vs subcategories
  const subcategoryMap: Record<string, Category[]> = {};
  categories.forEach((cat) => {
    if (cat.parent_id) {
      subcategoryMap[cat.parent_id] = subcategoryMap[cat.parent_id] || [];
      subcategoryMap[cat.parent_id].push(cat);
    }
  });

  // Sort categories with prioritized order
  const sortedCategories = categories
    .filter((c) => !c.parent_id || prioritySlugs.includes(c.slug))
    .sort((a, b) => {
      const idxA = prioritySlugs.indexOf(a.slug);
      const idxB = prioritySlugs.indexOf(b.slug);
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return a.sort_order - b.sort_order;
    });

  const browserCategories = sortedCategories.map((category) => ({
    id: category.id,
    name: category.name,
    slug: category.slug,
    image: category.icon_url || CATEGORY_META[category.slug]?.image || FALLBACK_IMAGE,
    count: countsMap[category.id] || 0,
    subcategories: (subcategoryMap[category.id] || []).map((sub) => ({
      id: sub.id,
      name: sub.name,
      slug: sub.slug,
      image: sub.icon_url,
    })),
  }));

  // SEO Schemas
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://blinkwear.in',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Categories',
        item: 'https://blinkwear.in/categories',
      },
    ],
  };

  const collectionPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Fashion Rental & Resale Categories — BlinkWear Pune & Bhopal',
    description:
      'Explore categories for bridal lehengas, sherwanis, party gowns, sarees, and designer festive fashion available for rent in Pune & Bhopal.',
    url: 'https://blinkwear.in/categories',
    hasPart: sortedCategories.map((c) => ({
      '@type': 'ProductGroup',
      name: c.name,
      url: `https://blinkwear.in/category/${c.slug}`,
      description: CATEGORY_META[c.slug]?.description || `Rent ${c.name} in Pune and Bhopal`,
    })),
  };

  const aeoCategoryFaqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What fashion categories can I rent on BlinkWear in Pune and Bhopal?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'On BlinkWear, you can rent bridal and party lehengas, groom sherwanis, tuxedos, designer festive sarees (Banarasi, Kanjivaram, Organza), evening gowns, western dresses, and matching jewelry with doorstep delivery across Pune and Bhopal.',
        },
      },
      {
        '@type': 'Question',
        name: 'How do I choose between renting and buying a category on BlinkWear?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Every category on BlinkWear offers both Rent and Buy options. Renting is ideal for weddings, sangeet, receptions, and festivals (rent for 3 to 7 days at 10% of retail price). Buying is available for pre-loved designer pieces you wish to own permanently.',
        },
      },
      {
        '@type': 'Question',
        name: 'Are rental categories delivered to my doorstep in Bhopal and Pune?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes! BlinkWear provides doorstep delivery and free reverse return pickup across all serviced pin codes in Pune and Bhopal. Every garment arrives 100% sanitized and dry-cleaned.',
        },
      },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={collectionPageSchema} />
      <JsonLd data={aeoCategoryFaqSchema} />

      <div className="bg-slate-100 md:pb-12">
        <div className="max-w-7xl mx-auto md:px-6 lg:px-8 md:pt-4">
          <div className="bg-white px-4 py-2.5 md:rounded-lg md:border md:border-neutral-200 md:mb-3 border-b border-neutral-200">
            <h1 className="text-base md:text-2xl font-bold text-neutral-950">All Categories</h1>
            <p className="text-[11px] md:text-sm text-neutral-500">Rent or buy in Pune &amp; Bhopal</p>
          </div>

          <CategoryBrowser categories={browserCategories} />
        </div>

        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-1 pb-8">
          {/* Curated Occasion Collections Block */}
          <section className="mt-4 bg-white rounded-lg p-4 sm:p-8 border border-neutral-200/80 shadow-xs">
            <div className="max-w-2xl">
              <span className="text-xs font-bold text-orange-600 uppercase tracking-wider">
                Event-Ready Fashion
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-neutral-900 mt-1">
                Shop by Wedding &amp; Celebration Occasion
              </h2>
              <p className="text-neutral-600 text-sm mt-2">
                Curated outfits handpicked for every ceremony. Looking your absolute best has never
                been this effortless.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
              <Link
                href="/category/lehengas?type=rent"
                className="group relative rounded-2xl overflow-hidden aspect-[4/5] bg-neutral-900 flex flex-col justify-end p-4 text-white"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&q=80"
                  alt="Wedding Day Outfits"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-70"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                <div className="relative z-10">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-orange-400">
                    Grand Occasion
                  </span>
                  <h3 className="font-serif font-bold text-base sm:text-lg">Bridal &amp; Wedding</h3>
                  <span className="text-xs text-neutral-300 mt-1 inline-flex items-center gap-1 group-hover:text-white">
                    Explore Outfits →
                  </span>
                </div>
              </Link>

              <Link
                href="/category/lehengas?type=rent"
                className="group relative rounded-2xl overflow-hidden aspect-[4/5] bg-neutral-900 flex flex-col justify-end p-4 text-white"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80"
                  alt="Sangeet & Cocktail Night"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-70"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                <div className="relative z-10">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-orange-400">
                    Party Night
                  </span>
                  <h3 className="font-serif font-bold text-base sm:text-lg">Sangeet &amp; Cocktail</h3>
                  <span className="text-xs text-neutral-300 mt-1 inline-flex items-center gap-1 group-hover:text-white">
                    Explore Outfits →
                  </span>
                </div>
              </Link>

              <Link
                href="/category/kurta?type=rent"
                className="group relative rounded-2xl overflow-hidden aspect-[4/5] bg-neutral-900 flex flex-col justify-end p-4 text-white"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1622122201714-7710ca5470de?auto=format&fit=crop&w=600&q=80"
                  alt="Haldi & Mehendi Ensembles"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-70"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                <div className="relative z-10">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-orange-400">
                    Day Ceremonies
                  </span>
                  <h3 className="font-serif font-bold text-base sm:text-lg">Haldi &amp; Mehendi</h3>
                  <span className="text-xs text-neutral-300 mt-1 inline-flex items-center gap-1 group-hover:text-white">
                    Explore Outfits →
                  </span>
                </div>
              </Link>

              <Link
                href="/category/dresses?type=rent"
                className="group relative rounded-2xl overflow-hidden aspect-[4/5] bg-neutral-900 flex flex-col justify-end p-4 text-white"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80"
                  alt="Reception Gowns"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-70"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                <div className="relative z-10">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-orange-400">
                    Evening Glam
                  </span>
                  <h3 className="font-serif font-bold text-base sm:text-lg">Reception &amp; Gala</h3>
                  <span className="text-xs text-neutral-300 mt-1 inline-flex items-center gap-1 group-hover:text-white">
                    Explore Outfits →
                  </span>
                </div>
              </Link>
            </div>
          </section>

          {/* AEO / FAQ Accordion Block */}
          <section className="mt-4 bg-white rounded-lg p-4 sm:p-8 border border-neutral-200/80 shadow-xs">
            <div className="text-center max-w-xl mx-auto mb-8">
              <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">
                Common Questions
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-neutral-900 mt-1">
                Frequently Asked Questions
              </h2>
              <p className="text-neutral-500 text-xs sm:text-sm mt-1">
                Everything you need to know about renting designer categories on BlinkWear
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-neutral-50 border border-neutral-100">
                <h3 className="font-bold text-sm text-neutral-900 mb-2">
                  Can I rent wedding lehengas &amp; sherwanis in Pune &amp; Bhopal?
                </h3>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  Yes! BlinkWear provides on-demand fashion rental in Pune and Bhopal. You can rent
                  authentic bridal lehengas, groom sherwanis, tuxedos, and gowns with doorstep
                  delivery and free return pickup.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-neutral-50 border border-neutral-100">
                <h3 className="font-bold text-sm text-neutral-900 mb-2">
                  Are rented clothes sanitized and clean?
                </h3>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  100% yes. Every garment goes through a rigorous multi-stage sanitization,
                  professional dry cleaning, and quality check before being sealed and dispatched.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-neutral-50 border border-neutral-100">
                <h3 className="font-bold text-sm text-neutral-900 mb-2">
                  How does the security deposit work?
                </h3>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  A refundable security deposit is held during the rental duration. Once the outfit
                  is collected by our delivery partner and passes standard quality inspection, the
                  deposit is refunded back to your original payment method.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-neutral-50 border border-neutral-100">
                <h3 className="font-bold text-sm text-neutral-900 mb-2">
                  How long can I keep the rented outfit?
                </h3>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  Standard rental periods are 3 days or 7 days, giving you ample time to try it on
                  before your event and return it stress-free afterwards.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
