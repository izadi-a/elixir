import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(req: NextRequest) {
  const localeCookie = req.cookies.get("NEXT_LOCALE")?.value;
  const acceptLang = req.headers.get("accept-language");
  const detected = localeCookie || (acceptLang?.startsWith("fa") ? "fa" : "en");

  const token = await getToken({
    req,
    secret: process.env.NEXTAUTH_SECRET,
  });

  const pathname = req.nextUrl.pathname;
  console.log("🔥 MIDDLEWARE LOCALE:", detected);
  console.log("🔥 MIDDLEWARE RUNNING TOKEN:", token, pathname);
  // if (pathname.startsWith("/(site)") && !token) {
  //   return NextResponse.redirect(new URL("/login", req.url));
  // }

  const res = NextResponse.next();
  res.cookies.set("NEXT_LOCALE", detected, { path: "/" });
  return res;
}

export const config = {
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
