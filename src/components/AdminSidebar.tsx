'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Cake, ClipboardList, Tags, ArrowLeft } from 'lucide-react';

const ADMIN_LINKS = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/cakes', label: 'Manage Cakes', icon: Cake },
  { href: '/admin/orders', label: 'Manage Orders', icon: ClipboardList },
  { href: '/admin/categories', label: 'Categories', icon: Tags },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-brown-dark min-h-screen flex-shrink-0 hidden lg:flex flex-col">
      {/* Header */}
      <div className="px-6 py-6 border-b border-cream/10">
        <Link href="/" className="flex items-center gap-2 mb-4 text-cream/60 hover:text-cream text-sm transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Store
        </Link>
        <h2 className="font-display text-lg font-bold text-white">Admin Panel</h2>
        <p className="text-xs text-cream/40 mt-0.5">Manage your bakery</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-1">
        {ADMIN_LINKS.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-rose text-white shadow-lg shadow-rose/20'
                  : 'text-cream/60 hover:bg-cream/10 hover:text-cream'
              }`}
            >
              <Icon className="w-5 h-5" />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-cream/10">
        <p className="text-xs text-cream/30">SweetCrust Admin v1.0</p>
      </div>
    </aside>
  );
}
