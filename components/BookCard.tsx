'use client';

import { Edit2, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';

export interface Book {
  _id: string;
  title: string;
  author: string;
  status: 'Want to Read' | 'Reading' | 'Completed';
  tags: string[];
  image?: string;
  createdAt: string;
}

interface BookCardProps {
  book: Book;
  onEdit: (book: Book) => void;
  onDelete: (id: string) => void;
}

export default function BookCard({ book, onEdit, onDelete }: BookCardProps) {
  const defaultCover = "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=248&auto=format&fit=crop";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      whileHover={{ scale: 1.05, y: -8, rotate: -2 }}
      transition={{ duration: 0.3 }}
      className="relative group w-[100px] sm:w-[120px] flex-shrink-0 flex flex-col items-center cursor-pointer perspective-1000 z-10"
      onClick={() => onEdit(book)}
    >
      {/* Book Cover */}
      <div className="w-full aspect-[2/3] rounded-r-md rounded-l-sm overflow-hidden shadow-sm group-hover:shadow-2xl transition-all duration-300 relative bg-[var(--color-card)] border-l-4 border-black/20">
        <img 
          src={book.image || defaultCover} 
          alt={book.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-white/40 to-transparent"></div>
        
        {/* Quick action overlay */}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-3">
           <button
             onClick={(e) => { e.stopPropagation(); onEdit(book); }}
             className="w-8 h-8 flex items-center justify-center bg-[var(--color-card)]/95 rounded-full text-[var(--color-primary)] hover:scale-110 transition-all"
           >
             <Edit2 className="w-4 h-4" />
           </button>
           <button
             onClick={(e) => { e.stopPropagation(); onDelete(book._id); }}
             className="w-8 h-8 flex items-center justify-center bg-[var(--color-card)]/95 rounded-full text-rose-500 hover:scale-110 transition-all"
           >
             <Trash2 className="w-4 h-4" />
           </button>
        </div>
      </div>
      
      {/* Book Title */}
      <div className="mt-3 text-center w-full px-1">
        <p className="text-xs font-bold text-[var(--color-text-main)] truncate" title={book.title}>{book.title}</p>
        <p className="text-[10px] text-[var(--color-muted)] truncate">{book.author}</p>
      </div>
    </motion.div>
  );
}
