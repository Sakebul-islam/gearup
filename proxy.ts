import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import jwt, { JwtPayload } from "jsonwebtoken";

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

const readSession = (token: string | undefined) => {
  if (!token) return null;
  const decoded = jwt.decode(token) as JwtPayload | null;
  if (!decoded || typeof decoded !== "object") return null;
  if (decoded.exp && decoded.exp * 1000 < Date.now()) return null;
  const role = decoded.role as string | undefined;
  if (!role || !(role in DASHBOARD_PATH_BY_ROLE)) return null;
  return { role };
};

export const proxy = (request: NextRequest) => {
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
};

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|webp|ico)$).*)"],
};
