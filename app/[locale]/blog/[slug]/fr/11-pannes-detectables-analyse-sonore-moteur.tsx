import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function Article11PannesSonores() {
  const faq: FaqItem[] = [
    {
      q: "Pourquoi 11 classes et pas plus ?",
      a: "Parce que c&apos;est le nombre de classes pour lesquelles nous avons suffisamment de données étiquetées (minimum 250 enregistrements par classe) pour entraîner un modèle SVM fiable. Sous ce seuil, le risque de faux positifs devient trop élevé. Nous ajoutons une classe chaque fois que le dataset atteint le minimum.",
    },
    {
      q: "Le scan peut-il confondre deux pannes ?",
      a: "Oui, c&apos;est la limite naturelle de tout classifieur. Un bruit de roulement à basse fréquence peut être confondu avec un jeu de bielle dans 8% des cas. C&apos;est pour ça que le système affiche toujours une confiance : sous 60%, le résultat est marque &quot;à surveiller&quot; et l&apos;on recommande un second scan.",
    },
    {
      q: "Quelle est la panne la plus facile à détecter ?",
      a: "Les fuites d&apos;air d&apos;admission (air leak) ont la meilleure précision, autour de 96%. Le sifflement aigu et continu est très distinct des autres sons moteur. A l&apos;oppose, les ratées d&apos;allumage (misfire) sont plus difficiles à 87% car elles se confondent parfois avec un ralenti irrégulier normal sur moteur diesel.",
    },
    {
      q: "Combien coûte ignorer un bruit suspect ?",
      a: "Tout dépend de la panne. Une courroie de distribution qui casse sur un moteur a interférences coûte entre 2000 et 8000 euros de réparation. Un roulement de vilebrequin qui lâche détruit le moteur complet, souvent au-delà de 4000 euros. Un sifflement turbo ignore peut coûter 1500 euros de remplacement.",
    },
    {
      q: "Faut-il un moteur froid ou chaud pour le scan ?",
      a: "Les deux sont utiles mais répondent a des questions différentes. Moteur froid, vous détectez les jeux mécaniques et les bruits de démarrage. Moteur chaud à température normale, vous détectez les fuites d&apos;huile, les usures de roulement chauds, et l&apos;état du turbo. Idéal : faire les deux et comparer.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="fr"
        title="11 pannes moteur détectables par analyse sonore IA"
        date="2026-04-11"
        author="AutoDiag EU"
        readingTime={10}
        category="Diagnostic"
      >
        <p>
          Voici la liste complete des 11 classes de pannes que le scan sonore
          AutoDiag EU est aujourd&apos;hui capable de reconnaître. Chacune a
          été entraînée sur plusieurs centaines d&apos;enregistrements réels,
          étiquetés à la main, couvrant des moteurs essence, diesel, GPL,
          hybrides et turbocompresses. Pour chaque panne : la signature
          sonore, le risque si vous l&apos;ignorez, et un ordre de grandeur du
          coût de réparation en Europe.
        </p>

        <h2>1. Claquement moteur (knock)</h2>
        <p>
          Un son métallique, souvent décrit comme &quot;billes dans une
          boîte&quot;, qui apparaît sous charge ou à la reaccleration. Cause
          fréquente : auto-allumage du à un carburant de mauvaise qualité ou
          une sonde cliquetis défaillante, parfois usure de coussinet. Coût :
          de 40 euros (changement bougies) à 3500 euros (réfection bas moteur).
          Le scan distingue un claquement léger (avertissement) d&apos;un
          claquement sévère (arrêt immédiat).
        </p>

        <h2>2. Bruit de roulement (bearing noise)</h2>
        <p>
          Un grondement sourd, à basse fréquence (50-200 Hz), qui varie avec le
          régime moteur. Indique un roulement de bielle, de vilebrequin ou
          d&apos;arbre a cames fatigue. Coût : si détecte tôt, 300 à 800 euros
          de coussinets. Si ignore, casse moteur complete, 3500 à 6000 euros.
          C&apos;est la panne ou la détection précoce rapporte le plus gros
          retour sur investissement.
        </p>

        <h2>3. Fuite d&apos;air d&apos;admission (air leak)</h2>
        <p>
          Un sifflement aigu, continu, souvent plus fort au ralenti qu&apos;a
          haut régime. Une durite d&apos;admission fendue, un joint de
          collecteur fatigue, une prise d&apos;air sur le boîtier papillon.
          Souvent corrélé a un code{" "}
          <Link href="/codes/p0171">P0171 — mélange pauvre</Link>. Coût : 15
          à 200 euros si vous le détectez tôt, contre 400 à 800 euros si la
          sonde lambda finit par morfler.
        </p>

        <h2>4. Fuite d&apos;échappement (exhaust leak)</h2>
        <p>
          Un souffle rythme sur le temps d&apos;explosion, souvent plus fort a
          froid. Joint de collecteur, fissure de flexible, bride relâchée
          après le catalyseur. Impact direct sur la dépollution et souvent sur
          le code{" "}
          <Link href="/codes/p0420">P0420</Link>. Coût : 80 à 450 euros
          selon l&apos;endroit.
        </p>

        <h2>5. Sifflement turbo (turbo whistle)</h2>
        <p>
          Un sifflement aigu qui monte avec la charge, différent du simple
          bruit de compresseur normal. Peut indiquer un jeu d&apos;axe, une
          fuite sur la canalisation d&apos;air, ou un wastegate qui vibre.
          Coût : 200 à 1800 euros selon la panne. A ne jamais ignorer : un
          turbo qui lâche peut envoyer de l&apos;huile dans l&apos;admission
          et détruire le moteur.
        </p>

        <h2>6. Bruit de courroie (belt noise)</h2>
        <p>
          Un grincement ou un crissement, souvent à froid ou par temps humide.
          Courroie d&apos;accessoires glacée, tendeur fatigue, poulie grippée.
          Coût : 30 à 250 euros. Important : une courroie d&apos;accessoires
          qui casse n&apos;est pas dramatique, mais la courroie de distribution
          meritre sa propre catégorie (voir classe 11).
        </p>

        <h2>7. Cliquetis (tick)</h2>
        <p>
          Un tapping rapide et régulier, aligne sur le régime moteur. Souvent
          les poussoirs hydrauliques (niveau d&apos;huile bas, huile trop
          vieille) ou un injecteur encrassé. Coût : une vidange avec huile de
          bonne qualité suffit dans 60% des cas. Sinon, nettoyage injecteurs
          ou changement de poussoirs.
        </p>

        <h2>8. Bruit d&apos;injecteur (injector noise)</h2>
        <p>
          Un claquement sec et rapide, concentre en haut du moteur, présent
          sur les diesels common rail et les injections directes essence.
          Injecteur grippe, ressort fatigue, retour d&apos;injecteur fuyant.
          Coût : 80 euros (nettoyage) à 2000 euros (jeu complet sur certains
          moteurs premium).
        </p>

        <h2>9. Ratées d&apos;allumage (misfire)</h2>
        <p>
          Un battement irrégulier, le moteur qui &quot;trébuché&quot;.
          Signature très proche du code{" "}
          <Link href="/codes/p0300">P0300</Link>. Bougies, bobines, injecteur
          mort, fuite de compression. Coût : 15 euros (une bougie) à 900 euros
          (joint de culasse).
        </p>

        <h2>10. Moteur sain (normal engine)</h2>
        <p>
          Ce n&apos;est pas une panne, mais c&apos;est une classe essentielle :
          elle évite les faux positifs. Quand le scan sort &quot;normal
          engine&quot; avec plus de 80% de confiance, vous savez que rien de
          visible n&apos;est en train de dériver. C&apos;est un bulletin de
          santé, pas un diagnostic.
        </p>

        <h2>11. Bruit de distribution / courroie crantée</h2>
        <p>
          Un bruit différent des courroies d&apos;accessoires : plus sourd,
          souvent masqué par le reste du moteur, visible surtout par
          l&apos;IA qui isole la signature spectrale. Tendeur de distribution
          fatigue, courroie qui commence a saut de dent, galet de renvoi
          grippe. C&apos;est la panne la plus chère a ignorer sur un moteur a
          interférences : 2000 a 8000 euros si elle casse. A lire
          impérativement :{" "}
          <Link href="/blog/courroie-distribution-usee-detecter-par-son">
            détecter une courroie de distribution usée par le son
          </Link>
          .
        </p>

        <h2>Ce qu&apos;il faut retenir</h2>
        <p>
          Ces 11 classes couvrent environ 85% des pannes mécaniques
          rencontrées en clientèle sur des moteurs de moins de 15 ans. Le taux
          de précision global du modèle est de 91.3%. Quand vous voyez une
          prédiction au-dessus de 80%, agissez vite. Entre 60 et 80%, faites
          un second scan dans la semaine pour confirmer. Sous 60%, le système
          reste prudent et affiche &quot;indicatif&quot;. Pour comprendre
          comment fonctionne la détection en profondeur, lisez{" "}
          <Link href="/blog/comment-fonctionne-svm-technologie-scan-sonore">
            la technologie derrière le scan sonore
          </Link>
          .
        </p>
      </ArticleLayoutV2>
    </>
  );
}
