/** Encadré des articles qui décrivent des fonctions pas encore disponibles dans l'application (décision du 27/12/2026). */
const TEXT = {
  fr: {
    title: "Fonction à venir",
    body: "AutoDiag EU est en bêta fermée. L'analyse de photos et l'analyse des sons décrites dans cet article ne sont pas encore disponibles dans l'application. Les conseils de vérification à l'œil et à l'oreille, eux, s'appliquent dès aujourd'hui.",
  },
  en: {
    title: "Coming later",
    body: "AutoDiag EU is in closed beta. The photo and sound analysis described in this article is not available in the app yet. The advice on checking by eye and by ear applies today.",
  },
} as const;

export function UpcomingNotice({ locale }: { locale: keyof typeof TEXT }) {
  const t = TEXT[locale];
  return (
    <aside className="mb-8 rounded-2xl border border-amber-400/40 bg-amber-400/10 p-5" data-testid="upcoming-notice">
      <p className="font-semibold text-amber-300">{t.title}</p>
      <p className="mt-1 text-sm">{t.body}</p>
    </aside>
  );
}
