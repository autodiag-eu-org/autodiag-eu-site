import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePreparerCTDiesel2026() {
  const faq: FaqItem[] = [
    {
      q: "Qu&apos;est-ce qui change au CT diesel en 2026 ?",
      a: "Les seuils d&apos;opacimétrie restent exigeants : la valeur donnée par le constructeur s'applique d'abord. À défaut : 0,7 m-1 pour les Euro 6, 1,5 m-1 pour les diesels mis en circulation depuis juillet 2008, et avant cette date 2,5 m-1 sans turbo ou 3 m-1 avec turbo. Le contrôle visuel du FAP est obligatoire : FAP absent ou découpé = contre-visite automatique. L&apos;AdBlue est vérifié sur les Euro 6, toute défaillance SCR est pénalisée. En 2026, les contrôles renforcés sur les systèmes de dépollution prennent encore plus d&apos;importance.",
    },
    {
      q: "Comment éviter une contre-visite pour opacité ?",
      a: "Effectuez une série de régénérations forcées du FAP deux semaines avant : roulez 30 minutes sur voie rapide à 3000 tr/min minimum, deux fois. Utilisez un additif pour catalyseur si vous faites principalement de la ville. Vérifiez que votre vanne EGR n&apos;est pas bloquée. Contrôlez les fuites d&apos;admission qui faussent le mélange.",
    },
    {
      q: "Combien coûte une réparation de FAP bouché ?",
      a: "Un nettoyage professionnel en station spécialisée coûte entre 200 et 400 euros. Une régénération forcée en atelier est facturée 80 à 150 euros. Un remplacement complet de FAP varie entre 1000 et 2500 euros selon le véhicule. La prévention coûte donc bien moins que l&apos;intervention curative.",
    },
    {
      q: "Que faire si la voiture est refusée pour AdBlue ?",
      a: "Ne roulez jamais longtemps en mode dégradé : le calculateur finit par bloquer le démarrage. Vérifiez d&apos;abord le capteur NOx (remplacement 200 à 450 euros), puis l&apos;injecteur AdBlue (180 à 350 euros). Un code P229F ou P2BAD sur l&apos;OBD2 pointe directement la panne. Ensuite refaites un cycle de dépollution complet avant de repasser le CT.",
    },
    {
      q: "Les voitures diesel anciennes passent-elles encore le CT en 2026 ?",
      a: "Oui, mais avec une tolérance plus faible. Les diesels Euro 3 et Euro 4 font l&apos;objet d&apos;un contrôle visuel FAP plus strict. Les Euro 2 et antérieurs sont gérés avec des seuils spécifiques. Dans les ZFE, l&apos;accès est restreint, mais le CT en lui-même reste accessible tant que le véhicule respecte les seuils d&apos;opacité et de bruit.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="fr"
        title="Préparer le contrôle technique diesel 2026 : guide complet"
        date="2026-04-15"
        author="AutoDiag EU"
        readingTime={10}
        category="Guide pratique"
      >
        <p>
          Le contrôle technique diesel fait peur. Les seuils d&apos;opacité
          sont plus stricts qu&apos;en essence, les systèmes de dépollution
          sont fragiles, et une contre-visite FAP peut coûter jusqu&apos;à
          2500 euros. Pourtant, avec une bonne préparation et quelques
          vérifications ciblées, la grande majorité des refus peuvent être
          évités. Ce guide complet vous explique exactement quoi faire,
          quand le faire, et combien ça coûte si vous devez passer à la
          réparation.
        </p>

        <h2>Les 5 points qui font échouer un CT diesel</h2>
        <p>
          Cinq points reviennent souvent dans les contre-visites diesel : opacimétrie trop élevée, FAP découpé ou absent,
          défaillance AdBlue (SCR), fuite d&apos;échappement, ou capteur de
          pression différentielle bouché. Les quatre premiers sont
          pénalisants, le dernier est souvent détectable avant le CT par
          un simple scan OBD2.
        </p>

        <h2>Opacimétrie : comprendre le test</h2>
        <p>
          Le technicien monte un opacimètre sur la sortie d&apos;échappement
          et effectue trois accélérations libres moteur chaud. L&apos;appareil
          mesure l&apos;absorption lumineuse des fumées. La valeur du constructeur s&apos;applique d&apos;abord. À défaut, la limite est de 0,7 m-1 pour les Euro 6, de 1,5 m-1 pour les diesels mis en circulation depuis juillet 2008, et avant cette date de 2,5 m-1 sans turbo ou 3 m-1 avec turbo. Avec un FAP en bon état, la mesure reste très basse : une valeur proche de la limite mérite une recherche.
        </p>

        <h2>Préparer le FAP avant le CT</h2>
        <p>
          Le FAP se régénère en phase active (passive à plus de 60 km/h) et
          en phase forcée (post-injection, température 600 degrés). Si vous
          roulez majoritairement en ville, le FAP ne se régénère pas
          complètement et finit par se boucher. Deux semaines avant le CT,
          prenez l&apos;autoroute pour deux trajets de 30 minutes minimum à
          un régime supérieur à 2500 tr/min. Cela force plusieurs cycles de
          régénération et nettoie les suies accumulées. Pour aller plus
          loin, voir{" "}
          
            le guide général CT 2026
          
          .
        </p>

        <h2>AdBlue et SCR : le piège des Euro 6</h2>
        <p>
          Les diesels Euro 6 utilisent l&apos;AdBlue pour réduire les NOx via
          un catalyseur SCR. Si le système défaille, le calculateur passe en
          mode dégradé et finit par bloquer le démarrage après un certain
          nombre de redémarrages. Les causes fréquentes : capteur NOx aval
          en fin de vie (200 à 450 euros), injecteur AdBlue encrassé (180 à
          350 euros), cristallisation du réservoir en hiver, ou pompe
          AdBlue fatiguée (350 à 600 euros). Les codes P20EE, P229F ou P2BAD sont typiques. Scannez avant de passer le CT.
        </p>

        <h2>Fuites d&apos;échappement : le silencieux montré du doigt</h2>
        <p>
          Une fuite avant le catalyseur ou avant le FAP fausse les mesures
          et dégrade l&apos;efficacité de dépollution. Le technicien
          inspecte visuellement et teste avec son opacimètre. Les fuites
          fréquentes se trouvent au collecteur (joint fatigué), au flexible
          inox après turbo (fissuration), ou sur le corps du silencieux
          arrière (corrosion). Une petite réparation par soudure coûte 80 à
          150 euros. Un remplacement de ligne arrière complète coûte entre 400 et
          900 euros. Un souffle ou un claquement qui suit le régime trahit souvent une fuite — voir{" "}
          
          le contrôle préventif par le son
          
          .
        </p>

        <h2>Contrôles visuels supplémentaires</h2>
        <p>
          Au-delà de la mécanique pure, le technicien vérifie aussi :
          coulures d&apos;huile sous le moteur, état des durites de
          turbo, absence de voyants allumés (moteur, ABS, airbag,
          AdBlue), fonctionnement des feux, état des pneus, jeux dans
          les rotules et silentblocs. Un pré-contrôle visuel avec notre
          méthode en{" "}
          <Link href="/blog/checkup-visuel-ia-5-points-vehicule-sain">
            cinq points
          </Link>{" "}
          couvre l&apos;essentiel en moins de cinq minutes.
        </p>

        <h2>Deux semaines avant : la checklist complète</h2>
        <p>
          Jour J-14 : deux trajets autoroute longs pour régénérer le FAP.
          Jour J-10 : scan OBD2 complet, correction des codes éventuels.
          Jour J-7 : vérification visuelle des fuites d&apos;échappement
          et des coulures d&apos;huile moteur. Jour J-5 : contrôle des
          pneus, des feux, du liquide lave-glace. Jour J-3 : écoutez le moteur à froid et à chaud pour repérer tout bruit anormal. Jour J : rendez-vous
          pris, voiture chaude en arrivant, réservoir AdBlue au moins à
          moitié.
        </p>

        <h2>ZFE et contrôle technique : deux choses distinctes</h2>
        <p>
          Beaucoup confondent : le CT vérifie la conformité technique
          (émissions mesurées, systèmes présents), la ZFE vérifie la
          vignette Crit&apos;Air (catégorie administrative liée à la date de
          première immatriculation). Vous pouvez passer votre CT avec une
          voiture Crit&apos;Air 4 ou 5, mais vous ne pouvez pas forcément
          rouler dedans en centre-ville. Le CT ne change pas votre
          Crit&apos;Air.
        </p>

        <h2>Si la contre-visite tombe</h2>
        <p>
          Pas de panique. La contre-visite a lieu dans les deux mois et ne
          remesure que les points refusés. Priorité : identifier
          précisément le point bloquant grâce au procès-verbal, corriger
          vite, et repasser. Pour un FAP refusé, envisagez un nettoyage
          professionnel plutôt qu&apos;un remplacement. Pour une fuite
          d&apos;échappement, une soudure ciblée est souvent suffisante.
          Pour un problème AdBlue, scannez d&apos;abord pour identifier
          exactement le composant avant de dépenser. Voir aussi{" "}
          <Link href="/codes/p0300">le code P0300</Link> qui accompagne
          souvent les défauts de combustion diesel.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
