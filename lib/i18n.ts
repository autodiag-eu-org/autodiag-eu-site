/**
 * next-intl configuration — routing and locale settings
 */

import { defineRouting } from "next-intl/routing";
import { createNavigation } from "next-intl/navigation";

export const locales = ["fr", "en", "de", "es", "pt"] as const;
export type Locale = (typeof locales)[number];

export const routing = defineRouting({
  locales,
  defaultLocale: "fr",
  localePrefix: "as-needed",
  // La langue est donnée par l'adresse seule : « / » = français, « /en », « /de »,
  // « /es », « /pt » = autres langues. Pas de détection automatique (cookie ou
  // langue du navigateur) : elle provoquait des redirections permanentes de « / »
  // vers une autre langue, mémorisées par le navigateur (site ouvert en portugais).
  localeDetection: false,
});

export const { Link, redirect, usePathname, useRouter } =
  createNavigation(routing);
