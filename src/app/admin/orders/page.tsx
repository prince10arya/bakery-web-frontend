'use client';

import { useEffect, useState } from 'react';
import { orderService } from '@/services/orderService';
import toast from 'react-hot-toast';
import type { Order, OrderStatus } from '@/types';

const STATUSES: OrderStatus[] = ['PLACED', 'PREPARING', 'BAKING', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED'];

const statusColors: Record<string, string> = {
  PLACED: 'bg-blue-100 text-blue-700',
  PREPARING: 'bg-yellow-100 text-yellow-700',
  BAKING: 'bg-orange-100 text-orange-700',
  OUT_FOR_DELIVERY: 'bg-purple-100 text-purple-700',
  DELIVERED: 'bg-green-100 text-green-700',
  CANCELLED: 'bg-red-100 text-red-700',
};

export default function ManageOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');

  const fetchOrders = async () => {
    try {
      const params: Record<string, string | number> = { limit: 50 };
      if (statusFilter) params.status = statusFilter;
      const data = await orderService.getAll(params);
      setOrders(data.orders);
    } catch {
      toast.error('Failed to fetch orders');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchOrders();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter]);

  const handleStatusUpdate = async (orderId: string, newStatus: string) => {
    try {
      await orderService.updateStatus(orderId, newStatus);
      toast.success('Order status updated');
      fetchOrders();
    } catch {
      toast.error('Update failed');
    }
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-charcoal">Manage Orders</h1>
          <p className="text-sm text-charcoal-light/60 mt-1">{orders.length} orders</p>
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="input-field !w-auto text-sm"
        >
          <option value="">All Statuses</option>
          {STATUSES.map(s => <option key={s} value={s}>{s.replace(/_/g, ' ')}</option>)}
        </select>
      </div>

      {loading ? (
        <div className="space-y-3">{Array.from({ length: 5 }).map((_, i) => <div key={i} className="h-16 rounded-xl animate-shimmer" />)}</div>
      ) : orders.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl">
          <p className="text-charcoal-light/60">No orders found</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b">
                  <th className="text-left px-4 py-3 font-semibold text-charcoal-light">Order ID</th>
                  <th className="text-left px-4 py-3 font-semibold text-charcoal-light">Customer</th>
                  <th className="text-left px-4 py-3 font-semibold text-charcoal-light">Items</th>
                  <th className="text-right px-4 py-3 font-semibold text-charcoal-light">Total</th>
                  <th className="text-left px-4 py-3 font-semibold text-charcoal-light">Status</th>
                  <th className="text-left px-4 py-3 font-semibold text-charcoal-light">Date</th>
                  <th className="text-center px-4 py-3 font-semibold text-charcoal-light">Update</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b hover:bg-gray-50/50 transition-colors">
                    <td className="px-4 py-3 font-mono text-xs text-charcoal">#{order.id.slice(-8).toUpperCase()}</td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-charcoal">{order.user?.name}</p>
                      <p className="text-xs text-charcoal-light/60">{order.user?.email}</p>
                    </td>
                    <td className="px-4 py-3 text-charcoal-light">
                      {order.orderItems.map(i => i.cake?.name).join(', ').slice(0, 40)}
                      {order.orderItems.map(i => i.cake?.name).join(', ').length > 40 ? '...' : ''}
                    </td>
                    <td className="px-4 py-3 text-right font-semibold text-brown">${order.totalAmount.toFixed(2)}</td>
                    <td className="px-4 py-3">
                      <span className={`badge ${statusColors[order.status]}`}>{order.status.replace(/_/g, ' ')}</span>
                    </td>
                    <td className="px-4 py-3 text-charcoal-light text-xs">{new Date(order.createdAt).toLocaleDateString()}</td>
                    <td className="px-4 py-3 text-center">
                      <select
                        value={order.status}
                        onChange={(e) => handleStatusUpdate(order.id, e.target.value)}
                        className="text-xs border rounded-lg px-2 py-1.5 bg-white"
                      >
                        {STATUSES.map(s => <option key={s} value={s}>{s.replace(/_/g, ' ')}</option>)}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
