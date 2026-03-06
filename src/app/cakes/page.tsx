'use client';

import { useEffect, useState, useCallback, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, Filter, X } from 'lucide-react';
import CakeCard from '@/components/CakeCard';
import { cakeService } from '@/services/cakeService';
import { categoryService } from '@/services/categoryService';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';
import { useUIStore } from '@/store/uiStore';
import toast from 'react-hot-toast';
import type { Cake, Category, PaginationInfo } from '@/types';

function CakesContent() {
  const searchParams = useSearchParams();
  const [cakes, setCakes] = useState<Cake[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [pagination, setPagination] = useState<PaginationInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    flavor: '',
    size: '',
    eggless: '',
    sort: '',
  });
  const [showFilters, setShowFilters] = useState(false);
  const [page, setPage] = useState(1);
  const { addItem } = useCartStore();
  const { isAuthenticated } = useAuthStore();
  const { openCart } = useUIStore();

  const fetchCakes = useCallback(async () => {
    setLoading(true);
    try {
      const params: Record<string, string | number> = { page, limit: 12 };
      if (search) params.search = search;
      if (filters.category) params.category = filters.category;
      if (filters.flavor) params.flavor = filters.flavor;
      if (filters.size) params.size = filters.size;
      if (filters.eggless) params.eggless = filters.eggless;
      if (filters.sort) params.sort = filters.sort;

      const data = await cakeService.getAll(params);
      setCakes(data.cakes);
      setPagination(data.pagination);
    } catch {
      toast.error('Failed to load cakes');
    }
    setLoading(false);
  }, [page, search, filters]);

  useEffect(() => {
    categoryService.getAll().then(setCategories).catch(() => {});
  }, []);

  useEffect(() => {
    fetchCakes();
  }, [fetchCakes]);

  const handleAddToCart = async (cake: Cake) => {
    if (!isAuthenticated) {
      toast.error('Please sign in to add items to cart');
      return;
    }
    try {
      await addItem(cake.id);
      toast.success(`${cake.name} added to cart!`);
      openCart();
    } catch {
      toast.error('Failed to add to cart');
    }
  };

  const clearFilters = () => {
    setFilters({ category: '', flavor: '', size: '', eggless: '', sort: '' });
    setSearch('');
    setPage(1);
  };

  const hasActiveFilters = Object.values(filters).some(Boolean) || search;

  return (
    <div className="min-h-screen bg-warm-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-cream to-cream-dark py-10 md:py-14 border-b border-warm-gray-light/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-charcoal">Our Cakes</h1>
          <p className="mt-2 text-charcoal-light/60">Discover handcrafted cakes for every occasion</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search & Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-gray" />
            <input
              type="text"
              placeholder="Search cakes..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              className="input-field !pl-10"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`btn-secondary !py-2.5 gap-2 ${showFilters ? '!bg-brown !text-white' : ''}`}
          >
            <Filter className="w-4 h-4" /> Filters
          </button>
          {hasActiveFilters && (
            <button onClick={clearFilters} className="flex items-center gap-1 text-sm text-rose hover:text-rose-dark">
              <X className="w-4 h-4" /> Clear
            </button>
          )}
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6 p-4 bg-cream/50 rounded-xl animate-fade-in">
            <select value={filters.category} onChange={(e) => { setFilters(f => ({ ...f, category: e.target.value })); setPage(1); }} className="input-field text-sm">
              <option value="">All Categories</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <select value={filters.flavor} onChange={(e) => { setFilters(f => ({ ...f, flavor: e.target.value })); setPage(1); }} className="input-field text-sm">
              <option value="">All Flavors</option>
              {['Chocolate', 'Vanilla', 'Red Velvet', 'Strawberry', 'Lemon', 'Coffee', 'Mango', 'Pineapple', 'Butter'].map((f) => <option key={f} value={f}>{f}</option>)}
            </select>
            <select value={filters.size} onChange={(e) => { setFilters(f => ({ ...f, size: e.target.value })); setPage(1); }} className="input-field text-sm">
              <option value="">All Sizes</option>
              {['Small', 'Medium', 'Large', 'Extra Large'].map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            <select value={filters.eggless} onChange={(e) => { setFilters(f => ({ ...f, eggless: e.target.value })); setPage(1); }} className="input-field text-sm">
              <option value="">All Types</option>
              <option value="true">Eggless Only</option>
              <option value="false">With Egg</option>
            </select>
            <select value={filters.sort} onChange={(e) => { setFilters(f => ({ ...f, sort: e.target.value })); setPage(1); }} className="input-field text-sm">
              <option value="">Sort By</option>
              <option value="price_asc">Price: Low → High</option>
              <option value="price_desc">Price: High → Low</option>
              <option value="name">Name</option>
            </select>
          </div>
        )}

        {/* Results */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="aspect-[4/5] rounded-2xl animate-shimmer" />
            ))}
          </div>
        ) : cakes.length === 0 ? (
          <div className="text-center py-20">
            <span className="text-5xl block mb-4">🔍</span>
            <h3 className="font-display text-xl font-semibold text-charcoal mb-2">No cakes found</h3>
            <p className="text-charcoal-light/60 mb-6">Try adjusting your filters or search term</p>
            <button onClick={clearFilters} className="btn-primary">Clear Filters</button>
          </div>
        ) : (
          <>
            <p className="text-sm text-charcoal-light/60 mb-4">
              Showing {cakes.length} of {pagination?.total || 0} cakes
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {cakes.map((cake) => (
                <CakeCard key={cake.id} cake={cake} onAddToCart={handleAddToCart} />
              ))}
            </div>

            {/* Pagination */}
            {pagination && pagination.pages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-10">
                <button
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  disabled={page <= 1}
                  className="btn-secondary !py-2 !px-4 text-sm disabled:opacity-40"
                >
                  Previous
                </button>
                {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={`w-10 h-10 rounded-full text-sm font-medium transition-colors ${
                      p === page ? 'bg-brown text-white' : 'hover:bg-cream text-charcoal'
                    }`}
                  >
                    {p}
                  </button>
                ))}
                <button
                  onClick={() => setPage(p => Math.min(pagination.pages, p + 1))}
                  disabled={page >= pagination.pages}
                  className="btn-secondary !py-2 !px-4 text-sm disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default function CakesPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-warm-white">
        <div className="bg-gradient-to-r from-cream to-cream-dark py-10 md:py-14 border-b border-warm-gray-light/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="h-10 w-48 rounded animate-shimmer" />
          </div>
        </div>
      </div>
    }>
      <CakesContent />
    </Suspense>
  );
}
