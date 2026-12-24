import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleBruitSuspension() {
  const faq: FaqItem[] = [
    {
      q: "Comment savoir si c&apos;est l&apos;amortisseur ou le silentbloc ?",
      a: "L&apos;amortisseur donne un bruit mat, grave, avec rebond résiduel après la bosse. Le silentbloc donne un claquement sec et court, sans rebond. Le Scan Sonore sépare ces deux signatures grâce à l&apos;analyse de l&apos;enveloppe temporelle sur 138 caractéristiques.",
    },
    {
      q: "Le test du rebond manuel est-il fiable ?",
      a: "Partiellement. Il détecte les amortisseurs totalement morts mais rate les 50-70% d&apos;usure, qui sont pourtant la cause principale de perte d&apos;adhérence sur route mouillée. L&apos;analyse sonore en roulant est nettement plus sensible.",
    },
    {
      q: "Des amortisseurs uses peuvent-ils provoquer une usure de pneu ?",
      a: "Oui, et c&apos;est même la première étape de l&apos;effet cascade. Un amortisseur fatigue laisse la roue rebondir, le pneu use en dents de scie (cupping), et l&apos;adhérence s&apos;effondre. Le même pneu use finit par désaligner la géométrie, qui ruine la crémaillère.",
    },
    {
      q: "Quand faut-il remplacer les amortisseurs par paire ?",
      a: "Toujours par essieu. Remplacer un seul cote créé un déséquilibre d&apos;amortissement qui penche le véhicule au freinage. Le budget réel d&apos;un amortisseur passe donc de 180 euros unitaire à 350-450 euros l&apos;essieu.",
    },
    {
      q: "Combien de kilomètres dure un amortisseur moderne ?",
      a: "Entre 80 000 et 150 000 km selon le type de route et le poids du véhicule. Un break familial charge use ses amortisseurs arrière bien plus vite qu&apos;une berline en solo. Un scan annuel suffit à détecter le début de fatigue.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="fr"
        title="Bruit de suspension : comment l&apos;IA identifie l&apos;amortisseur fatigue"
        date="2026-04-12"
        author="AutoDiag EU"
        readingTime={10}
        category="Diagnostic"
      >
        <p>
          L&apos;amortisseur est l&apos;un des éléments les plus trompeurs
          de votre voiture. Il s&apos;use tellement progressivement que
          vous n&apos;en sentez rien. Un jour vous roulez sur une voiture
          qui tient la route comme un rail, un an plus tard sur une pièce
          qui rebondit comme un matelas — et vous jureriez que rien
          n&apos;a change. Le Scan Sonore, lui, voit la bascule des le
          premier scan compare au précédent.
        </p>

        <h2>Pourquoi l&apos;oreille ne suffit pas</h2>
        <p>
          Un amortisseur sain écrasé une bosse en un seul mouvement. Un
          amortisseur à 60% d&apos;usure laisse passer un rebond résiduel
          d&apos;une amplitude de quelques millimetres — imperceptible à
          l&apos;oreille, mais qui se traduit par une perte d&apos;appui
          mesurable sur route mouillée. L&apos;analyse spectrale de
          l&apos;audio habitacle capture ce rebond résiduel comme une
          signature caractéristique autour de 8-15 Hz combinée à un
          transitoire à 200-400 Hz (la butée qui rebondit dans son
          logement).
        </p>

        <h2>Les trois familles de bruit de suspension</h2>
        <p>
          Première famille : le claquement sec sur bosse. Silentbloc
          fatigue, biellette de barre stabilisatrice avec jeu, ou coupelle
          d&apos;amortisseur flambée. Signature : impulsion courte, large
          bande, pas de queue.
        </p>
        <p>
          Deuxième famille : le &quot;floc&quot; de rebond. Amortisseur
          qui perd son huile, ou soupape interne usée. Signature :
          impulsion suivie d&apos;une résonance basse fréquence qui dure
          150 à 300 millisecondes. C&apos;est exactement ce que le SVM
          détecte le mieux.
        </p>
        <p>
          Troisième famille : le grincement en virage. Coupelle
          supérieure d&apos;amortisseur dont le roulement est grippé, ou
          ressort qui frotte sa spire supérieure contre sa coupelle.
          Signature : bruit continu module par l&apos;angle de braquage.
        </p>

        <h2>Le protocole de scan en roulant</h2>
        <p>
          Pour un diagnostic fiable, trouvez une route avec quelques
          raccords de chaussée ou dos-d&apos;anes, roulez entre 30 et 60
          km/h, et enregistrez trente secondes. L&apos;IA analyse chaque
          fenêtre audio indépendamment, ce qui lui permet de localiser
          les bruits par rapport aux impacts. Un claquement qui arrive
          systématiquement après un cahot est suspect.
        </p>

        <h2>L&apos;effet cascade pneu-géométrie-crémaillère</h2>
        <p>
          Voici la séquence que je vois le plus souvent en atelier. Un
          amortisseur fatigue depuis dix-huit mois. Le conducteur ne s&apos;en
          rend pas compte. Les pneus commencent à marquer un cupping
          irrégulier. Au bout d&apos;un an de plus, l&apos;un des pneus
          avant est à changer alors qu&apos;il a 20 000 km de moins que
          prévu — premier surcoût : 180 euros. La géométrie est alors
          fausse à cause de l&apos;angle de carrossage dynamique modifié
          par le rebond. La crémaillère prend du jeu en six mois : 800
          euros supplémentaires. Total final : 1 380 euros au lieu des
          350 euros d&apos;amortisseurs d&apos;origine. Le Scan Sonore
          coupe cette cascade à la racine en détectant le début
          d&apos;usure.
        </p>

        <h2>SVM 7 classes et 75.05% : ce que ça veut dire concrètement</h2>
        <p>
          Notre modèle habitacle sépare sept catégories : frein,
          suspension, roulement, direction, climatisation, pneu, et
          silence de référence. Sur un jeu de test indépendant, il
          atteint 75.05% de précision. C&apos;est moins que les 91.3% du
          scan moteur, et ce n&apos;est pas un hasard : les bruits
          d&apos;habitacle sont plus varies, plus brefs, plus melanges
          avec la circulation extérieure. Mais 75% reste largement au-
          dessus de l&apos;oreille humaine en conditions réelles, surtout
          quand le conducteur s&apos;est habitué aux sons de son propre
          véhicule.
        </p>

        <h2>Quand le scan sauve vraiment</h2>
        <p>
          Le cas le plus fréquent : un conducteur qui fait scanner sa
          voiture deux semaines avant le CT et qui découvre un score
          &quot;suspension&quot; à 62%. Il fait contrôler, l&apos;amortisseur
          avant gauche fuit. Réparation 350 euros, CT passe sans souci.
          S&apos;il était arrive le jour du CT, refus immédiat (défaut
          critique en France depuis 2019), plus une contre-visite à
          payer, plus le risque que le pneu soit aussi à changer.
        </p>

        <h2>Pour aller plus loin</h2>
        <p>
          Continuez la lecture avec l&apos;article sur l&apos;{" "}
          <Link href="/blog/usure-invisible-composant-fatigue-endommage-autre">
            usure invisible et l&apos;effet cascade
          </Link>
          {" "}et le{" "}
          <Link href="/blog/bruit-roulement-roue-detecter-usure-avant-ct">
            roulement de roue avant le contrôle technique
          </Link>
          . Pour les codes OBD2 qui peuvent apparaitre en parallele d&apos;une
          suspension morte, voyez notre page{" "}
          <Link href="/codes/p0325">P0325</Link>{" "}
          : un capteur de cliquetis peut etre perturbe par des vibrations
          de suspension trop importantes.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
