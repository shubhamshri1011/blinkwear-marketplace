'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useCity } from '@/context/CityContext';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { CitySelectorModal } from './CitySelectorModal';
import {
  Search,
  ShoppingBag,
  Heart,
  User,
  MapPin,
  Menu,
  X,
  ChevronDown,
  Sparkles,
  ShieldCheck,
  Package,
  Calendar,
  LogOut,
  Store,
  Compass,
} from 'lucide-react';
import type { Category } from '@/types/database';
import { CategoryIconStrip } from './CategoryIconStrip';

export interface HeaderProps {
  logoUrl?: string | null;
  categories?: Category[];
}

export function Header({ logoUrl, categories: propCategories = [] }: HeaderProps) {
  const router = useRouter();
  const { user, profile, sellerProfile, signOut } = useAuth();
  const { selectedCity } = useCity();
  const { itemCount: cartCount } = useCart();
  const { itemCount: wishlistCount } = useWishlist();

  const [isCityModalOpen, setIsCityModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setIsMobileMenuOpen(false);
    }
  };

  const defaultCategories = [
    { id: '1', name: 'All Collections', slug: 'all', href: '/products', show_in_strip: true, is_active: true, sort_order: 1, parent_id: null, icon_url: null, created_at: '' },
    { id: '2', name: 'Lehengas', slug: 'lehengas', href: '/category/lehengas', show_in_strip: true, is_active: true, sort_order: 2, parent_id: null, icon_url: null, created_at: '' },
    { id: '3', name: 'Sherwanis', slug: 'sherwanis', href: '/category/sherwanis', show_in_strip: true, is_active: true, sort_order: 3, parent_id: null, icon_url: null, created_at: '' },
    { id: '4', name: 'Dresses', slug: 'dresses', href: '/category/dresses', show_in_strip: true, is_active: true, sort_order: 4, parent_id: null, icon_url: null, created_at: '' },
    { id: '5', name: 'Ethnic Wear', slug: 'ethnic-wear', href: '/category/ethnic-wear', show_in_strip: true, is_active: true, sort_order: 5, parent_id: null, icon_url: null, created_at: '' },
    { id: '6', name: 'Sarees', slug: 'sarees', href: '/category/sarees', show_in_strip: true, is_active: true, sort_order: 6, parent_id: null, icon_url: null, created_at: '' },
  ];

  const categories = propCategories && propCategories.length > 0 ? propCategories : defaultCategories;

  return (
    <>
      <CitySelectorModal
        isOpen={isCityModalOpen}
        onClose={() => setIsCityModalOpen(false)}
      />

      {/* Top micro-announcement bar */}
      <div className="hidden md:block bg-neutral-950 text-neutral-300 text-xs py-2 px-4 border-b border-neutral-800 overflow-hidden">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-4 min-w-0">
            <span className="inline-flex items-center gap-1.5 text-emerald-400 font-medium whitespace-nowrap">
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">100% Sanitized & Dry-Cleaned Fashion</span>
              <span className="sm:hidden">Sanitized Fashion</span>
            </span>
            <span className="hidden md:inline text-neutral-500">|</span>
            <span className="hidden md:inline text-neutral-400">
              Free Doorstep Delivery & Reverse Pickup
            </span>
          </div>
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <button
              onClick={() => setIsCityModalOpen(true)}
              className="inline-flex items-center gap-1 text-neutral-300 hover:text-white transition-colors whitespace-nowrap"
            >
              <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span className="hidden sm:inline">Delivering to:</span>
              <span className="font-semibold text-white underline decoration-emerald-500 underline-offset-2 max-w-[80px] sm:max-w-none truncate">
                {selectedCity}
              </span>
            </button>
            <span className="hidden sm:inline text-neutral-600">|</span>
            <Link
              href="/become-a-seller"
              className="hidden sm:inline text-neutral-400 hover:text-emerald-400 font-medium transition-colors"
            >
              Lend & Earn as Seller
            </Link>
          </div>
        </div>
      </div>

      {/* Main sticky navigation bar */}
      <header className="sticky top-0 z-40 w-full bg-white border-b border-neutral-200 py-2.5 md:py-3 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-2 sm:gap-6">
            {/* Mobile menu trigger */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 -ml-1 text-neutral-700 hover:bg-neutral-100 rounded-lg shrink-0"
              aria-label="Open navigation menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>

            {/* Logo: Theme logo if configured, else default BlinkWear mark */}
            <Link href="/" className="flex items-center gap-2 group shrink-0 min-w-0">
              {logoUrl ? (
                <div className="relative h-8 sm:h-9 max-w-[150px] flex items-center">
                  <Image
                    src={logoUrl}
                    alt="BlinkWear Logo"
                    width={140}
                    height={36}
                    className="h-8 sm:h-9 w-auto object-contain"
                    priority
                  />
                </div>
              ) : (
                <>
                  <Image
                    src="/icon-96.png"
                    alt="BlinkWear Logo"
                    width={36}
                    height={36}
                    className="w-8 h-8 sm:w-9 sm:h-9 object-contain rounded-lg shadow-2xs group-hover:scale-105 transition-transform"
                    priority
                  />
                  <span className="font-serif text-lg sm:text-2xl font-extrabold tracking-tight text-neutral-950 group-hover:text-neutral-800 transition-colors">
                    Blink<span className="text-orange-600 font-sans">Wear</span><span className="text-orange-500 font-sans text-lg sm:text-2xl font-bold">.in</span>
                  </span>
                  <span className="hidden xl:inline-block text-[10px] uppercase font-bold tracking-widest bg-neutral-900 text-neutral-200 px-1.5 py-0.5 rounded-sm shrink-0">
                    Rental
                  </span>
                </>
              )}
            </Link>

            {/* City Selector Pill next to search bar on desktop */}
            <button
              type="button"
              onClick={() => setIsCityModalOpen(true)}
              className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-neutral-200 hover:border-neutral-300 text-xs font-semibold text-neutral-800 bg-neutral-50 hover:bg-neutral-100 transition-all shrink-0"
              aria-label="Select delivery city"
            >
              <MapPin className="w-3.5 h-3.5 text-orange-600 shrink-0" />
              <span>{selectedCity}</span>
              <ChevronDown className="w-3 h-3 text-neutral-400" />
            </button>

            {/* Search Bar */}
            <form
              onSubmit={handleSearchSubmit}
              className="hidden md:flex flex-1 max-w-2xl relative mx-2 lg:mx-4"
            >
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder={`Search designer lehengas, sherwanis, tuxedos in ${selectedCity}...`}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-neutral-50 text-neutral-900 placeholder-neutral-400 text-sm rounded-lg pl-10 pr-24 py-2.5 border border-neutral-200 focus:outline-hidden focus:border-orange-500 focus:bg-white transition-all shadow-2xs"
                />
                <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-orange-500 text-neutral-950 text-xs font-bold px-4 py-1.5 rounded-md hover:bg-orange-400 transition-colors"
                >
                  Search
                </button>
              </div>
            </form>

            {/* Right side actions */}
            <div className="flex items-center gap-1 sm:gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setIsCityModalOpen(true)}
                aria-label={`Change city, currently ${selectedCity}`}
                className="md:hidden inline-flex items-center gap-1 px-2 py-1.5 rounded-lg bg-neutral-100 text-xs font-semibold text-neutral-800"
              >
                <MapPin className="w-3.5 h-3.5 text-orange-600" />
                <span className="max-w-[64px] truncate">{selectedCity}</span>
              </button>
              {/* Wishlist */}
              <Link
                href="/wishlist"
                className="hidden md:block relative p-2 text-neutral-700 hover:text-neutral-950 hover:bg-neutral-100 rounded-full transition-colors"
                aria-label="Wishlist"
              >
                <Heart className="w-5 h-5" />
                {wishlistCount > 0 && (
                  <span className="absolute top-0 right-0 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-in zoom-in">
                    {wishlistCount > 9 ? '9+' : wishlistCount}
                  </span>
                )}
              </Link>

              {/* Cart / Bag */}
              <Link
                href="/cart"
                className="relative p-2 text-neutral-700 hover:text-neutral-950 hover:bg-neutral-100 rounded-full transition-colors"
                aria-label="Cart"
              >
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 w-4 h-4 bg-emerald-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-in zoom-in">
                    {cartCount > 9 ? '9+' : cartCount}
                  </span>
                )}
              </Link>

              {/* User Dropdown */}
              <div className="relative hidden md:block">
                {user ? (
                  <div>
                    <button
                      onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                      className="flex items-center gap-2 p-1.5 sm:px-3 sm:py-1.5 rounded-full border border-neutral-200 hover:border-neutral-300 text-neutral-800 transition-all text-sm font-medium"
                    >
                      <div className="w-7 h-7 rounded-full bg-neutral-900 text-white flex items-center justify-center text-xs font-semibold uppercase">
                        {profile?.full_name ? profile.full_name.charAt(0) : user.email?.charAt(0) || 'U'}
                      </div>
                      <span className="hidden sm:inline max-w-[100px] truncate">
                        {profile?.full_name || user.email?.split('@')[0]}
                      </span>
                      <ChevronDown className="w-3.5 h-3.5 text-neutral-500" />
                    </button>

                    {isUserMenuOpen && (
                      <div
                        className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-neutral-100 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                        onMouseLeave={() => setIsUserMenuOpen(false)}
                      >
                        <div className="px-4 py-2.5 border-b border-neutral-100">
                          <p className="text-xs text-neutral-400 font-medium">Signed in as</p>
                          <p className="text-sm font-semibold text-neutral-900 truncate">
                            {profile?.full_name || user.email}
                          </p>
                          <p className="text-xs text-emerald-600 font-medium mt-0.5">
                            City: {profile?.city || selectedCity}
                          </p>
                        </div>

                        <div className="py-1">
                          <Link
                            href="/rentals"
                            onClick={() => setIsUserMenuOpen(false)}
                            className="flex items-center gap-2.5 px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50 hover:text-neutral-950 transition-colors"
                          >
                            <Calendar className="w-4 h-4 text-emerald-600" />
                            My Rentals
                          </Link>
                          <Link
                            href="/orders"
                            onClick={() => setIsUserMenuOpen(false)}
                            className="flex items-center gap-2.5 px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50 hover:text-neutral-950 transition-colors"
                          >
                            <Package className="w-4 h-4 text-neutral-500" />
                            My Orders
                          </Link>
                          <Link
                            href="/addresses"
                            onClick={() => setIsUserMenuOpen(false)}
                            className="flex items-center gap-2.5 px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50 hover:text-neutral-950 transition-colors"
                          >
                            <MapPin className="w-4 h-4 text-neutral-500" />
                            Saved Addresses
                          </Link>
                          <Link
                            href="/profile"
                            onClick={() => setIsUserMenuOpen(false)}
                            className="flex items-center gap-2.5 px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50 hover:text-neutral-950 transition-colors"
                          >
                            <User className="w-4 h-4 text-neutral-500" />
                            Account Settings
                          </Link>
                        </div>

                        {profile?.is_seller ? (
                          <div className="border-t border-neutral-100 py-1">
                            <Link
                              href="/seller/dashboard"
                              onClick={() => setIsUserMenuOpen(false)}
                              className="flex items-center gap-2.5 px-4 py-2 text-sm text-emerald-700 font-medium hover:bg-emerald-50 transition-colors"
                            >
                              <Store className="w-4 h-4" />
                              Seller Dashboard
                            </Link>
                          </div>
                        ) : (
                          <div className="border-t border-neutral-100 py-1">
                            <Link
                              href="/become-a-seller"
                              onClick={() => setIsUserMenuOpen(false)}
                              className="flex items-center gap-2.5 px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50 transition-colors"
                            >
                              <Store className="w-4 h-4 text-neutral-500" />
                              Become a Seller
                            </Link>
                          </div>
                        )}

                        <div className="border-t border-neutral-100 pt-1">
                          <button
                            onClick={() => {
                              setIsUserMenuOpen(false);
                              signOut();
                            }}
                            className="flex items-center gap-2.5 w-full text-left px-4 py-2 text-sm text-rose-600 hover:bg-rose-50 transition-colors"
                          >
                            <LogOut className="w-4 h-4" />
                            Sign Out
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Link
                      href="/login"
                      className="text-xs sm:text-sm font-semibold text-neutral-800 hover:text-neutral-950 px-3 py-1.5 rounded-full hover:bg-neutral-100 transition-colors"
                    >
                      Log In
                    </Link>
                    <Link
                      href="/register"
                      className="hidden sm:inline-block bg-neutral-950 text-white text-xs sm:text-sm font-medium px-4 py-1.5 rounded-full hover:bg-neutral-800 transition-colors shadow-2xs"
                    >
                      Sign Up
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Mobile search bar */}
          <div className="mt-2.5 md:hidden">
            <form onSubmit={handleSearchSubmit} className="relative w-full">
              <input
                type="text"
                placeholder="Search lehenga, sherwani, gown..."
                aria-label="Search products"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-neutral-50 text-neutral-900 placeholder-neutral-400 text-sm rounded-lg pl-9 pr-20 py-2.5 border border-neutral-200 focus:outline-hidden focus:border-orange-500"
              />
              <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <button
                type="submit"
                className="absolute right-1 top-1/2 -translate-y-1/2 bg-orange-500 text-neutral-950 text-xs px-3 py-1.5 rounded-md font-bold"
              >
                Go
              </button>
            </form>
          </div>
        </div>
      </header>

      {/* Horizontal Category Navigation Strip: scrolls with the page to save screen space */}
      {categories && categories.length > 0 && (
        <CategoryIconStrip categories={categories} />
      )}

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <div
            className="w-4/5 max-w-sm bg-white h-full shadow-2xl flex flex-col overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-neutral-100 flex items-center justify-between">
              <Link
                href="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-serif text-2xl font-black text-neutral-950"
              >
                Blink<span className="text-emerald-600 font-sans">Wear</span>
              </Link>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 text-neutral-500 hover:text-neutral-900"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-4 bg-emerald-50/50 border-b border-emerald-100/50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-600" />
                <span className="text-xs text-neutral-600">City:</span>
                <span className="text-xs font-bold text-neutral-900">{selectedCity}</span>
              </div>
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsCityModalOpen(true);
                }}
                className="text-xs font-semibold text-emerald-700 underline"
              >
                Change
              </button>
            </div>

            <div className="p-4 space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 mb-2">
                Browse Collections
              </p>
              {categories.map((cat) => {
                const href = (cat as any).href || (cat.slug === 'all' ? '/products' : `/category/${cat.slug}`);
                return (
                  <Link
                    key={cat.id || cat.name}
                    href={href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-2.5 text-sm font-medium text-neutral-700 hover:text-neutral-950 hover:pl-2 transition-all border-b border-neutral-50"
                  >
                    {cat.name}
                  </Link>
                );
              })}
              <Link
                href="/categories"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-2.5 text-sm font-semibold text-orange-600 hover:text-orange-700 hover:pl-2 transition-all border-b border-neutral-50"
              >
                Explore All Categories →
              </Link>
            </div>

            <div className="mt-auto p-4 border-t border-neutral-100 space-y-2 bg-neutral-50">
              <Link
                href="/become-a-seller"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-2.5 bg-white border border-neutral-300 rounded-xl text-xs font-semibold text-neutral-900 shadow-2xs"
              >
                <Store className="w-4 h-4 text-emerald-600" />
                Become a BlinkWear Seller
              </Link>

              {user ? (
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    signOut();
                  }}
                  className="flex items-center justify-center gap-2 w-full py-2 text-xs font-medium text-rose-600"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              ) : (
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <Link
                    href="/login"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center justify-center py-2.5 border border-neutral-300 rounded-xl text-xs font-semibold text-neutral-800 bg-white"
                  >
                    Log In
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center justify-center py-2.5 bg-neutral-950 text-white rounded-xl text-xs font-semibold"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
