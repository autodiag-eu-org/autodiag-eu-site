import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo";
import { uiLang, type UiLang } from "@/lib/ui-text";
import CarQuiz from "@/components/tools/CarQuiz";

interface QuizPageProps {
  params: Promise<{ locale: string }>;
}

const TEXT: Record<UiLang, { title: string; description: string; h1: [string, string]; intro: string }> = {
  fr: {
    title: "Quiz voiture — testez vos connaissances automobiles",
    description: "15 questions sur la voiture : OBD2, mécanique, entretien et culture auto. Une explication après chaque réponse. Gratuit, sans inscription.",
    h1: ["Quiz", "voiture"],
    intro: "Testez vos connaissances en 15 questions : OBD2, mécanique, entretien et culture auto.",
  },
  en: {
    title: "Car quiz — test your motoring knowledge",
    description: "15 questions about cars: OBD2, mechanics, maintenance and car culture. An explanation after every answer. Free, no sign-up.",
    h1: ["Car", "quiz"],
    intro: "Test your knowledge with 15 questions: OBD2, mechanics, maintenance and car culture.",
  },
  de: {
    title: "Auto-Quiz — testen Sie Ihr Autowissen",
    description: "15 Fragen rund ums Auto: OBD2, Technik, Wartung und Autokultur. Mit Erklärung nach jeder Antwort. Kostenlos, ohne Anmeldung.",
    h1: ["Auto-", "Quiz"],
    intro: "Testen Sie Ihr Wissen mit 15 Fragen: OBD2, Technik, Wartung und Autokultur.",
  },
  es: {
    title: "Quiz del automóvil — pon a prueba tus conocimientos",
    description: "15 preguntas sobre el coche: OBD2, mecánica, mantenimiento y cultura del automóvil. Con una explicación tras cada respuesta. Gratis, sin registro.",
    h1: ["Quiz del", "automóvil"],
    intro: "Pon a prueba tus conocimientos con 15 preguntas: OBD2, mecánica, mantenimiento y cultura del automóvil.",
  },
  pt: {
    title: "Quiz automóvel — teste os seus conhecimentos",
    description: "15 perguntas sobre o automóvel: OBD2, mecânica, manutenção e cultura automóvel. Com uma explicação após cada resposta. Grátis, sem registo.",
    h1: ["Quiz", "automóvel"],
    intro: "Teste os seus conhecimentos com 15 perguntas: OBD2, mecânica, manutenção e cultura automóvel.",
  },
};

export async function generateMetadata({ params }: QuizPageProps): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);
  const { title, description } = TEXT[uiLang(locale)];
  return generatePageMetadata({ title, description, locale, path: "quiz" });
}

export default async function QuizPage({ params }: QuizPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const text = TEXT[uiLang(locale)];
  return (
    <div className="mx-auto max-w-3xl overflow-x-clip px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
          {text.h1[0]}{text.h1[0].endsWith("-") ? "" : " "}
          <span className="text-gradient">{text.h1[1]}</span>
        </h1>
        <p className="mt-4 text-lg text-[#8a90b0] max-w-2xl mx-auto">{text.intro}</p>
      </div>

      <CarQuiz />
    </div>
  );
}
