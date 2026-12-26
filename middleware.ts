/**
 * Middleware — langue du visiteur, adresses canoniques, pays (devise)
 */

import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "@/lib/i18n";
import { getBlogAlternates } from "@/lib/blog-groups";
import { LANGUAGE_COOKIE, isBot, languageFor, splitPath, type SiteLanguage } from "@/lib/visitor-language";

const intlMiddleware = createMiddleware(routing);

/** Repère ajouté à l'adresse française : elle ne peut pas être dans la mémoire de redirections du navigateur. */
const FRESH = "l";

/** Même page dans une autre langue ; null si elle n'existe pas (article de blog non traduit). */
function pageIn(lang: SiteLanguage, pathname: string): string | null {
  const { rest } = splitPath(pathname);
  const article = /^\/blog\/([^/]+)$/.exec(rest);
  const slug = article ? getBlogAlternates(decodeURIComponent(article[1]))?.[lang] : undefined;
  if (article && !slug) return null;
  const path = article ? `/blog/${slug}` : rest;
  return lang === "fr" ? path : `/${lang}${path === "/" ? "" : path}`;
}

/**
 * Le visiteur arrive sur une page qui n'est pas dans sa langue : on l'emmène sur la même page dans sa langue.
 * Redirection TEMPORAIRE et jamais mémorisée. Avant le 24/12/2026, elle était permanente : des navigateurs ont gardé
 * « / → /pt » et ouvrent encore le site en portugais. « Clear-Site-Data » efface cette mémoire, et l'adresse
 * française porte un repère (?l=fr) pour que l'ancienne redirection ne puisse pas la reprendre au passage.
 */
function toVisitorLanguage(request: NextRequest, country: string): NextResponse | null {
  const h = request.headers;
  if (request.method !== "GET" || isBot(h.get("user-agent"))) return null;
  // navigation interne (React) ou préchargement : le visiteur a déjà sa page
  if (h.has("rsc") || h.has("next-router-prefetch") || h.has("next-router-state-tree")) return null;
  const dest = h.get("sec-fetch-dest");
  if (dest && dest !== "document") return null;

  const { pathname, searchParams } = request.nextUrl;
  const lang = languageFor({
    pathname,
    choice: request.cookies.get(LANGUAGE_COOKIE)?.value,
    acceptLanguage: h.get("accept-language"),
    country,
  });
  const target = lang ? pageIn(lang, pathname) : null;
  if (!lang || !target) return null;

  const url = new URL(target, request.url);
  searchParams.forEach((v, k) => { if (k !== FRESH) url.searchParams.set(k, v); });
  if (lang === "fr") url.searchParams.set(FRESH, "fr");
  const response = NextResponse.redirect(url, 307);
  response.headers.set("Cache-Control", "private, no-store");
  response.headers.set("Vary", "Accept-Language, Cookie");
  response.headers.set("Clear-Site-Data", '"cache"');
  return response;
}

export default function middleware(request: NextRequest) {
  const country = request.headers.get("x-vercel-ip-country") || "";
  let response = toVisitorLanguage(request, country);

  if (!response) {
    response = intlMiddleware(request);
    // Il ne reste ici que des redirections canoniques (« /fr/… » → « /… »), identiques pour tous les visiteurs :
    // 308 indique à Google de transférer les signaux vers l'adresse canonique.
    const location = response.headers.get("location");
    if (location && (response.status === 307 || response.status === 302)) {
      const permanent = NextResponse.redirect(new URL(location, request.url), 308);
      response.headers.forEach((value, key) => {
        if (key.toLowerCase() !== "location") permanent.headers.set(key, value);
      });
      response = permanent;
    }
  }

  // Pays du visiteur, pour la devise (€, £, CHF)
  if (country) {
    response.cookies.set("user-country", country, { path: "/", httpOnly: false, sameSite: "lax", maxAge: 60 * 60 * 24 });
  }
  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - api routes (/api/...)
     * - Next.js internals (/_next/...)
     * - Static files with extensions (.ico, .png, .jpg, .svg, etc.)
     */
    "/((?!api|_next|.*\\..*).*)",
  ],
};
