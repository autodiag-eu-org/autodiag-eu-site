import { notFound } from "next/navigation";

// Quiz sonore retire le 22/12/2026 : aucun son reel n'etait disponible.
// La page renvoie 404 tant qu'une version avec de vrais enregistrements n'existe pas.
export default function StethoscopePage() {
  notFound();
}
