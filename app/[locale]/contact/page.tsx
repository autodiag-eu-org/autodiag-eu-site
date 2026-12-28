import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/seo";
import { lp } from '@/lib/links';

const CONTACT_EMAIL = "info@autodiag-eu.com";

interface ContactPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: ContactPageProps): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "contact" });
  return generatePageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    locale,
    path: "contact",
  });
}

export default async function ContactPage({ params }: ContactPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "contact" });

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
          <span className="text-gradient">{t("title")}</span>
        </h1>
        <p className="mt-4 text-lg text-secondary">{t("subtitle")}</p>
      </div>

      <div className="space-y-6">
        <div className="rounded-2xl border border-border bg-glass p-8 backdrop-blur-md">
          <h2 className="text-lg font-semibold text-white">{t("emailTitle")}</h2>
          <p className="mt-2 text-sm text-secondary">{t("emailDesc")}</p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="mt-4 inline-block text-lg font-semibold text-cyan hover:underline"
          >
            {CONTACT_EMAIL}
          </a>
        </div>

        <div className="rounded-2xl border border-border bg-glass p-8 backdrop-blur-md">
          <h2 className="text-lg font-semibold text-white">{t("postalTitle")}</h2>
          <p className="mt-2 text-sm text-secondary">
            AutoDiag EU
            <br />
            Route du Jura 10
            <br />
            2926 Boncourt, {t("country")}
          </p>
        </div>

        <p className="text-center text-sm text-secondary">
          {t("legalHint")}{" "}
          <Link href={lp(locale, `/mentions-legales`)} className="text-cyan hover:underline">
            {t("legalLink")}
          </Link>
        </p>
      </div>
    </div>
  );
}
