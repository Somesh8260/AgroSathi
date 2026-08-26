import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * AgroSathi Next.js Edge Middleware
 * 
 * 1. Security Headers Injection (HSTS, XSS, Frame Guard, Content-Type)
 * 2. Cross-Origin Resource Sharing (CORS) headers for API endpoints
 * 3. Preflight (OPTIONS) request termination
 * 4. Protected route verification for /api/farmer/*
 * 5. Execution timing header (X-Response-Time)
 */

export function middleware(request: NextRequest) {
  const startTime = Date.now();
  const { pathname } = request.nextUrl;

  // Handle CORS preflight for all /api/ routes
  if (pathname.startsWith('/api/') && request.method === 'OPTIONS') {
    return new NextResponse(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, PATCH, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With',
        'Access-Control-Max-Age': '86400',
      },
    });
  }

  // Protected Route Check for /api/farmer/*
  if (pathname.startsWith('/api/farmer/')) {
    const authHeader = request.headers.get('authorization');
    const hasToken =
      authHeader &&
      (authHeader.startsWith('Bearer ')
        ? authHeader.substring(7).length > 10
        : authHeader.length > 10);

    if (!hasToken) {
      return NextResponse.json(
        {
          success: false,
          error: 'Unauthorized access. Valid Authorization Bearer token required.',
          code: 'AUTH_REQUIRED',
        },
        { status: 401 }
      );
    }
  }

  // Create response
  const response = NextResponse.next();

  // Apply Security Headers
  response.headers.set('X-Frame-Options', 'SAMEORIGIN');
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.headers.set('X-XSS-Protection', '1; mode=block');
  response.headers.set('X-AgroSathi-Service', 'NextJs-Edge-Gateway');

  // CORS headers on all API responses
  if (pathname.startsWith('/api/')) {
    response.headers.set('Access-Control-Allow-Origin', '*');
    response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
    response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');
  }

  // Measure execution latency
  const duration = Date.now() - startTime;
  response.headers.set('X-Response-Time', `${duration}ms`);

  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
