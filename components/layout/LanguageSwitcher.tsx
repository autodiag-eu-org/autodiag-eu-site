'use client';

import { useLocale, useTranslations } from 'next-intl';
import { lp } from '@/lib/links';
import { LANGUAGE_COOKIE, SITE_LANGUAGES, type SiteLanguage } from '@/lib/visitor-language';

const LABELS: Record<SiteLanguage, string> = {
  fr: 'Français', en: 'English', de: 'Deutsch', es: 'Español', pt: 'Português',
};

/** Le choix est retenu un an : il passe avant la langue du navigateur (middleware.ts). */
function choose(lang: SiteLanguage) {
  document.cookie = `${LANGUAGE_COOKIE}=${lang}; path=/; max-age=31536000; samesite=lax`;
  // même page dans l'autre langue, d'après les balises hreflang ; sinon l'accueil de cette langue
  const same = document.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${lang}"]`)?.href;
  const path = same ? new URL(same).pathname : lp(lang, '/');
  // repère : une ancienne redirection permanente gardée par le navigateur ne peut pas reprendre l'adresse française
  window.location.assign(lang === 'fr' ? `${path}?l=fr` : path);
}

export default function LanguageSwitcher({ variant }: { variant: 'menu' | 'list' }) {
  const current = useLocale();
  const t = useTranslations('common');

  if (variant === 'menu') {
    return (
      <select
        aria-label={t('language')}
        value={current}
        onChange={(e) => choose(e.target.value as SiteLanguage)}
        className="rounded-lg border border-[rgba(255,255,255,0.12)] bg-[rgb(12,12,30)] px-2 py-1.5 text-sm text-secondary hover:text-white focus:outline-none focus:ring-2 focus:ring-cyan"
      >
        {SITE_LANGUAGES.map((lang) => (
          <option key={lang} value={lang} lang={lang}>{LABELS[lang]}</option>
        ))}
      </select>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      {SITE_LANGUAGES.map((lang) => lang === current ? (
        <span key={lang} aria-current="true" className="inline-flex items-center gap-2 text-sm text-cyan">
          <span className="h-2 w-2 rounded-full bg-cyan" />
          {LABELS[lang]}
        </span>
      ) : (
        <a
          key={lang}
          href={lp(lang, '/')}
          hrefLang={lang}
          lang={lang}
          onClick={(e) => { e.preventDefault(); choose(lang); }}
          className="inline-flex items-center gap-2 text-sm text-secondary transition-colors duration-200 hover:text-white"
        >
          <span className="h-2 w-2 rounded-full bg-secondary/50" />
          {LABELS[lang]}
        </a>
      ))}
    </div>
  );
}
