export interface User {
  id: string;
  name: string;
  email: string;
  role: 'CUSTOMER' | 'ADMIN';
  phone?: string;
  createdAt: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
  imageUrl?: string;
  createdAt: string;
  _count?: { cakes: number };
}

export interface Cake {
  id: string;
  name: string;
  description?: string;
  price: number;
  imageUrl?: string;
  categoryId: string;
  flavor: string;
  size: string;
  eggless: boolean;
  featured: boolean;
  createdAt: string;
  category?: { id: string; name: string };
  avgRating?: number;
  reviewCount?: number;
  reviews?: Review[];
}

export interface CakeCustomization {
  flavor?: string;
  size?: string;
  eggless?: boolean;
  messageOnCake?: string;
  photoReference?: string;
}

export interface CartItem {
  id: string;
  userId: string;
  cakeId: string;
  quantity: number;
  customization?: CakeCustomization | null;
  cake: Cake;
}

export interface Cart {
  items: CartItem[];
  total: number;
  itemCount: number;
}

export type OrderStatus = 'PLACED' | 'PREPARING' | 'BAKING' | 'OUT_FOR_DELIVERY' | 'DELIVERED' | 'CANCELLED';

export interface OrderItem {
  id: string;
  orderId: string;
  cakeId: string;
  quantity: number;
  price: number;
  customization?: CakeCustomization | null;
  cake: Cake;
}

export interface Order {
  id: string;
  userId: string;
  status: OrderStatus;
  totalAmount: number;
  deliveryAddress: string;
  deliveryDate?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  orderItems: OrderItem[];
  user?: { id: string; name: string; email: string; phone?: string };
}

export interface Review {
  id: string;
  userId: string;
  cakeId: string;
  rating: number;
  review?: string;
  createdAt: string;
  user?: { id: string; name: string };
}

export interface PaginationInfo {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

export interface CakeListResponse {
  cakes: Cake[];
  pagination: PaginationInfo;
}

export interface OrderListResponse {
  orders: Order[];
  pagination: PaginationInfo;
}

export interface Analytics {
  totalOrders: number;
  totalRevenue: number;
  ordersByStatus: Record<string, number>;
  recentOrders: Order[];
}

export interface ApiError {
  error: string;
  details?: { field: string; message: string }[];
}
