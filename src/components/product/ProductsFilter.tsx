'use client';

import React, { useState } from 'react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import type { Category } from '@/types/database';
import { Filter, X, Check, RotateCcw, ArrowUpDown } from 'lucide-react';

interface ProductsFilterProps {
  categories: Category[];
  availableCities: string[];
}

export function ProductsFilter({ categories, availableCities }: ProductsFilterProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);

  const currentType = searchParams.get('type') || 'all';
  const currentCategory = searchParams.get('category') || '';
  const currentCity = searchParams.get('city') || '';
  const currentSize = searchParams.get('size') || '';
  const currentSort = searchParams.get('sort') || 'newest';

  const updateParam = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value && value !== 'all' && value !== '') {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`${pathname}?${params.toString()}`);
  };

  const clearAllFilters = () => {
    router.push(pathname);
  };

  const currentMin = searchParams.get('minPrice') || '';
  const currentMax = searchParams.get('maxPrice') || '';

  // The listing query filters rent price only when type=rent, else sale price,
  // so price ranges are offered only once Rent or Buy is chosen.
  const priceRanges =
    currentType === 'rent'
      ? [
          { label: 'Under ₹1,000 / day', min: '', max: '1000' },
          { label: '₹1,000 – ₹2,500 / day', min: '1000', max: '2500' },
          { label: 'Above ₹2,500 / day', min: '2500', max: '' },
        ]
      : currentType === 'sale'
      ? [
          { label: 'Under ₹5,000', min: '', max: '5000' },
          { label: '₹5,000 – ₹15,000', min: '5000', max: '15000' },
          { label: 'Above ₹15,000', min: '15000', max: '' },
        ]
      : [];

  const setPrice = (min: string, max: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (min) params.set('minPrice', min);
    else params.delete('minPrice');
    if (max) params.set('maxPrice', max);
    else params.delete('maxPrice');
    router.push(`${pathname}?${params.toString()}`);
  };

  const changeType = (type: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete('minPrice');
    params.delete('maxPrice');
    if (type === 'all') params.delete('type');
    else params.set('type', type);
    router.push(`${pathname}?${params.toString()}`);
  };

  const sortOptions = [
    { value: 'newest', label: 'Newest Arrivals' },
    { value: 'popular', label: 'Most Popular' },
    { value: 'price_asc', label: 'Price: Low to High' },
    { value: 'price_desc', label: 'Price: High to Low' },
  ];

  const chips = [
    currentType !== 'all' && { label: currentType === 'rent' ? 'Rent' : 'Buy', remove: () => changeType('all') },
    currentCity && { label: currentCity, remove: () => updateParam('city', null) },
    currentCategory && {
      label: categories.find((c) => c.slug === currentCategory)?.name || currentCategory,
      remove: () => updateParam('category', null),
    },
    currentSize && { label: `Size ${currentSize}`, remove: () => updateParam('size', null) },
    (currentMin || currentMax) && {
      label: currentMin && currentMax ? `₹${currentMin}–₹${currentMax}` : currentMin ? `Above ₹${currentMin}` : `Under ₹${currentMax}`,
      remove: () => setPrice('', ''),
    },
  ].filter(Boolean) as { label: string; remove: () => void }[];

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'Free Size'];

  const hasActiveFilters = Boolean(
    searchParams.get('type') ||
    searchParams.get('category') ||
    searchParams.get('city') ||
    searchParams.get('size') ||
    searchParams.get('minPrice') ||
    searchParams.get('maxPrice')
  );

  const filterContent = (
    <div className="space-y-6">
      {/* Header and Reset */}
      <div className="flex items-center justify-between pb-4 border-b border-neutral-100">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-neutral-800" />
          <span className="font-semibold text-sm text-neutral-900">Filters</span>
        </div>
        {hasActiveFilters && (
          <button
            onClick={clearAllFilters}
            className="text-xs text-rose-600 hover:text-rose-700 font-medium inline-flex items-center gap-1"
          >
            <RotateCcw className="w-3 h-3" /> Reset All
          </button>
        )}
      </div>

      {/* Mode / Type Toggle */}
      <div>
        <label className="text-xs font-bold uppercase tracking-wider text-neutral-400 block mb-3">
          Rental / Purchase
        </label>
        <div className="grid grid-cols-3 gap-1.5 p-1 bg-neutral-100 rounded-xl">
          {[
            { id: 'all', label: 'All' },
            { id: 'rent', label: 'Rent' },
            { id: 'sale', label: 'Buy' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => changeType(item.id)}
              className={`py-1.5 text-xs font-semibold rounded-lg transition-all ${
                currentType === item.id
                  ? 'bg-white text-neutral-950 shadow-xs'
                  : 'text-neutral-500 hover:text-neutral-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* City Filter */}
      <div>
        <label className="text-xs font-bold uppercase tracking-wider text-neutral-400 block mb-3">
          Service Area
        </label>
        <div className="space-y-1.5">
          {availableCities.map((city) => {
            const isSelected = currentCity.toLowerCase() === city.toLowerCase();
            return (
              <button
                key={city}
                onClick={() => updateParam('city', isSelected ? null : city)}
                className={`w-full flex items-center justify-between px-3 py-2 text-xs rounded-lg text-left transition-colors ${
                  isSelected
                    ? 'bg-emerald-50 text-emerald-800 font-semibold'
                    : 'text-neutral-700 hover:bg-neutral-50'
                }`}
              >
                <span>{city}</span>
                {isSelected && <Check className="w-3.5 h-3.5 text-emerald-600" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Category List */}
      <div>
        <label className="text-xs font-bold uppercase tracking-wider text-neutral-400 block mb-3">
          Categories
        </label>
        <div className="max-h-48 overflow-y-auto space-y-1 pr-1">
          <button
            onClick={() => updateParam('category', null)}
            className={`w-full flex items-center justify-between px-3 py-2 text-xs rounded-lg text-left transition-colors ${
              !currentCategory
                ? 'bg-emerald-50 text-emerald-800 font-semibold'
                : 'text-neutral-700 hover:bg-neutral-50'
            }`}
          >
            <span>All Categories</span>
            {!currentCategory && <Check className="w-3.5 h-3.5 text-emerald-600" />}
          </button>
          {categories.map((cat) => {
            const isSelected = currentCategory === cat.slug;
            return (
              <button
                key={cat.id}
                onClick={() => updateParam('category', isSelected ? null : cat.slug)}
                className={`w-full flex items-center justify-between px-3 py-2 text-xs rounded-lg text-left transition-colors ${
                  isSelected
                    ? 'bg-emerald-50 text-emerald-800 font-semibold'
                    : 'text-neutral-700 hover:bg-neutral-50'
                }`}
              >
                <span className="truncate">{cat.name}</span>
                {isSelected && <Check className="w-3.5 h-3.5 text-emerald-600" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Size Chips */}
      <div>
        <label className="text-xs font-bold uppercase tracking-wider text-neutral-400 block mb-3">
          Size
        </label>
        <div className="flex flex-wrap gap-2">
          {sizes.map((s) => {
            const isSelected = currentSize === s;
            return (
              <button
                key={s}
                onClick={() => updateParam('size', isSelected ? null : s)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-all ${
                  isSelected
                    ? 'border-emerald-600 bg-emerald-600 text-white shadow-xs'
                    : 'border-neutral-200 hover:border-neutral-300 text-neutral-700 bg-white'
                }`}
              >
                {s}
              </button>
            );
          })}
        </div>
      </div>

      {priceRanges.length > 0 && (
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-neutral-400 block mb-3">Price</span>
          <div className="space-y-1.5">
            {priceRanges.map((r) => {
              const isSelected = currentMin === r.min && currentMax === r.max;
              return (
                <button
                  key={r.label}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => (isSelected ? setPrice('', '') : setPrice(r.min, r.max))}
                  className={`w-full flex items-center justify-between px-3 py-2 text-xs rounded-lg text-left ${
                    isSelected ? 'bg-emerald-50 text-emerald-800 font-semibold' : 'text-neutral-700 hover:bg-neutral-50'
                  }`}
                >
                  <span>{r.label}</span>
                  {isSelected && <Check className="w-3.5 h-3.5 text-emerald-600" />}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Sort By Dropdown (desktop; phones use the bottom bar) */}
      <div className="hidden lg:block">
        <label className="text-xs font-bold uppercase tracking-wider text-neutral-400 block mb-2">
          Sort By
        </label>
        <select
          value={currentSort}
          onChange={(e) => updateParam('sort', e.target.value)}
          aria-label="Sort products by"
          className="w-full bg-white border border-neutral-200 text-neutral-800 text-xs rounded-xl px-3 py-2.5 focus:outline-hidden focus:border-neutral-900"
        >
          {sortOptions.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>
    </div>
  );

  return (
    <>
      {/* Applied filters, removable with one tap */}
      {chips.length > 0 && (
        <div className="mb-3 flex gap-2 overflow-x-auto scrollbar-none">
          {chips.map((chip) => (
            <button
              key={chip.label}
              type="button"
              onClick={chip.remove}
              aria-label={`Remove filter ${chip.label}`}
              className="inline-flex shrink-0 items-center gap-1 rounded-full border border-orange-200 bg-orange-50 px-3 py-1.5 text-xs font-semibold text-neutral-900"
            >
              {chip.label} <X className="w-3 h-3" />
            </button>
          ))}
        </div>
      )}

      {/* Phone action bar, sits above the bottom navigation */}
      <div className="lg:hidden fixed inset-x-0 bottom-[calc(env(safe-area-inset-bottom,0px)+3.5rem)] md:bottom-0 z-30 grid grid-cols-2 divide-x divide-neutral-200 border-t border-neutral-200 bg-white">
        <button type="button" onClick={() => setIsSortOpen(true)} className="flex items-center justify-center gap-2 py-3 text-sm font-semibold text-neutral-900">
          <ArrowUpDown className="w-4 h-4" /> Sort
        </button>
        <button type="button" onClick={() => setIsMobileOpen(true)} className="flex items-center justify-center gap-2 py-3 text-sm font-semibold text-neutral-900">
          <Filter className="w-4 h-4" /> Filter{chips.length > 0 && ` (${chips.length})`}
        </button>
      </div>

      {isSortOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex items-end bg-black/60" onClick={() => setIsSortOpen(false)}>
          <div className="w-full rounded-t-2xl bg-white p-4 pb-6" onClick={(e) => e.stopPropagation()}>
            <p className="mb-2 text-sm font-bold text-neutral-900">Sort by</p>
            {sortOptions.map((o) => (
              <button
                key={o.value}
                type="button"
                onClick={() => {
                  updateParam('sort', o.value);
                  setIsSortOpen(false);
                }}
                className="flex w-full items-center justify-between py-3 text-sm text-neutral-800"
              >
                {o.label}
                {currentSort === o.value && <Check className="w-4 h-4 text-orange-600" />}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Desktop Filter Box */}
      <div className="hidden lg:block bg-white p-4 rounded-lg border border-neutral-200">
        {filterContent}
      </div>

      {/* Mobile Drawer */}
      {isMobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end">
          <div className="w-4/5 max-w-sm bg-white h-full shadow-2xl p-6 overflow-y-auto flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-neutral-100">
                <span className="font-serif text-lg font-bold text-neutral-900">Filters</span>
                <button
                  onClick={() => setIsMobileOpen(false)}
                  className="p-1 text-neutral-400 hover:text-neutral-900"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              {filterContent}
            </div>

            <div className="pt-6 border-t border-neutral-100 mt-6">
              <button
                onClick={() => setIsMobileOpen(false)}
                className="w-full py-3 bg-neutral-950 text-white rounded-xl text-xs font-bold"
              >
                Show Results
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
