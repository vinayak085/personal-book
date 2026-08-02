'use client';

import { AlertTriangle, X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface DeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  bookTitle?: string;
}

export default function DeleteModal({ isOpen, onClose, onConfirm, bookTitle }: DeleteModalProps) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleConfirm = async () => {
    try {
      setIsDeleting(true);
      await onConfirm();
      onClose();
    } catch (error) {
      console.error('Delete failed:', error);
    } finally {
      setIsDeleting(false);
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
            className="bg-[var(--color-card)] w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl border border-[var(--color-border)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--color-border)] bg-[var(--color-background)]">
              <div className="flex items-center gap-2 text-rose-500">
                <AlertTriangle className="w-5 h-5" />
                <span className="text-sm font-bold uppercase tracking-wider">Confirm Deletion</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-full text-[var(--color-muted)] hover:bg-[var(--color-card)] hover:text-[var(--color-text-main)] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              <p className="text-sm text-[var(--color-muted)] leading-relaxed">
                Are you sure you want to delete <span className="font-bold text-[var(--color-text-main)]">"{bookTitle || 'this book'}"</span>? 
                This action is permanent and cannot be undone.
              </p>

              {/* Actions */}
              <div className="mt-8 flex gap-3 justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  disabled={isDeleting}
                  className="px-5 py-2.5 rounded-xl btn-secondary text-sm font-bold transition-colors cursor-pointer disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleConfirm}
                  disabled={isDeleting}
                  className="px-5 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white text-sm font-bold shadow-md shadow-rose-500/20 transition-all cursor-pointer disabled:opacity-50"
                >
                  {isDeleting ? 'Deleting...' : 'Delete'}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
