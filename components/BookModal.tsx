'use client';

import { useEffect, useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { X, Tag, Plus, Upload, Image as ImageIcon, Loader2 } from 'lucide-react';
import { bookSchema, BookInput } from '@/lib/validation';
import { Book } from './BookCard';
import { motion, AnimatePresence } from 'framer-motion';

interface BookModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: BookInput) => Promise<void>;
  book?: Book | null;
}

export default function BookModal({ isOpen, onClose, onSave, book }: BookModalProps) {
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [imageUrl, setImageUrl] = useState<string>('');
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<BookInput>({
    resolver: zodResolver(bookSchema),
    defaultValues: {
      title: '',
      author: '',
      status: 'Want to Read',
      tags: [],
      image: '',
    },
  });

  useEffect(() => {
    if (isOpen) {
      if (book) {
        reset({
          title: book.title,
          author: book.author,
          status: book.status,
          tags: book.tags || [],
          image: book.image || '',
        });
        setTags(book.tags || []);
        setImageUrl(book.image || '');
      } else {
        reset({
          title: '',
          author: '',
          status: 'Want to Read',
          tags: [],
          image: '',
        });
        setTags([]);
        setImageUrl('');
      }
      setTagInput('');
    }
  }, [isOpen, book, reset]);

  useEffect(() => {
    setValue('tags', tags);
  }, [tags, setValue]);

  useEffect(() => {
    setValue('image', imageUrl);
  }, [imageUrl, setValue]);

  const handleAddTag = (e: React.MouseEvent | React.KeyboardEvent) => {
    e.preventDefault();
    const cleanTag = tagInput.trim();
    if (cleanTag && !tags.includes(cleanTag)) {
      setTags([...tags, cleanTag]);
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter((t) => t !== tagToRemove));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check size limit (10MB)
    if (file.size > 10 * 1024 * 1024) {
      alert("File is too large. Please select an image under 10MB.");
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    try {
      setIsUploading(true);
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) {
        throw new Error(`Upload failed with status ${res.status}`);
      }

      const data = await res.json();
      if (data.url) {
        setImageUrl(data.url);
      } else {
        throw new Error(data.message || 'Upload failed');
      }
    } catch (err: any) {
      console.warn('API upload failed, falling back to base64 encoding:', err);
      // Fallback for Vercel read-only FS or local API errors: Use base64 directly
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const onSubmit = async (data: BookInput) => {
    try {
      setIsSaving(true);
      await onSave({ ...data, image: imageUrl });
      onClose();
    } catch (err) {
      console.error('Error saving book:', err);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            className="bg-[var(--color-card)] w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl border border-[var(--color-border)] flex flex-col md:flex-row"
          >
            {/* Left side: Cover Upload */}
            <div className="w-full md:w-1/3 bg-[var(--color-background)] p-6 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-[var(--color-border)]">
              <div className="w-32 h-48 md:w-full md:aspect-[2/3] md:h-auto rounded-lg overflow-hidden bg-[var(--color-card)] shadow-md border-4 border-[var(--color-card)] relative group">
                {imageUrl ? (
                  <img src={imageUrl} alt="Cover Preview" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-[var(--color-muted)] bg-[var(--color-border)]">
                    <ImageIcon className="w-8 h-8 mb-2 opacity-50" />
                    <span className="text-[10px] font-semibold uppercase tracking-wider">No Cover</span>
                  </div>
                )}
                
                {/* Upload Overlay */}
                <div 
                  className={`absolute inset-0 bg-black/40 flex items-center justify-center cursor-pointer transition-opacity ${imageUrl ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'}`}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <div className="flex flex-col items-center justify-center text-white">
                    {isUploading ? (
                      <Loader2 className="w-6 h-6 animate-spin" />
                    ) : (
                      <>
                        <Upload className="w-6 h-6 mb-1" />
                        <span className="text-[10px] font-semibold uppercase">Upload</span>
                      </>
                    )}
                  </div>
                </div>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleImageUpload} 
                  accept="image/*" 
                  className="hidden" 
                />
              </div>
              <p className="text-[10px] text-[var(--color-muted)] mt-4 text-center px-4">
                Upload a book cover for a better visual experience on your shelf.
              </p>
            </div>

            {/* Right side: Form Details */}
            <div className="w-full md:w-2/3 flex flex-col">
              <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--color-border)]">
                <h3 className="text-sm font-bold text-[var(--color-text-main)] uppercase tracking-wider">
                  {book ? 'Edit Book Details' : 'Add New Book'}
                </h3>
                <button
                  type="button"
                  onClick={onClose}
                  className="p-1.5 rounded-full text-[var(--color-muted)] hover:bg-[var(--color-background)] hover:text-[var(--color-text-main)] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4 flex-1">
                <div>
                  <label className="block text-[10px] font-bold text-[var(--color-muted)] uppercase tracking-wider mb-1.5">
                    Book Title *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Atomic Habits"
                    className="w-full px-4 py-2.5 custom-input text-sm"
                    {...register('title')}
                  />
                  {errors.title && (
                    <span className="text-[11px] text-rose-500 mt-1 block font-medium">{errors.title.message}</span>
                  )}
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-[var(--color-muted)] uppercase tracking-wider mb-1.5">
                    Author *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. James Clear"
                    className="w-full px-4 py-2.5 custom-input text-sm"
                    {...register('author')}
                  />
                  {errors.author && (
                    <span className="text-[11px] text-rose-500 mt-1 block font-medium">{errors.author.message}</span>
                  )}
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-[var(--color-muted)] uppercase tracking-wider mb-1.5">
                    Reading Status *
                  </label>
                  <select
                    className="w-full px-4 py-2.5 custom-input text-sm cursor-pointer"
                    {...register('status')}
                  >
                    <option value="Want to Read">Want to Read</option>
                    <option value="Reading">Reading</option>
                    <option value="Completed">Completed</option>
                  </select>
                  {errors.status && (
                    <span className="text-[11px] text-rose-500 mt-1 block font-medium">{errors.status.message}</span>
                  )}
                </div>

                {/* Tags entry */}
                <div>
                  <label className="block text-[10px] font-bold text-[var(--color-muted)] uppercase tracking-wider mb-1.5">
                    Tags / Genres
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleAddTag(e)}
                      placeholder="e.g. Self-Help (press Enter)"
                      className="flex-1 px-4 py-2.5 custom-input text-sm"
                    />
                    <button
                      type="button"
                      onClick={handleAddTag}
                      className="px-3 rounded-xl bg-[var(--color-border)] hover:bg-[var(--color-muted)] text-[var(--color-primary)] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Render tag list */}
                  {tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3 p-3 bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl max-h-24 overflow-y-auto">
                      {tags.map((tag) => (
                        <span
                          key={tag}
                          className="flex items-center gap-1.5 text-xs font-semibold bg-[var(--color-card)] text-[var(--color-primary)] border border-[var(--color-border)] px-2.5 py-1 rounded-full shadow-sm"
                        >
                          <Tag className="w-3 h-3" />
                          <span>{tag}</span>
                          <button
                            type="button"
                            onClick={() => handleRemoveTag(tag)}
                            className="hover:text-rose-500 transition-colors ml-1"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Footer Actions */}
                <div className="pt-6 mt-4 border-t border-[var(--color-border)] flex gap-3 justify-end">
                  <button
                    type="button"
                    onClick={onClose}
                    disabled={isSaving}
                    className="px-5 py-2.5 rounded-xl btn-secondary text-sm font-bold transition-colors cursor-pointer disabled:opacity-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSaving || isUploading}
                    className="px-5 py-2.5 rounded-xl btn-primary text-sm font-bold disabled:opacity-50 cursor-pointer shadow-md"
                  >
                    {isSaving ? 'Saving...' : book ? 'Save Changes' : 'Add Book'}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
