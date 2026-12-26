import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleRoulementMoteurFatigue() {
  const faq: FaqItem[] = [
    {
      q: "Comment différencier un bruit de roulement moteur d&apos;un bruit de roulement de roue ?",
      a: "Le roulement de roue varie avec la vitesse du véhicule et change dans les virages. Le roulement moteur varie avec le régime moteur, pas avec la vitesse, et reste identique quelle que soit la direction. Un test simple : au point mort, si le bruit persiste quand le régime monte, c&apos;est moteur. S&apos;il disparaît, c&apos;est probablement la roue.",
    },
    {
      q: "Quels roulements à l&apos;intérieur du moteur peuvent s&apos;user ?",
      a: "Les coussinets de bielle et de vilebrequin (les plus graves), les paliers d&apos;arbre à cames, les roulements de pompe à eau, de pompe à huile, et dans certains cas les roulements de turbo. Chacun a une signature sonore différente, localisée à une fréquence spécifique liée à sa position géométrique dans le moteur.",
    },
    {
      q: "Le niveau d&apos;huile bas peut-il faire bruit de roulement sans usure réelle ?",
      a: "Oui. Un niveau d&apos;huile insuffisant prive les coussinets de leur film lubrifiant et produit des bruits métalliques semblables à un début d&apos;usure. Première chose à vérifier avant tout diagnostic : le niveau. Si le bruit disparaît après remise à niveau, vous avez évité une catastrophe. Sinon, l&apos;usure est réelle.",
    },
    {
      q: "À quel kilométrage les coussinets commencent-ils à fatiguer ?",
      a: "Sur un moteur correctement entretenu avec des vidanges régulières, les coussinets tiennent 250 000 à 400 000 km sans problème. Avec des vidanges négligées, ça peut chuter à 120 000 km. Certains moteurs ont des défauts de conception connus qui réduisent encore la durée de vie. Vérifiez les retours sur votre motorisation.",
    },
    {
      q: "Pourquoi le scan détecte-t-il un roulement avant que je ne l&apos;entende ?",
      a: "Parce que l&apos;usure produit d&apos;abord un pic spectral étroit, faible en amplitude, dans une bande que votre oreille traite mal (50-300 Hz ou 8-14 kHz selon le type de roulement). Le classifieur, entraîné sur 3963 enregistrements, repéré ce pic avant qu&apos;il ne devienne assez fort pour être perçu consciemment par un humain.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="fr"
        title="Roulement moteur fatigue : ce que l&apos;IA entend avant vous"
        date="2026-04-11"
        author="AutoDiag EU"
        readingTime={9}
        category="Diagnostic"
      >
        <p>
          Dans la hiérarchie des pannes moteur, les roulements occupent une
          place à part. Quand un coussinet de bielle lâche, ce n&apos;est pas
          une réparation, c&apos;est un remplacement moteur. Quand un palier
          d&apos;arbre à cames grippe, ce n&apos;est pas un désagrément,
          c&apos;est une casse en cascade. Heureusement, aucune de ces
          pannes n&apos;arrive sans prévenir. Toutes produisent, dès les
          premières centaines de kilomètres d&apos;usure, une signature
          sonore subtile mais parfaitement identifiable — à condition
          d&apos;avoir le bon outil pour l&apos;écouter.
        </p>

        <h2>Pourquoi les roulements sont les premiers à trahir</h2>
        <p>
          Un roulement en bonne santé tourne presque en silence. Un film
          d&apos;huile de quelques microns sépare les surfaces mobiles, et
          tant que ce film est présent, l&apos;usure est nulle. Dès que le
          film s&apos;amincit — huile trop vieille, niveau trop bas,
          surchauffe momentanée — les aspesites des deux surfaces
          s&apos;effleurent. Ces contacts produisent des micro-impacts
          rapides qui émettent des ondes acoustiques caractéristiques. Le
          bruit est trop faible pour être audible immédiatement, mais le
          micro l&apos;enregistre et le classifieur l&apos;isole dans les
          coefficients MFCC.
        </p>

        <h2>Les signatures spectrales par type de roulement</h2>
        <p>
          Chaque type de roulement a sa fréquence propre, liée à sa
          géométrie et à sa position dans le moteur. Les coussinets de
          bielle produisent un grondement grave autour de 80-200 Hz, cale
          sur la rotation moteur. Les coussinets de vilebrequin sont
          similaires mais avec une empreinte plus large. Les paliers
          d&apos;arbre à cames travaillent à moitié du régime moteur et
          émettent vers 100-400 Hz. Les roulements de turbo, beaucoup plus
          petits et beaucoup plus rapides, produisent des pics étroits
          entre 8 et 14 kHz. Le SVM distingue ces quatre familles avec une
          précision de plus de 93% sur les cas clairs.
        </p>

        <h2>L&apos;erreur classique : confondre avec un autre bruit</h2>
        <p>
          Beaucoup de conducteurs attribuent un grondement moteur à un
          roulement de roue ou à une courroie, et perdent ainsi des semaines
          ou des mois. L&apos;IA ne fait pas ce type d&apos;erreur : elle
          compare la signature à ses 11 classes et sort celle qui colle le
          mieux, avec un score de confiance pour chaque classe. Si vous
          voyez &quot;bearing noise&quot; à 65% et &quot;belt noise&quot; à
          20%, l&apos;interprétation est claire : roulement principalement,
          courroie secondaire ou similarité partielle.
        </p>

        <h2>Ce que l&apos;huile raconte</h2>
        <p>
          Un indicateur complémentaire très fort : les particules
          métalliques dans l&apos;huile. Si vous avez un doute sur un
          bruit et que le scan sonore indique bearing noise avec une
          confiance moyenne, vérifiez votre huile. Une huile normale est
          ambrée et translucide. Une huile avec des particules de
          coussinet est plus grise, plus opaque, et laisse parfois un
          film métallique sur une feuille de papier absorbant. C&apos;est
          une confirmation visuelle qui vaut tous les diagnostics.
        </p>

        <h2>Détection précoce : la différence entre 500 et 5000 euros</h2>
        <p>
          Un coussinet détecte au stade d&apos;usure initiale (premiers 10%
          du jeu anormal) se remplace lors d&apos;une opération bielles,
          pour 400 à 900 euros selon le véhicule et la main-d&apos;œuvre.
          Le même coussinet ignore jusqu&apos;à la casse détruit la
          manivelle, rayure les paliers, envoie des particules partout, et
          impose un remplacement moteur complet pour 3500 à 6000 euros.
          Cette asymétrie brutale est la raison principale pour laquelle
          le scan sonore préventif existe. Lisez aussi{" "}
          <Link href="/blog/prevenir-casse-moteur-diagnostic-sonore-preventif">
            le diagnostic sonore préventif
          </Link>{" "}
          pour comprendre la logique globale.
        </p>

        <h2>Les faux positifs et comment les gérer</h2>
        <p>
          Aucun classifieur n&apos;est parfait. Le SVM à 91.3% de précision,
          donc environ 1 cas sur 11 est mal classé. Pour le bearing noise
          spécifiquement, les confusions les plus fréquentes sont avec les
          claquements légers (knock) et les bruits de distribution. Pour
          gérer ça, faites toujours un second scan 24-48h après une
          alerte, idéalement dans des conditions identiques. Si les deux
          scans concordent, le résultat est fiable. Si le second scan
          donne une classe différente, faites-en un troisième. La
          statistique fait le reste.
        </p>

        <h2>Que faire quand le scan alerte</h2>
        <p>
          Si votre scan indique bearing noise avec plus de 60% de
          confiance : primo, vérifiez le niveau d&apos;huile. Secondo,
          regardez sa couleur. Tertio, évitez les forts régimes et les
          charges élevées jusqu&apos;à diagnostic. Quarto, prenez
          rendez-vous dans la semaine. Un roulement qui commence à
          marquer n&apos;est jamais stable : il s&apos;aggrave. La fenêtre
          d&apos;intervention utile est de quelques semaines à quelques
          mois selon l&apos;intensité. Si vous voyez un code{" "}
          <Link href="/codes/p0011">P0011</Link>{" "}
          en plus du scan, la priorité est encore plus haute. Pour
          l&apos;ensemble des pannes détectables, voyez la{" "}
          <Link href="/blog/11-pannes-detectables-analyse-sonore-moteur">
            liste des 11 classes
          </Link>
          .
        </p>
      </ArticleLayoutV2>
    </>
  );
}
