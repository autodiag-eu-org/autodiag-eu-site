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
  // Une adresse = une langue : « / » = français, « /en », « /de », « /es », « /pt ».
  // La langue du visiteur est traitée dans middleware.ts (redirection temporaire, jamais mémorisée) ;
  // celle de next-intl reste coupée : elle passait en redirection permanente (site ouvert en portugais).
  localeDetection: false,
  localeCookie: false,
});

export const { Link, redirect, usePathname, useRouter } =
  createNavigation(routing);
