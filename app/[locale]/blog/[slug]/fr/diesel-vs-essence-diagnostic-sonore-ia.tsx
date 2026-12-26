import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleDieselVsEssenceSon() {
  const faq: FaqItem[] = [
    {
      q: "Mon diesel est bruyant au ralenti, est-ce normal ?",
      a: "Oui, jusqu&apos;à un certain point. Les diesels produisent naturellement un claquement caractéristique dû à la combustion par compression, surtout à froid. Ce bruit est plus marqué sur les injections directes communes rail modernes. Il devient anormal quand il augmente, quand il prend une tonalité métallique plus aiguë, ou quand il persiste même après chauffe complète.",
    },
    {
      q: "L&apos;IA fait-elle la différence entre un bruit normal de diesel et une panne ?",
      a: "Oui, c&apos;est précisément pour ça qu&apos;on a inclus plusieurs centaines d&apos;enregistrements diesel dans le jeu d&apos;entraînement. Le modèle apprend que ce claquement de base est la norme pour un diesel sain et ne le classe pas comme knock. Il réagit uniquement aux écarts par rapport à cette norme.",
    },
    {
      q: "Un moteur essence très silencieux peut-il cacher une panne ?",
      a: "Oui, absolument. Les moteurs essence modernes sont si silencieux que les débuts de pannes mécaniques passent sous le seuil de perception humaine. Un roulement qui commence à marquer peut être inaudible pendant des mois. Le scan sonore est particulièrement utile sur les moteurs essence pour cette raison : il compense le silence relatif de la mécanique par une analyse fine des harmoniques subtiles.",
    },
    {
      q: "Les fréquences détectées sont-elles différentes selon le carburant ?",
      a: "Oui. Le diesel concentre son énergie dans les basses fréquences (50-400 Hz) à cause du taux de compression élevé et du bruit de combustion. L&apos;essence étalé davantage vers les moyennes et hautes fréquences (200 Hz - 3 kHz). Le modèle SVM apprend ces signatures différentes et les classe correctement dans les deux cas grâce aux 40 coefficients MFCC qui séparent efficacement les deux profils.",
    },
    {
      q: "Et les hybrides ou les bi-carburation GPL ?",
      a: "Les hybrides sont un cas particulier : scannez toujours le moteur thermique en fonctionnement, pas en mode électrique. La bi-carburation GPL peut modifier légèrement la signature à cause d&apos;une combustion plus propre et plus lente, mais le modèle reste fiable dans la majorité des cas. Nous collectons activement des données supplémentaires pour ces motorisations.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="fr"
        title="Diesel ou essence : pourquoi leur diagnostic sonore est différent"
        date="2026-04-11"
        author="AutoDiag EU"
        readingTime={9}
        category="Diagnostic"
      >
        <p>
          Un moteur diesel et un moteur essence ne sonnent pas pareil, et
          ce n&apos;est pas une simple question d&apos;ambiance. Ils
          fonctionnent sur des principes de combustion fondamentalement
          différents, ce qui produit des signatures acoustiques aux
          antipodes l&apos;une de l&apos;autre. Pour un diagnostic sonore
          fiable, il est essentiel que le modèle sache à quel type de
          moteur il a affaire, et qu&apos;il applique les bons critères
          d&apos;analyse. C&apos;est exactement ce que le SVM a appris au
          cours de son entraînement.
        </p>

        <h2>Deux principes de combustion, deux signatures</h2>
        <p>
          Un moteur essence allume son mélange avec une étincelle, dans
          un espace fermi ou l&apos;air et le carburant sont déjà
          mélangés. La combustion est relativement progressive, ce qui
          donne un bruit lisse avec une composante mécanique dominante.
          Un diesel, au contraire, injecte le carburant dans de
          l&apos;air très fortement comprimé (14:1 à 22:1 contre 8:1 à
          11:1 pour l&apos;essence). L&apos;auto-inflammation du
          carburant produit un pic de pression rapide, quasi-explosif, qui
          génère un bruit de combustion très marqué. C&apos;est ce qui
          donne au diesel son caractère &quot;claquant&quot; typique.
        </p>

        <h2>Les fréquences dominantes</h2>
        <p>
          Sur un scan moteur diesel, l&apos;énergie spectrale se
          concentre entre 50 et 400 Hz, avec des harmoniques marquées
          jusqu&apos;à 2 kHz. Les MFCC reflètent cette concentration dans
          les basses fréquences. Sur un moteur essence, l&apos;énergie
          est plus étalée, avec des composantes significatives de 200 Hz
          jusqu&apos;à 3-4 kHz. Cette différence de distribution
          spectrale est si marquée qu&apos;un humain peut presque
          deviner le type de moteur à l&apos;oreille. Le SVM, lui, le
          sait avec certitude à partir des premiers coefficients MFCC.
        </p>

        <h2>Ce que le diesel cache</h2>
        <p>
          Le bruit de combustion diesel est si présent qu&apos;il
          masque beaucoup de signatures de pannes. Un début de
          claquement de bielle sur un diesel est difficile à entendre
          car il se fond dans le bruit normal du moteur. C&apos;est ici
          que le scan sonore apporte le plus : il sépare
          mathématiquement la signature de la combustion normale de
          celle de la panne, même quand elles partagent partiellement la
          même bande de fréquence. Sur diesel, les écarts les plus
          significatifs à surveiller sont le knock au-dessus du bruit de
          base, les injecteurs qui prennent du jeu, et les roulements
          de vilebrequin.
        </p>

        <h2>Ce que l&apos;essence laisse entendre</h2>
        <p>
          L&apos;essence étant beaucoup plus silencieuse, les débuts de
          pannes y sont souvent audibles plus tôt pour un humain —
          mais aussi plus confondus. Un léger sifflement peut être un
          turbo, une fuite d&apos;admission, une courroie
          d&apos;accessoires, ou même une fuite de collecteur. L&apos;IA
          est particulièrement utile sur ces moteurs pour trancher
          rapidement entre plusieurs candidats. Les classes les plus
          utiles en essence sont air leak, turbo whistle, belt noise et
          misfire.
        </p>

        <h2>Les pannes qui ne touchent qu&apos;un type de moteur</h2>
        <p>
          Certaines pannes sont exclusives à un type. Le claquement
          d&apos;injecteur common rail est spécifique au diesel et à
          certains moteurs à injection directe essence récents. La
          détonation (preignition) est quasi exclusivement essence. Le
          ratage turbo par encrassement FAP est diesel. Le phénomène de
          LSPI (low-speed preignition) est spécifique à certains moteurs
          essence turbocompressés à injection directe. Notre modèle
          connaît ces spécificités et adapte les seuils selon le
          contexte déclaré par l&apos;utilisateur.
        </p>

        <h2>Les codes OBD2 qui changent de signification</h2>
        <p>
          Un même code n&apos;a pas toujours la même implication en
          diesel et en essence. Le code{" "}
          <Link href="/codes/p0300">P0300</Link>{" "}
          de ratés d&apos;allumage existe sur diesel mais indique
          plutôt un problème d&apos;injection ou de compression, pas de
          bougies. Le code{" "}
          <Link href="/codes/p0420">P0420</Link>{" "}
          d&apos;efficacité catalyseur est différent sur diesel
          (DPF/SCR) et essence (trois voies). La couche 5 de fusion OBD2
          tient compte de ces différences quand elle enrichit la
          prédiction audio.
        </p>

        <h2>Précision comparée</h2>
        <p>
          Sur le jeu de test, la précision moyenne du modèle est de
          91.3%. Détaillée par type de moteur, elle est d&apos;environ
          92% sur essence et 90% sur diesel. L&apos;écart est léger et
          s&apos;explique par la difficulté intrinsèque à détecter des
          anomalies sur un moteur déjà bruyant. On compense cette
          difficulté en collectant progressivement plus de données
          diesel avec des labels fins. Pour aller plus loin,
          consultez{" "}
          <Link href="/blog/comment-fonctionne-svm-technologie-scan-sonore">
            la technologie derrière le scan sonore
          </Link>{" "}
          et notre article sur{" "}
          <Link href="/blog/bruit-claquement-moteur-causes-diagnostic-ia">
            le claquement moteur
          </Link>
          . Un code{" "}
          <Link href="/codes/p0128">P0128</Link>{" "}
          sur un diesel peut aussi biaiser le scan via un ventilateur
          qui tourne anormalement.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
