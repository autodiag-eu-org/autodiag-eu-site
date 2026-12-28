import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { generatePageMetadata } from "@/lib/seo";
import CompatibiliteClient from "./CompatibiliteClient";
import DongleRecommendation from "@/components/shared/DongleRecommendation";

interface CompatibilitePageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: CompatibilitePageProps): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "compatibility" });
  return generatePageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    locale,
    path: "compatibilite",
  });
}

export default async function CompatibilitePage({ params }: CompatibilitePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "compatibility" });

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
      </div>

      <CompatibiliteClient />
      <DongleRecommendation locale={locale} />
    </div>
  );
}
