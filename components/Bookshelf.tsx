'use client';

import { ChevronRight } from 'lucide-react';
import { ReactNode } from 'react';

interface BookshelfProps {
  title: string;
  children: ReactNode;
  onViewAll?: () => void;
}

export default function Bookshelf({ title, children, onViewAll }: BookshelfProps) {
  return (
    <div className="mb-12 w-full relative">
      <div className="flex justify-between items-end mb-4 px-2 md:px-6">
        <h3 className="text-lg md:text-xl font-medium text-[var(--color-text-main)]">{title}</h3>
        {onViewAll && (
          <button 
            onClick={onViewAll}
            className="text-xs font-semibold text-[var(--color-primary)] hover:text-[var(--color-primary-hover)] flex items-center gap-1 transition-colors"
          >
            Full shelf <ChevronRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      <div className="relative">
        <div className="shelf-scroll flex gap-6 px-4 md:px-8 min-h-[220px] items-end pb-[10px] z-10 relative">
          {children}
        </div>
        {/* The physical shelf rendering */}
        <div className="absolute bottom-[2px] left-0 right-0 h-4 shelf-base z-0 rounded-sm mx-1 md:mx-4"></div>
        <div className="absolute -bottom-[6px] left-0 right-0 h-2 bg-[var(--color-shelf-edge)] z-0 rounded-b-sm mx-1 md:mx-4 shadow-sm"></div>
      </div>
    </div>
  );
}
