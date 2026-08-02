import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyJWT } from './lib/jwt';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get('token')?.value;

  // Verify the JWT token
  const payload = token ? await verifyJWT(token) : null;
  const isAuthenticated = !!payload;

  const isAuthPage = pathname.startsWith('/login') || pathname.startsWith('/signup');
  const isDashboardPage = pathname.startsWith('/dashboard');
  const isPrivateApi = pathname.startsWith('/api/books');

  // Redirect authenticated users away from login/signup to dashboard
  if (isAuthPage && isAuthenticated) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // Redirect unauthenticated users trying to access dashboard to login
  if (isDashboardPage && !isAuthenticated) {
    const loginUrl = new URL('/login', request.url);
    return NextResponse.redirect(loginUrl);
  }

  // Block unauthorized API calls with 401 Unauthorized
  if (isPrivateApi && !isAuthenticated) {
    return NextResponse.json(
      { message: 'Authentication required' },
      { status: 401 }
    );
  }

  return NextResponse.next();
}

// Match dashboard routes, auth pages, and private book APIs
export const config = {
  matcher: [
    '/dashboard/:path*',
    '/login',
    '/signup',
    '/api/books/:path*',
  ],
};
