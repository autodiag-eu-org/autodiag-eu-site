import { UpcomingNotice } from "../_shared/UpcomingNotice";
import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleVisionFuitesSousVoiture() {
  const faq: FaqItem[] = [
    {
      q: "Comment la Vision IA distingue-t-elle une fuite d&apos;huile d&apos;une fuite de liquide de refroidissement ?",
      a: "Le modèle analyse trois signaux à la fois : la couleur de la tache (brun-noir pour l&apos;huile moteur, vert/orange/rose pour le liquide de refroidissement), la viscosité estimée par la forme de l&apos;auréole, et la position sous le véhicule. Une tache vert fluor devant le moteur = très probablement du liquide de refroidissement. Une tache brun-noir au milieu = huile moteur.",
    },
    {
      q: "À partir de quelle taille de tache dois-je m&apos;inquiéter ?",
      a: "En dessous de 2 centimètres, on parle de suintement : à surveiller, pas urgent. Entre 2 et 10 centimètres, le joint ou la durite fatigue vraiment, prévoyez une intervention sous 15 jours. Au-delà de 10 centimètres ou si la tache réapparaît en quelques heures, ne roulez pas : remorquage conseillé.",
    },
    {
      q: "Puis-je rouler si je vois une goutte par jour sous ma voiture ?",
      a: "Oui, mais vérifiez le niveau concerné tous les trois jours. Une goutte d&apos;huile par jour fait environ 30 ml par mois : vous devez compenser. Si c&apos;est du liquide de frein, arrêtez immédiatement de rouler, le circuit ne tolère aucune perte.",
    },
    {
      q: "Faut-il placer quelque chose sous la voiture pour la détection ?",
      a: "Un simple carton blanc A4 posé au sol avant de garer la voiture toute la nuit suffit. Au matin, vous photographiez le carton : l&apos;IA gère mieux les contrastes sur fond clair et elle mesure la tache avec précision.",
    },
    {
      q: "La Vision IA remplace-t-elle une visite chez le garagiste ?",
      a: "Non, elle vous prévient. Elle vous dit ce qui fuit, où, et avec quelle gravité, puis vous oriente vers la bonne réparation. Le garagiste reste indispensable pour intervenir, mais vous arrivez chez lui avec un dossier clair au lieu d&apos;une facture ouverte.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="fr"
        title="Vision IA : détecter les fuites sous votre voiture avec un téléphone"
        date="2026-04-13"
        author="AutoDiag EU"
        readingTime={9}
        category="Vision IA"
      >
        <UpcomingNotice locale="fr" />
        <p>
          Vous reculez votre voiture le matin et vous apercevez une tache sur
          le béton. Votre premier réflexe est de plisser les yeux et de vous
          demander si elle était là hier. Votre deuxième réflexe, à partir de
          maintenant, devrait être de sortir votre téléphone. La Vision IA
          d&apos;AutoDiag EU identifie en quelques secondes ce qui fuit, où,
          et avec quelle sévérité. Pas besoin d&apos;être mécanicien, pas
          besoin de sentir le liquide ou de tremper un doigt dedans.
        </p>

        <h2>La photo qui vaut un diagnostic</h2>
        <p>
          Le principe est simple : vous prenez une photo de la tache au sol,
          l&apos;application analyse trois dimensions en parallèle. Première
          dimension, la couleur dominante calibrée selon l&apos;éclairage
          ambiant. Deuxième dimension, la texture et la viscosité estimées à
          partir de la forme du bord et de l&apos;auréole diffuse. Troisième
          dimension, la position sous le véhicule — l&apos;utilisateur indique
          où se trouvait la roue avant gauche, et le modèle triangule le
          point d&apos;origine probable.
        </p>

        <h2>Le catalogue chromatique des liquides</h2>
        <p>
          Chaque liquide d&apos;une voiture a sa signature. L&apos;huile
          moteur commence ambrée quand elle est neuve et vire au brun-noir
          après quelques milliers de kilomètres : sa tache est grasse, dense,
          et tombe toujours sous le bloc. Le liquide de refroidissement existe
          en vert fluo, en orange, en rose ou en jaune selon la chimie (IAT,
          OAT, HOAT) — il est fluide, légèrement sucré, et se trouve près du
          radiateur ou des durites. Le liquide de frein est transparent à
          jaune paille, très fluide, et fuit près des roues ou du maître
          cylindre. Le liquide de transmission automatique est rouge cerise
          quand il est neuf, marron quand il est usé. La direction assistée
          est rouge ambré. Le lave-glace est bleu clair. Voilà la palette.
        </p>

        <h2>La gravité selon le débit</h2>
        <p>
          Deux taches identiques ne racontent pas la même histoire. Une tache
          de dix centimètres apparue en huit heures de stationnement est une
          alerte sérieuse : comptez une perte d&apos;environ 200 ml par nuit.
          La même tache accumulée sur trois semaines est un suintement à
          surveiller. C&apos;est pour ça que l&apos;application vous demande
          depuis combien de temps la voiture est garée. Avec cette donnée,
          elle calcule un débit en millilitres par heure et le classe en
          quatre niveaux : suintement, fuite lente, fuite modérée, fuite
          critique.
        </p>

        <h2>Prendre le joint avant la casse</h2>
        <p>
          L&apos;intérêt de cette détection précoce n&apos;est pas esthétique.
          Un joint spi de vilebrequin qui commence à suinter coûte 180 à 350
          euros à remplacer. Le même joint ignoré pendant six mois descend
          jusqu&apos;au volant moteur et contamine l&apos;embrayage : la
          facture saute à 1400 euros. Une durite de radiateur qui goutte
          coûte 60 euros en main d&apos;œuvre. La même durite qui lâche sur
          l&apos;autoroute surchauffe le moteur et fait sauter le joint de
          culasse : 2000 euros minimum. La Vision IA vous donne une semaine
          ou deux d&apos;avance, c&apos;est ce qui change tout.
        </p>

        <h2>Quand rouler, quand remorquer</h2>
        <p>
          Le système donne une recommandation claire à la fin de l&apos;analyse.
          Suintement léger : vous pouvez rouler normalement et passer chez
          votre garagiste dans la semaine. Fuite lente : vérifiez le niveau
          avant chaque trajet, réparation sous quinze jours. Fuite modérée :
          limitez vos trajets au strict nécessaire, réparation sous
          quarante-huit heures. Fuite critique de liquide de frein ou de
          liquide de refroidissement important : ne roulez plus, remorquage
          obligatoire. C&apos;est la même logique que le{" "}
          <Link href="/codes/p0128">code P0128</Link> qui signale un
          thermostat défaillant — anticiper coûte toujours moins cher.
        </p>

        <h2>Ce que la photo ne peut pas faire</h2>
        <p>
          La Vision IA identifie le liquide et la gravité, mais elle ne
          remplace pas un diagnostic mécanique complet. Elle ne vous dit pas
          quel joint précisément est en cause — il faudra une inspection sur
          pont. Elle ne détecte pas les fuites internes qui ne sortent pas au
          sol, comme un joint de culasse qui envoie du liquide de refroidissement dans
          l&apos;huile. Pour ces cas, le{" "}
          
          scan sonore moteur
          {" "}
          prend le relais : il entend les micro-claquements que la fuite
          interne produit sur les coussinets.
        </p>

        <h2>Le protocole qui marche</h2>
        <p>
          Voici la méthode qui donne les meilleurs résultats : garez la
          voiture sur un sol clair, lisse et sec. Si le sol est foncé, glissez
          un carton blanc A4 sous le véhicule avant de couper le moteur.
          Laissez reposer au moins deux heures, idéalement toute la nuit. Le
          matin, accroupissez-vous à un mètre de distance, cadrez la tache
          avec un repère visible au sol (une pièce de monnaie, une clé) pour
          l&apos;échelle. Lancez le scan. En trois secondes, vous savez ce
          qui fuit. Faites la photo de la même façon la semaine suivante
          pour suivre l&apos;évolution — c&apos;est la seule façon de
          distinguer un suintement stable d&apos;une fuite qui s&apos;aggrave.
        </p>

        <h2>À combiner avec le checkup mensuel</h2>
        <p>
          La détection de fuites est la première étape d&apos;un{" "}
          <Link href="/blog/checkup-visuel-ia-5-points-vehicule-sain">
            contrôle visuel en cinq points
          </Link>{" "}
          que vous pouvez faire en cinq minutes chaque mois. Les autres
          points : usure des pneus, plaquettes à travers les rayons de jante,
          niveaux sous le capot, éclairage extérieur. Si vous avez en plus
          un dongle OBD2 connecté, pensez aussi au{" "}
          <Link href="/codes/p0420">code P0420</Link> qui accompagne
          souvent une fuite d&apos;huile qui a atteint le catalyseur. Les
          deux technologies — Vision et Scan Sonore — se complètent.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
