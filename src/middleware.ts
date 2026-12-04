import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

// Routes that require JWT authentication (user must be signed in)
const PROTECTED_ROUTES = ["/", "/browse-jobs"]

// Routes that are always accessible without authentication
const PUBLIC_ROUTES = ["/sign-in", "/sign-up"]

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname

  // Allow public routes (sign-in, sign-up) without authentication
  if (PUBLIC_ROUTES.some((route) => pathname.startsWith(route))) {
    return NextResponse.next()
  }

  // Check if the user has a valid better-auth session cookie
  // better-auth uses signed cookie "better-auth.session_token"
  const sessionToken = request.cookies.get("better-auth.session_token")

  // If there's no session token, the user is not authenticated
  if (!sessionToken) {
    // If trying to access a protected route, redirect to sign-in
    if (PROTECTED_ROUTES.some((route) => pathname === route || pathname.startsWith(route + "/"))) {
      const signInUrl = new URL("/sign-in", request.nextUrl.origin)
      // Preserve the original URL as a redirect parameter
      signInUrl.searchParams.set("redirectTo", pathname)
      return NextResponse.redirect(signInUrl)
    }
    // If accessing other routes and not authenticated, allow access
    // (they might be public pages like home, about, etc.)
    return NextResponse.next()
  }

  // User has a session token - allow access to protected routes
  if (PROTECTED_ROUTES.some((route) => pathname === route || pathname.startsWith(route + "/"))) {
    return NextResponse.next()
  }

  // If authenticated but trying to access sign-in, redirect to home
  if (pathname === "/sign-in") {
    return NextResponse.redirect(new URL("/", request.nextUrl.origin))
  }

  return NextResponse.next()
}

// Configure which paths the middleware runs on
export const config = {
  matcher: [
    "/",
    "/browse-jobs",
    "/sign-in",
    // Apply to all routes inside /dashboard and /api/auth
    "/((?!api|_next|.*\\.[a-zA-Z]+$).*)",
  ],
}