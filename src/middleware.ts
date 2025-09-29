'use server';

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const AUTH_PAGES = ['/auth/login', '/auth/register', '/auth/forgot-password', '/auth/onboarding'];
const PUBLIC_PAGES = ['/'];

const isAuthPage = (pathname: string) => {
  return AUTH_PAGES.some((page) => pathname.startsWith(page));
};

const isPublicPage = (pathname: string) => {
  return PUBLIC_PAGES.includes(pathname);
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const authStorage = request.cookies.get('auth-storage')?.value;
  let isLoggedIn = false;

  if (authStorage) {
    try {
      const { state } = JSON.parse(authStorage);
      isLoggedIn = state.isLoggedIn;
    } catch (e) {
      // Malformed cookie, treat as logged out
      isLoggedIn = false;
    }
  }
  
  const onAuthPage = isAuthPage(pathname);
  const onPublicPage = isPublicPage(pathname);

  // If user is logged in
  if (isLoggedIn) {
    // and trying to access an auth page, redirect to dashboard
    if (onAuthPage) {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }
    // and is on the landing page, redirect to dashboard
    if (pathname === '/') {
        return NextResponse.redirect(new URL('/dashboard', request.url));
    }
  }
  
  // If user is not logged in
  if (!isLoggedIn) {
    // and trying to access a protected page, redirect to login
    if (!onAuthPage && !onPublicPage) {
        return NextResponse.redirect(new URL('/auth/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  // Matcher ignoring `/_next/` and `/api/`
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
