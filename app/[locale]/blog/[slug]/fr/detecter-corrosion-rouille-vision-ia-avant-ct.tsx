import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleCorrosionVisionIA() {
  const faq: FaqItem[] = [
    {
      q: "Quelle différence entre rouille de surface et rouille structurelle ?",
      a: "La rouille de surface est une oxydation brune qui se limite à la couche superficielle du métal : elle part au brossage et se répare avec un traitement antirouille. La rouille structurelle attaque l&apos;épaisseur de la tôle, provoque des perforations, fragilisé la pièce et devient un motif de refus au contrôle technique. La Vision IA classe les clichés en quatre niveaux pour que vous sachiez si vous avez six mois devant vous ou zéro.",
    },
    {
      q: "Quelles zones faut-il photographier en priorité ?",
      a: "Le triangle rouille d&apos;une voiture européenne : bas de caisse, passages de roue arrière, soubassement de plancher, traverse arrière, silentblocs de train, et tous les points de fixation de la suspension. Ajoutez les lignes de frein métalliques qui longent le châssis : un point de corrosion dessus vaut refus immédiat.",
    },
    {
      q: "Mon véhicule de 15 ans va-t-il forcement refuser le CT ?",
      a: "Non, beaucoup de vehicules de 15 à 20 ans passent sans souci si la corrosion est surveillée. Le problème arrive quand elle a été ignorée. Un contrôle Vision IA tous les six mois détecte la propagation tôt et permet un traitement à 80 ou 150 euros au lieu d&apos;une réparation de caisse à 600 ou 1200 euros.",
    },
    {
      q: "La peinture qui bulle est-elle toujours signe de rouille active ?",
      a: "Dans 95% des cas, oui. Une bulle de peinture signifie qu&apos;en dessous, un point de rouille gonfle et soulève la couche. La Vision IA détecte ces bulles même très petites, parfois invisibles à l&apos;oeil nu, en analysant les variations de teinte et de reflet sur la surface peinte.",
    },
    {
      q: "Puis-je traiter moi-même la corrosion détectée ?",
      a: "Pour une rouille de niveau 1 (superficielle), oui : brossage, convertisseur de rouille, peinture antirouille, 40 euros de fournitures. Pour les niveaux 2 et plus, ou si la zone est structurelle (longeron, point de suspension), la réparation doit être faite par un carrossier compétent.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="fr"
        title="Détecter la corrosion avec la Vision IA avant le contrôle technique"
        date="2026-04-13"
        author="AutoDiag EU"
        readingTime={9}
        category="Prevention"
      >
        <p>
          La rouille est le tueur silencieux des vehicules européens. En
          France, en Allemagne, en Belgique ou en Suisse, l&apos;hiver et le
          sel de déneigement travaillent vos soubassements pendant que vous
          roulez. Un point de rouille de la taille d&apos;une pièce de deux
          euros peut devenir, en dix-huit mois d&apos;inaction, une
          perforation qui fait refuser votre véhicule au contrôle technique.
          La Vision IA d&apos;AutoDiag EU identifie ces débuts de corrosion
          bien avant qu&apos;ils deviennent irréversibles.
        </p>

        <h2>Pourquoi détecter tôt change tout</h2>
        <p>
          Le mécanisme de la rouille est exponentiel. Un premier point
          d&apos;oxydation créé une micro-porosité qui retient l&apos;humidité,
          qui étend la corrosion, qui élargit la porosité. En six mois,
          vous doublez la surface touchée. En dix-huit mois, vous passez de
          la rouille de surface (traitable à 80 euros de produits) à la
          rouille structurelle (soudure et découpé, 400 à 1500 euros). Le
          jour ou vous le voyez à l&apos;oeil nu en fermant le coffre, il
          est déjà tard. La Vision IA voit les tout premiers points, quand
          ils mesurent encore quelques millimetres.
        </p>

        <h2>Le triangle rouille</h2>
        <p>
          Toutes les voitures ne rouillent pas aux mêmes endroits. Mais
          neuf vehicules sur dix ont les mêmes zones sensibles. Les bas de
          caisse, d&apos;abord, ou le sel projeté par les roues stagne.
          Les passages de roue arrière, ou l&apos;humidité reste piégée
          derrière les garnitures plastiques. Les soubassements entre les
          traverses, ou la condensation ne sèche jamais. Les points de
          fixation des trains roulants, qui combinent vibrations et
          humidité. Les lignes de frein métalliques, enfin, qui sont le
          cauchemar du CT : un point de corrosion profonde sur une ligne de
          frein vaut refus immédiat et interdiction de circuler.
        </p>

        <h2>Quatre niveaux, quatre décisions</h2>
        <p>
          Le modèle Vision IA classe chaque cliché en quatre niveaux.
          Niveau 1, rouille de surface : tache brune, pas de gonflement,
          traitement possible à la maison pour 40 à 80 euros. Niveau 2,
          rouille active avec gonflement : la peinture bulle, un début de
          décollement apparaît, il faut traiter sous six mois chez un
          carrossier pour 150 à 300 euros. Niveau 3, perforation imminente :
          la tôle est amincie, la pièce perd de sa rigidité, intervention
          sous trois mois obligatoire, 400 à 800 euros. Niveau 4,
          perforation avéré ou structurelle : le contrôle technique refusera,
          intervention immédiate, 600 à 1500 euros selon la zone. A chaque
          niveau, une recommandation claire, pas de zone grise.
        </p>

        <h2>Une histoire de Yaris et de train arrière</h2>
        <p>
          Cas réel : une Toyota Yaris de 2012, 140 000 km, propriétaire très
          soigneux qui lave sa voiture tous les mois. En la photographiant
          sous le train arrière pour un checkup de routine, la Vision IA
          détecte un niveau 2 sur l&apos;un des points de fixation de la
          barre Panhard. L&apos;oeil nu ne voyait rien, juste une tache
          marron au milieu d&apos;un noir sale. Le carrossier confirme,
          traite la zone pour 180 euros. Six mois plus tard, même zone, même
          photo : niveau 1, stabilise. Coût évite : environ 700 euros de
          remplacement de barre si la pièce avait cède en cours de
          roulage. L&apos;investissement est rentabilise des la première
          détection.
        </p>

        <h2>La comparaison avant-après</h2>
        <p>
          La vraie force de la Vision IA n&apos;est pas un cliché isole,
          c&apos;est la série. Vous photographiez les mêmes zones tous les
          six mois, le système compare l&apos;historique et vous alerte
          quand une zone progresse d&apos;un niveau. Cette progression est
          bien plus informative qu&apos;un état instantané : une corrosion
          niveau 1 stable depuis trois ans n&apos;est pas urgente. Une
          corrosion niveau 1 qui est passée a niveau 2 en six mois est une
          alerte. Le temps est une donnée d&apos;entrée dans le diagnostic.
        </p>

        <h2>Ce que le CT regarde vraiment</h2>
        <p>
          Sur un{" "}
          <Link href="/blog/preparer-ct-2026">
            contrôle technique 2026
          </Link>
          , le contrôleur dispose d&apos;une grillé précise. Les défauts
          majeurs lies à la corrosion sont : corrosion perforante sur une
          zone structurelle, corrosion sur une canalisation de frein ou une
          fixation de suspension, perforation d&apos;un longeron ou d&apos;une
          traverse. En anticipant ces points deux mois à l&apos;avance avec
          la Vision IA, vous arrivez au CT avec les traitements faits. Le
          contrôleur constate, coche, vous partez avec la vignette. Pas de
          contre visite, pas de frais supplémentaires.
        </p>

        <h2>L&apos;hygiène du contrôle périodique</h2>
        <p>
          Un controle Vision IA des zones sensibles prend dix minutes tous
          les six mois. Huit cliches : bas de caisse droit, bas de caisse
          gauche, passage de roue arriere droit, passage de roue arriere
          gauche, sous le train avant, sous le train arriere, et deux
          cliches ciblant les lignes de frein visibles. L&apos;application
          vous guide, elle reconnait les angles et vous signale si un
          cliche n&apos;est pas assez net. Dix minutes, deux fois par an.
          En combinant ca avec le{" "}
          <Link href="/blog/checkup-visuel-ia-5-points-vehicule-sain">
            checkup visuel en cinq points
          </Link>{" "}
          et un scan OBD2 mensuel, vous tenez votre vehicule a distance
          totale de la casse imprevue.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
