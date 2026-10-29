import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Read the [lang] path segment and set an x-lang response header so that
 * app/layout.tsx can apply the correct `lang` attribute to the <html> element.
 * Without this, the root layout would always render <html lang="en"> even for
 * /de/, /fr/, and /es/ pages.
 */
const SUPPORTED = ["en", "de", "fr", "es"];

export function middleware(request: NextRequest) {
  const segment = request.nextUrl.pathname.split("/")[1];
  const lang = SUPPORTED.includes(segment) ? segment : "en";
  const response = NextResponse.next();
  response.headers.set("x-lang", lang);
  return response;
}

export const config = {
  // Match all routes except Next.js internals and static assets
  matcher: ["/((?!_next/static|_next/image|favicon\\.ico|.*\\.svg|.*\\.png|.*\\.ico).*)"],
};
