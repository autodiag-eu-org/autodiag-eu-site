import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleSonMoteurParle() {
  const faq: FaqItem[] = [
    {
      q: "Comment une IA peut-elle entendre ce que mon oreille n&apos;entend pas ?",
      a: "Un microphone de smartphone capte des fréquences bien plus larges que l&apos;oreille humaine. L&apos;oreille s&apos;arrête autour de 20 kHz et perd de la sensibilité des 15 kHz, alors qu&apos;un micro de téléphone moderne reste linéaire jusqu&apos;à 22 kHz et capture aussi les basses fréquences subtiles. Notre modèle SVM entraîné sur 3963 enregistrements analyse ces bandes que votre oreille ne traite pas.",
    },
    {
      q: "Quel est le taux de réussite du scan sonore AutoDiag EU ?",
      a: "Le modèle SVM atteint 91.3% de précision en test, sur 11 classes de pannes différentes. Cette précision est calculée sur un jeu de test indépendant du jeu d&apos;entraînement. Dans la pratique, quand la confiance affichée dépassé 80%, le diagnostic est fiable.",
    },
    {
      q: "Faut-il un dongle OBD2 pour utiliser le scan sonore ?",
      a: "Non, le scan sonore fonctionne sans dongle. Il utilise uniquement le microphone du téléphone. Cependant, si vous avez un dongle ELM327 connecte, le système fusionne les données OBD2 avec l&apos;analyse audio pour un diagnostic encore plus précis. C&apos;est la couche 5 de notre pipeline.",
    },
    {
      q: "Quels types de pannes le scan sonore détecte-t-il ?",
      a: "Onze classes de pannes : claquement moteur, cliquetis, bruit de roulement, fuite d&apos;air, fuite d&apos;échappement, sifflement turbo, bruit de courroie, bruit d&apos;injecteur, ratées d&apos;allumage, moteur normal, et bruit de distribution. Chaque classe couvre plusieurs défauts mécaniques réels.",
    },
    {
      q: "Le scan sonore remplace-t-il un diagnostic OBD2 classique ?",
      a: "Non, il le complete. L&apos;OBD2 lit les codes stockes par le calculateur, le scan sonore détecte les problèmes mécaniques que le calculateur ne voit pas : usure de roulement, tension de courroie, jeu de distribution, état des coussinets. Ensemble, ils couvrent 95% des pannes courantes.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="fr"
        title="Votre moteur vous parle : comment l&apos;IA traduit ses bruits en diagnostic"
        date="2026-04-11"
        author="AutoDiag EU"
        readingTime={9}
        category="Scan sonore"
      >
        <p>
          Votre moteur est bavard. A chaque explosion dans un cylindre, à chaque
          tour de vilebrequin, à chaque passage de courroie, il émet des sons.
          Certains sont normaux — le ronronnement régulier au ralenti, le
          sifflement doux du turbo qui monte en pression. D&apos;autres sont
          des signaux d&apos;alerte que votre oreille ne sait tout simplement
          pas décoder. Un cliquetis à 3 kHz qui arrive deux fois par tour, une
          résonance à 80 Hz au ralenti, un souffle à 12 kHz en accélération :
          tout ça, votre cerveau l&apos;entend, mais il le classe comme
          &quot;bruit de moteur normal&quot;. L&apos;IA, elle, ne se laisse
          pas tromper.
        </p>

        <h2>Le moteur comme instrument de musique</h2>
        <p>
          Un moteur quatre cylindres à 800 tr/min produit environ 26 explosions
          par seconde, soit une fréquence fondamentale autour de 26 Hz, avec
          des harmoniques qui s&apos;étalent jusqu&apos;a plusieurs kilohertz.
          Quand tout va bien, ces harmoniques suivent un motif prévisible. Des
          qu&apos;un élément se détériore — un roulement qui commence à
          marquer, une courroie qui glisse, un injecteur qui fuit — le spectre
          change. De nouvelles fréquences apparaissent, d&apos;anciennes
          disparaissent, le profil temporel se modifie. C&apos;est cette
          signature spectrale que notre IA a appris à reconnaître.
        </p>

        <h2>3963 enregistrements, 11 classes, une seule vérité</h2>
        <p>
          Pour entraîner le modèle, nous avons collecte 3963 fichiers audio
          étiquetés : air leak (fuites d&apos;air), knock (claquement), bearing
          noise (roulements), belt noise (courroies), tick (cliquetis),
          injector noise (injecteurs), exhaust leak (fuites d&apos;échappement),
          normal engine (moteur sain), et plusieurs autres catégories. Chaque
          enregistrement a été écouté par un humain pour confirmer
          l&apos;étiquette, puis transforme en 56 caractéristiques numériques :
          40 coefficients MFCC (Mel-Frequency Cepstral Coefficients) qui
          décrivent le timbre, plus 5 caractéristiques spectrales
          supplémentaires, plus quelques métriques temporelles. Le classifieur
          SVM a kernel RBF apprend à séparer ces 11 classes dans cet espace à
          56 dimensions.
        </p>

        <h2>Pourquoi un SVM et pas un réseau de neurones ?</h2>
        <p>
          La question revient souvent : pourquoi utiliser une machine a
          vecteurs de support plutôt qu&apos;un réseau de neurones profond comme
          tout le monde ? La réponse tient en trois points. D&apos;abord, le
          SVM fonctionne très bien sur des jeux de données de taille moyenne
          (quelques milliers d&apos;exemples) la ou un CNN a besoin de dizaines
          de milliers. Ensuite, il est beaucoup plus rapide à entraîner et à
          inférer : une prédiction prend 30 millisecondes sur un serveur
          standard. Enfin, ses décisions sont interpretables : on peut remonter
          aux fréquences qui ont déclenché la classification. Un avantage
          concret quand on doit expliquer au conducteur pourquoi l&apos;IA
          pense que son turbo est fatigue.
        </p>

        <h2>Le pipeline en 7 couches</h2>
        <p>
          Un enregistrement audio ne passe pas directement dans le classifieur.
          Il traverse d&apos;abord six étapes de pre-traitement et de fusion.
          Couche 1 : vérification qualité (volume suffisant, pas de saturation,
          durée correcte). Couche 2 : debruitage par filtre de Wiener pour
          retirer le bruit de fond (vent, circulation, chauffage habitacle).
          Couche 3 : extraction des 56 caractéristiques. Couche 4 :
          classification par le SVM. Couche 5 : fusion avec les données OBD2 si
          un dongle est connecté — un code P0300 de ratées d&apos;allumage
          renforce une prédiction &quot;misfire&quot;. Couche 6 :
          interprétation par Claude API qui traduit le résultat brut en
          conseil clair. Couche 7 : affichage avec code couleur selon le seuil
          de confiance.
        </p>

        <h2>Ce que le moteur dit vraiment</h2>
        <p>
          Quand vous lancez un scan, le système ne fait pas juste un snapshot.
          Il enregistre plusieurs secondes de moteur, a différents régimes si
          possible, et extrait le motif dominant. Un claquement qui arrive
          deux fois par tour à 2000 tr/min mais disparaît à 3500 tr/min, ce
          n&apos;est pas un défaut de roulement — c&apos;est probablement un
          jeu de distribution. Un sifflement continu qui monte avec le régime,
          c&apos;est un turbo. Un souffle rythme sur le temps d&apos;échappement,
          c&apos;est une fuite de collecteur. Le SVM apprend ces patterns
          temporels grâce aux MFCC qui intègrent l&apos;évolution du spectre
          au fil du temps.
        </p>

        <h2>Écouter pour prévenir</h2>
        <p>
          L&apos;intérêt principal du scan sonore n&apos;est pas de constater
          une panne — un voyant ou un bruit évident suffisent pour ça. C&apos;est
          de détecter l&apos;usure AVANT qu&apos;elle ne devienne une casse.
          Un roulement qui commence à marquer se voit des 5% d&apos;usure
          anormale dans le spectre, bien avant que vous n&apos;entendiez quoi
          que ce soit. En scannant votre moteur une fois par mois, vous
          répétez la mesure et vous voyez les évolutions. Si la confiance
          &quot;bearing noise&quot; passe de 15% à 60% en trois mois, c&apos;est
          clair : quelque chose s&apos;aggrave. Vous intervenez à 150 euros
          de réparation au lieu de 2000 euros de casse moteur.
        </p>

        <h2>Pour aller plus loin</h2>
        <p>
          Si vous voulez comprendre en detail quelles pannes le systeme
          detecte, lisez notre article dedie :{" "}
          <Link href="/blog/11-pannes-detectables-analyse-sonore-moteur">
            11 pannes détectables par analyse sonore
          </Link>
          . Pour la partie scientifique — frequences, filtres, mathematiques —
          voyez{" "}
          <Link href="/blog/sons-inaudibles-ia-detecte-ce-que-oreille-ne-peut-pas">
            les sons que l&apos;oreille humaine rate
          </Link>
          . Et si vous voyez un code{" "}
          <Link href="/codes/p0300">P0300</Link>{" "}
          s&apos;afficher, le scan sonore vous dira lequel des cylindres
          fatigue vraiment — une information que l&apos;OBD2 seul ne donne pas
          toujours.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
