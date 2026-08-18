import { NextRequest, NextResponse } from "next/server";

const PROTECTED_PREFIXES = ["/dashboard"];

export function middleware(req: NextRequest) {
  const session = req.cookies.get("vaani_session")?.value;
  const isProtected = PROTECTED_PREFIXES.some((p) =>
    req.nextUrl.pathname.startsWith(p)
  );

  if (isProtected) {
    if (!session) {
      const url = req.nextUrl.clone();
      url.pathname = "/onboarding";
      url.searchParams.set("redirected", "1");
      return NextResponse.redirect(url);
    }
    
    const isUnlocked = req.cookies.has("vaani_unlocked");
    if (!isUnlocked) {
      const url = req.nextUrl.clone();
      url.pathname = "/unlock";
      return NextResponse.redirect(url);
    }
  }

  if (req.nextUrl.pathname.startsWith("/unlock")) {
    if (!session) {
      const url = req.nextUrl.clone();
      url.pathname = "/onboarding";
      return NextResponse.redirect(url);
    }
    if (req.cookies.has("vaani_unlocked")) {
      const url = req.nextUrl.clone();
      url.pathname = "/dashboard";
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/unlock"],
};
