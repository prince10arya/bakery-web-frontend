import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-brown-dark text-cream/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 py-12 md:py-16">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🎂</span>
              <span className="font-display text-xl font-bold text-white">
                Sweet<span className="text-rose-light">Crust</span>
              </span>
            </Link>
            <p className="text-sm text-cream/60 leading-relaxed">
              Handcrafted cakes made with love and the finest ingredients. Every bite tells a story of passion and artistry.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-sm font-semibold text-gold-light mb-4 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/cakes" className="text-sm text-cream/60 hover:text-white transition-colors">Our Cakes</Link></li>
              <li><Link href="/cakes?category=cupcakes" className="text-sm text-cream/60 hover:text-white transition-colors">Cupcakes</Link></li>
              <li><Link href="/cakes?category=wedding" className="text-sm text-cream/60 hover:text-white transition-colors">Wedding Cakes</Link></li>
              <li><Link href="/cakes?eggless=true" className="text-sm text-cream/60 hover:text-white transition-colors">Eggless Options</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-display text-sm font-semibold text-gold-light mb-4 uppercase tracking-wider">Support</h4>
            <ul className="space-y-2">
              <li><Link href="/orders" className="text-sm text-cream/60 hover:text-white transition-colors">Track Order</Link></li>
              <li><Link href="/profile" className="text-sm text-cream/60 hover:text-white transition-colors">My Account</Link></li>
              <li><span className="text-sm text-cream/60">FAQ</span></li>
              <li><span className="text-sm text-cream/60">Contact Us</span></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-sm font-semibold text-gold-light mb-4 uppercase tracking-wider">Get In Touch</h4>
            <div className="space-y-2 text-sm text-cream/60">
              <p>📍 123 Bakery Lane, Sweet City</p>
              <p>📞 +1 (555) 123-4567</p>
              <p>✉️ hello@sweetcrust.com</p>
              <p className="pt-2">🕐 Mon-Sat: 8AM - 8PM</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-cream/10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-cream/40">
            © {new Date().getFullYear()} SweetCrust Bakery. All rights reserved.
          </p>
          <p className="text-xs text-cream/40">
            Baked with ❤️ and premium ingredients
          </p>
        </div>
      </div>
    </footer>
  );
}
