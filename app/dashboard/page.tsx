'use client';

import { useEffect, useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import StatsGrid from '@/components/StatsGrid';
import BookCard, { Book } from '@/components/BookCard';
import BookModal from '@/components/BookModal';
import DeleteModal from '@/components/DeleteModal';
import Bookshelf from '@/components/Bookshelf';
import { BookInput } from '@/lib/validation';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<{ id: string; name: string; email: string } | null>(null);
  const [books, setBooks] = useState<Book[]>([]);
  const [stats, setStats] = useState({ total: 0, wantToRead: 0, reading: 0, completed: 0 });
  const [isLoading, setIsLoading] = useState(true);

  const [searchQuery, setSearchQuery] = useState('');

  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deletingBook, setDeletingBook] = useState<Book | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch('/api/auth/me');
        if (res.ok) {
          const data = await res.json();
          setUser(data.user);
        } else {
          router.push('/login');
        }
      } catch (err) {
        console.error('Error fetching user:', err);
      }
    };
    fetchUser();
  }, [router]);

  const fetchBooks = async () => {
    try {
      setIsLoading(true);
      const res = await fetch(`/api/books`);
      if (res.ok) {
        const data = await res.json();
        setBooks(data.books);
        setStats(data.stats);
      }
    } catch (err) {
      console.error('Error fetching books:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (user) fetchBooks();
  }, [user]);

  const handleSaveBook = async (data: BookInput) => {
    const url = editingBook ? `/api/books/${editingBook._id}` : '/api/books';
    const method = editingBook ? 'PUT' : 'POST';

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (res.ok) fetchBooks();
  };

  const handleConfirmDelete = async () => {
    if (!deletingBook) return;
    const res = await fetch(`/api/books/${deletingBook._id}`, { method: 'DELETE' });
    if (res.ok) fetchBooks();
  };

  const filteredBooks = useMemo(() => {
    if (!searchQuery) return books;
    const lowerQ = searchQuery.toLowerCase();
    return books.filter(b => 
      b.title.toLowerCase().includes(lowerQ) || 
      b.author.toLowerCase().includes(lowerQ) ||
      b.tags?.some(t => t.toLowerCase().includes(lowerQ))
    );
  }, [books, searchQuery]);

  const readingBooks = filteredBooks.filter(b => b.status === 'Reading');
  const wantToReadBooks = filteredBooks.filter(b => b.status === 'Want to Read');
  const completedBooks = filteredBooks.filter(b => b.status === 'Completed');

  const EmptyState = ({ message }: { message: string }) => (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center opacity-70">
      <div className="w-16 h-16 mb-2 rounded-full bg-[var(--color-border)] flex items-center justify-center">
        <span className="text-2xl">📚</span>
      </div>
      <p className="text-sm font-medium text-[var(--color-muted)]">{message}</p>
    </div>
  );

  if (!user) return null;

  return (
    <div className="flex flex-col h-full bg-[var(--color-background)]">
      <Navbar 
        userName={user.name} 
        searchValue={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main className="flex-1 overflow-y-auto px-6 md:px-10 pb-20 hide-scrollbar">
        <div className="max-w-6xl mx-auto pt-6 space-y-12">
          
          {/* Header & Stats */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-[var(--color-text-main)] tracking-tight">
                  Welcome back, {user.name.split(' ')[0]}
                </h1>
                <p className="text-sm text-[var(--color-muted)] mt-1">Here is what is happening in your library today.</p>
              </div>
              <button
                onClick={() => { setEditingBook(null); setIsBookModalOpen(true); }}
                className="btn-primary flex items-center gap-2 px-5 py-2.5 rounded-full font-bold shadow-md hover:shadow-lg transition-all"
              >
                <Plus className="w-5 h-5" />
                <span className="hidden sm:inline">Add Book</span>
              </button>
            </div>
            
            <StatsGrid stats={stats} />
          </div>

          {/* Shelves section */}
          {isLoading ? (
            <div className="animate-pulse space-y-16">
              {[1, 2, 3].map(i => (
                <div key={i} className="mb-12">
                  <div className="h-6 bg-[var(--color-border)] rounded w-48 mb-6 mx-2" />
                  <div className="h-[220px] bg-gradient-to-t from-[var(--color-shelf-bottom)]/50 to-transparent rounded-b-md" />
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              <Bookshelf title="Currently Reading">
                {readingBooks.length > 0 ? (
                  <AnimatePresence>
                    {readingBooks.map(book => (
                      <BookCard 
                        key={book._id} 
                        book={book} 
                        onEdit={(b) => { setEditingBook(b); setIsBookModalOpen(true); }}
                        onDelete={(id) => {
                          const target = books.find(b => b._id === id);
                          if (target) { setDeletingBook(target); setIsDeleteModalOpen(true); }
                        }}
                      />
                    ))}
                  </AnimatePresence>
                ) : (
                  <div className="w-full flex justify-center pb-8"><EmptyState message="You aren't reading any books right now." /></div>
                )}
              </Bookshelf>

              <Bookshelf title="Next Up (Want to Read)">
                {wantToReadBooks.length > 0 ? (
                  <AnimatePresence>
                    {wantToReadBooks.map(book => (
                      <BookCard 
                        key={book._id} 
                        book={book} 
                        onEdit={(b) => { setEditingBook(b); setIsBookModalOpen(true); }}
                        onDelete={(id) => {
                          const target = books.find(b => b._id === id);
                          if (target) { setDeletingBook(target); setIsDeleteModalOpen(true); }
                        }}
                      />
                    ))}
                  </AnimatePresence>
                ) : (
                  <div className="w-full flex justify-center pb-8"><EmptyState message="Your reading list is empty." /></div>
                )}
              </Bookshelf>

              <Bookshelf title="Finished">
                {completedBooks.length > 0 ? (
                  <AnimatePresence>
                    {completedBooks.map(book => (
                      <BookCard 
                        key={book._id} 
                        book={book} 
                        onEdit={(b) => { setEditingBook(b); setIsBookModalOpen(true); }}
                        onDelete={(id) => {
                          const target = books.find(b => b._id === id);
                          if (target) { setDeletingBook(target); setIsDeleteModalOpen(true); }
                        }}
                      />
                    ))}
                  </AnimatePresence>
                ) : (
                  <div className="w-full flex justify-center pb-8"><EmptyState message="You haven't completed any books yet." /></div>
                )}
              </Bookshelf>
            </div>
          )}
        </div>
      </main>

      <BookModal
        isOpen={isBookModalOpen}
        onClose={() => { setIsBookModalOpen(false); setEditingBook(null); }}
        onSave={handleSaveBook}
        book={editingBook}
      />

      <DeleteModal
        isOpen={isDeleteModalOpen}
        onClose={() => { setIsDeleteModalOpen(false); setDeletingBook(null); }}
        onConfirm={handleConfirmDelete}
        bookTitle={deletingBook?.title}
      />
    </div>
  );
}
