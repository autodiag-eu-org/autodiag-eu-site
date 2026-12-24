import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleControlePreventifSon() {
  const faq: FaqItem[] = [
    {
      q: "A quel moment dois-je scanner avant le contrôle technique ?",
      a: "Idéalement deux semaines avant la date du CT. Ça vous laisse le temps d&apos;aller chez le garagiste, commander une pièce si besoin, et refaire le scan pour vérifier la réparation. Plus tard, vous êtes pris par le temps et force d&apos;accepter un devis en urgence.",
    },
    {
      q: "Quels pays ce protocole couvre-t-il ?",
      a: "France (CT), Royaume-Uni (MOT), Allemagne (TUV), Espagne (ITV), Portugal (IPO), Suisse (MFK). Les points de contrôle varient mais les pièces mécaniques fondamentales sont identiques et le scan sonore fonctionne partout.",
    },
    {
      q: "Combien coûte une contre-visite en moyenne ?",
      a: "Entre 35 et 90 euros selon le pays et le centre. A cela s&apos;ajoutent les 150 a 400 euros de réparation d&apos;urgence (tarifs plus eleves quand on a 48h pour repasser). Un scan préventif a zéro euro évite cette double dose.",
    },
    {
      q: "Le scan détecte-t-il les points de refus électriques ?",
      a: "Indirectement. Un éclairage défaillant n&apos;a pas de signature audio, mais une pompe d&apos;assistance de freinage en fin de vie ou un moteur de ventilateur qui force si. C&apos;est complémentaire à un contrôle visuel rapide.",
    },
    {
      q: "Que faire si le scan détecte un problème au dernier moment ?",
      a: "Appelez un mécanicien de confiance en urgence avec les résultats du scan. Il peut prioriser votre véhicule s&apos;il sait exactement quelle pièce regarder. Sans scan, il commence par un diagnostic à l&apos;aveugle qui prend du temps et coûte plus cher.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="fr"
        title="Contrôle préventif sonore : éviter la facture en cascade avant le CT"
        date="2026-04-12"
        author="AutoDiag EU"
        readingTime={10}
        category="Prevention"
      >
        <p>
          Le contrôle technique est souvent vécu comme une loterie. On
          arrive au centre, on croise les doigts, on espère passer. Si
          ça refuse, on subit la double peine : la contre-visite à
          payer et une réparation d&apos;urgence souvent plus chère que
          si on avait eu le temps de comparer. Pourtant, avec un scan
          sonore bien fait deux semaines avant, la quasi-totalité des
          mauvaises surprises disparaissent. Voici la méthode complete.
        </p>

        <h2>Pourquoi deux semaines avant ?</h2>
        <p>
          Deux semaines, c&apos;est le délai optimal pour trois raisons.
          Premièrement, c&apos;est assez tôt pour vous laisser
          démarcher deux ou trois garagistes et comparer les devis sans
          urgence. Deuxièmement, c&apos;est assez tard pour que le
          scan soit représentatif de l&apos;état au jour du CT
          (inutile de scanner trois mois avant, de l&apos;usure peut
          apparaître entre-temps). Troisièmement, ça laisse le temps de
          commander une pièce en référence constructeur ou en aftermarket
          qualité, plutôt que d&apos;accepter la première disponible.
        </p>

        <h2>La checklist sonore avant CT</h2>
        <p>
          Voici les cinq enregistrements que je recommande, tous en
          conditions réelles car les bruits de fatigue ne sortent pas au
          ralenti.
        </p>
        <p>
          Premier scan : trente secondes en roulant à 80 km/h sur route
          plate. Objectif : détecter roulements, pneus en dents de scie,
          sifflements aérodynamiques. Deuxième scan : trente secondes
          sur une route bosselée entre 40 et 60 km/h. Objectif :
          suspensions, silentblocs, biellettes. Troisième scan : dix
          secondes de manoeuvres en parking avec volant a fond.
          Objectif : cardans, rotules de direction, pompe hydraulique
          d&apos;assistance. Quatrième scan : trois freinages doux
          successifs entre 60 et 30 km/h. Objectif : plaquettes,
          disques, étriers qui collent. Cinquième scan : montée en
          régime moteur de 1000 à 4000 tr/min à l&apos;arrêt. Objectif :
          partie moteur, courroies, distribution, turbo.
        </p>

        <h2>Lire les résultats intelligemment</h2>
        <p>
          Le SVM habitacle donne un pourcentage de confiance pour
          chacune des 7 classes. Voici comment interpréter concrètement.
          Sous 30%, ignorer : c&apos;est du bruit de fond. Entre 30 et
          55%, surveiller : refaire un scan une semaine plus tard pour
          voir si ça monte. Entre 55 et 75%, vérifier : demander au
          mécanicien de regarder ce point spécifique. Au-delà de 75%,
          agir maintenant : la pièce est probablement déjà en défaut
          significatif. Cette grillé est calibrée pour minimiser les
          faux positifs et maximiser la détection précoce sans créer
          d&apos;anxiété inutile.
        </p>

        <h2>Le calcul économique du scan préventif</h2>
        <p>
          Faisons les comptes. Un scan préventif coûte zéro euro avec
          l&apos;app AutoDiag EU. Une contre-visite en France coûte 45
          euros. Une réparation d&apos;urgence est facturée en moyenne
          20 à 30% plus cher qu&apos;une réparation planifiée. Si vous
          évitez une contre-visite et faites votre réparation
          tranquillement, vous économisez environ 100 à 150 euros par
          cycle CT. Sur la durée de vie d&apos;une voiture (dix CT en
          moyenne), c&apos;est 1 000 à 1 500 euros non depenses. Juste
          en prévention.
        </p>

        <h2>Les pays et leurs spécificités</h2>
        <p>
          En France, le CT vérifié 133 points dont suspension, freinage,
          direction, émissions. En Allemagne, le TUV est plus stricte
          sur la corrosion et le châssis. Au Royaume-Uni, le MOT est
          particulièrement attentif aux émissions et à l&apos;éclairage.
          En Espagne et au Portugal, l&apos;ITV et l&apos;IPO suivent
          les normes européennes avec un focus sur les émissions. Le
          scan sonore est utile dans les cinq cas car les pièces
          mécaniques sont universelles. Seule l&apos;ampleur des points
          électriques et d&apos;émissions complémentaires varie.
        </p>

        <h2>Le cas concret d&apos;un scan qui a sauve un CT</h2>
        <p>
          Laissez-moi vous raconter un exemple typique. Un utilisateur
          bêta passe son scan dix jours avant le CT. Classe
          &quot;direction&quot; à 68%. Il consulte son mécanicien
          habituel, qui confirme qu&apos;une rotule de direction a du
          jeu. Réparation : 130 euros, pièce commandée et installée le
          lendemain. Le jour du CT, tout passe, zéro point. Sans le
          scan, deux scénarios possibles : soit le CT détecte la rotule
          et il repart en urgence pour réparer dans la semaine
          (facture 180 euros + contre-visite 45 euros), soit le CT ne
          la détecte pas et la rotule casse trois mois plus tard en
          rond-point (accident évite de justesse, franchise et
          réparation complete du train avant, 1 500 euros et plus).
          Trente euros d&apos;installation d&apos;app, cinquante euros
          économises au meilleur cas, mille euros evites au pire.
        </p>

        <h2>Pour aller plus loin</h2>
        <p>
          Cette strategie de prevention est detaillee aussi dans notre
          article{" "}
          <Link href="/blog/usure-invisible-composant-fatigue-endommage-autre">
            sur l&apos;usure invisible et l&apos;effet cascade
          </Link>
          . Pour le detail des bruits cibles, voyez les{" "}
          <Link href="/blog/7-bruits-habitacle-jamais-ignorer">
            7 bruits à ne jamais ignorer
          </Link>
          . Pour une approche moteur complementaire, lisez{" "}
          <Link href="/blog/preparer-controle-technique-2026">
            préparer son contrôle technique 2026
          </Link>
          . Et si un code{" "}
          <Link href="/codes/p0300">P0300</Link>{" "}
          apparait pendant votre preparation, traitez-le en priorite :
          les ratees d&apos;allumage sont un motif de refus immediat
          dans la plupart des pays europeens.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
