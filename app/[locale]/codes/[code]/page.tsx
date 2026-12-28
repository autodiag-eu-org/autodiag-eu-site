import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAllCodes,
  getDTCByCode,
  getRelatedDTCs,
  getSameCategoryDTCs,
} from "@/lib/dtc";
import { generateDTCMetadata } from "@/lib/seo";
import { locales } from "@/lib/i18n";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import DTCDetail from "@/components/codes/DTCDetail";
import { lp } from '@/lib/links';
import { CODES_UPDATED, isManufacturerCode } from '@/lib/dtcMeta';
import { SEARCHED_BRANDS } from '@/lib/dtcExtras';
import { localeUrl } from '@/lib/seo';

interface CodePageProps {
  params: Promise<{ locale: string; code: string }>;
}

/** Map locale to DTC data language key */
function dtcLang(locale: string): "fr" | "en" | "de" | "es" | "pt" {
  if (locale === "fr" || locale === "en" || locale === "de" || locale === "es" || locale === "pt") {
    return locale;
  }
  return "en";
}

export async function generateStaticParams() {
  const allCodes = getAllCodes();
  return locales.flatMap((locale) =>
    allCodes.map((dtc) => ({
      locale,
      code: dtc.code.toLowerCase(),
    }))
  );
}

export async function generateMetadata({
  params,
}: CodePageProps): Promise<Metadata> {
  const { locale, code } = await params;
  setRequestLocale(locale);
  const dtc = getDTCByCode(code);
  const lang = dtcLang(locale);
  const t = await getTranslations({ locale, namespace: "codes" });

  if (!dtc) {
    return { title: t("codeNotFound") };
  }

  const name = dtc.name[lang] ?? dtc.name.fr;

  // Description courte écrite pour Google (24/12/2026) : avant, les 160 premiers caractères du texte
  // (« Quand votre voiture affiche un code P0420, ca veut dire… ») ; CTR moyen de 0,5 % en position 9.
  const META: Record<string, (c: string, n: string, drive: boolean) => string> = {
    fr: (c, n, drive) => `Code ${c} : ${n}. Causes, symptômes, gravité${drive ? '' : ' (arrêt conseillé)'} et solutions, expliqués simplement. Gratuit, sans inscription.`,
    en: (c, n, drive) => `${c} fault code: ${n}. Causes, symptoms, severity${drive ? '' : ' (stop driving)'} and fixes, explained in plain words. Free, no sign-up.`,
    de: (c, n, drive) => `Fehlercode ${c}: ${n}. Ursachen, Symptome, Schweregrad${drive ? '' : ' (nicht weiterfahren)'} und Lösungen, einfach erklärt. Kostenlos, ohne Anmeldung.`,
    es: (c, n, drive) => `Código ${c}: ${n}. Causas, síntomas, gravedad${drive ? '' : ' (no circular)'} y soluciones, explicados de forma sencilla. Gratis, sin registro.`,
    pt: (c, n, drive) => `Código ${c}: ${n}. Causas, sintomas, gravidade${drive ? '' : ' (não circular)'} e soluções, explicados de forma simples. Grátis, sem registo.`,
  };
  const meta = (META[locale] ?? META.en)(dtc.code, name, dtc.canDrive !== false);
  // Marques le plus souvent tapées avec ce code dans Google (Search Console) : un code générique
  // a le même sens sur toutes les marques, on le dit (24/12/2026).
  const brands = !isManufacturerCode(dtc.code) ? SEARCHED_BRANDS[dtc.code] : undefined;
  const BR: Record<string, (b: string) => string> = {
    fr: (b) => ` Valable pour ${b} et toutes marques.`,
    en: (b) => ` Applies to ${b} and all makes.`,
    de: (b) => ` Gilt für ${b} und alle Marken.`,
    es: (b) => ` Válido para ${b} y todas las marcas.`,
    pt: (b) => ` Válido para ${b} e todas as marcas.`,
  };
  const metaFull = brands ? meta + (BR[locale] ?? BR.en)(brands.join(", ")) : meta;

  return generateDTCMetadata({
    code: dtc.code,
    title: name,
    description: metaFull,
    locale,
  });
}

export default async function CodePage({ params }: CodePageProps) {
  const { locale, code } = await params;
  setRequestLocale(locale);
  const dtc = getDTCByCode(code);

  if (!dtc) {
    notFound();
  }

  const relatedDTCs = getRelatedDTCs(dtc.code);
  const sameCategoryDTCs = getSameCategoryDTCs(dtc.code, 5);
  const t = await getTranslations({ locale, namespace: "codes" });
  const lang = dtcLang(locale);
  const faqData = dtc.faq[lang] ?? dtc.faq.fr;

  const breadcrumbItems = [
    { label: t("breadcrumbHome"), href: lp(locale, `/`) },
    { label: t("breadcrumbCodes"), href: lp(locale, `/codes`) },
    { label: dtc.code, href: lp(locale, `/codes/${dtc.code.toLowerCase()}`) },
  ];

  const faqSchema = {
    "@context": "https://schema.org" as const,
    "@type": "FAQPage" as const,
    mainEntity: faqData.map((entry) => ({
      "@type": "Question" as const,
      name: entry.question,
      acceptedAnswer: {
        "@type": "Answer" as const,
        text: entry.answer,
      },
    })),
  };

  // Fiche déclarée comme article technique daté (24/12/2026) : date de mise à jour et éditeur visibles par Google.
  const pageUrl = localeUrl(locale, `/codes/${dtc.code.toLowerCase()}`);
  const articleSchema = {
    "@context": "https://schema.org" as const,
    "@type": "TechArticle" as const,
    headline: `${dtc.code} — ${dtc.name[lang] ?? dtc.name.fr}`,
    inLanguage: locale,
    dateModified: CODES_UPDATED,
    mainEntityOfPage: pageUrl,
    author: { "@type": "Organization" as const, name: "AutoDiag EU", url: "https://www.autodiag-eu.com" },
    publisher: { "@type": "Organization" as const, name: "AutoDiag EU", url: "https://www.autodiag-eu.com" },
    citation: [
      "SAE J2012 — Diagnostic Trouble Code Definitions",
      "ISO 15031-6:2015 — Diagnostic trouble code definitions",
      "Directive 2014/45/UE — contrôle technique périodique",
    ],
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs items={breadcrumbItems} />
      <SchemaMarkup type="FAQPage" data={faqSchema} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c") }}
      />
      <DTCDetail
        dtc={dtc}
        relatedDTCs={relatedDTCs}
        sameCategoryDTCs={sameCategoryDTCs}
        locale={locale}
      />
    </div>
  );
}
