import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import { lp } from '@/lib/links';

type Locale = "fr" | "en" | "de" | "es" | "pt";

interface LocaleLabels {
  home: string;
  backToBlog: string;
  by: string;
  dateLocale: string;
  minRead: string;
  ctaTitle: string;
  ctaBody: React.ReactNode;
  ctaButton: string;
}

const LABELS: Record<Locale, LocaleLabels> = {
  fr: {
    home: "Accueil",
    backToBlog: "Retour au blog",
    by: "Par",
    dateLocale: "fr-FR",
    minRead: "min de lecture",
    ctaTitle: "Envie de diagnostiquer votre voiture vous-même ?",
    ctaBody:
      "AutoDiag EU vous donne les outils des pros, en plus simple : codes défaut expliqués, mesures en direct, préparation du contrôle technique.",
    ctaButton: "Rejoindre la bêta gratuite",
  },
  en: {
    home: "Home",
    backToBlog: "Back to blog",
    by: "By",
    dateLocale: "en-GB",
    minRead: "min read",
    ctaTitle: "Ready to diagnose your car yourself?",
    ctaBody: (
      <>
        AutoDiag EU gives you professional-grade tools, made simple: fault codes
        explained, live data and MOT preparation, all in your pocket.
      </>
    ),
    ctaButton: "Join the free beta",
  },
  de: {
    home: "Startseite",
    backToBlog: "Zurück zum Blog",
    by: "Von",
    dateLocale: "de-DE",
    minRead: "Min. Lesezeit",
    ctaTitle: "Bereit, Ihr Auto selbst zu diagnostizieren?",
    ctaBody: (
      <>
        AutoDiag EU gibt Ihnen professionelle Werkzeuge, einfach gemacht:
        erklärte Fehlercodes, Live-Daten und HU-Vorbereitung, alles in Ihrer Tasche.
      </>
    ),
    ctaButton: "Kostenlos zur Beta anmelden",
  },
  es: {
    home: "Inicio",
    backToBlog: "Volver al blog",
    by: "Por",
    dateLocale: "es-ES",
    minRead: "min de lectura",
    ctaTitle: "\u00bfListo para diagnosticar tu coche t\u00fa mismo?",
    ctaBody: (
      <>
        AutoDiag EU te da herramientas profesionales, simplificadas: códigos de
        avería explicados, datos en directo y preparación de la ITV, todo en tu
        bolsillo.
      </>
    ),
    ctaButton: "Únete a la beta gratuita",
  },
  pt: {
    home: "Início",
    backToBlog: "Voltar ao blog",
    by: "Por",
    dateLocale: "pt-PT",
    minRead: "min de leitura",
    ctaTitle: "Pronto para diagnosticar o seu carro?",
    ctaBody: (
      <>
        O AutoDiag EU oferece-lhe ferramentas profissionais, simplificadas:
        códigos de erro explicados, dados em tempo real e preparação da IPO,
        tudo no seu bolso.
      </>
    ),
    ctaButton: "Aderir à beta gratuita",
  },
};

export function ArticleLayout({
  children,
  title,
  date,
  author,
  readingTime,
  category,
  locale = "fr",
}: {
  children: ReactNode;
  title: string;
  date: string;
  author: string;
  readingTime: number;
  category: string;
  locale?: Locale;
}) {
  const labels = LABELS[locale];
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: labels.home, href: lp(locale, `/`) },
          { label: "Blog", href: lp(locale, `/blog`) },
          { label: title, href: "#" },
        ]}
      />
      <Link
        href={lp(locale, `/blog`)}
        className="mb-8 inline-flex items-center gap-2 text-sm text-secondary transition-colors hover:text-cyan"
      >
        &larr; {labels.backToBlog}
      </Link>

      <header className="mb-10">
        <span className="mb-4 inline-block rounded-full bg-cyan/10 px-4 py-1 text-sm font-medium text-cyan">
          {category}
        </span>
        <h1 className="mb-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <div className="flex flex-wrap items-center gap-4 text-sm text-secondary">
          <span>
            {labels.by} {author}
          </span>
          <span aria-hidden="true">&middot;</span>
          <time dateTime={date}>
            {new Date(date).toLocaleDateString(labels.dateLocale, {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </time>
          <span aria-hidden="true">&middot;</span>
          <span>
            {readingTime} {labels.minRead}
          </span>
        </div>
      </header>

      <div className="prose-article">{children}</div>

      <footer className="mt-12 rounded-2xl border border-cyan/20 bg-cyan/5 p-8 text-center">
        <h3 className="mb-3 text-xl font-bold">{labels.ctaTitle}</h3>
        <p className="mb-6 text-secondary">{labels.ctaBody}</p>
        <Link
          href={lp(locale, `#beta`)}
          className="inline-block rounded-xl bg-gradient-to-r from-cyan to-green px-8 py-3 font-semibold text-black transition-transform hover:scale-105"
        >
          {labels.ctaButton}
        </Link>
      </footer>
    </article>
  );
}
