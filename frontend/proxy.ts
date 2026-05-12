import { NextRequest, NextResponse } from "next/server";

type JwtPayload = {
  id: string;
  role: "admin" | "client";
};

const PROTECTED_PATHS = [
  "/dashboard",
  "/livros",
  "/reservas",
  "/categorias",
  "/usuarios",
];

const ADMIN_PATHS = [
  "/dashboard",
  "/reservas",
  "/categorias",
  "/usuarios",
];

function parseJwtPayload(token: string): JwtPayload | null {
  try {
    const [, payload] = token.split(".");
    return JSON.parse(atob(payload)) as JwtPayload;
  } catch {
    return null;
  }
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isProtectedPath = PROTECTED_PATHS.some((path) =>
    pathname.startsWith(path)
  );

  const isAdminPath = ADMIN_PATHS.some((path) =>
    pathname.startsWith(path)
  );

  const token = request.cookies.get("token")?.value;

  if (pathname === "/" && token) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  if (!isProtectedPath) {
    return NextResponse.next();
  }

  if (!token) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  const payload = parseJwtPayload(token);

  if (!payload) {
    const response = NextResponse.redirect(new URL("/", request.url));
    response.cookies.delete("token");
    return response;
  }

  if (isAdminPath && payload.role !== "admin") {
    return NextResponse.redirect(new URL("/unauthorized", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/dashboard/:path*",
    "/livros/:path*",
    "/reservas/:path*",
    "/categorias/:path*",
    "/usuarios/:path*",
  ],
};