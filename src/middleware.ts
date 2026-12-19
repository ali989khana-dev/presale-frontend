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

    // For dashboard routes on admin domain, check authentication
    if (url.pathname.startsWith('/dashboard')) {
      const token = request.cookies.get('dashboard_auth_token')?.value;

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

  if (url.pathname === '/terms-and-conditions') {
    const terms = url.clone();
    terms.pathname = '/terms-of-service';
    return NextResponse.redirect(terms);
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
    '/news',
    '/community-voices',
    '/creator',
    '/collaborations',
    '/company',
    '/architecture',
    '/architecture/post-quantum',
    '/post-quantum',
    '/applications',
    '/research',
    '/roadmap',
    '/news/quantum-standards',
    '/news/cybersecurity-framework',
    '/coming-soon',
    '/reward-claim',
    '/public-token-sale-offer',
    '/risk-disclosure',
    '/privacy-policy',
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
     * - whitepaper, litepaper (document landing pages)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|images|animations|docs|whitepaper|litepaper).*)'
  ]
};
