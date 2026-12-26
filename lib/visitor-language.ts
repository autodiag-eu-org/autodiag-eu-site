/**
 * Langue à servir à un visiteur (26/12/2026, demande du fondateur) : chacun voit le site dans sa langue.
 * Ordre : son choix dans le sélecteur, puis la langue de son navigateur, puis le pays pour une langue non traduite.
 * Un robot (Google, Bing…) n'annonce pas de langue : il n'est jamais déplacé, chaque adresse garde sa langue.
 */
export const SITE_LANGUAGES = ["fr", "en", "de", "es", "pt"] as const;
export type SiteLanguage = (typeof SITE_LANGUAGES)[number];

/** Choix fait dans le sélecteur de langue ; il passe avant tout le reste. */
export const LANGUAGE_COOKIE = "langue";

/** Langues voisines lues sans peine dans une langue du site : catalan, galicien, alsacien, luxembourgeois, romanche… */
const CLOSE: Record<string, SiteLanguage> = {
  gsw: "de", lb: "de", rm: "de", nds: "de", fy: "de",
  br: "fr", oc: "fr", co: "fr", wa: "fr",
  ca: "es", gl: "es", eu: "es", ast: "es",
};

/** Langue non traduite (italien, néerlandais…) : la langue du pays si le site la parle, sinon l'anglais. */
const BY_COUNTRY: Record<string, SiteLanguage> = {
  FR: "fr", BE: "fr", LU: "fr", MC: "fr", CH: "fr",
  DE: "de", AT: "de", LI: "de",
  ES: "es", AD: "es", PT: "pt", BR: "pt",
};

const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|telegram|embed|lighthouse|pagespeed|headless|curl|wget|python|monitor/i;

export const isBot = (userAgent: string | null): boolean => !userAgent || BOT.test(userAgent);

export const isSiteLanguage = (v: string | undefined | null): v is SiteLanguage =>
  (SITE_LANGUAGES as readonly string[]).includes(v ?? "");

/** Première langue du navigateur que le site parle, dans l'ordre de préférence ; null si aucune. */
export function fromAcceptLanguage(header: string | null): SiteLanguage | null {
  if (!header) return null;
  const wanted = header
    .split(",")
    .map((part, i) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
      return { lang: tag.toLowerCase().split("-")[0], q: q ? Number(q.slice(2)) || 0 : 1, i };
    })
    .filter((w) => w.q > 0)
    .sort((a, b) => b.q - a.q || a.i - b.i);
  for (const { lang } of wanted) {
    if (isSiteLanguage(lang)) return lang;
    if (CLOSE[lang]) return CLOSE[lang];
  }
  return null;
}

export const fromCountry = (country: string): SiteLanguage => BY_COUNTRY[country.toUpperCase()] ?? "en";

/** « /de/codes/p0420 » → langue de et chemin « /codes/p0420 » ; sans préfixe = français. */
export function splitPath(pathname: string): { lang: SiteLanguage; rest: string } {
  const [, first, ...others] = pathname.split("/");
  if (isSiteLanguage(first)) return { lang: first, rest: `/${others.join("/")}`.replace(/\/$/, "") || "/" };
  return { lang: "fr", rest: pathname.replace(/\/$/, "") || "/" };
}

/**
 * Langue vers laquelle emmener le visiteur, ou null s'il est déjà au bon endroit.
 * Langue du navigateur non traduite : on ne choisit pour lui que sur la page d'accueil sans langue.
 */
export function languageFor(opts: {
  pathname: string; choice: string | undefined; acceptLanguage: string | null; country: string;
}): SiteLanguage | null {
  const { lang } = splitPath(opts.pathname);
  const wanted = isSiteLanguage(opts.choice)
    ? opts.choice
    : fromAcceptLanguage(opts.acceptLanguage)
      ?? (opts.acceptLanguage && opts.pathname === "/" ? fromCountry(opts.country) : null);
  return wanted && wanted !== lang ? wanted : null;
}
