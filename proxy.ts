import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// This fork's middleware file. If the Netlify runtime never executes it, the
// [[redirects]] blocks in netlify.toml apply the same Accept-Language split.
// English is the default locale; /es only when the browser clearly prefers it.
export function proxy(request: NextRequest) {
  const acceptLanguage = request.headers.get("accept-language") ?? "";
  const locale = acceptLanguage.toLowerCase().startsWith("es") ? "es" : "en";
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: "/",
};
