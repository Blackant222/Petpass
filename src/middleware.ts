import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const AUTH_PAGES = ['/auth/login', '/auth/register', '/auth/forgot-password', '/auth/onboarding'];

const isAuthPage = (pathname: string) => {
  return AUTH_PAGES.some((page) => pathname.startsWith(page));
};

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isLoggedIn = request.cookies.get('auth-storage')?.value;
  
  if (!isLoggedIn && !isAuthPage(pathname) && pathname !== '/') {
    return NextResponse.redirect(new URL('/auth/login', request.url));
  }

  if (isLoggedIn && isAuthPage(pathname)) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  // Matcher ignoring `/_next/` and `/api/`
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
