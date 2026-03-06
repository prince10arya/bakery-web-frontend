'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Package, Clock } from 'lucide-react';
import OrderTimeline from '@/components/OrderTimeline';
import { orderService } from '@/services/orderService';
import { useAuthStore } from '@/store/authStore';
import type { Order } from '@/types';

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (isAuthenticated) {
      orderService.getUserOrders().then(setOrders).catch(() => {}).finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <span className="text-5xl block mb-4">🔒</span>
          <h2 className="font-display text-2xl font-bold mb-2">Sign in Required</h2>
          <p className="text-charcoal-light/60 mb-6">Please sign in to view your orders</p>
          <Link href="/login" className="btn-primary">Sign In</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-warm-white">
      <div className="bg-gradient-to-r from-cream to-cream-dark py-10 border-b border-warm-gray-light/20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-bold text-charcoal">My Orders</h1>
          <p className="mt-2 text-charcoal-light/60">Track all your cake orders</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => <div key={i} className="h-40 rounded-xl animate-shimmer" />)}
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-20">
            <Package className="w-16 h-16 text-warm-gray-light mx-auto mb-4" />
            <h2 className="font-display text-xl font-semibold mb-2">No orders yet</h2>
            <p className="text-charcoal-light/60 mb-6">Start ordering delicious cakes!</p>
            <Link href="/cakes" className="btn-primary">Browse Cakes</Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div key={order.id} className="bg-white rounded-xl shadow-sm border border-warm-gray-light/10 overflow-hidden animate-fade-in">
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 p-4 md:p-6 bg-cream/30 border-b border-warm-gray-light/10">
                  <div>
                    <p className="text-xs text-charcoal-light/60">Order #{order.id.slice(-8).toUpperCase()}</p>
                    <p className="text-sm font-medium text-charcoal flex items-center gap-1 mt-0.5">
                      <Clock className="w-3.5 h-3.5" />
                      {new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>
                  </div>
                  <span className="text-xl font-bold text-brown">${order.totalAmount.toFixed(2)}</span>
                </div>

                {/* Timeline */}
                <div className="p-4 md:p-6">
                  <OrderTimeline status={order.status} />
                </div>

                {/* Items */}
                <div className="px-4 md:px-6 pb-4 md:pb-6">
                  <div className="flex flex-wrap gap-3">
                    {order.orderItems.map((item) => (
                      <div key={item.id} className="flex items-center gap-2 bg-cream/50 rounded-lg p-2 pr-3">
                        <div className="relative w-10 h-10 rounded-md overflow-hidden bg-cream flex-shrink-0">
                          {item.cake?.imageUrl ? (
                            <Image src={item.cake.imageUrl} alt={item.cake.name} fill className="object-cover" sizes="40px" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-sm">🎂</div>
                          )}
                        </div>
                        <div>
                          <p className="text-xs font-medium text-charcoal">{item.cake?.name}</p>
                          <p className="text-[10px] text-charcoal-light/60">×{item.quantity}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
