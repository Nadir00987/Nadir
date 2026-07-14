'use client';
import Link from 'next/link';
import { BarChart3, Search, Store, Box, TrendingUp, Bot, Star } from 'lucide-react';
const items = [
  { href: '/dashboard', icon: BarChart3, label: 'Dashboard' },
  { href: '/keyword', icon: Search, label: 'Keyword Research' },
  { href: '/listing', icon: Box, label: 'Listing Analyzer' },
  { href: '/shop', icon: Store, label: 'Shop Analyzer' },
  { href: '/product', icon: Box, label: 'Product Research' },
  { href: '/trends', icon: TrendingUp, label: 'Trend Explorer' },
  { href: '/ai', icon: Bot, label: 'AI Assistant' },
  { href: '/favorites', icon: Star, label: 'Favorites' },
];
export function Sidebar() {
  return (
    <aside className="w-60 bg-card border-r border-border p-4 hidden md:block">
      <div className="text-primary font-bold text-xl mb-8 px-2">ETSISY</div>
      <nav className="space-y-1">
        {items.map(i => (
          <Link key={i.href} href={i.href} className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-primary/5 text-slate-muted hover:text-primary transition-colors">
            <i.icon size={18} /> <span className="text-sm font-medium">{i.label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}