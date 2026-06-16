import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const COOKIE_NAME = "app_access";

function isProtectionEnabled(): boolean {
  return Boolean(process.env.APP_ACCESS_PASSWORD?.trim());
}

async function hashToken(password: string): Promise<string> {
  const data = new TextEncoder().encode(`app-access:${password}`);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function timingSafeEqualHex(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let result = 0;
  for (let i = 0; i < a.length; i++) {
    result |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return result === 0;
}

async function hasValidCookie(request: NextRequest): Promise<boolean> {
  if (!isProtectionEnabled()) return true;
  const password = process.env.APP_ACCESS_PASSWORD!.trim();
  const token = request.cookies.get(COOKIE_NAME)?.value;
  if (!token) return false;
  const expected = await hashToken(password);
  return timingSafeEqualHex(token, expected);
}

export async function middleware(request: NextRequest) {
  if (!isProtectionEnabled()) {
    return NextResponse.next();
  }

  const { pathname } = request.nextUrl;

  // Landing page is public; password is required when entering the app flow.
  if (pathname === "/" || pathname.startsWith("/unlock")) {
    return NextResponse.next();
  }

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/favicon")
  ) {
    return NextResponse.next();
  }

  if (await hasValidCookie(request)) {
    return NextResponse.next();
  }

  const unlock = new URL("/unlock", request.url);
  unlock.searchParams.set("next", pathname);
  return NextResponse.redirect(unlock);
}

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
  ],
};
