'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Star, ShoppingCart, ArrowLeft, Leaf, Heart } from 'lucide-react';
import { cakeService } from '@/services/cakeService';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';
import { useUIStore } from '@/store/uiStore';
import toast from 'react-hot-toast';
import type { Cake, CakeCustomization } from '@/types';

export default function CakeDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [cake, setCake] = useState<Cake | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [customization, setCustomization] = useState<CakeCustomization>({});
  const { addItem } = useCartStore();
  const { isAuthenticated } = useAuthStore();
  const { openCart } = useUIStore();

  useEffect(() => {
    if (id) {
      cakeService.getById(id).then(setCake).catch(() => toast.error('Cake not found')).finally(() => setLoading(false));
    }
  }, [id]);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      toast.error('Please sign in to add items to cart');
      return;
    }
    if (!cake) return;
    try {
      const custom = Object.keys(customization).length > 0 ? customization : undefined;
      await addItem(cake.id, quantity, custom);
      toast.success(`${cake.name} added to cart!`);
      openCart();
    } catch {
      toast.error('Failed to add to cart');
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="aspect-square rounded-2xl animate-shimmer" />
          <div className="space-y-4">
            <div className="h-8 w-48 rounded animate-shimmer" />
            <div className="h-6 w-32 rounded animate-shimmer" />
            <div className="h-24 w-full rounded animate-shimmer" />
          </div>
        </div>
      </div>
    );
  }

  if (!cake) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <span className="text-5xl block mb-4">🎂</span>
          <h2 className="font-display text-2xl font-bold mb-2">Cake not found</h2>
          <Link href="/cakes" className="btn-primary mt-4">Browse Cakes</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-warm-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/cakes" className="inline-flex items-center gap-1 text-sm text-charcoal-light hover:text-brown transition-colors mb-6">
          <ArrowLeft className="w-4 h-4" /> Back to Cakes
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Image */}
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-cream shadow-lg">
            {cake.imageUrl ? (
              <Image src={cake.imageUrl} alt={cake.name} fill className="object-cover" priority sizes="(max-width: 1024px) 100vw, 50vw" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-7xl">🎂</div>
            )}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {cake.featured && <span className="badge bg-gold text-white">⭐ Featured</span>}
              {cake.eggless && <span className="badge bg-green-600 text-white flex items-center gap-1"><Leaf className="w-3 h-3" /> Eggless</span>}
            </div>
          </div>

          {/* Details */}
          <div>
            {cake.category && (
              <span className="text-xs font-semibold uppercase tracking-wider text-rose">{cake.category.name}</span>
            )}
            <h1 className="font-display text-3xl md:text-4xl font-bold text-charcoal mt-1">{cake.name}</h1>

            <div className="flex items-center gap-3 mt-3">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className={`w-4 h-4 ${s <= Math.round(cake.avgRating || 0) ? 'fill-gold text-gold' : 'text-warm-gray-light'}`} />
                ))}
              </div>
              <span className="text-sm text-charcoal-light/60">{cake.avgRating?.toFixed(1)} ({cake.reviewCount} reviews)</span>
            </div>

            <p className="text-3xl font-bold text-brown mt-4">${cake.price.toFixed(2)}</p>

            <p className="text-charcoal-light/70 mt-4 leading-relaxed">{cake.description}</p>

            {/* Info */}
            <div className="grid grid-cols-3 gap-4 mt-6 p-4 bg-cream/50 rounded-xl">
              <div className="text-center">
                <p className="text-xs text-charcoal-light/60 mb-1">Flavor</p>
                <p className="text-sm font-semibold text-charcoal">{cake.flavor}</p>
              </div>
              <div className="text-center border-x border-warm-gray-light/20">
                <p className="text-xs text-charcoal-light/60 mb-1">Size</p>
                <p className="text-sm font-semibold text-charcoal">{cake.size}</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-charcoal-light/60 mb-1">Type</p>
                <p className="text-sm font-semibold text-charcoal">{cake.eggless ? 'Eggless' : 'Regular'}</p>
              </div>
            </div>

            {/* Customization */}
            <div className="mt-6 space-y-4">
              <h3 className="font-display text-lg font-semibold text-charcoal">Customize Your Cake</h3>
              <div>
                <label className="text-sm font-medium text-charcoal-light mb-1 block">Message on Cake</label>
                <input
                  type="text"
                  placeholder="e.g. Happy Birthday!"
                  maxLength={100}
                  value={customization.messageOnCake || ''}
                  onChange={(e) => setCustomization(c => ({ ...c, messageOnCake: e.target.value }))}
                  className="input-field"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-charcoal-light mb-1 block">Photo Reference URL (optional)</label>
                <input
                  type="text"
                  placeholder="Paste image URL for design reference"
                  value={customization.photoReference || ''}
                  onChange={(e) => setCustomization(c => ({ ...c, photoReference: e.target.value }))}
                  className="input-field"
                />
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <div className="flex items-center border border-warm-gray-light rounded-xl overflow-hidden">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="px-4 py-3 hover:bg-cream transition-colors text-lg font-medium">−</button>
                <span className="px-5 py-3 font-semibold text-center min-w-[3rem]">{quantity}</span>
                <button onClick={() => setQuantity(q => q + 1)} className="px-4 py-3 hover:bg-cream transition-colors text-lg font-medium">+</button>
              </div>
              <button onClick={handleAddToCart} className="btn-primary flex-1 !py-3.5 text-base">
                <ShoppingCart className="w-5 h-5" /> Add to Cart · ${(cake.price * quantity).toFixed(2)}
              </button>
              <button className="p-3 border border-warm-gray-light rounded-xl hover:bg-cream transition-colors" aria-label="Add to wishlist">
                <Heart className="w-5 h-5 text-rose" />
              </button>
            </div>

            {/* Reviews */}
            {cake.reviews && cake.reviews.length > 0 && (
              <div className="mt-10">
                <h3 className="font-display text-lg font-semibold text-charcoal mb-4">Customer Reviews</h3>
                <div className="space-y-4">
                  {cake.reviews.map((review) => (
                    <div key={review.id} className="p-4 bg-cream/50 rounded-xl">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-sm text-charcoal">{review.user?.name}</span>
                        <div className="flex gap-0.5">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star key={s} className={`w-3 h-3 ${s <= review.rating ? 'fill-gold text-gold' : 'text-warm-gray-light'}`} />
                          ))}
                        </div>
                      </div>
                      {review.review && <p className="text-sm text-charcoal-light/70">{review.review}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
