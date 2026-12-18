import { NextResponse, type NextRequest } from "next/server";
import { hasPublicSupabase } from "@/lib/supabase/env";
import { updateSession } from "@/lib/supabase/proxy";

export async function proxy(request: NextRequest) {
  if (!hasPublicSupabase()) {
    if (process.env.NODE_ENV !== "development" && request.nextUrl.pathname !== "/admin/login") {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }
    return NextResponse.next();
  }
  return updateSession(request);
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
