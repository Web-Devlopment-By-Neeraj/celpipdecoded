import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

// Supabase sends a rejected redirect target to the site root as /?code=...
// Move that code to the auth callback before the homepage renders.
//
// Session refresh has to happen here. A server component can read the
// auth cookie, but it cannot write the replacement cookie Supabase issues
// when a refresh token is used. Several pages call getUser at once, so
// the first call burns the token and the rest report "already used", and
// the browser is left signed out. Refreshing once in proxy, then handing
// the new cookie to the rest of the request, keeps the sign-in.
export async function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  let response = NextResponse.next({ request });

  if (pathname !== "/auth/callback") {
    response = await refreshSession(request);
  }

  const expired =
    searchParams.get("error_code") === "otp_expired" ||
    searchParams.get("error") === "access_denied";
  if (expired && pathname !== "/forgot-password") {
    const url = request.nextUrl.clone();
    url.pathname = "/forgot-password";
    url.search = "?error=expired";
    return withSessionCookies(response, NextResponse.redirect(url));
  }

  if (
    pathname !== "/auth/callback" &&
    (searchParams.get("code") || searchParams.get("token_hash"))
  ) {
    const url = request.nextUrl.clone();
    url.pathname = "/auth/callback";
    return withSessionCookies(response, NextResponse.redirect(url));
  }

  return response;
}

async function refreshSession(request: NextRequest) {
  let response = NextResponse.next({ request });
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!supabaseUrl || !anonKey) return response;

  const supabase = createServerClient(supabaseUrl, anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => {
          request.cookies.set(name, value);
        });
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => {
          response.cookies.set(name, value, options);
        });
      },
    },
  });

  // A dead refresh token is cleared here so the login form is not fighting
  // a cookie Supabase has already rejected.
  await supabase.auth.getUser();
  return response;
}

function withSessionCookies(source: NextResponse, target: NextResponse) {
  source.cookies.getAll().forEach((cookie) => {
    target.cookies.set(cookie);
  });
  return target;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
