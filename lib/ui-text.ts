/** Petits textes d'interface communs, dans les 5 langues du site. */
export type UiLang = "fr" | "en" | "de" | "es" | "pt";

export function uiLang(locale: string | undefined): UiLang {
  return (["fr", "en", "de", "es", "pt"] as const).find((l) => l === locale) ?? "en";
}

/** Format des nombres (séparateurs) pour chaque langue. */
export const NUMBER_LOCALE: Record<UiLang, string> = {
  fr: "fr-FR", en: "en-GB", de: "de-DE", es: "es-ES", pt: "pt-PT",
};

export const SEVERITY_TEXT: Record<"low" | "medium" | "high" | "critical", Record<UiLang, string>> = {
  low: { fr: "Faible", en: "Low", de: "Gering", es: "Leve", pt: "Baixa" },
  medium: { fr: "Moyenne", en: "Medium", de: "Mittel", es: "Media", pt: "Média" },
  high: { fr: "Élevée", en: "High", de: "Hoch", es: "Alta", pt: "Alta" },
  critical: { fr: "Critique", en: "Critical", de: "Kritisch", es: "Crítica", pt: "Crítica" },
};

export const UI: Record<
  "share" | "copied" | "breadcrumbs" | "cookies" | "articleNotFound" | "safeToDrive" | "stopVehicle" | "mainCause" | "noCode" | "noCodeHint",
  Record<UiLang, string>
> = {
  share: { fr: "Partager", en: "Share", de: "Teilen", es: "Compartir", pt: "Partilhar" },
  copied: { fr: "Lien copié", en: "Link copied", de: "Link kopiert", es: "Enlace copiado", pt: "Ligação copiada" },
  breadcrumbs: { fr: "Fil d'Ariane", en: "Breadcrumb", de: "Navigationspfad", es: "Ruta de navegación", pt: "Caminho de navegação" },
  cookies: { fr: "Consentement aux cookies", en: "Cookie consent", de: "Cookie-Einwilligung", es: "Consentimiento de cookies", pt: "Consentimento de cookies" },
  articleNotFound: { fr: "Article introuvable", en: "Article not found", de: "Artikel nicht gefunden", es: "Artículo no encontrado", pt: "Artigo não encontrado" },
  safeToDrive: { fr: "Vous pouvez rouler", en: "Safe to drive", de: "Weiterfahrt möglich", es: "Se puede seguir conduciendo", pt: "Pode continuar a conduzir" },
  stopVehicle: { fr: "Arrêtez le véhicule", en: "Stop the vehicle", de: "Fahrzeug anhalten", es: "Detener el vehículo", pt: "Pare o veículo" },
  mainCause: { fr: "Cause principale :", en: "Main cause:", de: "Hauptursache:", es: "Causa principal:", pt: "Causa principal:" },
  noCode: {
    fr: "Aucun code ne correspond à votre recherche.", en: "No codes match your search.",
    de: "Kein Code entspricht Ihrer Suche.", es: "Ningún código coincide con tu búsqueda.",
    pt: "Nenhum código corresponde à sua pesquisa.",
  },
  noCodeHint: {
    fr: "Essayez un autre terme ou changez de catégorie.", en: "Try another term or change the category.",
    de: "Versuchen Sie einen anderen Begriff oder eine andere Kategorie.", es: "Prueba con otro término o cambia de categoría.",
    pt: "Tente outro termo ou mude de categoria.",
  },
};

/** Pays proposé d'office : celui de la langue, ou la Suisse quand le navigateur l'indique (fr-CH, de-CH…). */
export type SiteCountry = "fr" | "de" | "ch" | "es" | "pt" | "gb";

export function countryForLocale(locale: string | undefined): SiteCountry {
  return ({ fr: "fr", en: "gb", de: "de", es: "es", pt: "pt" } as const)[uiLang(locale)];
}

export function browserIsSwiss(): boolean {
  return typeof navigator !== "undefined" && /-CH$/i.test(navigator.language ?? "");
}
