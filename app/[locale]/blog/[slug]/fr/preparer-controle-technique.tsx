import { ArticleLayout } from "../_shared/ArticleLayout";

export function ArticlePreparerControleTechnique() {
  return (
    <ArticleLayout
      title="Préparer son contrôle technique : la checklist complète"
      date="2026-03-10"
      author="AutoDiag EU"
      readingTime={9}
      category="Guide pratique"
    >
      <p>
        Le contrôle technique, c&apos;est un peu le jour de l&apos;examen pour
        votre voiture. En France, en Allemagne ou en Suisse, les règles ne
        sont pas exactement les mêmes, mais l&apos;idée est la même : vérifier
        que votre véhicule est en bon état et qu&apos;il ne représente pas un
        danger sur la route. Et comme pour un examen, mieux vaut se préparer.
        On va tout passer en revue ensemble, point par point, comme si on
        faisait le tour de votre voiture dans le garage.
      </p>

      <h2>Le contrôle technique par pays</h2>
      <p>
        Avant de commencer la checklist, un petit rappel sur les différences
        entre pays, parce que ça peut changer beaucoup de choses :
      </p>

      <h3>France — Contrôle technique (CT)</h3>
      <p>
        Obligatoire tous les 2 ans après les 4 premières années du véhicule.
        Le contrôle dure environ 45 minutes et couvre 133 points de contrôle
        répartis en 10 catégories. Depuis mai 2018, c&apos;est devenu plus
        strict avec l&apos;ajout de nombreux points sur les émissions et la
        pollution. Un véhicule peut recevoir une
        &laquo; défaillance critique &raquo; qui interdit de rouler
        immédiatement. Le coût moyen est de 78 euros, mais ça varie de 50 à
        100 euros selon les centres et les régions. Si votre voiture échoue,
        vous avez 2 mois pour faire les réparations et passer la
        contre-visite (environ 15 à 30 euros).
      </p>

      <h3>Allemagne — TÜV (Hauptuntersuchung / HU)</h3>
      <p>
        Les Allemands sont réputés pour leur rigueur, et le TÜV ne fait pas
        exception. Contrôle tous les 2 ans également, mais les critères sont
        souvent plus stricts qu&apos;en France, surtout sur l&apos;usure des
        composants. Le contrôle inclut systématiquement une mesure des
        émissions (AU — Abgasuntersuchung). Le coût est d&apos;environ 100 à
        150 euros selon le véhicule et l&apos;organisme (TÜV, DEKRA, GTÜ ou
        KÜS). Un point important : en Allemagne, si votre TÜV est expiré de
        plus de 2 mois, vous risquez une amende. Et si un policier vous
        contrôle avec un TÜV expiré, ça peut aller jusqu&apos;à 60 euros
        d&apos;amende et un point au registre de Flensburg.
      </p>

      <h3>Suisse — MFK (Motorfahrzeugkontrolle)</h3>
      <p>
        Le contrôle suisse a ses particularités. Le premier contrôle a lieu
        après 5 ans, le deuxième 3 ans plus tard, et ensuite tous les 2
        ans. Il est effectué par les services cantonaux des automobiles, pas
        par des centres privés. Le coût varie de 40 à 80 CHF selon les
        cantons. La Suisse est particulièrement attentive aux émissions, aux
        freins et à l&apos;état général du véhicule. Un avantage : le
        contrôleur vous explique souvent en détail ce qui ne va pas, c&apos;est
        plus pédagogique qu&apos;en France.
      </p>

      <h2>La checklist complète — point par point</h2>

      <h3>1. L&apos;éclairage — la première chose vérifiée</h3>
      <p>
        C&apos;est souvent le premier point contrôlé et l&apos;un des motifs
        les plus fréquents de refus. Faites le tour de votre voiture avec
        quelqu&apos;un qui appuie sur les commandes pendant que vous vérifiez
        de l&apos;extérieur :
      </p>
      <ul>
        <li>Feux de croisement (les deux fonctionnent ?)</li>
        <li>Feux de route</li>
        <li>Feux de position avant et arrière</li>
        <li>Clignotants avant, arrière, et latéraux (si équipé)</li>
        <li>Feux stop (les trois, y compris le troisième feu stop)</li>
        <li>Feux de recul</li>
        <li>Feux de brouillard arrière (obligatoire en France)</li>
        <li>Éclairage de plaque d&apos;immatriculation</li>
        <li>Réglage de la hauteur des phares (le correcteur doit fonctionner)</li>
      </ul>
      <p>
        Astuce : une ampoule H7 coûte entre 5 et 15 euros et se change en 10
        minutes sur la plupart des voitures. C&apos;est la réparation la moins
        chère pour éviter un échec. Si vos phares sont jaunes et opaques,
        un kit de rénovation (20 euros) peut faire la différence.
      </p>

      <h3>2. Le freinage — la sécurité avant tout</h3>
      <p>
        Le système de freinage est contrôlé en profondeur. Voici ce que le
        contrôleur va vérifier et ce que vous pouvez vérifier vous-même :
      </p>
      <ul>
        <li>
          Épaisseur des plaquettes (minimum légal 2 mm, mais remplacez dès
          4 mm pour être tranquille)
        </li>
        <li>
          État des disques (pas de sillon profond, pas de fissure, épaisseur
          minimale respectée)
        </li>
        <li>Flexibles de frein (pas de fissure, pas de fuite)</li>
        <li>
          Niveau de liquide de frein (entre min et max, pas de couleur noire)
        </li>
        <li>Frein à main (doit immobiliser le véhicule sur la pente du banc)</li>
        <li>
          Équilibrage gauche/droite (les deux roues d&apos;un même essieu
          doivent freiner de façon égale, écart max 30% environ)
        </li>
      </ul>
      <p>
        Le coût d&apos;un changement de plaquettes : 80 à 200 euros par
        essieu en garage, 20 à 60 euros en pièces si vous le faites
        vous-même. Les disques : 100 à 300 euros par essieu en garage.
      </p>

      <h3>3. Les émissions — le point qui fait échouer</h3>
      <p>
        Depuis le durcissement des normes, c&apos;est LE point critique,
        surtout pour les diesels. Le contrôleur va mesurer les émissions de
        votre pot d&apos;échappement :
      </p>
      <ul>
        <li>
          Diesel : opacité des fumées. Si votre filtre à particules (FAP) est
          encrassé, ça peut dépasser les seuils. Faites une régénération FAP
          avant le CT : roulez 20 minutes à 3 000 tours/min sur autoroute.
        </li>
        <li>
          Essence : mesure du CO, CO2, HC et lambda. Un catalyseur fatigué ou
          une sonde lambda défaillante peut vous faire échouer.
        </li>
        <li>
          Fuite d&apos;échappement : vérifiez visuellement sous la voiture.
          Toute fuite avant le catalyseur est un motif de refus.
        </li>
      </ul>
      <p>
        C&apos;est ici que l&apos;OBD2 devient votre meilleur ami. Un code
        P0420 (catalyseur) ou P0401 (vanne EGR) avant le CT, ça veut dire
        &laquo; réparation obligatoire avant le passage &raquo;. AutoDiag EU
        vous le dit clairement.
      </p>

      <h3>4. Les pneus — souvent sous-estimés</h3>
      <ul>
        <li>
          Profondeur de sculpture : minimum légal 1,6 mm, mais à 3 mm votre
          distance de freinage augmente déjà de 20% sur sol mouillé
        </li>
        <li>Pas de hernie, pas de coupure visible sur les flancs</li>
        <li>Les 4 pneus du même type (pas de mélange radial/diagonal)</li>
        <li>Pneus de même dimension sur un même essieu</li>
        <li>
          Pression correcte (vérifiez à froid, les pressions sont indiquées
          sur le montant de porte conducteur)
        </li>
      </ul>

      <h3>5. La direction et la suspension</h3>
      <ul>
        <li>Pas de jeu excessif dans la direction</li>
        <li>
          Rotules et biellettes de direction en bon état (pas de bruit de
          claquement en tournant le volant)
        </li>
        <li>
          Amortisseurs fonctionnels (faites le test : appuyez fort sur un
          coin de la voiture et relâchez — si elle rebondit plus d&apos;une
          fois, les amortisseurs sont fatigués)
        </li>
        <li>Soufflets de direction assistée intacts</li>
        <li>Pas de fuite de liquide de direction</li>
      </ul>

      <h3>6. La visibilité</h3>
      <ul>
        <li>Pare-brise sans impact dans le champ de vision du conducteur</li>
        <li>Essuie-glaces en bon état (pas de traces, bon contact)</li>
        <li>Lave-glace fonctionnel (réservoir rempli)</li>
        <li>Rétroviseurs intacts et bien fixés</li>
      </ul>

      <h3>7. La structure et la carrosserie</h3>
      <ul>
        <li>Pas de corrosion perforante (rouille qui traverse la tôle)</li>
        <li>Points d&apos;ancrage des ceintures en bon état</li>
        <li>Plancher sans trou</li>
        <li>Fixation correcte du pare-chocs</li>
      </ul>

      <h3>8. Les éléments de sécurité</h3>
      <ul>
        <li>Toutes les ceintures de sécurité fonctionnelles (elles se bloquent, elles s&apos;enroulent)</li>
        <li>Pas de voyant airbag allumé</li>
        <li>Klaxon fonctionnel</li>
        <li>Triangle de signalisation et gilet jaune présents (obligatoires en France)</li>
      </ul>

      <h2>Comment l&apos;OBD2 vous aide à préparer le CT</h2>
      <p>
        Beaucoup de gens ne le savent pas, mais le contrôleur technique
        branche lui aussi un outil OBD2 sur votre voiture pendant le contrôle.
        Il vérifie deux choses essentielles :
      </p>
      <ul>
        <li>
          <strong>Les codes défaut actifs</strong> : certains codes sont
          éliminatoires. Un code lié aux émissions (P04xx), au système
          d&apos;airbag (B0xxx), ou à l&apos;ABS (C0xxx) peut entraîner un
          refus.
        </li>
        <li>
          <strong>Les moniteurs de préparation</strong> : le calculateur doit
          avoir terminé ses auto-tests. Si vous venez d&apos;effacer les
          codes, les moniteurs ne sont &laquo; pas prêts &raquo; et le
          contrôleur le voit. Il faut rouler environ 50 à 100 km en conditions
          variées (ville + route + autoroute) pour que tous les moniteurs
          passent au vert.
        </li>
      </ul>
      <p>
        Avec AutoDiag EU, vous pouvez vérifier tout ça avant d&apos;aller au
        centre de contrôle. L&apos;app vous montre les codes actifs, les
        moniteurs de préparation, et vous dit clairement si votre voiture est
        prête ou pas. Pas de mauvaise surprise le jour J.
      </p>

      <h2>Le calendrier idéal de préparation</h2>
      <p>
        Idéalement, commencez à préparer votre CT 3 à 4 semaines avant la
        date. Ça vous laisse le temps de :
      </p>
      <ul>
        <li>Semaine 1 : faire un scan OBD2 complet avec AutoDiag EU, identifier les problèmes</li>
        <li>Semaine 2 : commander les pièces si nécessaire, faire les petites réparations (ampoules, essuie-glaces, lave-glace)</li>
        <li>Semaine 3 : faire les réparations plus importantes (plaquettes, pneus, etc.)</li>
        <li>Semaine 4 : refaire un scan pour vérifier que tout est OK, rouler 100 km pour les moniteurs de préparation</li>
      </ul>

      <h2>Les coûts à prévoir</h2>
      <p>
        En moyenne, les Français dépensent entre 200 et 400 euros pour
        préparer leur voiture au CT (réparations incluses). Les postes les
        plus courants :
      </p>
      <ul>
        <li>Ampoules : 5 à 30 euros</li>
        <li>Essuie-glaces : 15 à 40 euros</li>
        <li>Plaquettes de frein : 20 à 60 euros (pièces seules)</li>
        <li>Pneus : 50 à 150 euros par pneu</li>
        <li>Liquide de frein (purge) : 60 à 100 euros en garage</li>
        <li>Régénération FAP : gratuit si vous roulez sur autoroute, 150 à 300 euros en garage si trop encrassé</li>
      </ul>
      <p>
        Le diagnostic OBD2 avec AutoDiag EU ? Gratuit. Et ça peut vous éviter
        une contre-visite à 30 euros (plus le temps perdu et le stress).
      </p>

      <h2>Les 5 motifs de refus les plus fréquents</h2>
      <p>Voici ce qui fait échouer le plus de voitures :</p>
      <ul>
        <li><strong>Éclairage défaillant</strong> — 22% des refus. C&apos;est bête, c&apos;est facile à réparer, et pourtant c&apos;est la première cause.</li>
        <li><strong>Émissions polluantes excessives</strong> — 18% des refus. Surtout les diesels anciens.</li>
        <li><strong>Freinage insuffisant</strong> — 15% des refus. Plaquettes usées ou déséquilibre.</li>
        <li><strong>Visibilité</strong> — 12% des refus. Pare-brise fissuré, essuie-glaces morts.</li>
        <li><strong>Suspension / direction</strong> — 10% des refus. Jeu dans la direction, amortisseurs fatigués.</li>
      </ul>

      <h2>En résumé</h2>
      <p>
        Le contrôle technique n&apos;est pas un piège — c&apos;est une
        vérification de sécurité. En vous préparant correctement, vous
        maximisez vos chances de passer du premier coup et vous évitez les
        mauvaises surprises (et les dépenses inutiles). Un scan OBD2 avant le
        CT, c&apos;est comme réviser avant un examen : ça ne garantit pas le
        résultat, mais ça met toutes les chances de votre côté.
      </p>
    </ArticleLayout>
  );
}
