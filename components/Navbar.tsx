'use client';

import { useRouter } from 'next/navigation';
import { Search, Bell, LogOut, User, Moon, Sun } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';

interface NavbarProps {
  userName: string;
  onSearchChange?: (val: string) => void;
  searchValue?: string;
}

export default function Navbar({ userName, onSearchChange, searchValue }: NavbarProps) {
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      const res = await fetch('/api/auth/logout', { method: 'POST' });
      if (res.ok) {
        router.push('/login');
        router.refresh();
      }
    } catch (error) {
      console.error('Logout failed:', error);
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <nav className="bg-[var(--color-background)] sticky top-0 z-40 py-5 px-6 md:px-10 flex justify-between items-center w-full">
      {/* Search Bar */}
      <div className="flex-1 max-w-xl relative hidden md:block">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[var(--color-muted)]">
          <Search className="w-5 h-5" />
        </div>
        <input
          type="text"
          value={searchValue || ''}
          onChange={(e) => onSearchChange?.(e.target.value)}
          placeholder="Search in My Library..."
          className="w-full pl-11 pr-4 py-3 bg-[var(--color-card)] border border-[var(--color-border)] rounded-3xl text-sm text-[var(--color-text-main)] placeholder-[var(--color-muted)] outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/10 transition-all shadow-sm"
        />
      </div>

      <div className="md:hidden font-bold text-[var(--color-primary)] text-lg">
        LuminaBook
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-3 sm:gap-4 ml-auto md:ml-6">
        {mounted && (
          <button 
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="hidden sm:block p-2.5 rounded-full text-[var(--color-muted)] hover:bg-[var(--color-card)] hover:text-[var(--color-primary)] hover:shadow-sm transition-all border border-transparent hover:border-[var(--color-border)]"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        )}
        <button className="hidden sm:block p-2.5 rounded-full text-[var(--color-muted)] hover:bg-[var(--color-card)] hover:text-[var(--color-primary)] hover:shadow-sm transition-all border border-transparent hover:border-[var(--color-border)]">
          <Bell className="w-5 h-5" />
        </button>
        
        <div className="hidden sm:block h-8 w-px bg-[var(--color-border)] mx-1"></div>

        <div className="flex items-center gap-2 sm:gap-3 bg-[var(--color-card)] px-2 sm:px-3 py-1.5 rounded-full border border-[var(--color-border)] shadow-sm">
          <div className="bg-[var(--color-secondary)]/20 p-1.5 rounded-full">
            <User className="w-4 h-4 text-[var(--color-primary)]" />
          </div>
          <span className="text-sm font-semibold text-[var(--color-text-main)] max-w-[80px] sm:max-w-[100px] truncate hidden sm:inline-block">{userName}</span>
          <button
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="ml-0 sm:ml-1 p-1.5 text-[var(--color-muted)] hover:text-rose-500 hover:bg-rose-500/10 rounded-full transition-colors"
            title="Logout"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </nav>
  );
}
