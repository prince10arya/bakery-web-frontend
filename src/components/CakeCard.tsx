'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Star, ShoppingCart, Leaf } from 'lucide-react';
import type { Cake } from '@/types';

interface CakeCardProps {
  cake: Cake;
  onAddToCart?: (cake: Cake) => void;
}

export default function CakeCard({ cake, onAddToCart }: CakeCardProps) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-warm-gray-light/20 hover:border-rose-light/30 hover:-translate-y-1">
      {/* Image */}
      <Link href={`/cakes/${cake.id}`} className="block relative aspect-[4/3] overflow-hidden bg-cream">
        {cake.imageUrl ? (
          <Image
            src={cake.imageUrl}
            alt={cake.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-4xl bg-cream">🎂</div>
        )}
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {cake.featured && (
            <span className="badge bg-gold text-white text-[10px]">⭐ Featured</span>
          )}
          {cake.eggless && (
            <span className="badge bg-green-600 text-white text-[10px] flex items-center gap-1">
              <Leaf className="w-3 h-3" /> Eggless
            </span>
          )}
        </div>
      </Link>

      {/* Content */}
      <div className="p-4">
        {/* Category */}
        {cake.category && (
          <span className="text-[11px] font-semibold uppercase tracking-wider text-rose">
            {cake.category.name}
          </span>
        )}

        {/* Name */}
        <Link href={`/cakes/${cake.id}`}>
          <h3 className="font-display text-lg font-semibold text-charcoal mt-1 mb-1 group-hover:text-brown transition-colors line-clamp-1">
            {cake.name}
          </h3>
        </Link>

        {/* Description */}
        {cake.description && (
          <p className="text-sm text-charcoal-light/70 line-clamp-2 mb-3 leading-relaxed">
            {cake.description}
          </p>
        )}

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              className={`w-3.5 h-3.5 ${
                star <= Math.round(cake.avgRating || 0)
                  ? 'fill-gold text-gold'
                  : 'text-warm-gray-light'
              }`}
            />
          ))}
          {(cake.reviewCount ?? 0) > 0 && (
            <span className="text-xs text-charcoal-light/60 ml-1">
              ({cake.reviewCount})
            </span>
          )}
        </div>

        {/* Price & Action */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xl font-bold text-brown">${cake.price.toFixed(2)}</span>
            <span className="text-xs text-charcoal-light/60 ml-1">/ {cake.size}</span>
          </div>
          {onAddToCart && (
            <button
              onClick={(e) => {
                e.preventDefault();
                onAddToCart(cake);
              }}
              className="p-2.5 rounded-full bg-brown text-white hover:bg-brown-light transition-colors shadow-md hover:shadow-lg"
              aria-label={`Add ${cake.name} to cart`}
            >
              <ShoppingCart className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
