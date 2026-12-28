import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo";
import { uiLang, type UiLang } from "@/lib/ui-text";
import CTChecklist from "@/components/tools/CTChecklist";

interface CTPageProps {
  params: Promise<{ locale: string }>;
}

const TEXT: Record<UiLang, { title: string; description: string; h1: [string, string]; intro: string }> = {
  fr: {
    title: "Pré-contrôle technique : les 20 points à vérifier (CT, TÜV, MFK, ITV, IPO, MOT)",
    description: "Vérifiez votre voiture avant le contrôle technique : liste interactive et gratuite de 20 points, pour la France, la Suisse, l'Allemagne, l'Espagne, le Portugal et la Grande-Bretagne.",
    h1: ["Pré-contrôle technique", "interactif"],
    intro: "Vérifiez votre véhicule avant de passer au contrôle technique, dans 6 pays européens.",
  },
  en: {
    title: "Pre-MOT and vehicle inspection check: 20 points (MOT, CT, TÜV, MFK, ITV, IPO)",
    description: "Check your car before its inspection: a free interactive list of 20 points for Great Britain, France, Germany, Switzerland, Spain and Portugal.",
    h1: ["Pre-inspection", "interactive check"],
    intro: "Check your vehicle before its inspection, in 6 European countries.",
  },
  de: {
    title: "Vorbereitung auf TÜV/HU und MFK: die 20 Prüfpunkte",
    description: "Prüfen Sie Ihr Auto vor der Hauptuntersuchung: kostenlose interaktive Checkliste mit 20 Punkten für Deutschland, die Schweiz, Frankreich, Spanien, Portugal und Großbritannien.",
    h1: ["Vorbereitung auf TÜV und MFK", "Schritt für Schritt"],
    intro: "Prüfen Sie Ihr Fahrzeug vor der Hauptuntersuchung, in 6 europäischen Ländern.",
  },
  es: {
    title: "Preparar la ITV: los 20 puntos que revisar",
    description: "Revisa tu coche antes de la ITV: lista interactiva y gratuita de 20 puntos para España, Francia, Alemania, Suiza, Portugal y Gran Bretaña.",
    h1: ["Preparación de la ITV", "paso a paso"],
    intro: "Revisa tu vehículo antes de pasar la inspección, en 6 países europeos.",
  },
  pt: {
    title: "Preparar a IPO: os 20 pontos a verificar",
    description: "Verifique o seu carro antes da inspeção: lista interativa e gratuita de 20 pontos para Portugal, Espanha, França, Alemanha, Suíça e Grã-Bretanha.",
    h1: ["Preparação da IPO", "passo a passo"],
    intro: "Verifique o seu veículo antes da inspeção, em 6 países europeus.",
  },
};

export async function generateMetadata({ params }: CTPageProps): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);
  const { title, description } = TEXT[uiLang(locale)];
  return generatePageMetadata({ title, description, locale, path: "controle-technique" });
}

export default async function ControleTechniquePage({ params }: CTPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const text = TEXT[uiLang(locale)];
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
          {text.h1[0]} <span className="text-gradient">{text.h1[1]}</span>
        </h1>
        <p className="mt-4 text-lg text-secondary">{text.intro}</p>
      </div>

      <CTChecklist />
    </div>
  );
}
