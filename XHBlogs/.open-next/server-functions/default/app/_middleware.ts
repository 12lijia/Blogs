export const runtime = 'edge';

export function middleware() {
  return undefined;
}

export const config = {
  matcher: [
    '/((?!static|.*\\..*|_next).*)',
    '/',
    '/(api|trpc)(.*)',
  ],
};
