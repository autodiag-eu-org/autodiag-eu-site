'use client';

import { useTranslations } from 'next-intl';

// Page « Trouver un garage » : aucun annuaire réel n'existe encore.
// Les fiches d'exemple (noms, adresses et numéros fictifs) ont été retirées
// le 22/12/2026 : elles pouvaient être prises pour de vrais garages.
export default function GarageMap() {
  const t = useTranslations('garagesPage');

  return (
    <div className="space-y-8">
      <div className="relative overflow-hidden rounded-2xl border border-border bg-surface/50 backdrop-blur-sm">
        <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
          <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-cyan/10">
            <svg
              className="h-10 w-10 text-cyan"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          </div>
          <h3 className="mb-3 text-xl font-bold text-white">
            {t('mapComingSoon')}
          </h3>
          <p className="max-w-md text-secondary">
            {t('comingSoonNote')}
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-cyan/20 bg-cyan/5 p-6 text-center">
        <p className="text-sm font-medium text-white">
          {t('selfDiagNote')}
        </p>
      </div>
    </div>
  );
}
