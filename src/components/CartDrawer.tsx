'use client';

import Image from 'next/image';
import Link from 'next/link';
import { X, Plus, Minus, ShoppingBag, Trash2 } from 'lucide-react';
import { useUIStore } from '@/store/uiStore';
import { useCartStore } from '@/store/cartStore';

export default function CartDrawer() {
  const { isCartOpen, closeCart } = useUIStore();
  const { items, total, itemCount, updateQuantity, removeItem } = useCartStore();

  if (!isCartOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm" onClick={closeCart} />

      {/* Drawer */}
      <div className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-white shadow-2xl animate-slide-in-right flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-warm-gray-light/30">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-brown" />
            <h2 className="font-display text-lg font-semibold text-charcoal">Your Cart</h2>
            <span className="badge bg-rose text-white text-xs">{itemCount}</span>
          </div>
          <button onClick={closeCart} className="p-2 rounded-full hover:bg-cream transition-colors" aria-label="Close cart">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <span className="text-5xl mb-4">🛒</span>
              <p className="font-display text-lg text-charcoal mb-2">Your cart is empty</p>
              <p className="text-sm text-charcoal-light/60 mb-6">Discover our delicious cakes!</p>
              <Link href="/cakes" onClick={closeCart} className="btn-primary">
                Browse Cakes
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex gap-3 p-3 rounded-xl bg-cream/50 animate-fade-in">
                  {/* Image */}
                  <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-cream flex-shrink-0">
                    {item.cake.imageUrl ? (
                      <Image src={item.cake.imageUrl} alt={item.cake.name} fill className="object-cover" sizes="80px" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-2xl">🎂</div>
                    )}
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm text-charcoal truncate">{item.cake.name}</h4>
                    <p className="text-xs text-charcoal-light/60 mt-0.5">{item.cake.size} · {item.cake.flavor}</p>
                    {item.customization?.messageOnCake && (
                      <p className="text-xs text-rose mt-0.5 italic">&ldquo;{item.customization.messageOnCake}&rdquo;</p>
                    )}
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-sm font-bold text-brown">
                        ${(item.cake.price * item.quantity).toFixed(2)}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => item.quantity > 1 ? updateQuantity(item.id, item.quantity - 1) : removeItem(item.id)}
                          className="p-1 rounded-md hover:bg-cream-dark transition-colors"
                          aria-label="Decrease quantity"
                        >
                          {item.quantity <= 1 ? <Trash2 className="w-3.5 h-3.5 text-rose" /> : <Minus className="w-3.5 h-3.5" />}
                        </button>
                        <span className="text-sm font-semibold w-6 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 rounded-md hover:bg-cream-dark transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-warm-gray-light/30 px-6 py-4 space-y-4 bg-cream/30">
            <div className="flex items-center justify-between">
              <span className="font-display text-base text-charcoal">Subtotal</span>
              <span className="text-xl font-bold text-brown">${total.toFixed(2)}</span>
            </div>
            <Link
              href="/checkout"
              onClick={closeCart}
              className="btn-primary w-full text-center"
            >
              Proceed to Checkout
            </Link>
            <Link
              href="/cart"
              onClick={closeCart}
              className="block text-center text-sm text-charcoal-light hover:text-brown transition-colors"
            >
              View Full Cart
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
