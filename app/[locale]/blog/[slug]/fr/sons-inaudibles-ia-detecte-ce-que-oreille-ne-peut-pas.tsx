import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleSonsInaudibles() {
  const faq: FaqItem[] = [
    {
      q: "Mon téléphone peut-il vraiment capter les ultrasons ?",
      a: "Oui, en partie. La plupart des smartphones modernes utilisent des microphones MEMS avec une réponse linéaire jusqu&apos;à 20-22 kHz, et une réponse réduite mais exploitable jusqu&apos;à 24 kHz. Au-delà, la réponse chute. Pour le diagnostic moteur, cette plage est largement suffisante : la quasi-totalité des signatures de panne se trouve entre 50 Hz et 16 kHz.",
    },
    {
      q: "L&apos;oreille humaine entend-elle vraiment jusqu&apos;à 20 kHz ?",
      a: "En théorie oui, dans la jeunesse. En pratique, la limite chute de 1 kHz environ par décennie après 20 ans. A 50 ans, beaucoup de personnes ne dépassent plus 13 kHz. Pire, la sensibilité chute bien avant le seuil : une fréquence à 10 kHz est déjà 20 dB moins audible qu&apos;une fréquence à 1 kHz.",
    },
    {
      q: "Pourquoi parler d&apos;infrasons pour un moteur ?",
      a: "Les grosses masses en rotation — vilebrequin, volant moteur, embrayage — produisent des vibrations très basse fréquence, parfois en dessous de 20 Hz. Ces infrasons sont impossibles à entendre mais un micro les capte. Un desequilibrage de vilebrequin peut apparaître à 12-15 Hz, une zone totalement sourde pour l&apos;oreille.",
    },
    {
      q: "Un micro externe est-il plus précis que celui du téléphone ?",
      a: "Un micro de mesure calibre est plus fidèle, oui, mais le micro de smartphone moderne est suffisant pour le diagnostic. Ce qui compte, c&apos;est que la réponse soit repetable d&apos;une mesure à l&apos;autre. L&apos;IA n&apos;a pas besoin de précision absolue, elle a besoin de cohérence pour comparer vos scans dans le temps.",
    },
    {
      q: "Pourquoi certaines pannes sonnent pareil pour moi ?",
      a: "Parce que votre oreille lisse les différences. Elle ne décompose pas un bruit en fréquences, elle perçoit une texture globale. Deux sons très différents spectralement peuvent vous paraître identiques. Le classifieur SVM, lui, travaille dans un espace à 56 dimensions ou chaque fréquence a son poids propre.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="fr"
        title="Les sons inaudibles : ce que l&apos;IA détecte que votre oreille rate"
        date="2026-04-11"
        author="AutoDiag EU"
        readingTime={9}
        category="Technologie"
      >
        <p>
          Essayez une expérience. Démarrez votre voiture, laissez tourner au
          ralenti, et écoutez attentivement. Vous entendez le moteur, bien
          sur, mais que percevez-vous vraiment ? Un ronronnement régulier. Un
          léger souffle d&apos;échappement. Peut-être un ventilateur qui
          s&apos;enclenche. C&apos;est tout. Pourtant, un microphone place au
          même endroit capte bien plus : environ 4000 fois plus
          d&apos;information par seconde que ce que votre cerveau traite
          consciemment. Cette différence, c&apos;est le terrain de chasse de
          l&apos;IA.
        </p>

        <h2>Le mythe des 20 Hz — 20 kHz</h2>
        <p>
          On répète partout que l&apos;oreille humaine entend de 20 Hz à 20
          kHz. Techniquement exact, mais trompeur. Cette plage n&apos;est
          valable que pour un jeune adulte en bonne santé, dans un silence
          absolu, avec des sons purs et intenses. Dans la vraie vie, la
          sensibilité auditive suit la courbe de Fletcher-Munson : très
          sensible autour de 2-4 kHz (la fréquence de la voix), elle chute
          brutalement dans les basses (10 dB de moins à 100 Hz) et dans les
          aigus (20 dB de moins à 10 kHz). Ajoutez le bruit ambiant de
          l&apos;habitacle, et votre oreille perd la moitié des signatures de
          panne.
        </p>

        <h2>Ce que capte un micro de smartphone</h2>
        <p>
          Un microphone MEMS moderne, celui intégré dans votre téléphone, à
          une réponse plate entre 50 Hz et 18 kHz, avec une extension jusqu&apos;à
          22 kHz. Au-delà, la réponse chute mais l&apos;information reste
          partiellement exploitable jusqu&apos;à 24 kHz pour une IA entraînée.
          En basses fréquences, le micro descend jusqu&apos;à 20 Hz, la ou
          l&apos;oreille ne sent plus que des vibrations dans la poitrine.
          Pour une IA, cette plage élargie signifie accès a des signatures
          invisibles pour un humain.
        </p>

        <h2>Exemples concrets d&apos;inaudibilite</h2>
        <p>
          Un roulement de turbo qui commence à marquer émet un pic spectral
          vers 14-16 kHz, très fin et très bref. Votre oreille, dans un
          habitacle avec le ventilateur, le GPS qui parle, et la route, ne le
          percevra jamais. Le SVM, lui, l&apos;identifie instantanément. Autre
          cas : un piston qui commence à prendre du jeu produit une signature
          harmonique spécifique vers 3 kHz avec une périodicité liée au
          régime moteur. Inaudible au ralenti pour l&apos;oreille, mais très
          clair dans les 40 coefficients MFCC du pipeline.
        </p>

        <h2>Les infrasons : le territoire cache des gros défauts</h2>
        <p>
          En dessous de 20 Hz, vous ne percevez plus des sons, vous percevez
          des vibrations. Un desequilibrage de volant moteur produit une
          oscillation a environ 12-15 Hz qui fait trembler le levier de
          vitesse mais que vous n&apos;identifiez pas comme un &quot;bruit&quot;.
          Le micro, lui, enregistre cette composante basse fréquence et le
          classifieur l&apos;isole dans les caractéristiques spectrales. Même
          logique pour les défauts d&apos;alignement de transmission ou les
          problèmes de supports moteur fatigues.
        </p>

        <h2>Pourquoi 56 caractéristiques ?</h2>
        <p>
          Le pipeline extrait 56 valeurs numériques de chaque enregistrement :
          40 coefficients MFCC qui décrivent le timbre sur l&apos;échelle
          perceptuelle Mel, plus 5 caractéristiques spectrales classiques
          (centroide, bande passante, rolloff, flux, contraste spectral), plus
          quelques métriques temporelles comme l&apos;enveloppe d&apos;énergie
          ou le taux de passage par zéro. Ces 56 nombres sont la photographie
          mathématique du son, suffisante pour qu&apos;un SVM RBF atteigne
          91.3% de précision sur 11 classes.
        </p>

        <h2>Pourquoi votre cerveau vous trompe</h2>
        <p>
          Le cerveau humain fait quelque chose que l&apos;IA ne fait pas : il
          ignore ce qu&apos;il juge peu important. C&apos;est pratique au
          quotidien (sinon vous entendriez chaque vêtement qui frotte contre
          votre peau), mais c&apos;est catastrophique pour le diagnostic.
          Votre cerveau s&apos;habitue au bruit de votre moteur en quelques
          secondes, et au bout d&apos;un mois d&apos;aggravation lente, il a
          déjà intégré le nouveau son comme &quot;normal&quot;. L&apos;IA,
          elle, a 3963 références d&apos;entraînement en tête et ne
          s&apos;habitue a rien.
        </p>

        <h2>La signature ne ment jamais</h2>
        <p>
          Un son peut vous sembler anodin mais contenir une signature
          accablante. C&apos;est tout l&apos;intérêt du scan sonore : vous
          offrir une oreille qui ne fatigue pas, ne s&apos;habitue pas, et
          compare chaque enregistrement a un référentiel statistique. Pour
          aller plus loin, découvrez{" "}
          <Link href="/blog/comment-fonctionne-svm-technologie-scan-sonore">
            comment le SVM traite les données en interne
          </Link>
          , ou la liste complete des{" "}
          <Link href="/blog/11-pannes-detectables-analyse-sonore-moteur">
            11 pannes détectables
          </Link>
          . Si vous voyez un code{" "}
          <Link href="/codes/p0325">P0325</Link>{" "}
          (circuit de sonde cliquetis), un scan sonore confirme souvent la
          présence d&apos;un véritable claquement avant que le capteur ne le
          voie.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
