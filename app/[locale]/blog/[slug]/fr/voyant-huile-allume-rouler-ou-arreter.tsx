import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleVoyantHuileAllume() {
  const faq: FaqItem[] = [
    {
      q: "Rouge ou orange ? Comment distinguer les deux voyants huile ?",
      a: "ROUGE : burette d&apos;huile rouge ou icône avec texte STOP — c&apos;est une alerte de pression d&apos;huile. Vous devez vous arrêter immédiatement, couper le moteur, et ne pas redémarrer avant vérification. ORANGE : niveau d&apos;huile trop bas ou rappel de vidange, selon la voiture. Vérifiez le niveau à la jauge le jour même et complétez si besoin ; ensuite, vous pouvez rouler jusqu&apos;au garage.",
    },
    {
      q: "Combien de temps puis-je rouler avec le voyant rouge allumé ?",
      a: "Zéro minute. Chaque seconde de rotation sans pression d&apos;huile détruit les coussinets, la culasse et les pistons. Le moteur peut casser en moins de 30 secondes en cas de rupture totale de circuit. Coupez immédiatement, laissez refroidir, vérifiez le niveau, et si le niveau est correct, faites remorquer. Ne tentez jamais de rentrer en roulant.",
    },
    {
      q: "Que se passe-t-il si le niveau d&apos;huile est bon mais le voyant reste allumé ?",
      a: "C&apos;est une situation grave. Cela signifie que le circuit ne pressurise plus : pompe à huile défaillante, crépine bouchée, clapet régulateur grippé, ou pression réelle anormale. Le capteur peut aussi être défectueux (chance). Ne prenez pas le risque de rouler pour vérifier — faites remorquer et diagnostiquer. Réparer une pompe coûte 200 à 600 euros, réparer un moteur cassé coûte 10 à 30 fois plus.",
    },
    {
      q: "À quelle fréquence faut-il vérifier le niveau d&apos;huile ?",
      a: "Une fois par mois minimum, une fois par semaine si la voiture consomme. Moteur froid, sur terrain plat, attendre 5 minutes après l&apos;arrêt pour que l&apos;huile redescende. Le niveau doit être entre le min et le max de la jauge. Un écart plus grand que 1 litre entre deux vérifications mensuelles est anormal et mérite un diagnostic.",
    },
    {
      q: "Peut-on mettre de l&apos;huile différente en cas d&apos;urgence ?",
      a: "Oui, mieux vaut une huile un peu différente que pas d&apos;huile du tout. Respectez si possible le grade (exemple 5W30 reste préférable) mais ne bloquez pas la situation pour une question de marque. Après cet appoint d&apos;urgence, faites une vidange complète à la prochaine intervention pour rétablir les spécifications exactes.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="fr"
        title="Voyant huile allumé : rouler ou s&apos;arrêter immédiatement ?"
        date="2026-04-15"
        author="AutoDiag EU"
        readingTime={9}
        category="Diagnostic"
      >
        <p>
          Le voyant huile est le seul voyant pour lequel la bonne réaction
          dépend entièrement de sa couleur. Confondre le rouge et
          l&apos;orange peut coûter entre 5000 et 15000 euros de
          réparation, voire la perte totale du moteur. Ce guide vous
          apprend à les distinguer en deux secondes et à réagir
          correctement selon le cas.
        </p>

        <h2>Voyant rouge : arrêt immédiat obligatoire</h2>
        <p>
          Le voyant rouge représente une burette d&apos;huile rouge ou une
          icône accompagnée du mot STOP. Sa signification : la pression
          d&apos;huile est insuffisante pour lubrifier correctement le
          moteur. Cela peut venir d&apos;un niveau trop bas, d&apos;une
          pompe défaillante, d&apos;une crépine obstruée, ou d&apos;un
          capteur défectueux. Dans les trois premiers cas, chaque seconde
          compte. Les coussinets de vilebrequin et d&apos;arbre à cames
          fonctionnent sur un film d&apos;huile d&apos;une dizaine de
          microns. Sans ce film, le métal frotte sur le métal et les
          pièces se détruisent en quelques dizaines de secondes.
        </p>

        <h2>La procédure d&apos;urgence en 5 étapes</h2>
        <p>
          Étape 1 : mettre le clignotant, se ranger sur le bas-côté en
          toute sécurité. Étape 2 : couper immédiatement le moteur. Étape
          3 : laisser refroidir 5 à 10 minutes. Étape 4 : vérifier le
          niveau d&apos;huile à la jauge. Étape 5 : si le niveau est sous
          le minimum, ajouter de l&apos;huile jusqu&apos;au maximum et
          redémarrer brièvement pour vérifier si le voyant s&apos;éteint.
          Si oui, roulez prudemment jusqu&apos;au garage. Sinon, ou si
          le niveau était déjà correct, faites remorquer.
        </p>

        <h2>Voyant orange : vérifiez le niveau le jour même</h2>
        <p>
          Le voyant orange dit l&apos;une de ces deux choses, selon
          la voiture : le niveau d&apos;huile est bas, ou la
          vidange approche (souvent avec le texte OIL CHANGE
          ou SERVICE). Commencez donc par la jauge :
          si le niveau est bas, complétez avant de repartir.
          S&apos;il est bon, c&apos;est un rappel de vidange et vous pouvez prendre rendez-vous dans les semaines qui suivent. La vidange coûte généralement entre
          60 et 150 euros pour une voiture courante.
        </p>

        <h2>Causes typiques d&apos;un voyant rouge</h2>
        <p>
          Niveau d&apos;huile très bas : la conséquence la plus fréquente,
          souvent due à une consommation progressive négligée. Pompe à
          huile fatiguée : 200 à 600 euros de remplacement. Crépine
          bouchée par des dépôts ou de la calamine : souvent liée à une
          huile trop vieille ou un moteur en souffrance. Capteur de
          pression défectueux : 40 à 150 euros, le plus rassurant des
          scénarios. Clapet régulateur grippé : 150 à 400 euros.
        </p>

        <h2>Conséquences d&apos;un roulage prolongé sans pression</h2>
        <p>
          Après 30 secondes : début de grippage des coussinets. Après 2
          minutes : rayage des cylindres. Après 5 minutes : casse de
          bielle probable. Les dégâts sont irréversibles. Ce qui était
          une pompe à 400 euros devient un moteur à 5000 euros minimum,
          parfois plus. C&apos;est la panne la plus chère liée à une
          erreur humaine simple : continuer à rouler en voyant rouge.
        </p>

        <h2>La consommation d&apos;huile, signe avant-coureur</h2>
        <p>
          Une voiture qui consomme plus d&apos;un demi-litre aux 1000 km
          est en train de vous dire quelque chose. Les causes fréquentes :
          segments de piston usés, joints de queue de soupape, turbo qui
          fuit vers l&apos;admission, joint de culasse naissant. Une
          vérification mensuelle du niveau prévient les surprises. Le scan
          sonore peut détecter certaines de ces usures avant qu&apos;elles
          ne deviennent visibles. Voir{" "}
          
          les 11 pannes détectables par analyse sonore
          
          .
        </p>

        <h2>Prévention active</h2>
        <p>
          Respectez les intervalles de vidange constructeur. Utilisez une
          huile conforme aux spécifications (ACEA, API, approbations
          constructeur). Vérifiez le niveau au moins une fois par mois,
          davantage en cas de long trajet. Gardez un bidon d&apos;huile
          du bon grade dans le coffre — ça peut sauver un moteur. Voir
          aussi{" "}
          
            voyant moteur allumé : que faire
          {" "}
          et{" "}
          <Link href="/codes/p0011">le code P0011</Link> sur les
          distributions variables qui peuvent accompagner des problèmes
          d&apos;huile.
        </p>

        <h2>Cas particulier : voyant au démarrage</h2>
        <p>
          Beaucoup de voitures allument tous les voyants 2 secondes au
          démarrage pour tester les ampoules. Le voyant huile rouge
          s&apos;éteint dès que le moteur tourne. S&apos;il reste allumé
          plus de 3 secondes après le démarrage, traitez ça comme un
          voyant actif et appliquez la procédure d&apos;urgence. Ne pas
          hésiter, ne pas attendre, ne pas rouler pour tester.
        </p>

        <h2>Le réflexe qui sauve</h2>
        <p>
          Couleur rouge = stop immédiat. Couleur orange = jauge
          le jour même, puis rendez-vous. Si vous devez retenir une seule chose de cet
          article, c&apos;est celle-là. Cette règle a sauvé plus de
          moteurs que n&apos;importe quelle technologie de diagnostic.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
