'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { MapPin, Calendar, FileText, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';
import { orderService } from '@/services/orderService';
import toast from 'react-hot-toast';

const checkoutSchema = z.object({
  deliveryAddress: z.string().min(5, 'Delivery address is required (min 5 chars)'),
  deliveryDate: z.string().optional(),
  notes: z.string().max(300).optional(),
});

type CheckoutForm = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const [submitting, setSubmitting] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const { items, total, fetchCart, clearCart } = useCartStore();
  const { isAuthenticated } = useAuthStore();
  const router = useRouter();

  const { register, handleSubmit, formState: { errors } } = useForm<CheckoutForm>({
    resolver: zodResolver(checkoutSchema),
  });

  useEffect(() => {
    if (isAuthenticated) fetchCart();
  }, [isAuthenticated, fetchCart]);

  if (!isAuthenticated) {
    router.push('/login');
    return null;
  }

  const onSubmit = async (data: CheckoutForm) => {
    if (items.length === 0) {
      toast.error('Your cart is empty');
      return;
    }
    setSubmitting(true);
    try {
      await orderService.create(data);
      clearCart();
      setOrderPlaced(true);
      toast.success('Order placed successfully! 🎉');
    } catch {
      toast.error('Failed to place order');
    }
    setSubmitting(false);
  };

  if (orderPlaced) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="text-center animate-scale-in">
          <CheckCircle2 className="w-20 h-20 text-green-500 mx-auto mb-6" />
          <h1 className="font-display text-3xl font-bold text-charcoal mb-3">Order Confirmed!</h1>
          <p className="text-charcoal-light/60 mb-8 max-w-md mx-auto">
            Thank you for your order! We&apos;ll start preparing your delicious cakes right away. You can track your order status from your orders page.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button onClick={() => router.push('/orders')} className="btn-primary">View My Orders</button>
            <button onClick={() => router.push('/cakes')} className="btn-secondary">Continue Shopping</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-warm-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button onClick={() => router.back()} className="inline-flex items-center gap-1 text-sm text-charcoal-light hover:text-brown transition-colors mb-6">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>

        <h1 className="font-display text-3xl font-bold text-charcoal mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-warm-gray-light/10 p-6">
              <h3 className="font-display text-lg font-semibold text-charcoal flex items-center gap-2 mb-4">
                <MapPin className="w-5 h-5 text-brown" /> Delivery Details
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-charcoal mb-1.5 block">Delivery Address *</label>
                  <textarea
                    {...register('deliveryAddress')}
                    rows={3}
                    placeholder="Enter your full delivery address"
                    className="input-field resize-none"
                  />
                  {errors.deliveryAddress && <p className="text-xs text-red-500 mt-1">{errors.deliveryAddress.message}</p>}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-warm-gray-light/10 p-6">
              <h3 className="font-display text-lg font-semibold text-charcoal flex items-center gap-2 mb-4">
                <Calendar className="w-5 h-5 text-brown" /> Schedule Delivery
              </h3>
              <div>
                <label className="text-sm font-medium text-charcoal mb-1.5 block">Preferred Delivery Date</label>
                <input
                  {...register('deliveryDate')}
                  type="datetime-local"
                  min={new Date().toISOString().slice(0, 16)}
                  className="input-field"
                />
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-warm-gray-light/10 p-6">
              <h3 className="font-display text-lg font-semibold text-charcoal flex items-center gap-2 mb-4">
                <FileText className="w-5 h-5 text-brown" /> Additional Notes
              </h3>
              <textarea
                {...register('notes')}
                rows={3}
                placeholder="Any special instructions? (e.g., ring the bell, leave at door)"
                className="input-field resize-none"
              />
            </div>

            <button type="submit" disabled={submitting || items.length === 0} className="btn-primary w-full !py-3.5 text-base disabled:opacity-50">
              {submitting ? 'Placing Order...' : `Place Order · $${total.toFixed(2)}`}
            </button>
          </form>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-warm-gray-light/10 p-6 sticky top-24">
              <h3 className="font-display text-lg font-semibold text-charcoal mb-4">Order Summary</h3>
              <div className="space-y-3 mb-4">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-charcoal-light/80 truncate mr-2">
                      {item.cake.name} × {item.quantity}
                    </span>
                    <span className="font-medium text-charcoal whitespace-nowrap">${(item.cake.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <hr className="border-warm-gray-light/20" />
              <div className="mt-3 space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-charcoal-light/60">Subtotal</span><span>${total.toFixed(2)}</span></div>
                <div className="flex justify-between"><span className="text-charcoal-light/60">Delivery</span><span className="text-green-600 font-medium">Free</span></div>
                <hr className="border-warm-gray-light/20" />
                <div className="flex justify-between text-base font-bold"><span>Total</span><span className="text-brown">${total.toFixed(2)}</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
