import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function Article10CodesDefautFrequentsEurope() {
  const faq: FaqItem[] = [
    {
      q: "Quel est le code défaut OBD2 le plus fréquent en Europe ?",
      a: "Le code le plus fréquent est P0420 — efficacité du catalyseur sous le seuil (banc 1). Il apparaît sur près d'une voiture essence sur trois au-delà de 150 000 km. Cause principale : sonde lambda arrière fatiguée ou catalyseur usé.",
    },
    {
      q: "Ces codes défaut peuvent-ils endommager le moteur ?",
      a: "La plupart ne sont pas graves à court terme, mais certains le deviennent si on les ignore. Un P0300 (ratés d'allumage) peut détruire le catalyseur en quelques semaines. Un P0171 prolongé peut user prématurément les soupapes. Un P0128 non résolu maintient le moteur à basse température, ce qui augmente l'usure.",
    },
    {
      q: "Combien coûte en moyenne la réparation de ces codes ?",
      a: "Les fourchettes varient beaucoup. Un P0442 (petite fuite EVAP) coûte souvent 0 euro (revisser le bouchon). Un P0171 peut coûter de 20 à 300 euros selon la cause. Un P0420 coûte entre 150 euros (sonde lambda) et 1 500 euros (catalyseur complet). Un P0300 coûte entre 50 et 800 euros selon qu'il faut changer les bougies ou les bobines.",
    },
    {
      q: "Puis-je effacer ces codes moi-même avec un dongle ELM327 ?",
      a: "Oui, un dongle ELM327 compatible OBD2 permet d'effacer les codes défaut. Mais attention : effacer sans réparer est inutile, les codes reviendront. De plus, effacer juste avant un contrôle technique met les moniteurs OBD en état 'non prêts', ce qui est refusé au CT.",
    },
    {
      q: "Quelle est la différence entre un code générique et un code constructeur ?",
      a: "Un code générique commence par un 0 en deuxième position (P0420) et signifie la même chose sur toutes les marques. Un code constructeur commence par 1 (P1420) et est spécifique à la marque : P1420 chez Toyota n'a pas la même signification que chez Ford. AutoDiag EU reconnaît les deux types.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
      locale="fr"
        title="Les 10 codes défaut OBD2 les plus fréquents en Europe"
        date="2026-04-10"
        author="AutoDiag EU"
        readingTime={11}
        category="Codes défaut"
      >
        <p>
          Si vous branchez un outil de diagnostic sur une voiture au hasard
          en France, en Allemagne ou en Espagne, vous tomberez dans 80% des
          cas sur les mêmes dix codes défaut. Ce n&apos;est pas un hasard :
          ces codes correspondent aux pannes les plus courantes d&apos;un
          moteur vieillissant, aux composants d&apos;usure classiques, et
          aux points faibles partagés par la majorité des constructeurs
          européens. Les connaître, c&apos;est diagnostiquer votre voiture
          sans même ouvrir l&apos;app. Voici le top 10, dans l&apos;ordre
          de fréquence réelle observée sur le terrain.
        </p>

        <h2>1. <Link href="/codes/p0420">P0420</Link> — Efficacité catalyseur sous le seuil</h2>
        <p>
          Le roi incontestable. Présent sur près d&apos;une voiture essence
          sur trois au-delà de 150 000 km. Le calculateur compare le signal
          de la sonde lambda avant et celui de la sonde lambda arrière : si
          les deux signaux se ressemblent trop, c&apos;est que le
          catalyseur ne &laquo; travaille &raquo; plus. Cause principale :
          sonde lambda arrière fatiguée, catalyseur usé, ou plus rarement
          un défaut d&apos;étanchéité de l&apos;échappement en amont. Coût :
          de 150 euros (sonde) à 1 500 euros (catalyseur complet).
        </p>

        <h2>2. <Link href="/codes/p0171">P0171</Link> — Mélange trop pauvre (banc 1)</h2>
        <p>
          Le deuxième plus fréquent, surtout sur les moteurs essence
          atmosphériques et turbo « downsizés ». Le moteur reçoit trop
          d&apos;air par rapport au carburant. Causes fréquentes : prise
          d&apos;air au collecteur d&apos;admission, capteur MAF encrassé,
          injecteur qui dose mal, ou pompe à essence fatiguée. Premier
          geste : nettoyer le MAF (10 euros de produit). Si ça ne suffit
          pas, chercher la prise d&apos;air avec une machine à fumée.
        </p>

        <h2>3. <Link href="/codes/p0300">P0300</Link> — Ratés d&apos;allumage aléatoires</h2>
        <p>
          Le plus ressenti : le moteur vibre, il a des à-coups, il broute.
          Aléatoire veut dire que le calculateur ne peut pas isoler un
          cylindre précis. Causes : bougies usées (80% des cas sur les
          moteurs essence au-delà de 60 000 km sans changement), bobines
          fatiguées, rampe d&apos;injection sale. Danger : les ratés
          détruisent le catalyseur. À traiter rapidement.
        </p>

        <h2>4. <Link href="/codes/p0442">P0442</Link> — Petite fuite EVAP</h2>
        <p>
          Le plus bénin de la liste. Le système EVAP récupère les vapeurs
          d&apos;essence du réservoir pour les brûler dans le moteur. Une
          petite fuite, c&apos;est presque toujours un bouchon de
          réservoir mal vissé ou un joint de bouchon usé. Revisser
          correctement et rouler 50 km suffit dans 60% des cas. Sinon,
          remplacer le bouchon (15 à 40 euros).
        </p>

        <h2>5. <Link href="/codes/p0128">P0128</Link> — Thermostat bloqué ouvert</h2>
        <p>
          Votre moteur ne monte plus en température normale (au-dessus de
          80 degrés). Le thermostat est bloqué en position ouverte, le
          liquide circule en permanence dans le grand circuit. Le moteur
          reste froid, la consommation augmente, et à terme les cylindres
          s&apos;usent plus vite. Remplacement thermostat : 80 à 250 euros
          selon le moteur.
        </p>

        <h2>6. <Link href="/codes/p0401">P0401</Link> — Débit EGR insuffisant</h2>
        <p>
          Classique sur les diesels européens. La vanne EGR recircule une
          partie des gaz d&apos;échappement dans l&apos;admission pour
          réduire les NOx. Avec le temps, elle s&apos;encrasse et ne
          s&apos;ouvre plus correctement. Symptômes : perte de puissance,
          fumées noires à l&apos;accélération, voyant moteur. Nettoyage :
          80 à 200 euros. Remplacement complet : 400 à 900 euros.
        </p>

        <h2>7. <Link href="/codes/p0340">P0340</Link> — Capteur arbre à cames</h2>
        <p>
          Le capteur d&apos;arbre à cames informe le calculateur sur la
          position du cylindre en phase d&apos;allumage. Un capteur
          défaillant, c&apos;est des à-coups, des démarrages difficiles,
          parfois des calages au ralenti. Cause classique : corrosion sur
          le connecteur, fil coupé, ou simplement vieillissement du
          capteur. Pièce : 30 à 120 euros. Main d&apos;œuvre : 30 à 90 minutes.
        </p>

        <h2>8. <Link href="/codes/p0455">P0455</Link> — Grosse fuite EVAP</h2>
        <p>
          Variante plus sérieuse du P0442. Cette fois la fuite est plus
          importante : bouchon cassé, tuyau débranché ou fissuré, valve de
          purge défaillante. Si revisser le bouchon ne résout rien,
          inspectez les durites en caoutchouc dans le compartiment moteur
          et près du réservoir.
        </p>

        <h2>9. <Link href="/codes/p0430">P0430</Link> — Efficacité catalyseur banc 2</h2>
        <p>
          C&apos;est le jumeau du P0420, mais côté banc 2 (sur les moteurs
          V6 ou V8 qui ont deux rangées de cylindres et deux catalyseurs).
          Même logique, mêmes causes, mêmes solutions. Les moteurs Audi,
          Mercedes et Jaguar en sont friands après 180 000 km.
        </p>

        <h2>10. <Link href="/codes/p0507">P0507</Link> — Ralenti trop haut</h2>
        <p>
          Votre voiture tourne à plus de 1 000 tours au ralenti alors
          qu&apos;elle devrait être vers 750-850. Cause fréquente : un boîtier
          papillon encrassé, une prise d&apos;air au collecteur, ou un
          capteur MAF défaillant. Un nettoyage du boîtier papillon (15
          euros de produit, 20 minutes de travail) résout le problème dans
          la moitié des cas.
        </p>

        <h2>Comment utiliser cette liste ?</h2>
        <p>
          Quand votre voyant moteur s&apos;allume, branchez un dongle ELM327
          avec AutoDiag EU et comparez le code affiché à cette liste. Dans
          80% des cas, vous tomberez sur l&apos;un de ces dix. L&apos;app
          vous donnera aussi les causes probables spécifiques à votre
          véhicule, une estimation du coût dans votre pays, et un niveau
          de gravité (peut-on rouler ou faut-il s&apos;arrêter ?). Vous
          arrivez chez le garagiste en sachant déjà ce qui se passe, ce
          qui limite énormément le risque de devis gonflé.
        </p>

        <h2>En résumé</h2>
        <p>
          Ces dix codes défaut couvrent la grande majorité des voyants
          moteur que vous verrez sur une voiture européenne. Avec un
          dongle à 15 euros et l&apos;app AutoDiag EU, vous avez un
          diagnostic précis et une estimation fiable du coût de réparation
          en quelques secondes. Fini les mauvaises surprises au garage.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
