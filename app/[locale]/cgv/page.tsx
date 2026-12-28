import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { generatePageMetadata } from "@/lib/seo";
import { LegalText } from "@/components/legal/LegalText";
import { legalContent } from "@/content/legal";

interface CGVPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: CGVPageProps): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);
  const own = legalContent("cgv", locale);
  if (!own) return {};
  return generatePageMetadata({ title: own.metaTitle, description: own.description, locale, path: "cgv" });
}

export default async function CGVPage({ params }: CGVPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const own = legalContent("cgv", locale);
  if (!own) notFound();
  return <LegalText content={own} />;
}
