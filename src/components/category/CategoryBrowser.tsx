'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export interface BrowserCategory {
  id: string;
  name: string;
  slug: string;
  image: string;
  count: number;
  subcategories: { id: string; name: string; slug: string; image: string | null }[];
}

const SHOP_OPTIONS = [
  { label: 'Rent', hint: 'For your event', query: '?type=rent' },
  { label: 'Buy', hint: 'Pre-loved', query: '?type=sale' },
  { label: 'View all', hint: 'Rent and buy', query: '' },
];

/* eslint-disable @next/next/no-img-element */
export function CategoryBrowser({ categories }: { categories: BrowserCategory[] }) {
  const [activeId, setActiveId] = useState(categories[0]?.id);

  if (categories.length === 0) {
    return (
      <div className="p-10 text-center text-sm text-neutral-600">
        <p>No categories to show right now.</p>
        <Link href="/products" className="mt-3 inline-block font-bold text-orange-700 underline">
          Browse all outfits
        </Link>
      </div>
    );
  }

  return (
    // Phone height = screen minus sticky header and bottom navigation; both columns scroll on their own
    <div className="flex h-[calc(100dvh-15rem-env(safe-area-inset-bottom,0px))] md:h-auto bg-white md:rounded-lg md:border md:border-neutral-200">
      <nav
        aria-label="Categories"
        className="w-[88px] sm:w-32 md:w-56 shrink-0 overflow-y-auto overscroll-contain bg-slate-100 pb-4 md:pb-0 md:rounded-l-lg"
      >
        {categories.map((cat) => {
          const active = cat.id === activeId;
          return (
            <button
              key={cat.id}
              type="button"
              aria-pressed={active}
              onClick={() => setActiveId(cat.id)}
              className={`relative flex w-full flex-col md:flex-row items-center gap-1 md:gap-3 px-1.5 md:px-3 py-3 text-center md:text-left border-b border-white ${
                active ? 'bg-white' : 'hover:bg-slate-50'
              }`}
            >
              {active && <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r bg-orange-500" />}
              <img
                src={cat.image}
                alt=""
                loading="lazy"
                className={`h-12 w-12 rounded-full object-cover ${active ? 'ring-2 ring-orange-500' : ''}`}
              />
              <span
                className={`text-[11px] md:text-sm leading-tight ${
                  active ? 'font-bold text-neutral-950' : 'font-medium text-neutral-600'
                }`}
              >
                {cat.name}
              </span>
            </button>
          );
        })}
      </nav>

      <div className="min-w-0 flex-1 overflow-y-auto overscroll-contain p-3 pb-6 md:p-5">
        {/* Every panel stays in the HTML so search engines can follow all category links */}
        {categories.map((cat) => (
          <section key={cat.id} hidden={cat.id !== activeId} aria-label={cat.name}>
            <Link
              href={`/category/${cat.slug}`}
              className="relative block aspect-[21/9] md:aspect-[4/1] overflow-hidden rounded-lg bg-neutral-900"
            >
              <img src={cat.image} alt="" loading="lazy" className="h-full w-full object-cover opacity-70" />
              <span className="absolute inset-x-3 bottom-2 text-white">
                <span className="block text-base md:text-2xl font-bold leading-tight">{cat.name}</span>
                <span className="flex items-center text-[11px] md:text-xs">
                  {cat.count > 0 ? `${cat.count} ${cat.count === 1 ? 'outfit' : 'outfits'}` : 'Explore'}
                  <ChevronRight className="h-3 w-3" />
                </span>
              </span>
            </Link>

            <h2 className="mt-4 mb-2 text-xs font-bold uppercase tracking-wide text-neutral-500">
              Shop {cat.name}
            </h2>
            <div className="grid grid-cols-3 md:max-w-md gap-2">
              {SHOP_OPTIONS.map((option) => (
                <Link
                  key={option.label}
                  href={`/category/${cat.slug}${option.query}`}
                  className="flex min-h-14 flex-col items-center justify-center rounded-lg border border-neutral-200 px-1 text-center hover:border-orange-500"
                >
                  <span className="text-xs font-bold text-neutral-950">{option.label}</span>
                  <span className="text-[10px] leading-tight text-neutral-500">{option.hint}</span>
                </Link>
              ))}
            </div>

            {cat.subcategories.length > 0 && (
              <>
                <h2 className="mt-5 mb-3 text-xs font-bold uppercase tracking-wide text-neutral-500">
                  Types
                </h2>
                <div className="grid grid-cols-3 md:grid-cols-6 gap-x-2 gap-y-4">
                  {cat.subcategories.map((sub) => (
                    <Link key={sub.id} href={`/category/${sub.slug}`} className="flex flex-col items-center gap-1.5 text-center">
                      {sub.image ? (
                        <img src={sub.image} alt="" loading="lazy" className="h-16 w-16 rounded-full object-cover" />
                      ) : (
                        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-orange-50 text-lg font-bold text-orange-700">
                          {sub.name.charAt(0)}
                        </span>
                      )}
                      <span className="text-[11px] md:text-xs font-medium leading-tight text-neutral-800">{sub.name}</span>
                    </Link>
                  ))}
                </div>
              </>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
