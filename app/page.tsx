import Link from 'next/link';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { BookOpen, ArrowRight, Library, Sparkles, ShieldCheck } from 'lucide-react';
import { verifyJWT } from '@/lib/jwt';

export default async function Home() {
  // Server-side check: if a valid session exists, redirect immediately to dashboard
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;
  if (token) {
    const payload = await verifyJWT(token);
    if (payload) {
      redirect('/dashboard');
    }
  }

  return (
    <div className="min-h-screen flex flex-col justify-between relative px-4 md:px-0 bg-[var(--color-background)]">
      {/* Background decorations */}
      <div className="absolute top-[-10%] left-[-10%] w-[30rem] h-[30rem] md:w-[45rem] md:h-[45rem] bg-[var(--color-secondary)] opacity-10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[30rem] h-[30rem] md:w-[45rem] md:h-[45rem] bg-[var(--color-primary)] opacity-5 rounded-full blur-3xl pointer-events-none" />

      {/* Navigation */}
      <header className="w-full max-w-7xl mx-auto py-6 flex justify-between items-center z-10 border-b border-[var(--color-border)] md:px-12">
        <div className="flex items-center gap-2.5">
          <div className="bg-[var(--color-primary)] p-2 rounded-xl text-white shadow-md">
            <BookOpen className="w-5 h-5" />
          </div>
          <span className="font-semibold text-lg tracking-tight text-[var(--color-primary)]">
            LuminaBook
          </span>
        </div>
        <div className="flex gap-4 items-center">
          <Link
            href="/login"
            className="text-xs font-semibold text-[var(--color-muted)] hover:text-[var(--color-primary)] transition-colors px-3 py-1.5"
          >
            Sign In
          </Link>
          <Link
            href="/signup"
            className="text-xs font-semibold bg-[var(--color-card)] hover:bg-[var(--color-border)] text-[var(--color-primary)] border border-[var(--color-border)] px-4 py-2 rounded-xl transition-all duration-200 shadow-sm"
          >
            Create Account
          </Link>
        </div>
      </header>

      {/* Hero content */}
      <main className="flex-1 flex flex-col justify-center items-center text-center max-w-4xl mx-auto z-10 py-16">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--color-card)] border border-[var(--color-border)] text-[var(--color-primary)] text-[10px] font-bold uppercase tracking-wider mb-6 shadow-sm">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Curate your literary adventure</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight md:leading-none text-[var(--color-text-main)]">
          The elegant sanctuary for your{' '}
          <span className="text-[var(--color-primary)]">
            reading bookshelf.
          </span>
        </h1>

        <p className="mt-5 text-[var(--color-muted)] text-sm md:text-base max-w-2xl leading-relaxed">
          LuminaBook is a premium, secure book manager built to help you track what you read, catalog genres, and manage your library with zero clutter.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4 items-center w-full justify-center">
          <Link
            href="/signup"
            className="w-full sm:w-auto px-6 py-3 rounded-xl btn-primary font-semibold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-md"
          >
            Get Started Free
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/login"
            className="w-full sm:w-auto px-6 py-3 rounded-xl btn-secondary font-semibold text-xs transition-all cursor-pointer shadow-sm"
          >
            Access Dashboard
          </Link>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-3xl mt-20 pt-10 border-t border-[var(--color-border)]">
          <div className="flex flex-col items-center p-4">
            <div className="p-3 rounded-xl bg-[var(--color-card)] border border-[var(--color-border)] text-[var(--color-primary)] shadow-sm">
              <Library className="w-5 h-5" />
            </div>
            <h3 className="text-xs font-bold text-[var(--color-text-main)] mt-4 uppercase tracking-wider">Catalog & Status</h3>
            <p className="text-[var(--color-muted)] text-[11px] mt-2 text-center leading-relaxed">
              Easily sort your bookshelf into Want to Read, Reading, or Completed lists.
            </p>
          </div>

          <div className="flex flex-col items-center p-4">
            <div className="p-3 rounded-xl bg-[var(--color-card)] border border-[var(--color-border)] text-[var(--color-primary)] shadow-sm">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-xs font-bold text-[var(--color-text-main)] mt-4 uppercase tracking-wider">Secure Library</h3>
            <p className="text-[var(--color-muted)] text-[11px] mt-2 text-center leading-relaxed">
              Secure token hashing ensures your data is only visible to you.
            </p>
          </div>

          <div className="flex flex-col items-center p-4">
            <div className="p-3 rounded-xl bg-[var(--color-card)] border border-[var(--color-border)] text-[var(--color-primary)] shadow-sm">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="text-xs font-bold text-[var(--color-text-main)] mt-4 uppercase tracking-wider">Genre Tags</h3>
            <p className="text-[var(--color-muted)] text-[11px] mt-2 text-center leading-relaxed">
              Add multiple tag keywords to slice through your reading log in real-time.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-[var(--color-muted)] text-[10px] border-t border-[var(--color-border)] max-w-7xl mx-auto w-full z-10 mt-16 md:px-12">
        <p>&copy; {new Date().getFullYear()} LuminaBook. Created using Next.js 15 App Router.</p>
      </footer>
    </div>
  );
}
