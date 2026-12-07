import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Next 16 request interceptor: keep `proxy` (Node runtime). Do not restore middleware.ts.
export function proxy(request: NextRequest) {
  const response = NextResponse.next();
  response.headers.set("x-initial-language", "en");
  response.headers.set("x-pathname", request.nextUrl.pathname);
  return response;
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|assets|monitoring|robots.txt|sitemap.xml).*)"],
};
