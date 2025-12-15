import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
    const hostname = request.headers.get('host') || '';

    // Get the pathname (e.g., '/', '/api/health')
    const pathname = request.nextUrl.pathname;

    // Handle subdomain routing
    if (hostname.startsWith('app.')) {
        // Rewrite app.naresh.store to /app
        if (pathname === '/') {
            return NextResponse.rewrite(new URL('/app', request.url));
        }
    }

    if (hostname.startsWith('pricing.')) {
        // Rewrite pricing.naresh.store to /pricing
        if (pathname === '/') {
            return NextResponse.rewrite(new URL('/pricing', request.url));
        }
    }

    if (hostname.startsWith('india.')) {
        // Rewrite india.naresh.store to /india
        if (pathname === '/') {
            return NextResponse.rewrite(new URL('/india', request.url));
        }
    }

    // Continue with the request for main domain
    return NextResponse.next();
}

export const config = {
    matcher: [
        /*
         * Match all request paths except:
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         * - public folder
         */
        '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
    ],
};
