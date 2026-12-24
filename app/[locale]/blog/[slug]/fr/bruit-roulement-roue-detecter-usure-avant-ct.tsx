import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleRoulementRoue() {
  const faq: FaqItem[] = [
    {
      q: "Comment identifier le côté du roulement défaillant ?",
      a: "Tournez légèrement le volant à droite sur route libre : si le bruit diminue, c&apos;est le roulement GAUCHE (la charge passe à droite, qui est saine). Si le bruit augmente, c&apos;est le DROIT. Le Scan Sonore fournit l&apos;objectivité, mais ce test manuel aide à confirmer.",
    },
    {
      q: "Le roulement est-il un point de refus au CT ?",
      a: "Oui, depuis 2019 en France. Un jeu de roulement excessif ou un bruit anormal audible au banc a rouleaux entraîné une contre-visite. Même chose en TUV en Allemagne et en MOT au Royaume-Uni.",
    },
    {
      q: "Combien coûte un roulement remplace ?",
      a: "Entre 180 et 450 euros par roue, selon le véhicule et le type (roulement intégré au moyeu ou sépare). Sur certaines allemandes, il faut aussi recoder l&apos;ABS, ce qui ajoute 30 à 60 euros de main d&apos;oeuvre.",
    },
    {
      q: "Puis-je continuer à rouler avec un roulement qui gronde ?",
      a: "Quelques centaines de kilomètres sans risque immédiat si le bruit est léger. Au-delà, la bague de roulement chauffe, le jeu augmente, et à terme la roue peut prendre un angle anormal. A ce stade-la, l&apos;accident est possible.",
    },
    {
      q: "Le scan détecte-t-il un roulement qui commence ?",
      a: "Oui, c&apos;est même son point fort. Un roulement qui commence produit un grondement faible autour de 200-400 Hz que l&apos;oreille humaine, assise dans un habitacle bruyant, ne remarque pas. Le SVM l&apos;isole parmi les 138 caractéristiques.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="fr"
        title="Bruit de roulement de roue : détecter l&apos;usure avant le CT"
        date="2026-04-12"
        author="AutoDiag EU"
        readingTime={9}
        category="Prevention"
      >
        <p>
          Le roulement de roue est l&apos;une des pièces les plus
          sournoises d&apos;une voiture. Il commence à fatiguer vers 90
          000 km, donne un premier signal audible vers 110 000 km, et
          continue de rouler jusqu&apos;à 150 000 km avant d&apos;être
          vraiment dangereux. Le problème, c&apos;est que pendant tout ce
          temps, le conducteur s&apos;habitue au son. Un an plus tard,
          c&apos;est devenu le &quot;bruit normal&quot; de sa voiture.
          Le Scan Sonore, lui, n&apos;oublie jamais le bruit de
          référence.
        </p>

        <h2>Physique du roulement fatigue</h2>
        <p>
          Un roulement a billes ou a rouleaux en bon état tourne en
          silence presque total. Ce qu&apos;on appelle le
          &quot;grondement&quot; apparaît quand les surfaces de contact
          commencent à marquer : la graisse se dégrade, les pistes
          internes présentent des micro-écailles, et chaque rotation
          génère un choc acoustique module par la vitesse. La fréquence
          fondamentale se situe entre 100 et 300 Hz à 80 km/h, avec des
          harmoniques jusqu&apos;à 2 kHz. C&apos;est dans cette zone que
          le SVM est le plus précis.
        </p>

        <h2>La signature qui trahit</h2>
        <p>
          Trois caractéristiques identifient a coup sur un roulement : le
          bruit augmente avec la vitesse (proportionnel), il module avec
          la charge latérale (virage léger), et il disparaît quand vous
          décollerez légèrement la roue en décélérant. Si les trois
          sont présents, c&apos;est un roulement à 90% de certitude. Le
          Scan Sonore intégré ces dépendances dans ses 138
          caractéristiques : il ne regarde pas seulement le spectre à
          l&apos;instant T, mais aussi comment il évolue sur les trente
          secondes d&apos;enregistrement.
        </p>

        <h2>L&apos;enjeu du contrôle technique</h2>
        <p>
          Depuis la refonte du contrôle technique français en 2019, les
          points de vérification suspension et train roulant sont plus
          stricts. Un jeu de roulement mesure au comparateur entraîné un
          défaut majeur avec contre-visite obligatoire. Comptez 78 euros
          pour la contre-visite en plus de la réparation. Même logique au
          TUV allemand, au MFK suisse, à l&apos;ITV espagnol et à
          l&apos;IPO portugais. Détecter le roulement deux semaines avant
          la visite permet de réparer sans pression et de passer du
          premier coup.
        </p>

        <h2>L&apos;effet cascade du roulement négligé</h2>
        <p>
          Un roulement qui lâche, ce n&apos;est pas juste une pièce à
          changer. C&apos;est la chaleur qui monte dans le moyeu, le
          capteur ABS intégré qui grille (150 euros supplémentaires), le
          disque de frein qui chauffe asymetriquement et se voile (150
          euros de plus), et dans les cas extrêmes, le porte-fusée qui
          surchauffe et prend du jeu à son tour (450 euros). Un
          roulement à 220 euros détecte tôt devient une facture à 970
          euros si on laisse courir six mois.
        </p>

        <h2>Protocole de scan roulement</h2>
        <p>
          Pour une détection fiable, il faut rouler. Un scan à
          l&apos;arrêt ne capte presque rien de la signature. Le bon
          protocole : trente secondes sur route plate a vitesse stable
          entre 70 et 90 km/h, avec deux légers changements de voie pour
          tester la modulation par charge latérale. Évitez les routes
          très bosselées qui noient la signature dans les bruits de
          suspension. Le SVM donnera une confiance &quot;roulement&quot;
          entre 0 et 100%. Au-delà de 60%, vous savez quel cote vérifier
          en priorité.
        </p>

        <h2>Ce que l&apos;adaptation auditive vous cache</h2>
        <p>
          Je répète cette idée parce qu&apos;elle est centrale : votre
          cerveau adapte sa perception aux bruits récurrents. Un
          roulement qui commence à gronder à 70 km/h, vous l&apos;entendez
          le premier jour, vous l&apos;oubliez la deuxième semaine, et
          vous ne le remarquez plus au bout d&apos;un mois. L&apos;IA,
          elle, compare objectivement chaque scan au précédent. Si la
          confiance roulement est passée de 20% à 55% en deux mois, il
          faut réagir même si votre oreille dit &quot;tout va bien&quot;.
        </p>

        <h2>Pour aller plus loin</h2>
        <p>
          Lisez aussi{" "}
          <Link href="/blog/controle-preventif-son-eviter-facture-cascade">
            le scan préventif avant le CT
          </Link>{" "}
          et{" "}
          <Link href="/blog/usure-invisible-composant-fatigue-endommage-autre">
            comment une pièce fatiguée en endommagé d&apos;autres
          </Link>
          . Si un code{" "}
          <Link href="/codes/p0011">P0011</Link>{" "}
          ou un probleme d&apos;ABS apparait en meme temps, c&apos;est
          possiblement le capteur de vitesse de roue perturbe par le jeu
          du roulement. L&apos;OBD2 seul ne dira pas laquelle des deux
          est la cause racine.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
