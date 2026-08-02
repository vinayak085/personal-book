'use client';

import { BookOpen, CheckCircle, Clock, Library } from 'lucide-react';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

function AnimatedCounter({ value }: { value: number }) {
  const [displayValue, setDisplayValue] = useState(0);
  
  useEffect(() => {
    let start = 0;
    const end = value;
    if (start === end) {
      setDisplayValue(end);
      return;
    }
    const duration = 800;
    const step = Math.max(1, Math.floor(end / (duration / 16)));
    
    const timer = setInterval(() => {
      start = Math.min(start + step, end);
      setDisplayValue(start);
      if (start === end) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [value]);

  return <span>{displayValue}</span>;
}

interface StatsGridProps {
  stats: { total: number; wantToRead: number; reading: number; completed: number };
}

export default function StatsGrid({ stats }: StatsGridProps) {
  const statCards = [
    { label: 'Total Books', value: stats.total, icon: Library },
    { label: 'Currently Reading', value: stats.reading, icon: Clock },
    { label: 'Want to Read', value: stats.wantToRead, icon: BookOpen },
    { label: 'Completed', value: stats.completed, icon: CheckCircle },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      {statCards.map((stat, i) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="bg-[var(--color-card)] rounded-3xl p-5 border border-[var(--color-border)] shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow"
          >
            <div className="bg-[var(--color-secondary)]/10 text-[var(--color-primary)] p-3 rounded-2xl">
              <Icon className="w-5 h-5 md:w-6 md:h-6" />
            </div>
            <div>
              <p className="text-[10px] md:text-xs font-semibold text-[var(--color-muted)] uppercase tracking-wider">{stat.label}</p>
              <h4 className="text-xl md:text-2xl font-bold text-[var(--color-text-main)] mt-1">
                <AnimatedCounter value={stat.value} />
              </h4>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
