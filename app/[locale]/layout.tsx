import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/lib/i18n";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/shared/ScrollToTop";
import SchemaMarkup, {
  buildOrganizationSchema,
} from "@/components/shared/SchemaMarkup";
import "../globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.autodiag-eu.com";

interface LocaleLayoutProps {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

/**
 * Pages préparées d'avance (29/12/2026). Sans cette liste et sans setRequestLocale (ici et dans chaque page),
 * next-intl lit l'en-tête de la requête et chaque page est recalculée à chaque visite.
 */
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LocaleLayoutProps): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "seo" });

  const ogImage = `${SITE_URL}/api/og?title=${encodeURIComponent(
    t("siteTitle")
  )}&description=${encodeURIComponent(t("ogDescription"))}`;

  const localeUrl = locale === "fr" ? `${SITE_URL}/` : `${SITE_URL}/${locale}`;

  return {
    title: t("siteTitle"),
    description: t("siteDescription"),
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: localeUrl,
      languages: {
        fr: `${SITE_URL}/`,
        en: `${SITE_URL}/en`,
        de: `${SITE_URL}/de`,
        es: `${SITE_URL}/es`,
        pt: `${SITE_URL}/pt`,
        "x-default": `${SITE_URL}/`,
      },
    },
    openGraph: {
      title: t("siteTitle"),
      description: t("ogDescription"),
      url: localeUrl,
      siteName: "AutoDiag EU",
      locale,
      type: "website",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: t("siteTitle"),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t("siteTitle"),
      description: t("ogDescription"),
      images: [ogImage],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const messages = await getMessages();
  const organizationSchema = buildOrganizationSchema(locale);

  return (
    <html lang={locale === "en" ? "en-GB" : locale} className="dark">
      <head>
        <meta name="theme-color" content="#050510" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="apple-touch-icon" href="/images/icon-192.png" />
      </head>
      <body className="min-h-screen bg-[#050510] text-white antialiased font-sans">
        <SchemaMarkup type="Organization" data={organizationSchema} />
        <NextIntlClientProvider messages={messages}>
          <Navigation />
          {/* pt-16 : hauteur du menu, fixé en haut ; sans cela il cache le titre des pages */}
          <main id="main-content" className="flex-1 pt-16">{children}</main>
          <Footer />
          <ScrollToTop />
        </NextIntlClientProvider>
        {/* Statistiques de visite sans cookies (Vercel Web Analytics, offre gratuite) — 24/12/2026 */}
        <Analytics />
      </body>
    </html>
  );
}
