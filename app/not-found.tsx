"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { uiLang, type UiLang } from "@/lib/ui-text";

// Page hors des dossiers de langue : la langue vient de l'adresse, sinon du navigateur.
const TEXT: Record<UiLang, [string, string, string]> = {
  fr: ["Cette page a pris la fuite", "Pas de panique, votre voiture va bien : c'est juste cette page qui a disparu.", "Retour à l'accueil"],
  en: ["This page has driven off", "Don't panic, your car is fine: only this page has gone missing.", "Back to the home page"],
  de: ["Diese Seite ist weggefahren", "Keine Panik, Ihrem Auto geht es gut: Nur diese Seite ist verschwunden.", "Zurück zur Startseite"],
  es: ["Esta página se ha dado a la fuga", "Que no cunda el pánico, tu coche está bien: solo ha desaparecido esta página.", "Volver al inicio"],
  pt: ["Esta página fugiu", "Não entre em pânico, o seu carro está bem: só esta página desapareceu.", "Voltar ao início"],
};

export default function NotFound() {
  const [lang, setLang] = useState<UiLang>("fr");
  useEffect(() => {
    const first = window.location.pathname.split("/")[1];
    setLang(uiLang(["fr", "en", "de", "es", "pt"].includes(first) ? first : navigator.language.slice(0, 2)));
  }, []);
  const [title, text, home] = TEXT[lang];
  return (
    <main className="min-h-screen bg-bg flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        <h1
          className="text-[8rem] sm:text-[10rem] font-extrabold leading-none mb-4"
          style={{
            background: "linear-gradient(135deg, #00e5ff, #00c853)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          404
        </h1>

        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
          {title}
        </h2>

        <p className="text-secondary text-lg mb-8">
          {text}
        </p>

        <Link
          href={lang === "fr" ? "/" : `/${lang}`}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-bg transition-all duration-300 hover:scale-105"
          style={{
            background: "linear-gradient(135deg, #00e5ff, #00c853)",
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
          {home}
        </Link>

        <p className="mt-12 text-secondary/60 text-sm">
          AutoDiag EU
        </p>
      </div>
    </main>
  );
}
