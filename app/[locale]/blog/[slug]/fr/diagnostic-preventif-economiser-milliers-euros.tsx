import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleDiagnosticPreventifEconomies() {
  const faq: FaqItem[] = [
    {
      q: "Combien peut-on réellement économiser en diagnostic préventif ?",
      a: "Pour un usage normal avec une voiture de plus de cinq ans, on observe facilement entre 800 et 2500 euros d&apos;économies par an. Cela vient de pannes détectées avant casse (roulements, distribution, lambda) et de pièces remplacées au bon moment plutôt qu&apos;en urgence. L&apos;économie ne vient pas d&apos;une seule grosse pièce mais d&apos;une accumulation de petites décisions prises au bon moment.",
    },
    {
      q: "Un scan sonore mensuel est-il vraiment utile ?",
      a: "Oui. La plupart des usures mécaniques évoluent sur plusieurs semaines ou mois. Un scan mensuel permet de voir la courbe plutôt que l&apos;instantané. Une confiance qui passe de 15% à 60% sur la classe « bruit de roulement » en trois mois est un signal clair et impossible à détecter avec un seul scan.",
    },
    {
      q: "Quelles sont les pannes les plus rentables à prévenir ?",
      a: "Dans l&apos;ordre : la casse moteur liée à une distribution négligée (économies jusqu&apos;à 5000 euros), le catalyseur détruit par une lambda fatiguée (1500 à 2500 euros), le turbo cassé par un manque d&apos;huile (1500 à 3000 euros), la boîte de vitesses grillée par un embrayage qui patine trop longtemps (2000 à 4500 euros), et les pneus détruits par un défaut de géométrie ou d&apos;amortisseur (300 à 800 euros).",
    },
    {
      q: "Comment prioriser quand on a plusieurs alertes ?",
      a: "Utilisez le score de santé : traitez d&apos;abord ce qui pèse le plus dans le calcul. Un code OBD2 critique passe avant une anomalie sonore à 55% de confiance. Une fuite visuelle active passe avant une légère corrosion superficielle. Le score indique la hiérarchie en un coup d&apos;œil.",
    },
    {
      q: "Faut-il tout réparer immédiatement ?",
      a: "Non. Certaines anomalies peuvent être surveillées avant d&apos;être traitées, à condition de les surveiller vraiment. L&apos;application permet de suivre l&apos;évolution et vous alerte quand un seuil est franchi. La réparation immédiate n&apos;est nécessaire que pour les pannes critiques ou qui affectent la sécurité directement.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="fr"
        title="Diagnostic préventif : comment économiser plusieurs milliers d&apos;euros par an"
        date="2026-04-14"
        author="AutoDiag EU"
        readingTime={10}
        category="Économies"
      >
        <p>
          Personne n&apos;aime payer une réparation non prévue. Un devis de
          1800 euros un vendredi après-midi, c&apos;est le genre de moment
          où on se demande pourquoi on n&apos;a rien vu venir. La plupart
          du temps, ces grosses factures ne sont pas des fatalités. Ce sont
          des petites pannes laissées sans traitement jusqu&apos;à ce
          qu&apos;elles cassent autre chose. Le diagnostic préventif n&apos;a
          qu&apos;un seul objectif : casser cette cascade.
        </p>

        <h2>La règle d&apos;or : détecter avant la casse</h2>
        <p>
          Un roulement de roue qui commence à marquer coûte 150 euros à
          remplacer. Laissé en place trop longtemps, il détruit son moyeu
          (400 euros), abîme le disque par échauffement (120 euros), use un
          pneu en biais (180 euros) et peut même fragiliser le porte-fusée
          (250 euros). La même panne, détectée tôt, coûte 150 euros.
          Détectée tard, elle coûte 900 euros. Le scan sonore détecte la
          signature d'un roulement dès 5% d&apos;usure anormale, bien avant
          que vous ne l&apos;entendiez. Voir{" "}
          
          l&apos;article sur les roulements fatigués
          
          .
        </p>

        <h2>Cas n° 1 : la sonde lambda fatiguée</h2>
        <p>
          Une sonde lambda amont a une durée de vie typique de 150000 km.
          Quand elle commence à fatiguer, elle envoie des valeurs biaisées
          au calculateur qui compense en enrichissant le mélange. Consommation
          en hausse, catalyseur sursollicité, puis un{" "}
          <Link href="/codes/p0420">code P0420</Link> qui apparaît quand
          le catalyseur est attaqué. Remplacer la sonde lambda à temps : 80 à 150
          euros. Remplacer la sonde plus le catalyseur : 1200 à 2000 euros.
          Détection préventive : le scan OBD2 voit les dérives de la sonde lambda
          bien avant que le seuil de code ne soit atteint.
        </p>

        <h2>Cas n° 2 : la courroie de distribution</h2>
        <p>
          Le scénario catastrophe par excellence. Sur un moteur dit à
          interférence (la majorité des moteurs modernes), une rupture de
          distribution casse les soupapes sur les pistons. Résultat :
          réfection complète, voire remplacement moteur, 3500 à 6000 euros.
          Une distribution changée à temps (entre 100000 et 160000 km selon
          modèle) coûte entre 500 et 1200 euros. Le scan sonore identifie
          les signatures de desserrage ou tension anormale avant la casse.
          Voir{" "}
          
          détecter une courroie de distribution usée par le son
          
          .
        </p>

        <h2>Cas n° 3 : le turbo et ses fuites d'huile</h2>
        <p>
          Un turbo qui commence à couler de l&apos;huile par le palier
          d&apos;arbre finit par manquer de lubrification et se gripper. La
          détection visuelle d&apos;une trace d&apos;huile sur la durite
          d&apos;admission, associée à un sifflement anormal, permet
          d&apos;intervenir pour 400 à 800 euros (reprise d&apos;étanchéité
          ou échange de la cartouche). Un turbo qui a rendu l&apos;âme :
          1500 à 3000 euros, plus les dégâts d&apos;huile avalée par le
          moteur si ça va trop loin.
        </p>

        <h2>Cas n° 4 : les amortisseurs et leurs dégâts collatéraux</h2>
        <p>
          Un amortisseur qui fuit cesse progressivement d&apos;amortir. Le
          pneu rebondit au lieu de suivre la route, l&apos;usure devient
          inégale, les disques chauffent plus, le train roulant vieillit
          plus vite. Changer une paire d&apos;amortisseurs : 300 à 500
          euros. Ne pas les changer : une paire de pneus à 400 euros par an
          plus usure accélérée de tout le train. L&apos;analyse
          accéléromètre du Drive Test mesure le coefficient
          d&apos;amortissement zeta en roulant sur un dos d&apos;âne, sans
          démontage.
        </p>

        <h2>Cas n° 5 : les injecteurs diesel encrassés</h2>
        <p>
          Un injecteur qui fuit légèrement envoie plus de carburant que
          prévu dans son cylindre. Symptôme : consommation anormale, fumées
          noires, code de raté ponctuel. Laissé trop longtemps, il finit
          par endommager le piston ou le catalyseur ou le FAP. Nettoyer ou
          remplacer un injecteur à temps : 150 à 400 euros. Réparer les
          dégâts après : 1500 euros et plus. La fusion scan sonore (bruit
          d'injecteur) plus OBD2 (fuel trims anormaux) donne une
          détection précoce fiable.
        </p>

        <h2>Le bilan annuel d&apos;un propriétaire attentif</h2>
        <p>
          Prenons un exemple chiffré sur une voiture de 9 ans, 130000 km.
          Sur l&apos;année, l&apos;application a détecté : une dérive
          lambda (réparée pour 110 euros, 1000 euros économisés sur le
          catalyseur), un roulement naissant (180 euros, 600 euros
          économisés sur le disque et le pneu), une amorce de fuite turbo
          (400 euros de reprise d&apos;étanchéité, 1800 euros économisés
          sur l&apos;échange complet), et une usure de plaquettes détectée
          en avance (70 euros, 250 euros économisés sur le disque rayé).
          Total dépensé : 760 euros. Total économisé : 3650 euros. Marge
          nette : environ 2890 euros sur l&apos;année.
        </p>

        <h2>Le paradoxe de la prévention</h2>
        <p>
          Le problème de la prévention, c&apos;est qu&apos;on ne voit
          jamais les catastrophes qu&apos;elle a évitées. On voit seulement
          le prix des petites réparations qu&apos;on a faites. C&apos;est
          pour cette raison que beaucoup de propriétaires négligent le
          diagnostic préventif : ils n&apos;ont pas le réflexe de comparer
          le coût réel des interventions faites avec le coût qu&apos;elles
          auraient atteint sans intervention. Le score de santé, historisé
          dans l&apos;application, rend ce comparatif visible et concret.
          Voir{" "}
          
          comment le score de santé est calculé
          
          .
        </p>

        <h2>Le vrai luxe, c&apos;est la tranquillité</h2>
        <p>
          Au-delà des chiffres, le diagnostic préventif apporte quelque
          chose de difficile à monétiser : vous savez où en est votre
          voiture. Plus de doute, plus d&apos;angoisse, plus de devis
          surprise. Vous partez en week-end en sachant que tout est OK.
          Vous vendez votre voiture avec un historique clair et un score
          récent. Ça aussi, ça a de la valeur.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
