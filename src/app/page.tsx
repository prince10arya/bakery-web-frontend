'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { ArrowRight, Sparkles, Truck, Shield, Star } from 'lucide-react';
import CakeCard from '@/components/CakeCard';
import { cakeService } from '@/services/cakeService';
import { categoryService } from '@/services/categoryService';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';
import { useUIStore } from '@/store/uiStore';
import toast from 'react-hot-toast';
import type { Cake, Category } from '@/types';

export default function HomePage() {
  const [featuredCakes, setFeaturedCakes] = useState<Cake[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCartStore();
  const { isAuthenticated } = useAuthStore();
  const { openCart } = useUIStore();

  useEffect(() => {
    Promise.all([
      cakeService.getFeatured().catch(() => []),
      categoryService.getAll().catch(() => []),
    ]).then(([cakes, cats]) => {
      setFeaturedCakes(cakes);
      setCategories(cats);
      setLoading(false);
    });
  }, []);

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

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-cream via-warm-white to-cream-dark">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 25px 25px, var(--color-brown) 2px, transparent 0)', backgroundSize: '50px 50px' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-rose-light/20 text-rose-dark rounded-full text-xs font-semibold mb-6">
                <Sparkles className="w-3.5 h-3.5" /> Handcrafted with Love
              </span>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-charcoal leading-tight">
                Every Cake Tells a{' '}
                <span className="text-brown relative">
                  Sweet Story
                  <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none">
                    <path d="M2 8C50 2 100 2 150 6C200 10 250 4 298 8" stroke="var(--color-rose)" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </span>
              </h1>
              <p className="mt-6 text-lg text-charcoal-light/70 leading-relaxed max-w-lg">
                From classic favorites to custom masterpieces, every creation is baked fresh with premium ingredients and an unmatched attention to detail.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/cakes" className="btn-primary text-base !py-3 !px-8">
                  Explore Cakes <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/cakes?category=wedding" className="btn-secondary text-base !py-3 !px-8">
                  Wedding Cakes
                </Link>
              </div>

              {/* Trust badges */}
              <div className="mt-10 flex flex-wrap gap-6">
                <div className="flex items-center gap-2 text-sm text-charcoal-light/60">
                  <Truck className="w-4 h-4 text-brown" />
                  <span>Free Delivery</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-charcoal-light/60">
                  <Shield className="w-4 h-4 text-brown" />
                  <span>Fresh Guaranteed</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-charcoal-light/60">
                  <Star className="w-4 h-4 text-gold fill-gold" />
                  <span>4.9 Rating</span>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="relative aspect-square max-w-lg mx-auto">
                <div className="absolute inset-4 rounded-full bg-gradient-to-br from-rose-light/30 to-gold-light/30 blur-3xl" />
                <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white/60">
                  <Image
                    src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800"
                    alt="Beautiful chocolate cake"
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                {/* Floating badge */}
                <div className="absolute -bottom-4 -left-4 glass-card rounded-2xl p-4 animate-scale-in" style={{ animationDelay: '0.5s' }}>
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">🍰</span>
                    <div>
                      <p className="font-display font-bold text-charcoal">500+</p>
                      <p className="text-xs text-charcoal-light/60">Happy Customers</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-charcoal">
              Browse by Category
            </h2>
            <p className="mt-3 text-charcoal-light/60 max-w-md mx-auto">
              Find the perfect cake for every occasion
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {loading
              ? Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="aspect-[3/2] rounded-2xl animate-shimmer" />
                ))
              : categories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/cakes?category=${cat.id}`}
                    className="group relative aspect-[3/2] rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
                  >
                    {cat.imageUrl && (
                      <Image src={cat.imageUrl} alt={cat.name} fill className="object-cover group-hover:scale-110 transition-transform duration-500" sizes="(max-width: 768px) 50vw, 25vw" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <h3 className="font-display text-lg font-semibold text-white">{cat.name}</h3>
                      {cat._count && (
                        <p className="text-xs text-white/70">{cat._count.cakes} cakes</p>
                      )}
                    </div>
                  </Link>
                ))}
          </div>
        </div>
      </section>

      {/* Featured Cakes */}
      <section className="py-16 md:py-20 bg-cream/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-charcoal">
                Featured Delights
              </h2>
              <p className="mt-3 text-charcoal-light/60">
                Our most loved creations, handpicked for you
              </p>
            </div>
            <Link href="/cakes" className="hidden md:flex items-center gap-1 text-sm font-semibold text-brown hover:text-brown-dark transition-colors">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {loading
              ? Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="aspect-[4/5] rounded-2xl animate-shimmer" />
                ))
              : featuredCakes.map((cake) => (
                  <CakeCard key={cake.id} cake={cake} onAddToCart={handleAddToCart} />
                ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link href="/cakes" className="btn-secondary">
              View All Cakes <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-brown-dark to-brown p-8 md:p-16 text-center">
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
            <div className="relative">
              <span className="text-5xl mb-6 block">🎂</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
                Custom Cakes for Every Occasion
              </h2>
              <p className="text-cream/70 max-w-lg mx-auto mb-8 leading-relaxed">
                From birthdays to weddings, let us craft the perfect cake for your special moment. Personalize flavors, sizes, and decorations.
              </p>
              <Link href="/cakes" className="btn-rose text-base !py-3 !px-8">
                Start Customizing
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
