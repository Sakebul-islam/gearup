import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import jwt, { JwtPayload } from "jsonwebtoken";

// Next.js 16 renamed `middleware.ts` -> `proxy.ts` (same file convention,
// runs in the Node.js runtime by default now). See
// node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/proxy.md

const AUTH_ROUTES = ["/auth/login", "/auth/register"];
const DASHBOARD_ROLE_PREFIX: Record<string, "CUSTOMER" | "PROVIDER" | "ADMIN"> = {
  "/dashboard/customer": "CUSTOMER",
  "/dashboard/provider": "PROVIDER",
  "/dashboard/admin": "ADMIN",
};
const DASHBOARD_PATH_BY_ROLE: Record<string, string> = {
  CUSTOMER: "/dashboard/customer",
  PROVIDER: "/dashboard/provider",
  ADMIN: "/dashboard/admin",
};

/**
 * Reads the `role`/`exp` claims for routing/UX purposes only — the signature
 * is NOT verified here on purpose. Real authorization happens on every
 * request the backend actually receives (it fully re-verifies the JWT and
 * re-checks the user's live status). This avoids needing to keep a signing
 * secret in sync between this app and a backend that may be deployed
 * separately, without weakening real security: a forged/invalid token gets
 * through the proxy but every subsequent Server Action/Component call to the
 * backend will fail with 401/403 and get handled by the normal error UI.
 */
function readSession(token: string | undefined) {
  if (!token) return null;
  const decoded = jwt.decode(token) as JwtPayload | null;
  if (!decoded || typeof decoded !== "object") return null;
  if (decoded.exp && decoded.exp * 1000 < Date.now()) return null;
  const role = decoded.role as string | undefined;
  if (!role || !(role in DASHBOARD_PATH_BY_ROLE)) return null;
  return { role };
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("accessToken")?.value;
  const session = readSession(token);

  const isAuthRoute = AUTH_ROUTES.some((route) => pathname === route);
  if (session && isAuthRoute) {
    return NextResponse.redirect(new URL(DASHBOARD_PATH_BY_ROLE[session.role]!, request.url));
  }

  if (pathname.startsWith("/dashboard")) {
    if (!session) {
      const loginUrl = new URL("/auth/login", request.url);
      loginUrl.searchParams.set("redirectTo", pathname);
      return NextResponse.redirect(loginUrl);
    }

    const requiredRole = Object.entries(DASHBOARD_ROLE_PREFIX).find(([prefix]) =>
      pathname.startsWith(prefix),
    )?.[1];
    if (requiredRole && requiredRole !== session.role) {
      return NextResponse.redirect(
        new URL(DASHBOARD_PATH_BY_ROLE[session.role]!, request.url),
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|webp|ico)$).*)"],
};
