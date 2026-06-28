import { NextRequest, NextResponse } from "next/server";

const protectedPaths = ["/admin", "/api/content", "/api/upload"];

export function proxy(request: NextRequest) {
  if (!protectedPaths.some((path) => request.nextUrl.pathname.startsWith(path))) {
    return NextResponse.next();
  }

  const header = request.headers.get("authorization");
  const password = process.env.ADMIN_PASSWORD || "prolearn-admin";
  const expected = `Basic ${btoa(`admin:${password}`)}`;

  if (header === expected) {
    return NextResponse.next();
  }

  return new NextResponse("Authentication required.", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="ProLearn Edu Admin"',
    },
  });
}

export const config = {
  matcher: ["/admin/:path*", "/api/content/:path*", "/api/upload/:path*"],
};
