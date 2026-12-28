import type { Metadata } from "next";
import { getAllCodes } from "@/lib/dtc";
import { generatePageMetadata } from "@/lib/seo";
import { getTranslations, setRequestLocale } from "next-intl/server";
import DTCEncyclopediaClient from "./DTCEncyclopediaClient";
import Link from "next/link";
import { lp } from "@/lib/links";

// Lien vers la recherche par symptôme (24/12/2026)
const SYMPT: Record<string, string> = {
  fr: "Vous ne connaissez pas le code ? Cherchez par symptôme",
  en: "Don't know the code? Search by symptom",
  de: "Code unbekannt? Nach Symptom suchen",
  es: "¿No conoce el código? Busque por síntoma",
  pt: "Não sabe o código? Procure por sintoma",
};

interface CodesPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: CodesPageProps): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "codes" });
  return generatePageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    locale,
    path: "codes",
  });
}

export default async function CodesPage({
  params,
}: CodesPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const allCodes = getAllCodes();
  const t = await getTranslations({ locale, namespace: "codes" });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
          {t("pageTitle")}{" "}
          <span className="text-gradient">{t("pageTitleAccent")}</span>
        </h1>
        <p className="mt-4 text-lg text-secondary">
          {t("pageSubtitle")}
        </p>
        <p className="mt-3">
          <Link href={lp(locale, "/symptomes")} className="text-cyan underline">{SYMPT[locale] ?? SYMPT.en} →</Link>
        </p>
      </div>

      <DTCEncyclopediaClient initialCodes={allCodes} locale={locale} />
    </div>
  );
}
