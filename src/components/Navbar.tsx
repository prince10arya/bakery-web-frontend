'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { ShoppingCart, User, Menu, X, LogOut, Package, Settings } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { useCartStore } from '@/store/cartStore';
import { useUIStore } from '@/store/uiStore';

export default function Navbar() {
  const { user, isAuthenticated, fetchProfile, logout } = useAuthStore();
  const { itemCount, fetchCart } = useCartStore();
  const { isMobileNavOpen, toggleMobileNav, closeMobileNav, openCart } = useUIStore();

  useEffect(() => {
    if (isAuthenticated) {
      fetchProfile();
      fetchCart();
    }
  }, [isAuthenticated, fetchProfile, fetchCart]);

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-warm-gray-light/30 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group" onClick={closeMobileNav}>
            <span className="text-2xl">🎂</span>
            <span className="font-display text-xl md:text-2xl font-bold text-brown tracking-tight">
              Sweet<span className="text-rose">Crust</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm font-medium text-charcoal-light hover:text-brown transition-colors">
              Home
            </Link>
            <Link href="/cakes" className="text-sm font-medium text-charcoal-light hover:text-brown transition-colors">
              Our Cakes
            </Link>
            {isAuthenticated && (
              <Link href="/orders" className="text-sm font-medium text-charcoal-light hover:text-brown transition-colors">
                My Orders
              </Link>
            )}
            {user?.role === 'ADMIN' && (
              <Link href="/admin" className="text-sm font-medium text-rose hover:text-rose-dark transition-colors">
                Admin
              </Link>
            )}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <button
                  onClick={openCart}
                  className="relative p-2 rounded-full hover:bg-cream transition-colors"
                  aria-label="Open cart"
                >
                  <ShoppingCart className="w-5 h-5 text-charcoal" />
                  {itemCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose text-white text-xs font-bold rounded-full flex items-center justify-center animate-scale-in">
                      {itemCount}
                    </span>
                  )}
                </button>
                <div className="relative group">
                  <button className="flex items-center gap-2 px-3 py-2 rounded-full hover:bg-cream transition-colors">
                    <User className="w-4 h-4 text-charcoal" />
                    <span className="text-sm font-medium text-charcoal">{user?.name?.split(' ')[0]}</span>
                  </button>
                  <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-xl shadow-lg border border-warm-gray-light/30 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2">
                    <Link href="/profile" className="flex items-center gap-2 px-4 py-2 text-sm text-charcoal hover:bg-cream transition-colors">
                      <Settings className="w-4 h-4" /> Profile
                    </Link>
                    <Link href="/orders" className="flex items-center gap-2 px-4 py-2 text-sm text-charcoal hover:bg-cream transition-colors">
                      <Package className="w-4 h-4" /> Orders
                    </Link>
                    <hr className="my-1 border-warm-gray-light/30" />
                    <button onClick={logout} className="flex items-center gap-2 px-4 py-2 text-sm text-rose hover:bg-cream transition-colors w-full text-left">
                      <LogOut className="w-4 h-4" /> Logout
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-3">
                <Link href="/login" className="text-sm font-medium text-charcoal hover:text-brown transition-colors">
                  Sign In
                </Link>
                <Link href="/register" className="btn-primary text-sm !py-2 !px-5">
                  Get Started
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-3">
            {isAuthenticated && (
              <button onClick={openCart} className="relative p-2" aria-label="Open cart">
                <ShoppingCart className="w-5 h-5 text-charcoal" />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </button>
            )}
            <button onClick={toggleMobileNav} className="p-2" aria-label="Toggle menu">
              {isMobileNavOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMobileNavOpen && (
        <div className="md:hidden bg-white border-t border-warm-gray-light/30 animate-fade-in">
          <div className="px-4 py-4 space-y-1">
            <Link href="/" onClick={closeMobileNav} className="block px-4 py-3 rounded-lg text-sm font-medium text-charcoal hover:bg-cream transition-colors">Home</Link>
            <Link href="/cakes" onClick={closeMobileNav} className="block px-4 py-3 rounded-lg text-sm font-medium text-charcoal hover:bg-cream transition-colors">Our Cakes</Link>
            {isAuthenticated ? (
              <>
                <Link href="/orders" onClick={closeMobileNav} className="block px-4 py-3 rounded-lg text-sm font-medium text-charcoal hover:bg-cream transition-colors">My Orders</Link>
                <Link href="/profile" onClick={closeMobileNav} className="block px-4 py-3 rounded-lg text-sm font-medium text-charcoal hover:bg-cream transition-colors">Profile</Link>
                {user?.role === 'ADMIN' && (
                  <Link href="/admin" onClick={closeMobileNav} className="block px-4 py-3 rounded-lg text-sm font-medium text-rose hover:bg-cream transition-colors">Admin Dashboard</Link>
                )}
                <hr className="my-2 border-warm-gray-light/30" />
                <button onClick={() => { closeMobileNav(); logout(); }} className="block w-full text-left px-4 py-3 rounded-lg text-sm font-medium text-rose hover:bg-cream transition-colors">Logout</button>
              </>
            ) : (
              <>
                <Link href="/login" onClick={closeMobileNav} className="block px-4 py-3 rounded-lg text-sm font-medium text-charcoal hover:bg-cream transition-colors">Sign In</Link>
                <Link href="/register" onClick={closeMobileNav} className="block px-4 py-3 rounded-lg text-sm font-medium text-brown bg-cream hover:bg-cream-dark transition-colors">Get Started</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
