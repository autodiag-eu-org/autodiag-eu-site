// Articles retirés du site le 22/12/2026 (décision du fondateur) :
// ils décrivent nos méthodes (son, vision, modèles) ou citent des outils d'IA.
// Les fichiers restent dans le dépôt ; ils ne sont plus listés, ni dans le sitemap,
// ni accessibles (404). Liste : data/blog-unpublished.json (lue aussi par next-sitemap).
import unpublished from "@/data/blog-unpublished.json";

export const UNPUBLISHED_POSTS: ReadonlySet<string> = new Set(unpublished.posts);

export function isPublished(locale: string, slug: string): boolean {
  return !UNPUBLISHED_POSTS.has(`${locale}/${slug}`);
}
