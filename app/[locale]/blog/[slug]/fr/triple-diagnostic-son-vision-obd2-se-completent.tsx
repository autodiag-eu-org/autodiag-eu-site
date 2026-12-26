import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleTripleDiagnostic() {
  const faq: FaqItem[] = [
    {
      q: "Pourquoi combiner trois technologies au lieu d&apos;une seule ?",
      a: "Parce qu&apos;aucune technologie prise isolement ne couvre l&apos;ensemble des pannes. L&apos;OBD2 lit les codes défaut stockés par le calculateur, le scan sonore entend les usures mécaniques que l&apos;ECU ignore, et la vision IA détecte les anomalies visibles (fuites, rouille, pneus). Ensemble, les trois couches se recoupent et produisent un diagnostic dont la confiance atteint souvent plus de 90%.",
    },
    {
      q: "Quelle est la panne typique qu&apos;une seule technologie rate ?",
      a: "Un roulement de vilebrequin qui commence à fatiguer : l&apos;OBD2 ne voit rien car aucun code n&apos;est déclenché, la vision IA ne peut pas y accéder car c&apos;est dans le carter, mais le scan sonore détecte la signature acoustique des 5% d&apos;usure anormale. À l&apos;inverse, une fuite de liquide de frein sur le maître cylindre ne s&apos;entend pas mais se voit immédiatement.",
    },
    {
      q: "Ai-je besoin d&apos;un dongle OBD2 obligatoirement ?",
      a: "Non, vous pouvez commencer avec uniquement le scan sonore et la vision IA. Le dongle ELM327 ajoute une troisième couche qui boost la confiance quand un code défaut est présent, mais l&apos;application fonctionne parfaitement sans. Pour un diagnostic complet sur une voiture qui roule encore, les trois sources restent complémentaires.",
    },
    {
      q: "Comment l&apos;application fusionne les trois sources ?",
      a: "La couche 5 du pipeline, appelée fusion capteurs, applique des règles expertes : si un code P0300 arrive en même temps qu&apos;une signature sonore de misfire a plus de 75% de confiance, le verdict passe de surveiller à certain. Si une fuite visuelle verte est détectée et que la température moteur OBD2 monte, l&apos;alerte liquide de refroidissement devient prioritaire.",
    },
    {
      q: "Ce triple diagnostic fonctionne-t-il sur toutes les marques ?",
      a: "Oui pour la partie sonore et vision, qui ne dépendent que du téléphone. Pour l&apos;OBD2, la compatibilité dépend du protocole : plus de 677 véhicules européens sont supportés, avec des couches de fallback pour les protocoles anciens KWP2000 et ISO 9141-2.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="fr"
        title="Triple diagnostic : comment le son, la vision et l&apos;OBD2 se complètent"
        date="2026-04-14"
        author="AutoDiag EU"
        readingTime={10}
        category="Technologie"
      >
        <p>
          Il y a trois façons de faire parler une voiture : lui poser des
          questions, l&apos;écouter, et la regarder. AutoDiag EU est le seul
          outil grand public qui combine ces trois approches dans une même
          application. Chacune a ses forces, chacune a ses angles morts, et
          c&apos;est précisément en les croisant que l&apos;on obtient un
          diagnostic digne d&apos;un atelier spécialisé — sans la facture de
          l&apos;atelier spécialisé.
        </p>

        <h2>Couche 1 : l&apos;OBD2, la voix du calculateur</h2>
        <p>
          Le calculateur moteur parle une langue normalisée depuis 2001 en
          Europe. Via un petit dongle ELM327 BLE branche sous le volant,
          n&apos;importe quel téléphone peut lire les codes défauts stockés,
          les valeurs PID en temps réel (régime, température, lambda, avance à
          l&apos;allumage) et déclencher des tests spécifiques. C&apos;est
          rapide, c&apos;est chirurgical, et un code comme{" "}
          <Link href="/codes/p0420">P0420</Link> vous dit tout de suite que
          le catalyseur est en bout de course.
        </p>
        <p>
          Mais l&apos;OBD2 à un défaut majeur : il ne voit que ce que le
          calculateur sait voir. Un roulement de roue use, une courroie qui
          commence à glisser, un amortisseur qui fuit, rien de tout cela ne
          déclenche de code. Les capteurs du moteur sont concentrés autour de
          la combustion et de la dépollution. Tout le reste est invisible pour
          lui.
        </p>

        <h2>Couche 2 : le scan sonore, l&apos;oreille qui ne fatigue pas</h2>
        <p>
          Notre SVM à noyau RBF, entraîné sur 3963 enregistrements, reconnaît
          onze classes de pannes uniquement à partir d&apos;un échantillon
          audio de quelques secondes. Il distingue un claquement de bielle
          d&apos;un jeu de culbuteur, un sifflement turbo sain d&apos;un
          sifflement qui annonce la casse des paliers, un souffle de fuite
          d&apos;échappement d&apos;une fuite d&apos;air d&apos;admission.
          Votre oreille ne sait pas faire ces distinctions. L&apos;oreille
          humaine saturé autour de 15 kHz, l&apos;IA travaille sur 56
          caractéristiques spectrales et temporelles jusqu&apos;à 22 kHz.
        </p>
        <p>
          Le scan sonore comble l&apos;angle mort de l&apos;OBD2 : il entend
          l&apos;usure mécanique avant que le calculateur ne déclenche le
          moindre code. Pour le détail de la méthode SVM, voir{" "}
          <Link href="/blog/comment-fonctionne-svm-technologie-scan-sonore">
            comment fonctionne notre technologie SVM
          </Link>
          .
        </p>

        <h2>Couche 3 : la vision IA, l&apos;œil qui ne se lasse pas</h2>
        <p>
          Une photo du sol sous la voiture peut contenir plus
          d&apos;informations qu&apos;un scan complet. La couleur du liquide
          trahit la nature de la fuite, la taille de la tache indique la
          vitesse de la perte, la position sous le véhicule pointe le
          composant fautif. La Vision IA fait tout ça en deux secondes, puis
          passe aux pneus, aux plaquettes vues à travers les rayons de jante,
          à la corrosion naissante sous le passage de roue. Elle voit ce que
          l&apos;OBD2 ne saura jamais et ce que le scan sonore ne peut pas
          entendre.
        </p>

        <h2>Quand les trois couches convergent</h2>
        <p>
          Prenons un cas réel. Un Peugeot 308 1.6 HDi monte en code P0299 —
          survitesse turbo basse. À lui seul, ce code a cinq causes possibles,
          du durite d&apos;admission percée à la pompe haute pression fatiguée.
          Le scan sonore, lancé dans la foulée, affiche 82% de confiance sur
          un sifflement turbo anormal. La Vision IA, sur une photo du moteur,
          détecte une trace d&apos;huile sur la durite d&apos;admission côté
          turbo. Verdict consolidé : durite percée en aval du turbo. Temps de
          diagnostic total : moins de cinq minutes. Temps d&apos;atelier
          traditionnel pour le même verdict : entre une heure et deux heures,
          facturées.
        </p>

        <h2>La triangulation, clé de la confiance</h2>
        <p>
          Un diagnostic isolé peut toujours se tromper. Un diagnostic qui
          recoupe trois sources indépendantes est presque impossible à
          contester. C&apos;est le principe des systèmes critiques en
          aéronautique — trois capteurs, majorité gagnante. Nous appliquons la
          même logique à la voiture. Quand le SVM, le lecteur OBD2 et la
          Vision IA sont d&apos;accord, vous pouvez aller voir le garage avec
          un rapport qui limite la marge d&apos;erreur.
        </p>

        <h2>Une philosophie plutôt qu&apos;un gadget</h2>
        <p>
          Cette triple approche n&apos;est pas un argument marketing, c&apos;est
          une nécessité technique. Trop d&apos;applications se contentent de
          lire des codes OBD2 et de les traduire — c&apos;est utile mais
          incomplet. Trop d&apos;autres proposent des quiz audio sans vraie
          intelligence derrière. Nous avons construit les trois couches en
          parallèle parce que c&apos;est la seule façon honnête de prétendre
          diagnostiquer une voiture avec un téléphone. Pour aller plus loin,
          voir{" "}
          <Link href="/blog/11-pannes-detectables-analyse-sonore-moteur">
            les 11 pannes détectables par analyse sonore
          </Link>{" "}
          et{" "}
          <Link href="/blog/checkup-visuel-ia-5-points-vehicule-sain">
            le contrôle visuel IA en 5 points
          </Link>
          .
        </p>
      </ArticleLayoutV2>
    </>
  );
}
