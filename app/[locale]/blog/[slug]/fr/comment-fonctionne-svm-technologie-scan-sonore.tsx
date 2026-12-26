import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleCommentFonctionneSVM() {
  const faq: FaqItem[] = [
    {
      q: "Qu&apos;est-ce qu&apos;un SVM en termes simples ?",
      a: "Un SVM (Support Vector Machine, machine à vecteurs de support) est un algorithme de classification qui cherche à tracer des frontières optimales entre plusieurs catégories dans un espace de grande dimension. Imaginez 3963 points dispersés dans un espace à 56 dimensions : le SVM trouve les surfaces qui séparent au mieux les 11 groupes de pannes. Un nouveau son est classé en regardant de quel côté des surfaces il tombe.",
    },
    {
      q: "Pourquoi 56 caractéristiques précisément ?",
      a: "Parce que c&apos;est le nombre qui donne le meilleur compromis précision/vitesse pour notre pipeline. 40 coefficients MFCC couvrent le timbre perceptuel, 5 caractéristiques spectrales ajoutent des informations plus générales (centroide, bande passante, rolloff, flux, contraste), et quelques métriques temporelles complètent le tout. Au-delà, la précision stagne mais le temps de calcul augmente.",
    },
    {
      q: "Pourquoi un kernel RBF et pas un linéaire ?",
      a: "Parce que les classes de pannes ne sont pas séparables par des droites dans l&apos;espace à 56 dimensions. Le kernel RBF (Radial Basis Function) projette implicitement les données dans un espace de dimension infinie ou les frontières deviennent linéaires. C&apos;est mathématiquement élégant et concrètement efficace : la précision passe de 78% avec un kernel linéaire à 91.3% avec RBF.",
    },
    {
      q: "Quelle est la taille du modèle final ?",
      a: "Environ 12 Mo pour le fichier .pkl sérialisé. C&apos;est petit par rapport à un réseau de neurones profond (souvent plusieurs centaines de Mo). Cette légèreté est un avantage concret : le modèle peut être chargé en mémoire en moins d&apos;une seconde et une prédiction prend environ 30 ms sur un serveur standard.",
    },
    {
      q: "Comment est géré l&apos;équilibre entre les 11 classes ?",
      a: "Le jeu de données n&apos;est pas parfaitement équilibré : certaines classes ont plus d&apos;exemples que d&apos;autres (air leak à 1005, normal engine à 269). Nous utilisons une pondération par classe pendant l&apos;entraînement pour compenser ce déséquilibre, ce qui évite que le modèle favorise les classes majoritaires au détriment des minoritaires.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="fr"
        title="Comment fonctionne notre SVM : la technologie derrière le scan sonore"
        date="2026-04-11"
        author="AutoDiag EU"
        readingTime={11}
        category="Technologie"
      >
        <p>
          Si vous êtes curieux de savoir ce qui se passe vraiment quand
          vous appuyez sur le bouton &quot;lancer le scan&quot; de
          l&apos;app AutoDiag EU, ce qui suit est pour vous. Pas de
          généralités marketing : un vrai tour du pipeline, couche par
          couche, avec les choix techniques qu&apos;on a faits et les
          raisons derrière. Le système tourne sur un backend Python avec
          scikit-learn, et traite chaque enregistrement en sept étapes
          distinctes, sept couches qui transforment un fichier audio brut
          en un diagnostic clair et un score de confiance.
        </p>

        <h2>Couche 1 : vérification de qualité</h2>
        <p>
          Avant toute analyse, on vérifie que l&apos;enregistrement est
          exploitable. Volume trop faible ? On refuse. Saturation
          détectée ? On refuse. Durée insuffisante (moins de 3 secondes) ?
          On refuse. Bruit de fond écrasant le signal moteur ? On prévient
          l&apos;utilisateur. Cette porte qualité, implémentée avec
          librosa, évite de donner des résultats fantaisistes à partir de
          mauvais enregistrements. C&apos;est un investissement qui
          augmente la fiabilité effective du système en conditions
          réelles.
        </p>

        <h2>Couche 2 : débruitage</h2>
        <p>
          Même avec un bon enregistrement, il y a toujours du bruit
          parasite : vent, circulation, chauffage habitacle, voix
          environnantes. La couche 2 applique un filtre de Wiener via la
          bibliothèque noisereduce pour estimer le bruit de fond et le
          retirer sans abîmer le signal utile. Le filtre fonctionne sur
          une estimation spectrale : il identifie les bandes de
          fréquences dominées par le bruit stationnaire et y réduit
          l&apos;amplitude, tout en préservant les transitoires qui sont
          l&apos;information intéressante.
        </p>

        <h2>Couche 3 : extraction des 56 caractéristiques</h2>
        <p>
          C&apos;est ici que l&apos;audio devient mathématique. Le signal
          est découpé en fenêtres de 25 ms qui se chevauchent, chaque
          fenêtre subit une transformation de Fourier, puis une
          projection sur l&apos;échelle Mel qui correspond à la
          perception humaine du timbre, puis une transformation en
          cosinus discret qui produit les 40 coefficients MFCC. On ajoute
          ensuite 5 caractéristiques spectrales (centroide spectral,
          bande passante, rolloff, flux spectral, contraste par bande), et
          quelques métriques temporelles comme l&apos;enveloppe
          d&apos;énergie et le taux de passage par zéro. Total : 56
          valeurs numériques par enregistrement.
        </p>

        <h2>Couche 4 : classification par SVM</h2>
        <p>
          Le vecteur de 56 valeurs est passé au classifieur SVM. Le
          modèle a été entraîné sur 3963 enregistrements étiquetés, avec
          une répartition approximative de 80% pour l&apos;entraînement
          et 20% pour le test. Le kernel RBF projette les données dans
          un espace de dimension infinie ou les frontières entre classes
          deviennent linéaires. Les hyperparamètres C (régularisation) et
          gamma (largeur du kernel) ont été optimisés par grid search
          avec validation croisée à 5 folds. Résultat final : 91.3% de
          précision sur le set de test indépendant.
        </p>

        <h2>Couche 5 : fusion OBD2</h2>
        <p>
          Si un dongle OBD2 est connecté au moment du scan, le système
          récupère les codes défaut actifs et les données live (régime,
          charge, température, tensions de sondes). Ces informations sont
          croisées avec la prédiction audio par un système de règles
          expertes : un code{" "}
          <Link href="/codes/p0300">P0300</Link>{" "}
          renforce une prédiction misfire, un{" "}
          <Link href="/codes/p0420">P0420</Link>{" "}
          renforce exhaust leak, un{" "}
          <Link href="/codes/p0325">P0325</Link>{" "}
          renforce knock, etc. La fusion peut augmenter la confiance
          finale de plusieurs points quand les deux sources concordent,
          ou la baisser quand elles divergent.
        </p>

        <h2>Couche 6 : interprétation par Claude API</h2>
        <p>
          La sortie brute du SVM est utile pour un mécanicien mais
          difficile à lire pour un conducteur. La couche 6 utilise Claude
          API pour transformer la prédiction en un message clair en
          français : explication de la panne, causes probables, gravité,
          coût approximatif, gestes immédiats à faire. Important : Claude
          ne reçoit jamais l&apos;audio brut. Il reçoit uniquement la
          classe prédite, la confiance, et le contexte OBD2. Le
          pourcentage de confiance vient toujours du SVM, jamais de
          Claude. C&apos;est une règle absolue du pipeline.
        </p>

        <h2>Couche 7 : affichage et seuils</h2>
        <p>
          La dernière couche, côté frontend, applique les seuils de
          confiance pour déterminer la couleur et le ton du message. Au
          moins 80% de confiance : vert, diagnostic fiable, action
          recommandée. Entre 60 et 79% : orange, à surveiller, second
          scan conseillé. Entre 30 et 59% : jaune clair, résultat
          indicatif. En dessous de 30% : gris, non concluant, vous
          pouvez relancer le scan dans de meilleures conditions. Ces
          seuils ont été calibrés sur des données réelles pour équilibrer
          sensibilité et spécificité.
        </p>

        <h2>Pourquoi ce choix d&apos;architecture</h2>
        <p>
          On aurait pu partir sur un CNN deep learning, à la mode depuis
          dix ans. On ne l&apos;a pas fait pour trois raisons : la taille
          de notre dataset (3963 est confortable pour un SVM, juste
          pour un CNN), la contrainte de latence (30 ms pour le SVM,
          plusieurs centaines de ms pour un CNN classique), et
          l&apos;interprétabilité (on peut remonter aux fréquences
          influentes avec un SVM, c&apos;est plus difficile avec un
          réseau profond). Le SVM est un choix pragmatique, pas une
          limitation. Quand notre dataset atteindra 15 000 échantillons,
          nous passerons probablement à un modèle hybride CNN + SVM,
          mais l&apos;architecture en 7 couches restera. Pour aller plus
          loin, lisez{" "}
          <Link href="/blog/sons-inaudibles-ia-detecte-ce-que-oreille-ne-peut-pas">
            les sons inaudibles que l&apos;IA capte
          </Link>{" "}
          et la{" "}
          <Link href="/blog/11-pannes-detectables-analyse-sonore-moteur">
            liste des 11 classes détectables
          </Link>
          .
        </p>
      </ArticleLayoutV2>
    </>
  );
}
