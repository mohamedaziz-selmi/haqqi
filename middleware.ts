import { NextRequest, NextResponse } from "next/server";

const locales = ["fr", "ar"];
const defaultLocale = "fr";

// Redirect locale-less paths to the default locale. Keeps the root layout in
// app/[locale]/ so <html lang/dir> can be set per language (needed for RTL).
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const hasLocale = locales.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`),
  );
  if (hasLocale) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip Next internals and static assets.
  matcher: ["/((?!_next|favicon.ico|.*\\..*).*)"],
};
