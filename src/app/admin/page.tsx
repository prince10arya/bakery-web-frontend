'use client';

import { useEffect, useState } from 'react';
import { DollarSign, Package, ShoppingCart, TrendingUp } from 'lucide-react';
import { orderService } from '@/services/orderService';
import type { Analytics } from '@/types';

export default function AdminDashboard() {
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    orderService.getAnalytics().then(setAnalytics).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const statusColors: Record<string, string> = {
    PLACED: 'bg-blue-100 text-blue-700',
    PREPARING: 'bg-yellow-100 text-yellow-700',
    BAKING: 'bg-orange-100 text-orange-700',
    OUT_FOR_DELIVERY: 'bg-purple-100 text-purple-700',
    DELIVERED: 'bg-green-100 text-green-700',
    CANCELLED: 'bg-red-100 text-red-700',
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl md:text-3xl font-bold text-charcoal">Dashboard</h1>
        <p className="text-charcoal-light/60 mt-1">Welcome back, Admin! Here&apos;s your bakery overview.</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-28 rounded-xl animate-shimmer" />)}
        </div>
      ) : analytics && (
        <>
          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-sm border border-warm-gray-light/10 p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-charcoal-light/60">Total Revenue</span>
                <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-green-600" />
                </div>
              </div>
              <p className="text-2xl font-bold text-charcoal">${analytics.totalRevenue.toFixed(2)}</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-warm-gray-light/10 p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-charcoal-light/60">Total Orders</span>
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                  <ShoppingCart className="w-5 h-5 text-blue-600" />
                </div>
              </div>
              <p className="text-2xl font-bold text-charcoal">{analytics.totalOrders}</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-warm-gray-light/10 p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-charcoal-light/60">Avg Order Value</span>
                <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-purple-600" />
                </div>
              </div>
              <p className="text-2xl font-bold text-charcoal">
                ${analytics.totalOrders > 0 ? (analytics.totalRevenue / analytics.totalOrders).toFixed(2) : '0.00'}
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-warm-gray-light/10 p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-charcoal-light/60">Active Orders</span>
                <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center">
                  <Package className="w-5 h-5 text-orange-600" />
                </div>
              </div>
              <p className="text-2xl font-bold text-charcoal">
                {Object.entries(analytics.ordersByStatus)
                  .filter(([s]) => !['DELIVERED', 'CANCELLED'].includes(s))
                  .reduce((sum, [, count]) => sum + count, 0)}
              </p>
            </div>
          </div>

          {/* Orders by Status */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-sm border border-warm-gray-light/10 p-6">
              <h3 className="font-display text-lg font-semibold text-charcoal mb-4">Orders by Status</h3>
              <div className="space-y-3">
                {Object.entries(analytics.ordersByStatus).map(([status, count]) => (
                  <div key={status} className="flex items-center justify-between">
                    <span className={`badge ${statusColors[status] || 'bg-gray-100 text-gray-700'}`}>
                      {status.replace(/_/g, ' ')}
                    </span>
                    <span className="font-semibold text-charcoal">{count}</span>
                  </div>
                ))}
                {Object.keys(analytics.ordersByStatus).length === 0 && (
                  <p className="text-sm text-charcoal-light/60">No orders yet</p>
                )}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-warm-gray-light/10 p-6">
              <h3 className="font-display text-lg font-semibold text-charcoal mb-4">Recent Orders</h3>
              <div className="space-y-3">
                {analytics.recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between py-2 border-b border-warm-gray-light/10 last:border-0">
                    <div>
                      <p className="text-sm font-medium text-charcoal">#{order.id.slice(-8).toUpperCase()}</p>
                      <p className="text-xs text-charcoal-light/60">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-brown">${order.totalAmount.toFixed(2)}</p>
                      <span className={`badge text-[10px] ${statusColors[order.status]}`}>{order.status}</span>
                    </div>
                  </div>
                ))}
                {analytics.recentOrders.length === 0 && (
                  <p className="text-sm text-charcoal-light/60">No orders yet</p>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
