'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { BookOpen, KeyRound, Mail, Sparkles } from 'lucide-react';
import { loginSchema, LoginInput } from '@/lib/validation';

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: LoginInput) => {
    try {
      setIsLoading(true);
      setError(null);

      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.message || 'Something went wrong');
      }

      router.push('/dashboard');
      router.refresh();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative bg-[var(--color-background)]">
      {/* Background decorations */}
      <div className="absolute top-[20%] left-[20%] w-96 h-96 bg-[var(--color-secondary)] opacity-10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[20%] right-[20%] w-96 h-96 bg-[var(--color-primary)] opacity-5 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md z-10 animate-in fade-in zoom-in-95 duration-200">
        {/* Brand logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="bg-[var(--color-primary)] p-3 rounded-2xl text-white shadow-lg mb-3">
            <BookOpen className="w-7 h-7" />
          </div>
          <h2 className="text-xl font-bold tracking-tight text-[var(--color-text-main)]">Welcome Back</h2>
          <p className="text-[var(--color-muted)] text-xs mt-1.5">Sign in to manage your reading collection</p>
        </div>

        {/* Card */}
        <div className="bg-[var(--color-card)] shadow-xl rounded-3xl border border-[var(--color-border)] p-6 md:p-8">
          {error && (
            <div className="mb-5 p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-500 text-xs font-semibold leading-relaxed">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-[var(--color-muted)] uppercase tracking-wider mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[var(--color-muted)]">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  placeholder="name@example.com"
                  className="w-full pl-10 pr-3.5 py-2.5 custom-input text-xs"
                  {...register('email')}
                />
              </div>
              {errors.email && (
                <span className="text-[11px] text-rose-500 mt-1.5 block font-medium">{errors.email.message}</span>
              )}
            </div>

            <div>
              <label className="block text-[10px] font-bold text-[var(--color-muted)] uppercase tracking-wider mb-1.5">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[var(--color-muted)]">
                  <KeyRound className="w-4 h-4" />
                </div>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full pl-10 pr-3.5 py-2.5 custom-input text-xs"
                  {...register('password')}
                />
              </div>
              {errors.password && (
                <span className="text-[11px] text-rose-500 mt-1.5 block font-medium">{errors.password.message}</span>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-xl btn-primary text-xs font-semibold disabled:opacity-50 mt-4 flex items-center justify-center gap-2 cursor-pointer shadow-md"
            >
              {isLoading ? (
                <span>Accessing library...</span>
              ) : (
                <>
                  <span>Sign In</span>
                  <Sparkles className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </form>

          <p className="text-center text-xs text-[var(--color-muted)] mt-6 pt-6 border-t border-[var(--color-border)]">
            Don't have an account?{' '}
            <Link href="/signup" className="text-[var(--color-primary)] hover:text-[var(--color-primary-hover)] font-bold transition-colors">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
