'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, MapPin } from 'lucide-react';
import { useWishlist } from '@/context/WishlistContext';
import { formatCurrency } from '@/lib/utils';
import type { ProductWithImages } from '@/types/database';

interface ProductCardProps {
  product: ProductWithImages;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const { isInWishlist, toggleWishlist } = useWishlist();

  const images = product?.product_images && product.product_images.length > 0
    ? [...product.product_images].sort((a, b) => a.sort_order - b.sort_order)
    : [];

  const mainImageUrl = images[0]?.image_url || '/placeholder-dress.jpg';
  const [imgSrc, setImgSrc] = React.useState(mainImageUrl);

  React.useEffect(() => {
    setImgSrc(mainImageUrl);
  }, [mainImageUrl]);

  if (!product || !product.id) return null;
  const wishlisted = isInWishlist(product.id);

  const isRental = product.listing_type === 'rent' || product.listing_type === 'both';
  const isSale = product.listing_type === 'sale' || product.listing_type === 'both';

  // Sold-out overlay only for buy/both listings with stock_quantity <= 0; NEVER for rent-only
  const isSoldOut = isSale && (product.stock_quantity != null && product.stock_quantity <= 0);

  const handleWishlistClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    await toggleWishlist(product.id);
  };

  const salePrice = product.discount_price || product.sale_price;
  const percentOff =
    product.discount_price && product.sale_price && product.sale_price > product.discount_price
      ? Math.round(((product.sale_price - product.discount_price) / product.sale_price) * 100)
      : 0;

  return (
    <div className="group relative flex h-full flex-col bg-white rounded-lg border border-neutral-200 overflow-hidden hover:shadow-md transition-shadow">
      <Link href={`/products/${product.id}`} className="flex flex-1 flex-col">
        <div className="relative aspect-3/4 w-full bg-neutral-100 overflow-hidden">
          <Image
            src={imgSrc}
            alt={product.title}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            priority={priority}
            onError={() => setImgSrc('/placeholder-dress.jpg')}
          />

          {isSoldOut && (
            <div className="absolute inset-0 bg-neutral-950/50 z-10 flex items-center justify-center">
              <span className="text-xs font-bold uppercase bg-rose-600 text-white px-3 py-1 rounded-full">
                Sold Out
              </span>
            </div>
          )}

          <span
            className={`absolute bottom-2 left-2 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
              isRental ? 'bg-emerald-50 text-emerald-700' : 'bg-white text-neutral-900'
            }`}
          >
            {isRental ? 'For Rent' : 'Buy Now'}
          </span>
        </div>

        <div className="flex flex-1 flex-col gap-1 p-2 sm:p-3 min-w-0">
          <p className="text-[11px] font-semibold uppercase text-neutral-500 truncate">
            {product.brand || product.category?.name || 'Designer'}
          </p>
          <h3 className="text-[13px] sm:text-sm text-neutral-900 line-clamp-2 leading-snug">
            {product.title}
          </h3>

          {isRental && product.rent_price_per_day ? (
            <p className="text-base font-bold text-neutral-950">
              {formatCurrency(product.rent_price_per_day)}
              <span className="text-xs font-medium text-neutral-500"> / day</span>
            </p>
          ) : isSale && product.sale_price ? (
            <p className="flex flex-wrap items-baseline gap-x-1.5">
              <span className="text-base font-bold text-neutral-950">{formatCurrency(salePrice)}</span>
              {percentOff > 0 && (
                <>
                  <span className="text-xs text-neutral-500 line-through">{formatCurrency(product.sale_price)}</span>
                  <span className="text-xs font-bold text-emerald-700">{percentOff}% off</span>
                </>
              )}
            </p>
          ) : (
            <p className="text-xs font-semibold text-neutral-600">Available on request</p>
          )}

          {isRental && product.security_deposit ? (
            <p className="text-[11px] text-neutral-500">
              Refundable deposit {formatCurrency(product.security_deposit)}
            </p>
          ) : null}

          <p className="mt-auto pt-1 text-[11px] text-neutral-500 flex items-center gap-1">
            <MapPin className="w-3 h-3 text-emerald-600 shrink-0" />
            <span className="truncate">
              {[product.city, product.size && `Size ${product.size}`].filter(Boolean).join(' · ')}
            </span>
          </p>
        </div>
      </Link>

      <button
        type="button"
        onClick={handleWishlistClick}
        aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        aria-pressed={wishlisted}
        className={`absolute top-2 right-2 p-2 rounded-full bg-white shadow-xs z-10 ${
          wishlisted ? 'text-rose-600' : 'text-neutral-500 hover:text-neutral-900'
        }`}
      >
        <Heart className={`w-4 h-4 ${wishlisted ? 'fill-rose-600' : ''}`} />
      </button>
    </div>
  );
}
