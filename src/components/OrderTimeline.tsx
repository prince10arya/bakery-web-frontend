'use client';

import { CheckCircle2, Circle, Clock, Truck, ChefHat, Package } from 'lucide-react';
import type { OrderStatus } from '@/types';

const STATUS_STEPS: { status: OrderStatus; label: string; icon: React.ReactNode }[] = [
  { status: 'PLACED', label: 'Order Placed', icon: <Package className="w-5 h-5" /> },
  { status: 'PREPARING', label: 'Preparing', icon: <Clock className="w-5 h-5" /> },
  { status: 'BAKING', label: 'Baking', icon: <ChefHat className="w-5 h-5" /> },
  { status: 'OUT_FOR_DELIVERY', label: 'Out for Delivery', icon: <Truck className="w-5 h-5" /> },
  { status: 'DELIVERED', label: 'Delivered', icon: <CheckCircle2 className="w-5 h-5" /> },
];

const STATUS_ORDER: Record<OrderStatus, number> = {
  PLACED: 0,
  PREPARING: 1,
  BAKING: 2,
  OUT_FOR_DELIVERY: 3,
  DELIVERED: 4,
  CANCELLED: -1,
};

interface OrderTimelineProps {
  status: OrderStatus;
}

export default function OrderTimeline({ status }: OrderTimelineProps) {
  const currentIndex = STATUS_ORDER[status];

  if (status === 'CANCELLED') {
    return (
      <div className="flex items-center gap-3 p-4 rounded-xl bg-red-50 border border-red-200">
        <Circle className="w-6 h-6 text-red-500 fill-red-500" />
        <div>
          <p className="font-semibold text-red-700">Order Cancelled</p>
          <p className="text-sm text-red-500">This order has been cancelled.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row items-start md:items-center gap-0 md:gap-0">
      {STATUS_STEPS.map((step, index) => {
        const isCompleted = index <= currentIndex;
        const isCurrent = index === currentIndex;

        return (
          <div key={step.status} className="flex items-center flex-1 w-full md:w-auto">
            <div className="flex flex-col items-center relative">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                  isCompleted
                    ? isCurrent
                      ? 'bg-rose text-white shadow-lg shadow-rose/30'
                      : 'bg-green-500 text-white'
                    : 'bg-warm-gray-light/30 text-warm-gray'
                }`}
              >
                {step.icon}
              </div>
              <span className={`text-[11px] mt-1.5 font-medium text-center whitespace-nowrap ${
                isCompleted ? 'text-charcoal' : 'text-warm-gray'
              }`}>
                {step.label}
              </span>
            </div>
            {index < STATUS_STEPS.length - 1 && (
              <div className={`hidden md:block flex-1 h-0.5 mx-2 rounded-full transition-all duration-300 ${
                index < currentIndex ? 'bg-green-500' : 'bg-warm-gray-light/30'
              }`} />
            )}
          </div>
        );
      })}
    </div>
  );
}
