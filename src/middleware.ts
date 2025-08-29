import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { i18n } from "./utils/libs/i18n";

async function getLocale(): Promise<string> {
    const cookieStore = await cookies();
    const locale = cookieStore.get("locale");

    if (locale) {
        return locale.value;
    } else {
        return "id";
    }

    // const negotiatorHeaders: Record<string, string> = {};
    // request.headers.forEach((value, key) => (negotiatorHeaders[key] = value));

    // // @ts-ignore locales are readonly
    // const locales: string[] = i18n.locales;

    // // Use negotiator and intl-localematcher to get best locale
    // let languages = new Negotiator({ headers: negotiatorHeaders }).languages(locales);

    // const locale = matchLocale(languages, locales, i18n.defaultLocale);
    // // cookies().set("locale", "id");

    // return locale;
}

export async function middleware(request: NextRequest) {
    const pathname = request.nextUrl.pathname;

    // // `/_next/` and `/api/` are ignored by the watcher, but we need to ignore files in `public` manually.
    // // If you have one
    // if (
    //   [
    //     '/manifest.json',
    //     '/favicon.ico',
    //     // Your other files in `public`
    //   ].includes(pathname)
    // )
    //   return

    // Check if there is any supported locale in the pathname
    const pathnameIsMissingLocale = i18n.locales.every((locale) => !pathname.startsWith(`/${locale}/`) && pathname !== `/${locale}`);

    // Redirect if there is no locale
    if (pathnameIsMissingLocale) {
        const locale = await getLocale();

        // e.g. incoming request is /products
        // The new URL is now /en-US/products
        return NextResponse.redirect(new URL(`/${locale}${pathname.startsWith("/") ? "" : "/"}${pathname}`, request.url));
    }
}

export const config = {
    // Matcher ignoring `/_next/` and `/api/`
    matcher: ["/((?!api|_next/static|_next/image|images|favicon.ico).*)"],
};
