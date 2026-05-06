'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/', label: '홈', emoji: '🏠' },
  { href: '/stats', label: '통계', emoji: '📊' },
  { href: '/leaderboard', label: '순위', emoji: '🏆' },
  { href: '/achievements', label: '업적', emoji: '🎖️' },
  { href: '/daily', label: '일일', emoji: '📅' },
  { href: '/settings', label: '설정', emoji: '⚙️' },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-lg mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl">⚡</span>
          <span className="font-bold text-base bg-gradient-to-r from-yellow-400 to-red-400 bg-clip-text text-transparent">
            반응속도 챔피언
          </span>
        </Link>
      </div>
      {/* Bottom nav for mobile */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-slate-900/90 backdrop-blur-xl border-t border-white/5 md:hidden">
        <div className="max-w-lg mx-auto flex justify-around py-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex flex-col items-center py-1.5 px-2 text-xs transition-colors',
                pathname === item.href
                  ? 'text-yellow-400'
                  : 'text-slate-400 hover:text-slate-200'
              )}
            >
              <span className="text-lg">{item.emoji}</span>
              <span className="mt-0.5">{item.label}</span>
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
