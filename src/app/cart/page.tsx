'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';

export default function CartPage() {
  const { items, total, isLoading, fetchCart, updateQuantity, removeItem } = useCartStore();
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (isAuthenticated) fetchCart();
  }, [isAuthenticated, fetchCart]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <span className="text-5xl block mb-4">🔒</span>
          <h2 className="font-display text-2xl font-bold mb-2">Sign in Required</h2>
          <p className="text-charcoal-light/60 mb-6">Please sign in to view your cart</p>
          <Link href="/login" className="btn-primary">Sign In</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-warm-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/cakes" className="inline-flex items-center gap-1 text-sm text-charcoal-light hover:text-brown transition-colors mb-6">
          <ArrowLeft className="w-4 h-4" /> Continue Shopping
        </Link>

        <h1 className="font-display text-3xl font-bold text-charcoal mb-8">Shopping Cart</h1>

        {isLoading ? (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => <div key={i} className="h-24 rounded-xl animate-shimmer" />)}
          </div>
        ) : items.length === 0 ? (
          <div className="text-center py-20">
            <ShoppingBag className="w-16 h-16 text-warm-gray-light mx-auto mb-4" />
            <h2 className="font-display text-xl font-semibold mb-2">Your cart is empty</h2>
            <p className="text-charcoal-light/60 mb-6">Time to find your perfect cake!</p>
            <Link href="/cakes" className="btn-primary">Browse Cakes</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4 p-4 bg-white rounded-xl shadow-sm border border-warm-gray-light/10">
                  <div className="relative w-24 h-24 rounded-lg overflow-hidden bg-cream flex-shrink-0">
                    {item.cake.imageUrl ? (
                      <Image src={item.cake.imageUrl} alt={item.cake.name} fill className="object-cover" sizes="96px" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-3xl">🎂</div>
                    )}
                  </div>
                  <div className="flex-1">
                    <Link href={`/cakes/${item.cakeId}`} className="font-display font-semibold text-charcoal hover:text-brown transition-colors">
                      {item.cake.name}
                    </Link>
                    <p className="text-xs text-charcoal-light/60 mt-0.5">{item.cake.flavor} · {item.cake.size}</p>
                    {item.customization?.messageOnCake && (
                      <p className="text-xs text-rose mt-1 italic">&ldquo;{item.customization.messageOnCake}&rdquo;</p>
                    )}
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-1 border border-warm-gray-light rounded-lg overflow-hidden">
                        <button onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))} className="px-3 py-1.5 hover:bg-cream transition-colors">
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 py-1.5 font-semibold text-sm min-w-[2rem] text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-3 py-1.5 hover:bg-cream transition-colors">
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="font-bold text-brown">${(item.cake.price * item.quantity).toFixed(2)}</span>
                        <button onClick={() => removeItem(item.id)} className="p-1.5 text-warm-gray hover:text-rose transition-colors" aria-label="Remove">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-sm border border-warm-gray-light/10 p-6 sticky top-24">
                <h3 className="font-display text-lg font-semibold text-charcoal mb-4">Order Summary</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between"><span className="text-charcoal-light/60">Subtotal</span><span>${total.toFixed(2)}</span></div>
                  <div className="flex justify-between"><span className="text-charcoal-light/60">Delivery</span><span className="text-green-600 font-medium">Free</span></div>
                  <hr className="border-warm-gray-light/20" />
                  <div className="flex justify-between text-base font-bold"><span>Total</span><span className="text-brown">${total.toFixed(2)}</span></div>
                </div>
                <Link href="/checkout" className="btn-primary w-full mt-6 !py-3">
                  Proceed to Checkout
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
