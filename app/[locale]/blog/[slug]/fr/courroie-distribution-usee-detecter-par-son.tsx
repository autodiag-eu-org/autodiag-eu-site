import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleCourroieDistributionSon() {
  const faq: FaqItem[] = [
    {
      q: "À combien de kilomètres faut-il changer la courroie de distribution ?",
      a: "Cela dépend du modèle : entre 60 000 et 180 000 km selon le constructeur, ou 5 à 10 ans selon la durée. Vérifiez le carnet d&apos;entretien de votre véhicule. Certains moteurs récents ont des chaînes au lieu de courroies, qui ont une durée de vie supérieure mais qui peuvent aussi faillir — et qui, elles aussi, ont une signature sonore.",
    },
    {
      q: "Qu&apos;est-ce qu&apos;un moteur à interférences ?",
      a: "Un moteur ou les soupapes et les pistons peuvent se rencontrer si la distribution glisse ou casse. La majorité des moteurs modernes sont à interférences. Sur ces moteurs, une courroie qui saute plie les soupapes et parfois endommagé les pistons, ce qui fait passer la facture de 450 euros (remplacement courroie) à 2000-8000 euros (réfection culasse ou échange moteur).",
    },
    {
      q: "Le scan sonore peut-il vraiment détecter une distribution en fin de vie ?",
      a: "Oui, avec certaines limites. Il détecte particulièrement bien les signes d&apos;usure du tendeur et du galet de renvoi, qui produisent des fréquences caractéristiques avant la casse. Pour la courroie elle-même, les signes sont plus subtils, mais un changement de signature spectrale au-dessus de 70% de confiance justifie une vérification mécanique.",
    },
    {
      q: "Quels sont les bruits d&apos;alerte d&apos;une distribution fatiguée ?",
      a: "Un gémissement léger présent à froid, un cliquetis rapide à moyen régime, un léger sifflement régulier qui varie avec le régime. Ces bruits sont souvent masqués par le reste du moteur, raison pour laquelle l&apos;oreille humaine les rate. Le scan sonore, lui, isole leur signature spectrale spécifique.",
    },
    {
      q: "Quelle est la différence entre un bruit de courroie d&apos;accessoires et un bruit de distribution ?",
      a: "La courroie d&apos;accessoires (alternateur, clim, direction assistée) émet des bruits plus aigus, plus variés, et plus audibles par l&apos;oreille. La courroie de distribution est cachée derrière un carter et émet des sons étouffés, plus graves, qui se mélangent au bruit général du moteur. Le SVM les sépare grâce aux 40 coefficients MFCC.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="fr"
        title="Courroie de distribution usée : la détecter par le son avant la casse"
        date="2026-04-11"
        author="AutoDiag EU"
        readingTime={9}
        category="Prévention"
      >
        <p>
          Si vous deviez ne retenir qu&apos;un seul avantage du scan sonore,
          ce serait celui-la : détecter une courroie de distribution en fin
          de vie avant qu&apos;elle ne saute. Parce que quand une courroie
          saute sur un moteur à interférences — et la plupart des moteurs
          modernes le sont — la facture part de 2000 euros et grimpe très
          vite vers 5000, 6000, voire 8000 euros selon le nombre de soupapes
          touchées et l&apos;état des pistons. À côté de ça, un changement
          préventif coûte entre 400 et 900 euros. Le rapport est de un à
          huit dans le meilleur des cas, de un à vingt dans le pire.
        </p>

        <h2>Pourquoi la distribution lâche sans prévenir (pour les humains)</h2>
        <p>
          La courroie de distribution est cachée derrière un carter en
          plastique, généralement du côté gauche du moteur vue du capot.
          Ce carter étouffé les sons, et le bruit résiduel se mélange au
          reste du moteur : explosions, admission, échappement, ventilateur.
          Pour une oreille humaine, impossible d&apos;isoler le bruit
          spécifique de la distribution. C&apos;est pour ça qu&apos;une
          casse paraîtra toujours &quot;soudaine&quot;. En réalité, elle ne
          l&apos;est pas : les signes étaient là, dans le spectre, depuis
          des semaines.
        </p>

        <h2>La signature spectrale d&apos;une distribution qui fatigue</h2>
        <p>
          Une courroie neuve a une signature propre : peu de bruit propre,
          harmoniques stables, pas de pics parasites. À mesure qu&apos;elle
          s&apos;use, plusieurs choses arrivent. Le tendeur, qui compense
          l&apos;élongation de la courroie, travaille de plus en plus, ce
          qui produit un pic spectral vers 4-6 kHz. Les dents de la courroie
          s&apos;usent aussi, ce qui introduit des harmoniques paires liées
          à la fréquence de passage des dents sur les pignons. Enfin, si
          le galet de renvoi commence à gripper, on voit apparaître un bruit
          cyclique à la fréquence de rotation du galet. Ces trois signaux
          ensemble forment une empreinte que le SVM reconnaît comme &quot;belt
          noise&quot; avec une confiance croissante.
        </p>

        <h2>Les 3 phases de dégradation détectables</h2>
        <p>
          Phase 1 : dérive légère. La confiance &quot;belt noise&quot;
          passe de 5% (normal) à 20-30%. Rien de visible pour
          l&apos;utilisateur, mais l&apos;IA voit un changement spectral.
          C&apos;est le moment idéal pour planifier le changement sans
          stress. Phase 2 : alerte jaune. La confiance atteint 50-70%. Il
          y a un changement net. On recommande vérification par un
          mécanicien dans les deux semaines. Phase 3 : alerte rouge.
          Confiance au-dessus de 80%. Il faut intervenir impérativement, le
          temps se compte en jours.
        </p>

        <h2>Ce que le scan ne peut pas faire</h2>
        <p>
          Soyons clairs : le scan sonore ne remplace pas une inspection
          visuelle de la courroie. Il détecte une dérive, pas l&apos;état
          réel de la courroie à l&apos;œil. Si votre carnet d&apos;entretien
          dit qu&apos;il est temps de changer la distribution, changez-la,
          même si le scan sonore est calme. Le scan est un outil
          complémentaire, pas un substitut. Son intérêt, c&apos;est de vous
          prévenir entre deux révisions officielles, quand vous êtes encore
          loin du kilométrage théorique mais que la courroie a subi un
          stress anormal.
        </p>

        <h2>Les facteurs qui accélèrent l&apos;usure</h2>
        <p>
          Une courroie prévue pour 120 000 km peut rendre l&apos;âme à 60
          000 km dans certains cas. Les accélérateurs d&apos;usure connus :
          fuite de liquide de refroidissement ou d&apos;huile sur la
          courroie (le caoutchouc se desagregue), tendeur d&apos;origine
          faible sur certains modèles, utilisation en ville intensive avec
          beaucoup de démarrages à froid, surchauffe moteur même ponctuelle,
          ou tout simplement un remplacement précédent mal fait avec des
          pièces bon marché. Si votre véhicule a subi un de ces événements,
          un scan mensuel est particulièrement recommandé.
        </p>

        <h2>La fusion OBD2 + sonore</h2>
        <p>
          Certains codes OBD2 alertent indirectement sur la distribution.
          Un code{" "}
          <Link href="/codes/p0011">P0011</Link>{" "}
          (distribution variable d&apos;admission avancée) peut indiquer une
          courroie qui a sauté d'une dent. Un code{" "}
          <Link href="/codes/p0300">P0300</Link>{" "}
          de ratés d&apos;allumage généralisées peut résulter du même
          problème. La couche 5 du pipeline fusionne ces informations :
          quand un de ces codes est présent ET qu&apos;un belt noise est
          détecté au-dessus de 40%, le système élevé la priorité du
          diagnostic. C&apos;est un exemple concret de la valeur de la
          fusion audio + OBD2.
        </p>

        <h2>Le coût d&apos;une détection manquée</h2>
        <p>
          Sur les moteurs à interférences les plus courants en Europe —
          Renault 1.5 dCi, Peugeot 1.6 HDi, VW 1.6 TDI, Fiat 1.3 MultiJet,
          BMW N47 — la casse de distribution coûte régulièrement entre
          2500 et 5000 euros. Sur des moteurs premium ou V6, on peut
          dépasser 8000 euros. À comparer aux 450-900 euros d&apos;un
          remplacement préventif. Même si votre scan sonore ne vous
          prévient qu&apos;une seule fois dans la vie du véhicule, il sera
          largement rentabilisé. Pour aller plus loin, lisez notre article
          sur{" "}
          <Link href="/blog/prevenir-casse-moteur-diagnostic-sonore-preventif">
            le diagnostic sonore préventif
          </Link>{" "}
          et sur la{" "}
          <Link href="/blog/11-pannes-detectables-analyse-sonore-moteur">
            liste complète des 11 pannes détectables
          </Link>
          .
        </p>
      </ArticleLayoutV2>
    </>
  );
}
