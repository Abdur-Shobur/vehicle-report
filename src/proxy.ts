import { auth } from "@/auth";
import { NextResponse } from "next/server";

const authRoutes = [
  "/login",
  "/register",
  "/forgot-password",
  "/verify-email",
  "/verify-otp",
  "/two-factor",
];

const protectedPrefixes = [
  "/dashboard",
  "/reports",
  "/activity-logs",
  "/data-dictionary",
  "/customers",
  "/leads",
  "/sales-pipeline",
  "/tasks",
  "/calendar",
  "/communication",
  "/email-marketing",
  "/sms-marketing",
  "/products",
  "/invoices",
  "/payments",
  "/subscriptions",
  "/tickets",
  "/knowledge-base",
  "/automation",
  "/documents",
  "/ai-assistant",
  "/integrations",
  "/users",
  "/settings",
];

export default auth((req) => {
  const { pathname } = req.nextUrl;
  const isLoggedIn = !!req.auth;

  const isAuthRoute = authRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );

  const isProtected = protectedPrefixes.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );

  if (isLoggedIn && isAuthRoute) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  if (!isLoggedIn && isProtected) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
