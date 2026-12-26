import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleBatterieFaiblesse() {
  const faq: FaqItem[] = [
    {
      q: "Combien de temps dure une batterie de voiture en moyenne ?",
      a: "Entre 4 et 7 ans pour une batterie au plomb classique en usage normal, 6 à 10 ans pour une AGM de qualité. Les batteries font de moins en moins d'années sur les voitures modernes à cause du Start/Stop et des équipements électroniques nombreux. En zone froide (montagne, nord) la durée de vie baisse de 1 à 2 ans. En ville avec courts trajets, elle peut se réduire à 3 ans.",
    },
    {
      q: "Quels sont les signes d&apos;une batterie fatiguée ?",
      a: "Démarrage lent le matin, surtout par temps froid. Horloge et réglages qui se remettent à zéro. Phares qui faiblissent à l&apos;arrêt moteur. Voyant batterie qui s&apos;allumé par moments. Coupure du Start/Stop qui devient permanente. Bruit de relais qui clique sans démarrage. La perte progressive de CCA (cold cranking amps) est mesurable avec un testeur à 20 euros.",
    },
    {
      q: "Comment tester une batterie soi-même ?",
      a: "Un simple multimètre donne une première indication. Tension au repos après 2h d&apos;arrêt : doit être supérieure à 12,6V (100% charge). En dessous de 12,4V la batterie est à 75%. Sous 12,2V elle est à 50% et déjà dégradée. Pendant le démarrage, la tension ne doit jamais descendre sous 10V. Pour un test de capacité réel, il faut un testeur de charge ou un outil qui mesure la CCA (20 à 60 euros).",
    },
    {
      q: "Dois-je choisir une batterie au plomb ou AGM ?",
      a: "Dépend de votre voiture. Une voiture sans Start/Stop et avec peu d&apos;électronique accepte une batterie au plomb classique, de 80 à 150 euros. Une voiture avec Start/Stop exige une AGM ou EFB (130 à 300 euros) — une batterie au plomb classique ne tiendra pas 18 mois. Ne mettez jamais une batterie au plomb classique sur une voiture conçue pour AGM, vous abîmeriez aussi l&apos;alternateur.",
    },
    {
      q: "Peut-on récupérer une batterie déjà à plat ?",
      a: "Si elle n&apos;est pas trop dégradée, oui. Une charge lente (ampère faible pendant 10 heures) peut réveiller une batterie qui a pris froid ou été déchargée par oubli d&apos;accessoire. Un chargeur intelligent est indispensable pour ne pas la surchauffer. Par contre, si la batterie est sulfatée (plus de 3 ans, déchargée complètement à plusieurs reprises), il n&apos;y a plus grand-chose à faire.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="fr"
        title="Batterie de voiture : signes de faiblesse avant la panne totale"
        date="2026-04-15"
        author="AutoDiag EU"
        readingTime={9}
        category="Diagnostic"
      >
        <p>
          La batterie est le composant qui lâche au pire moment : un
          lundi matin, par temps froid, quand vous devez absolument
          partir. Pourtant, une batterie ne meurt presque jamais
          brutalement. Elle donne des signaux avant-coureurs, parfois
          pendant plusieurs mois. Savoir les reconnaître permet
          d&apos;anticiper le remplacement au lieu de le subir. Ce
          guide détaille chaque signe, chaque test que vous pouvez
          faire, et le bon moment pour changer.
        </p>

        <h2>La règle des trois ans</h2>
        <p>
          Une batterie de voiture commence à donner des signes de
          fatigue vers 3 ans et lâche complètement autour de 4 à 7 ans
          selon l&apos;usage. À partir de 3 ans, faites un test de
          charge chaque automne — avant l&apos;hiver qui est la
          période la plus exigeante. Une batterie qui a passé un été
          brûlant avec beaucoup d&apos;arrêts peut être plus fatiguée
          qu&apos;il n&apos;y paraît.
        </p>

        <h2>Signe 1 : démarrage lent au froid</h2>
        <p>
          Le froid est l&apos;ennemi numéro un. Une batterie fatiguée
          perd jusqu&apos;à 35% de sa capacité à zéro degré et 50% à
          moins 18. Si votre moteur tourne plus lentement en hiver
          qu&apos;en été, c&apos;est le premier signal. Un démarrage
          plus long au matin que l&apos;après-midi est aussi typique.
          Le bruit caractéristique : le démarreur force au lieu de
          tourner franchement.
        </p>

        <h2>Signe 2 : Start/Stop qui refuse de fonctionner</h2>
        <p>
          Les voitures modernes ont un système Start/Stop qui ne
          s&apos;active que si la batterie est en bonne forme. Quand
          votre Start/Stop arrête de fonctionner aux feux rouges sans
          raison, le calculateur a compris que la batterie n&apos;a
          plus les réserves nécessaires pour un redémarrage propre.
          C&apos;est souvent le premier signal visible, et
          malheureusement beaucoup de conducteurs pensent à un bug et
          ignorent l&apos;alerte.
        </p>

        <h2>Signe 3 : horloge et réglages qui sautent</h2>
        <p>
          Quand la batterie passe sous un certain seuil, même les
          réserves destinées aux mémoires électroniques s&apos;épuisent.
          Résultat : horloge qui se remet à zéro, stations radio
          perdues, compteurs d&apos;entretien à zéro, parfois même
          voyants transitoires au démarrage. Si vous devez reprogrammer
          vos stations chaque semaine, la batterie est morte.
        </p>

        <h2>Signe 4 : phares qui faiblissent</h2>
        <p>
          Moteur coupé, phares allumés, ils doivent rester stables
          pendant plusieurs minutes. Si l&apos;intensité baisse
          visiblement en une minute, la batterie ne retient plus la
          charge. Même test avec feux de détresse : ils doivent tenir
          plusieurs dizaines de minutes sans lutter. C&apos;est un test
          simple qui ne demande aucun outil.
        </p>

        <h2>Signe 5 : la tension chute au démarrage</h2>
        <p>
          Avec un multimètre branché aux bornes de la batterie pendant le
          démarrage, vous verrez la tension chuter. Sur une batterie
          saine, elle tombe de 12,6 à 10-11 V le temps du démarrage puis
          remonte. Sur une batterie fatiguée, elle tombe sous 10V et
          reste basse. Sous 9V pendant un démarrage, changez sans
          attendre.
        </p>

        <h2>Tension au repos : le test de base</h2>
        <p>
          Moteur coupé depuis au moins 2 heures, mesurez aux bornes.
          12,7V ou plus : batterie à 100%. 12,5V : 80%. 12,3V : 60%.
          12,0V : 30%. Sous 11,8V : batterie déchargée ou en panne.
          Ces valeurs supposent une batterie 12V classique. Pour une
          AGM, les paliers sont légèrement différents mais le
          principe reste identique.
        </p>

        <h2>Alternateur : le second suspect</h2>
        <p>
          Une batterie qui ne tient pas la charge peut cacher un
          alternateur fatigué. Moteur tournant au ralenti, la tension
          aux bornes doit être entre 13,8 et 14,4V. Plus basse : charge
          insuffisante, l&apos;alternateur est fatigué. Plus haute
          (au-dessus de 15V) : régulateur fou qui surcharge et tue la
          batterie prématurément. Le scan sonore peut détecter un
          alternateur qui commence à siffler. Voir{" "}
          
          les 11 pannes détectables par analyse sonore
          
          .
        </p>

        <h2>Courts trajets : le tueur lent</h2>
        <p>
          Une batterie a besoin d&apos;environ 20 minutes de roulage
          pour récupérer ce que le démarrage lui a pris. Un usage
          quotidien de courts trajets (5 à 10 minutes) la laisse en
          déficit permanent. Elle finit par se sulfater et mourir
          prématurément. Si vous êtes dans ce cas, roulez un peu plus
          loin une fois par semaine ou utilisez un mainteneur de
          charge.
        </p>

        <h2>Remplacer au bon moment</h2>
        <p>
          Ne pas attendre la panne totale. Une batterie qui montre
          deux ou trois signes ci-dessus doit être changée dans le
          mois. Comptez 80 à 300 euros selon type et capacité, plus
          une pose par un pro si votre voiture nécessite un codage
          (BMW, Mercedes, Audi récentes). N&apos;oubliez jamais de
          coder la nouvelle batterie sur ces marques, sinon
          l&apos;alternateur la charge mal et elle meurt vite. Voir
          aussi{" "}
          <Link href="/blog/voyant-huile-allume-rouler-ou-arreter">
            voyant huile allumé : rouler ou s&apos;arrêter
          </Link>{" "}
          pour un autre réflexe sécurité essentiel.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
