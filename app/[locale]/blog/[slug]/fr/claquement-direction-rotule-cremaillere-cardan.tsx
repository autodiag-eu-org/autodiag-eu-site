import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleClaquementDirection() {
  const faq: FaqItem[] = [
    {
      q: "Un claquement de direction est-il dangereux ?",
      a: "Oui, potentiellement. Une rotule qui lâche en mouvement libéré la roue de son axe de braquage et rend le véhicule incontrôlable. C&apos;est l&apos;une des rares défaillances qui peut provoquer un accident immédiat sans prévenir.",
    },
    {
      q: "Comment distinguer cardan, rotule et crémaillère à l&apos;oreille ?",
      a: "Cardan : clic-clic-clic rapide en virage serre à basse vitesse (parking). Rotule : &quot;toc&quot; sec au passage d&apos;une bosse ou au freinage. Crémaillère : claquement mat dans le volant en ligne droite sur une route cahoteuse. Les trois ont des signatures spectrales bien différenciées que l&apos;IA isole avec 138 caractéristiques.",
    },
    {
      q: "Puis-je rouler quelques jours avec une rotule qui claque ?",
      a: "Il faut éviter. Une rotule annonciatrice peut tenir deux mois ou lâcher demain, aucun moyen fiable de le savoir. La réparation coûte 90 à 180 euros, l&apos;accident potentiel coûte infiniment plus.",
    },
    {
      q: "Une crémaillère peut-elle être réparée ou doit-elle être remplacée ?",
      a: "Sur la plupart des modèles européens modernes, c&apos;est un échange standard. Seuls certains vehicules de collection ou utilitaires gardent une crémaillère démontable. Budget typique : 600 à 1200 euros posée.",
    },
    {
      q: "Le Scan Sonore fonctionne-t-il en tournant le volant à l&apos;arrêt ?",
      a: "Oui pour détecter les cardans uses, moins bien pour les rotules qui nécessitent une charge dynamique. Le meilleur protocole est un scan mixte : dix secondes à l&apos;arrêt en tournant le volant a fond, puis trente secondes en roulant sur une route variée.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="fr"
        title="Claquement dans la direction : rotule, crémaillère ou cardan ?"
        date="2026-04-12"
        author="AutoDiag EU"
        readingTime={9}
        category="Securite"
      >
        <p>
          De tous les bruits qu&apos;une voiture peut produire, ceux qui
          viennent de la direction sont ceux que je prends le plus au
          sérieux. Pas parce qu&apos;ils sont les plus fréquents, mais
          parce qu&apos;ils annoncent des pièces qui, quand elles lâchent,
          rendent le véhicule incontrôlable. Voyons comment identifier
          précisément la source grâce au Scan Sonore et à un peu
          d&apos;oreille guidée.
        </p>

        <h2>Le cardan de transmission</h2>
        <p>
          Si vous entendez un &quot;clic-clic-clic&quot; rapide quand vous
          braquez a fond en manoeuvrant dans un parking, c&apos;est un
          soufflet de cardan déchiré. La graisse s&apos;est échappée,
          l&apos;eau et la poussière sont entrées, les billes du tripode
          s&apos;usent et créent ce bruit de crécelle. Au début, ça ne
          gêne pas : la transmission tient plusieurs milliers de
          kilomètres. Au bout d&apos;un certain temps, les billes se
          désintègrent et la transmission casse net. Coût d&apos;un
          soufflet seul : 80 euros pose. Coût d&apos;une transmission
          complete : 450 à 900 euros selon le véhicule.
        </p>

        <h2>La rotule de direction</h2>
        <p>
          La rotule est la pièce qui relie la crémaillère au porte-fusée
          de la roue. Son jeu se manifeste par un &quot;toc&quot; sec et
          court, généralement au passage d&apos;un raccord de chaussée ou
          au relâchement d&apos;une bosse. Particularité : le bruit se
          sent aussi dans le volant, comme un petit cran qui passe. La
          signature spectrale est une impulsion très courte, très large
          bande, avec un pic vers 600-1200 Hz. Le SVM habitacle la
          reconnaît comme classe &quot;direction&quot; avec une confiance
          typiquement élevée quand la pièce est réellement usée.
        </p>

        <h2>La crémaillère qui prend du jeu</h2>
        <p>
          Plus subtile, la crémaillère use son engrenage interne.
          Symptômes : légère vibration dans le volant à 80-90 km/h sur
          route bosselée, claquement mat quand on tourne d&apos;un coup,
          et parfois un petit jeu perceptible quand on bouge le volant de
          droite à gauche moteur éteint. La crémaillère prend son jeu
          progressivement sur des dizaines de milliers de kilomètres, et
          c&apos;est exactement la situation ou l&apos;adaptation
          auditive du conducteur fait le plus de mal : vous ne vous en
          apercevez qu&apos;au moment ou le jeu devient énorme.
        </p>

        <h2>L&apos;effet cascade du système de direction</h2>
        <p>
          Voici ce qui arrive quand on néglige ces bruits. Un cardan use
          finit par casser : la voiture ne roule plus, remorquage 150
          euros, transmission 700 euros, plus éventuellement un silentbloc
          de boîte déformé par le choc de la casse, ajoutez 200 euros.
          Une rotule usée force la crémaillère à compenser le jeu, ce qui
          use plus vite son pignon : six mois de rotule qui claque peuvent
          transformer une réparation à 120 euros en facture à 900. Et une
          crémaillère avec jeu fatigue les rotules en retour — le
          feedback mécanique tourne en boucle jusqu&apos;à ce que tout
          soit à remplacer en même temps.
        </p>

        <h2>Le protocole de scan direction</h2>
        <p>
          Pour un scan efficace, je recommande une séquence en trois
          temps. D&apos;abord trois rotations de volant a fond à
          l&apos;arrêt, moteur tournant : détecte cardans et coupelles
          d&apos;amortisseur. Ensuite trente secondes en roulant à basse
          vitesse sur une route légèrement cahoteuse avec deux ou trois
          manoeuvres de créneau : détecte les rotules. Enfin trente
          secondes en ligne droite à 90 km/h sur route variée : détecte
          la crémaillère et les roulements de colonne. Un seul
          enregistrement continu suffit.
        </p>

        <h2>SVM et écoute objective</h2>
        <p>
          Le modèle SVM 7 classes, échantillonne à 16 kHz, est capable de
          séparer les trois sources dans 75% des cas. Quand la confiance
          &quot;direction&quot; sort à 70% et plus, il faut agir. Quand
          elle est à 30-50%, surveiller au scan suivant. Le plus utile
          reste la comparaison longitudinale : si la confiance monte
          d&apos;un mois sur l&apos;autre, c&apos;est le signal
          d&apos;alarme objectif que votre oreille, habituée au bruit, ne
          vous donnera jamais.
        </p>

        <h2>Pour aller plus loin</h2>
        <p>
          Lisez aussi notre article sur le{" "}
          <Link href="/blog/bruit-suspension-ia-identifie-amortisseur">
            bruit de suspension
          </Link>{" "}
          (souvent confondu avec la direction) et sur le{" "}
          <Link href="/blog/bruit-roulement-roue-detecter-usure-avant-ct">
            roulement de roue
          </Link>{" "}
          (qui peut imiter une rotule). Pour un probleme electrique de
          direction assistee, un code{" "}
          <Link href="/codes/p0171">P0171</Link>{" "}
          couple a une pompe hydraulique bruyante peut orienter vers une
          fuite d&apos;air moteur qui fausse le ralenti.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
