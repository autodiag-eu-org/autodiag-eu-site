// Lien « Télécharger l'app ».
// Tant que l'app n'est pas publique sur Google Play (fiche introuvable au 22/12/2026),
// tous les boutons mènent au formulaire bêta de la page d'accueil.
// Le jour de la publication : définir NEXT_PUBLIC_APP_PUBLISHED=true dans Vercel.
export const PLAY_STORE_URL =
  process.env.NEXT_PUBLIC_PLAY_STORE_URL ??
  'https://play.google.com/store/apps/details?id=com.autodiageu.app';

export const APP_PUBLISHED = process.env.NEXT_PUBLIC_APP_PUBLISHED === 'true';

export const DOWNLOAD_URL = APP_PUBLISHED ? PLAY_STORE_URL : '/#beta';

// Chemin interne d'une page dans une langue : le français est servi sans préfixe (« /codes/p0420 »),
// « /fr/… » redirige en 308. Les liens internes ne doivent donc jamais passer par « /fr » (24/12/2026).
export function lp(locale: string, path: string): string {
  const p = path.startsWith('/') ? path : `/${path}`;
  if (locale === 'fr') return p === '' ? '/' : p;
  return `/${locale}${p === '/' ? '' : p}`;
}
