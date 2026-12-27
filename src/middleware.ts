import { NextResponse, type NextRequest } from "next/server";
import { createServerClient, type CookieOptions } from "@supabase/ssr";

const MAIN_HOSTS = new Set([
  "oneninerezo.com",
  "www.oneninerezo.com",
  "localhost",
  "127.0.0.1",
]);

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  const url = request.nextUrl.clone();
  const pathname = url.pathname;

  // Skip static assets, API routes, and Next internals from domain rewriting
  const isAssetOrApi =
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/images") ||
    pathname === "/favicon.ico" ||
    pathname === "/sitemap.xml" ||
    pathname === "/robots.txt";

  // Refresh Supabase auth session if configured
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (
    supabaseUrl &&
    supabaseAnon &&
    !supabaseUrl.includes("your-project-ref") &&
    !supabaseAnon.includes("your-supabase-anon-key")
  ) {
    const supabase = createServerClient(supabaseUrl, supabaseAnon, {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet: Array<{ name: string; value: string; options?: CookieOptions }>) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    });
    const {
      data: { user },
    } = await supabase.auth.getUser();

    // Signed-out visitors to the CMS go to the sign-in screen, not to an empty editor.
    if (!user && pathname.startsWith("/admin") && pathname !== "/admin/login") {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }
  }

  if (isAssetOrApi || pathname.startsWith("/admin") || pathname.startsWith("/microsite")) {
    return response;
  }

  // Multi-domain and wildcard subdomain resolution
  const hostHeader = (request.headers.get("host") || "").toLowerCase();
  const hostname = hostHeader.split(":")[0];
  const rootDomain = (process.env.NEXT_PUBLIC_ROOT_DOMAIN || "oneninerezo.com").toLowerCase();

  const isVercelPreview = hostname.endsWith(".vercel.app");
  const isMainDomain =
    MAIN_HOSTS.has(hostname) || hostname === rootDomain || hostname === `www.${rootDomain}` || isVercelPreview;

  if (!isMainDomain && hostname) {
    // Rewrite any subdomain (*.oneninerezo.com, *.localhost) or custom domain to /microsite/[domain]
    const rewriteUrl = request.nextUrl.clone();
    rewriteUrl.pathname = `/microsite/${encodeURIComponent(hostname)}${pathname === "/" ? "" : pathname}`;
    return NextResponse.rewrite(rewriteUrl);
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
