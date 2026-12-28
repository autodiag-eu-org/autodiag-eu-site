import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleConsommationExcessiveCarburant() {
  const faq: FaqItem[] = [
    {
      q: "À partir de quelle différence une consommation est-elle anormale ?",
      a: "Au-delà de 15% d&apos;écart par rapport à la consommation annoncée (WLTP ou constructeur), ou au-delà de 20% de la moyenne que vous aviez habituellement, c&apos;est un signal. Par exemple si votre voiture consomme normalement 6L pour 100 km et qu&apos;elle passe à 7,5L sans changement d&apos;usage, quelque chose a dérivé. Les saisons expliquent une petite partie des variations ; au-delà, il faut chercher.",
    },
    {
      q: "Quelle est la cause la plus fréquente de surconsommation ?",
      a: "Le capteur MAF (débitmètre d&apos;air massique) encrassé. Il envoie une valeur fausse au calculateur, et le mélange n'est plus bien dosé, surtout à l'accélération. Nettoyage au spray spécifique : 15 euros et 10 minutes. Si ça ne suffit pas, remplacement : 80 à 250 euros. Juste après le MAF, on trouve les sondes lambda fatiguées et les pressions de carburant hors plage.",
    },
    {
      q: "Le style de conduite compte-t-il vraiment ?",
      a: "Énormément. Un pied lourd peut doubler la consommation en ville. Les accélérations franches, freinages brutaux et vitesses élevées sur autoroute sont les trois principaux facteurs. À 130 km/h, on consomme nettement plus qu&apos;à 110 km/h. Une conduite souple fait baisser la consommation sans rien changer à la voiture.",
    },
    {
      q: "Comment diagnostiquer via OBD2 ?",
      a: "Les valeurs clés à lire : short term fuel trim (STFT) et long term fuel trim (LTFT). Normalement entre -5% et +5%. Au-delà de +10% durablement, le calculateur enrichit pour compenser une prise d&apos;air ou un capteur qui sous-estime. Au-delà de +20%, c&apos;est critique. Regardez aussi la valeur MAF en g/s à différents régimes et comparez aux valeurs attendues pour votre moteur.",
    },
    {
      q: "Une vidange peut-elle réduire la consommation ?",
      a: "Un peu. Une huile trop vieille augmente les frottements internes et fait monter la consommation. Si vous avez dépassé l&apos;intervalle de vidange de beaucoup, faites-la, vous gagnerez quelques centièmes. Ne comptez pas dessus pour compenser une dérive plus importante — si la consommation a fait un bond, cherchez ailleurs.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="fr"
        title="Consommation excessive de carburant : causes et diagnostic OBD2"
        date="2026-04-15"
        author="AutoDiag EU"
        readingTime={10}
        category="Diagnostic"
      >
        <p>
          Quand la consommation grimpe sans raison apparente, c&apos;est
          rarement une fatalité. Un diagnostic OBD2 méthodique trouve souvent la cause en moins d&apos;une heure. Ce guide
          vous donne la checklist exacte pour identifier le coupable,
          des causes bénignes aux pannes plus sérieuses, avec les
          fourchettes de prix de chaque intervention.
        </p>

        <h2>Vérifier d&apos;abord ce qui coûte zéro</h2>
        <p>
          Avant de sortir l&apos;OBD2, éliminer les fausses alertes.
          Pression des pneus : un sous-gonflage de 0,5 bar suffit à augmenter la consommation. Filtre à air : un filtre colmaté peut
          coûter 0,3 à 0,5 litre aux 100 km. Barres de toit ou coffre de
          toit : jusqu&apos;à 1,5 litre de plus sur autoroute. Essence
          de mauvaise qualité ou mélange avec de l&apos;E85 non prévu :
          ça existe plus souvent qu&apos;on ne le croit. Conditions
          météo : l&apos;hiver, le froid et les pneus neige ajoutent
          naturellement 0,5 à 1 litre.
        </p>

        <h2>Le scan OBD2 : fuel trims avant tout</h2>
        <p>
          Les fuel trims sont les indicateurs les plus parlants. STFT
          (court terme) est la correction instantanée, LTFT (long terme)
          est la moyenne apprise. Normalement les deux sont entre -5% et
          +5%. Si le LTFT dépasse +10% durablement, le calculateur enrichit
          pour compenser quelque chose. Cherchez : prise d&apos;air non
          mesurée (durite, collecteur, joint d&apos;admission), capteur
          MAF qui sous-estime, sonde lambda amont fatiguée, pression de
          carburant basse. Voir le code{" "}
          <Link href="/codes/p0171">P0171</Link> qui accompagne
          typiquement ces dérives.
        </p>

        <h2>MAF et MAP : les capteurs de mesure d&apos;air</h2>
        <p>
          Le capteur MAF (débitmètre massique) ou MAP (pression
          d&apos;admission) indique au calculateur la quantité
          d&apos;air qui entre dans le moteur. S&apos;il ment, le
          mélange est faussé. Un MAF encrassé sous-estime le débit, le
          calculateur applique moins de carburant, puis la sonde lambda le voit et il corrige. En roulant régulièrement, le mélange redevient presque juste, mais la correction reste élevée. À froid ou à pleine charge, quand la sonde ne guide plus le calculateur, le dosage est faux : c&apos;est là que la voiture marche mal et peut consommer plus. Nettoyage au
          spray dédié : 15 euros et 10 minutes. Un MAF au-delà de 200000
          km mérite un remplacement même après nettoyage.
        </p>

        <h2>Sondes lambda : le relais de la régulation</h2>
        <p>
          La sonde amont pilote la régulation du mélange à chaque
          seconde. Une sonde fatiguée (plus de 150000 km) réagit
          lentement, le calculateur régule moins bien, la consommation
          dérive. Le remplacement coûte 80 à 200 euros la pièce, plus
          la pose. Les sondes universelles (NTK, Bosch) sont aussi
          performantes que les pièces constructeur à prix divisé par
          deux. Voir{" "}
          
            le coût de réparation du catalyseur P0420
          {" "}
          qui discute aussi des lambdas.
        </p>

        <h2>Injecteurs fatigués ou encrassés</h2>
        <p>
          Sur diesel, les injecteurs fuient légèrement avec l&apos;âge et
          envoient plus de carburant que prévu. Sur essence, ils peuvent
          s&apos;encrasser et pulvériser moins bien. Dans les deux cas,
          la consommation monte. Un nettoyage au banc (50 à 100 euros
          par injecteur) remet souvent d&apos;aplomb les injecteurs
          essence. Pour les diesel, le test de débit de retour identifie
          directement les injecteurs fautifs.
        </p>

        <h2>EGR et systèmes de dépollution</h2>
        <p>
          Une vanne EGR bloquée ouverte dilue l&apos;air admis et fait
          monter la consommation. Une EGR bloquée fermée sature les NOx
          mais ne touche pas la consommation. Un FAP colmaté augmente
          la contre-pression d&apos;échappement et donc le travail
          moteur : consommation en hausse notable. Un diagnostic OBD2
          lit les positions EGR et les dérives, mais seul un test route
          confirme.
        </p>

        <h2>Pneus, freins et train roulant</h2>
        <p>
          Un étrier grippé qui laisse traîner la plaquette sur le disque
          crée une résistance permanente — chauffe excessive d&apos;un
          côté, usure inégale, consommation en hausse. Un roulement très
          fatigué produit aussi de la résistance au roulement. Des
          pneus neige laissés en été font monter la conso de 0,5 litre.
          Voir{" "}
          
          détecter un bruit de roulement
          
          .
        </p>

        <h2>Style de conduite : le facteur numéro un</h2>
        <p>
          Avant de chercher une panne, interrogez-vous sur vos
          habitudes. Avez-vous changé de trajet ? De conditions ?
          Faites-vous plus de courts trajets ? L&apos;écoconduite fait aussi baisser la consommation d&apos;un même véhicule. Anticiper,
          lever le pied à temps, rouler à 110 plutôt que 130, couper le
          moteur à l&apos;arrêt prolongé, tout ça cumulé fait une vraie
          différence. Voir aussi{" "}
          <Link href="/blog/diagnostic-preventif-economiser-milliers-euros">
            le diagnostic préventif et ses économies concrètes
          </Link>
          .
        </p>

        <h2>Quand faire appel à un pro</h2>
        <p>
          Si après vérification des points ci-dessus la consommation
          reste anormale, un passage chez un mécanicien avec un
          outil de diagnostic avancé permet de lire les modes constructeur et
          d&apos;accéder à des paramètres que l&apos;OBD2 standard
          n&apos;expose pas. Comptez 50 à 100 euros pour un diagnostic
          moteur sérieux, largement rentable sur la facture de
          carburant économisée dans les mois suivants.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
