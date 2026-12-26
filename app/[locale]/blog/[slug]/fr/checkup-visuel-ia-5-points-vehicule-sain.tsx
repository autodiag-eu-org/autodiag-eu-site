import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleCheckup5Points() {
  const faq: FaqItem[] = [
    {
      q: "Combien de temps prend le contrôle visuel en cinq points ?",
      a: "Cinq minutes si vous suivez le protocole, dix si vous débutez. L&apos;application vous guide point par point, elle reconnaît chaque prise de vue et vous confirme quand le cliché est exploitable. C&apos;est moins de temps qu&apos;il n&apos;en faut pour faire un plein.",
    },
    {
      q: "À quelle fréquence dois-je faire ce contrôle ?",
      a: "Une fois par mois pour un usage quotidien. Tous les quinze jours si vous roulez beaucoup ou si votre véhicule a plus de douze ans. Avant un grand trajet, c&apos;est la routine la plus rentable que vous puissiez faire — cinq minutes pour détecter un problème qui vous aurait coûté votre voyage.",
    },
    {
      q: "Ai-je besoin de matériel particulier ?",
      a: "Juste un téléphone et une lampe pour les zones sombres (la lampe du téléphone suffit). Un carton blanc A4 est utile pour le point fuites, mais pas obligatoire. Aucun outil mécanique, aucun démontage.",
    },
    {
      q: "Que fait l&apos;application avec mes photos ?",
      a: "Elles sont analysées sur le serveur, le résultat est renvoyé sous forme de diagnostic, puis les images sont effacées sous 48 heures sauf si vous autorisez leur conservation pour améliorer le modèle. Vous gardez uniquement le rapport, pas les photos.",
    },
    {
      q: "Le contrôle détecte-t-il tout ?",
      a: "Il détecte ce qui est visible de l&apos;extérieur. Pour les pannes électroniques ou les problèmes internes au moteur, il faut coupler avec un scan OBD2 ou un scan sonore. Les trois technologies se complètent et couvrent ensemble plus de 90% des pannes courantes.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="fr"
        title="Contrôle visuel IA en cinq points : garder votre véhicule en bonne santé"
        date="2026-04-13"
        author="AutoDiag EU"
        readingTime={8}
        category="Prévention"
      >
        <p>
          La meilleure panne est celle qu&apos;on attrape avant qu&apos;elle
          ne devienne une panne. Ce n&apos;est pas un slogan, c&apos;est une
          vérité économique : une réparation anticipée coûte en moyenne
          quatre fois moins qu&apos;une réparation d&apos;urgence. Le
          problème, c&apos;est que la plupart des gens ne savent pas quoi
          regarder, ni quand. Le contrôle visuel en cinq points est la
          routine que nous avons conçue pour répondre exactement à ça :
          cinq minutes, cinq zones, un téléphone, et la Vision IA qui fait
          le travail d&apos;expert.
        </p>

        <h2>Point 1 : le sol sous la voiture</h2>
        <p>
          Garez la voiture sur un sol clair et sec, attendez au moins deux
          heures. Accroupissez-vous à un mètre de distance et prenez une
          photo de la zone située sous le bloc moteur. Puis une deuxième
          sous la boîte de vitesses. L&apos;IA cherche trois choses : une
          tache de liquide visible, une différence avec les clichés
          précédents, une couleur inhabituelle. Si rien n&apos;apparaît,
          vous passez au point 2 en dix secondes. Si quelque chose apparaît,
          vous avez le détail complet : liquide probable, gravité, action
          recommandée. Cette étape est traitée en profondeur dans
          l&apos;article{" "}
          <Link href="/blog/vision-ia-detecter-fuites-sous-voiture-telephone">
            détection de fuites avec Vision IA
          </Link>
          .
        </p>

        <h2>Point 2 : les pneus</h2>
        <p>
          Une photo par pneu, perpendiculaire à la bande de roulement. Le
          modèle mesure la profondeur résiduelle dans les sillons, détecte
          les motifs d&apos;usure anormale (centre, épaules, bords,
          cupping), compare avec l&apos;historique et vous alerte si un
          pneu dévie des autres. Cette étape est celle qui paie le plus
          vite : un pneu mal gonflé décelé en avance vous évite deux cents
          euros de changement prématuré. Pour la méthode détaillée, voyez
          l&apos;article dédié à l&apos;{" "}
          <Link href="/blog/usure-prematuree-pneus-ia-voit-ce-que-vous-ne-remarquez-pas">
            usure prématurée des pneus
          </Link>
          .
        </p>

        <h2>Point 3 : les plaquettes à travers les rayons</h2>
        <p>
          Tournez le volant à fond pour exposer la plaquette avant droite,
          passez le téléphone entre les rayons, allumez la lampe, prenez la
          photo. Puis pareil à gauche. La Vision IA mesure l&apos;épaisseur
          résiduelle de la garniture, détecte les traces de rainurage sur
          le disque (aspect strié), les débuts de vitrification et les
          marques de chauffe (teinte bleutée qui trahit une surchauffe).
          Une plaquette à moins de 3 mm déclenche une alerte rouge : vous
          avez environ 2000 km d&apos;autonomie restante. Une plaquette à 6
          mm est verte. Cette mesure précise épargne les surprises pendant
          un long trajet. Pour les détails, consultez{" "}
          <Link href="/blog/usure-plaquettes-disques-vision-ia-detecte">
            usure des plaquettes et disques détectée par Vision IA
          </Link>
          .
        </p>

        <h2>Point 4 : sous le capot</h2>
        <p>
          Ouvrez le capot. Prenez quatre photos : le bouchon d&apos;huile
          avec la jauge sortie pour vérifier le niveau, le vase
          d&apos;expansion du liquide de refroidissement, le réservoir de
          liquide de frein, et une vue générale des courroies visibles.
          L&apos;IA mesure les niveaux via la position du liquide dans les
          réservoirs translucides, détecte les craquelures naissantes sur
          les courroies d'accessoires, repère une trace de suintement sur
          une durite. Si votre liquide de refroidissement est passé de vert
          franc à brun rouille, c&apos;est la signature d&apos;une
          contamination à surveiller. Si votre huile est opaque sur la
          jauge, vidange en retard. Quatre photos, quatre vérifications.
        </p>

        <h2>Point 5 : l&apos;éclairage extérieur</h2>
        <p>
          Demandez à quelqu&apos;un d&apos;allumer successivement les feux
          de croisement, les feux de route, les clignotants et les feux
          stop. Pour les feux stop, un pied sur la pédale suffit si vous
          êtes seul. Prenez une photo de face, une photo de trois quarts,
          une photo de l&apos;arrière. L&apos;IA compte les sources lumineuses
          actives, détecte une ampoule grillée, signale une asymétrie de
          puissance (un phare plus jaune que l&apos;autre = ampoule en fin
          de vie). Une ampoule grillée est un motif de refus au CT, et
          c&apos;est la chose la plus facile à réparer avant le jour J.
        </p>

        <h2>Le rapport synthétique</h2>
        <p>
          À la fin des cinq points, l&apos;application génère un rapport
          unique avec un code couleur : vert si tout est bon, orange si un
          point demande surveillance, rouge si un point exige une action.
          Ce rapport s&apos;archive dans l&apos;historique de votre
          véhicule. Mois après mois, vous voyez les courbes : profondeur
          pneu qui descend, épaisseur plaquette qui diminue, niveaux qui
          oscillent. Le jour où une courbe bascule dans l&apos;anormal,
          vous êtes prévenu avant même de percevoir quoi que ce soit.
        </p>

        <h2>La combinaison qui couvre 90% des cas</h2>
        <p>
          Le contrôle visuel n&apos;est pas un outil isolé. Il fait partie
          d&apos;une triade : Vision IA pour l&apos;extérieur, scan sonore
          pour les bruits (voir{" "}
          
          les 11 pannes détectables à l&apos;oreille
          
          ), scan OBD2 pour l&apos;électronique (voir{" "}
          <Link href="/codes/p0171">
            code P0171 et les codes de mélange pauvre
          </Link>
          ). Les trois ensemble couvrent plus de 90% des pannes courantes
          des véhicules européens, dans leur phase précoce, là où la
          réparation reste abordable. Cinq minutes par mois sur le visuel,
          trois minutes sur le sonore, deux minutes sur l&apos;électronique.
          Dix minutes mensuelles qui épargnent en moyenne 800 euros par an
          selon nos estimations.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
