// proxy.ts
import { auth } from '@/lib/auth';
import { NextRequest, NextResponse } from 'next/server';
import { ROUTES } from '@/lib/routes';
import { getSafeDestination } from '@/lib/safe-redirect';
function matchesRoute(pathname: string, routes: readonly string[]) {
  return routes.some((r) => pathname === r || pathname.startsWith(`${r}/`));
}
function redirectToSignIn(req: NextRequest) {
  const signInUrl = new URL('/sign-in', req.url);
  const callbackUrl = `${req.nextUrl.pathname}${req.nextUrl.search}`;
  signInUrl.searchParams.set('callbackUrl', callbackUrl);
  return NextResponse.redirect(signInUrl);
}
export default auth((req) => {
  const isLoggedIn = !!req.auth;
  const userRole = req.auth?.user?.role;
  const path = req.nextUrl.pathname;
  if (matchesRoute(path, ROUTES.public)) {
    if (path === '/sign-in' && isLoggedIn) {
      const callbackUrl = req.nextUrl.searchParams.get('callbackUrl');
      return NextResponse.redirect(new URL(getSafeDestination(callbackUrl), req.url));
    }
    return NextResponse.next()
  }
  if (matchesRoute(path, ROUTES.protected)) {
    if (!isLoggedIn) return redirectToSignIn(req);
    return NextResponse.next()
  }
  if (matchesRoute(path, ROUTES.admin)) {
    if (!isLoggedIn) return redirectToSignIn(req);
    if (userRole !== 'ADMIN' && userRole !== 'SUPER_ADMIN') {
      return NextResponse.redirect(new URL('/unauthorized', req.url))
    }
    return NextResponse.next()
  }
  if (matchesRoute(path, ROUTES.superAdmin)) {
    if (!isLoggedIn) return redirectToSignIn(req);
    if (userRole !== 'SUPER_ADMIN') {

      return NextResponse.redirect(new URL('/unauthorized', req.url));
    }
    return NextResponse.next()
  }
  return NextResponse.next()

});
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
