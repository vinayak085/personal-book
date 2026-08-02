'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen } from 'lucide-react';

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-[260px] h-full flex flex-col bg-[var(--color-card)] border-r border-[var(--color-border)] py-8 px-5 z-10 shrink-0">
      <div className="flex items-center gap-3 mb-12 px-2">
        <div className="bg-[var(--color-primary)] p-2 rounded-xl text-white shadow-md">
          <BookOpen className="w-5 h-5" />
        </div>
        <span className="font-bold text-xl tracking-tight text-[var(--color-primary)]">
          LuminaBook
        </span>
      </div>

      <nav className="flex-1 flex flex-col gap-2">
        <Link 
          href="/dashboard"
          className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-200 relative ${
            pathname === '/dashboard' 
              ? 'text-[var(--color-primary)] font-semibold bg-[var(--color-secondary)]/20' 
              : 'text-[var(--color-muted)] font-medium hover:bg-[var(--color-background)] hover:text-[var(--color-text-main)]'
          }`}
        >
          <span className="text-lg">📚</span>
          <span className="z-10">Dashboard</span>
        </Link>
      </nav>
      
      <div className="mt-auto px-2 pb-2">
        <div className="h-px w-full bg-[var(--color-border)] mb-6"></div>
        <p className="text-[10px] text-[var(--color-muted)] font-semibold text-center uppercase tracking-widest">
          Personal Library
        </p>
      </div>
    </aside>
  );
}
