import { setRequestLocale } from "next-intl/server";
import type { Metadata } from 'next';
import { generatePageMetadata } from '@/lib/seo';
import { uiLang, type UiLang } from '@/lib/ui-text';
import GarageMap from '@/components/tools/GarageMap';

interface GaragesPageProps {
  params: Promise<{ locale: string }>;
}

const TEXT: Record<UiLang, { title: string; description: string; h1: [string, string]; intro: string }> = {
  fr: {
    title: 'Trouver un garage près de chez vous',
    description: 'Bientôt : une carte interactive pour trouver un garage près de chez vous. En attendant, lisez vos codes défaut avec AutoDiag EU.',
    h1: ['Trouver un garage', 'près de chez vous'],
    intro: "Besoin d'un professionnel ? Une carte des garages de votre région arrive bientôt.",
  },
  en: {
    title: 'Find a garage near you',
    description: 'Coming soon: an interactive map to find a garage near you. In the meantime, read your fault codes with AutoDiag EU.',
    h1: ['Find a garage', 'near you'],
    intro: 'Need a professional? A map of garages in your area is coming soon.',
  },
  de: {
    title: 'Eine Werkstatt in Ihrer Nähe finden',
    description: 'Demnächst: eine interaktive Karte, um eine Werkstatt in Ihrer Nähe zu finden. Bis dahin lesen Sie Ihre Fehlercodes mit AutoDiag EU aus.',
    h1: ['Eine Werkstatt', 'in Ihrer Nähe finden'],
    intro: 'Brauchen Sie einen Fachmann? Eine Karte mit Werkstätten in Ihrer Region kommt demnächst.',
  },
  es: {
    title: 'Encontrar un taller cerca de ti',
    description: 'Próximamente: un mapa interactivo para encontrar un taller cerca de ti. Mientras tanto, lee tus códigos de avería con AutoDiag EU.',
    h1: ['Encontrar un taller', 'cerca de ti'],
    intro: '¿Necesitas un profesional? Pronto habrá un mapa con los talleres de tu zona.',
  },
  pt: {
    title: 'Encontrar uma oficina perto de si',
    description: 'Em breve: um mapa interativo para encontrar uma oficina perto de si. Entretanto, leia os seus códigos de avaria com o AutoDiag EU.',
    h1: ['Encontrar uma oficina', 'perto de si'],
    intro: 'Precisa de um profissional? Em breve haverá um mapa com as oficinas da sua zona.',
  },
};

export async function generateMetadata({ params }: GaragesPageProps): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);
  const { title, description } = TEXT[uiLang(locale)];
  return generatePageMetadata({ title, description, locale, path: 'garages' });
}

export default async function GaragesPage({ params }: GaragesPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const text = TEXT[uiLang(locale)];
  return (
    <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <h1 className="mb-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
          {text.h1[0]} <span className="text-gradient">{text.h1[1]}</span>
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-secondary">{text.intro}</p>
      </div>

      <GarageMap />
    </section>
  );
}
