import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const url = request.nextUrl;
  const hostname = request.headers.get('host') || '';
  const isAdminDomain = hostname.startsWith('admin.');

  // Handle admin domain
  if (isAdminDomain) {
    // Allow access to login page only on admin domain
    if (url.pathname === '/login') {
      return NextResponse.next();
    }

    // Check authentication token
    const token = request.cookies.get('dashboard_auth_token')?.value;

    // For root route on admin domain, redirect to dashboard if authenticated, login if not
    if (url.pathname === '/') {
      if (token) {
        return NextResponse.redirect(new URL('/dashboard', request.url));
      } else {
        return NextResponse.redirect(new URL('/login', request.url));
      }
    }

    // For dashboard routes on admin domain, check authentication
    if (url.pathname.startsWith('/dashboard')) {
      if (!token) {
        return NextResponse.redirect(new URL('/login', request.url));
      }
    }

    // For other admin routes, rewrite to dashboard
    const path = url.pathname.replace(/^\/dashboard/, '');
    const newUrl = new URL(`/dashboard${path}`, request.url);
    return NextResponse.rewrite(newUrl);
  }

  // Handle regular domain (metanews.com)
  // Redirect login page to admin domain
  const loginUrl = `${process.env.NEXT_PUBLIIC_FRONTEND_URL_SUBDOMAIN}/login`;
  if (url.pathname === '/login') {
    return NextResponse.redirect(new URL(loginUrl));
  }

  // Handle dashboard on regular domain - redirect to admin domain
  const dashboardUrl = `${process.env.NEXT_PUBLIIC_FRONTEND_URL_SUBDOMAIN}/dashboard`;
  if (url.pathname.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL(dashboardUrl));
  }

  // Block access to these routes
  const blockedPaths = ['/presale', '/staking', '/referral'];
  if (blockedPaths.includes(url.pathname)) {
    return NextResponse.redirect(new URL('/', url));
  }

  const allowedPaths = [
    '/',
    '/presale',
    '/staking',
    '/referral',
    '/whitepaper',
    '/litepaper',
    '/audit',
    '/animations',
    '/coming-soon',
    '/reward-claim',
    '/terms-and-conditions',
    '/public-token-sale-offer',
    '/terms-of-service'
  ];

  if (allowedPaths.includes(url.pathname)) {
    return NextResponse.next();
  }

  return NextResponse.redirect(new URL('/', url));
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - images (public images)
     * - animations (public animations)
     * - docs (public PDFs)
     * - whitepaper, litepaper (pages that embed PDFs)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|images|animations|docs|whitepaper|litepaper).*)'
  ]
};
