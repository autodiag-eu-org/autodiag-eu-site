import { notFound } from "next/navigation";

/** Adresse inconnue : la page « introuvable » s'affiche dans la langue de l'adresse (elle était toujours en français). */
export default function UnknownPage() {
  notFound();
}
