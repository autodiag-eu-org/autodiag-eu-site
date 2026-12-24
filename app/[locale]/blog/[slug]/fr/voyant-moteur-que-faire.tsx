import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleVoyantMoteurQueFaire() {
  const faq: FaqItem[] = [
    {
      q: "Mon voyant moteur est allumé, est-ce que je peux rouler ?",
      a: "Si le voyant est orange fixe, vous pouvez rouler mais faites un diagnostic rapidement. Si le voyant clignote, roulez doucement jusqu'à un garage : cela signale généralement des ratés d'allumage qui peuvent détruire le catalyseur en quelques dizaines de kilomètres. Si un voyant rouge s'allume (température, pression d'huile), arrêtez-vous immédiatement.",
    },
    {
      q: "Combien coûte la lecture d'un code défaut en garage ?",
      a: "En France, la lecture d'un code défaut en garage coûte entre 30 et 80 euros selon l'atelier. Chez les concessions, la facture peut monter à 100 euros. Avec un dongle ELM327 (à partir de 15 euros) et l'application AutoDiag EU, vous lisez vos codes gratuitement, autant de fois que vous voulez.",
    },
    {
      q: "Effacer le code fait-il disparaître le problème ?",
      a: "Non. Effacer un code défaut éteint le voyant temporairement, mais si la cause n'est pas corrigée, le code reviendra après 50 à 200 kilomètres. Pire : juste avant un contrôle technique, effacer les codes met le calculateur en état 'moniteurs non prêts', ce que le contrôleur détecte immédiatement.",
    },
    {
      q: "Le voyant moteur peut-il s'éteindre tout seul ?",
      a: "Oui, dans certains cas. Si le problème était passager (par exemple un bouchon de réservoir mal vissé provoquant un code P0442), le voyant s'éteint après quelques cycles de démarrage-arrêt une fois le problème résolu. Mais ne comptez pas la-dessus : la majorité des codes nécessitent une intervention.",
    },
    {
      q: "Quels sont les codes défaut les plus courants quand le voyant s'allume ?",
      a: "Les codes les plus fréquents sur les voitures européennes sont P0420 (efficacité du catalyseur), P0171 (mélange trop pauvre), P0300 (ratés d'allumage aléatoires), P0442 (petite fuite EVAP) et P0128 (thermostat). Ensemble, ils représentent environ 60% des voyants moteur allumés.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
      locale="fr"
        title="Voyant moteur allumé : que faire ?"
        date="2026-04-10"
        author="AutoDiag EU"
        readingTime={8}
        category="Guide pratique"
      >
        <p>
          Un petit témoin orange vient de s&apos;allumer sur votre tableau de
          bord. Il ressemble à un moteur stylise, parfois suivi d&apos;un
          point d&apos;exclamation, et vous vous demandez si vous devez vous
          arrêter immédiatement, appeler un dépanneur, ou continuer votre
          route. Respirez : dans 90% des cas, ce voyant ne signifie pas que
          votre voiture va tomber en panne dans les cinq minutes. Mais il
          faut quand même l&apos;écouter. Voici exactement ce qu&apos;il faut
          faire, étape par étape.
        </p>

        <h2>1. Regardez la couleur et le comportement du voyant</h2>
        <p>
          La première information utile, c&apos;est l&apos;état du voyant
          lui-même. Un voyant moteur peut être de trois formes : orange fixe,
          orange clignotant, ou rouge. Chacune a une signification très
          différente, et votre réaction doit s&apos;adapter en conséquence.
        </p>
        <p>
          <strong>Orange fixe :</strong> c&apos;est le cas le plus courant.
          Votre calculateur moteur a détecte une anomalie, mais elle
          n&apos;est pas critique. Vous pouvez rouler normalement, terminer
          votre trajet, rentrer chez vous. Mais dans les jours qui suivent,
          faites un diagnostic pour comprendre le problème. Plus vous
          attendez, plus le petit souci peut devenir une grosse facture.
        </p>
        <p>
          <strong>Orange clignotant :</strong> ça devient sérieux. Le voyant
          clignotant signale presque toujours des ratés d&apos;allumage
          importants. A chaque rate, du carburant non brûlé arrive dans
          l&apos;échappement et surchauffe le catalyseur. En quelques dizaines
          de kilomètres, vous pouvez littéralement faire fondre votre
          catalyseur, ce qui transforme une réparation de 80 euros (bougies)
          en facture de 1 500 euros. Roulez doucement, évitez les fortes
          accélérations, et rejoignez un garage rapidement.
        </p>
        <p>
          <strong>Voyant rouge :</strong> stop. Que ce soit la température
          moteur, la pression d&apos;huile, ou la batterie, un voyant rouge
          signifie un problème immédiat qui peut détruire votre moteur si
          vous continuez. Garez-vous des que possible, coupez le contact,
          et appelez une assistance.
        </p>

        <h2>2. Lisez le code défaut</h2>
        <p>
          Un voyant moteur allumé, c&apos;est comme une notification sur un
          téléphone : ça vous dit qu&apos;il y a quelque chose, mais pas
          quoi. Pour savoir ce qui se passe vraiment, il faut aller lire les
          codes défaut stockes dans le calculateur. Ces codes sont
          standardisés : ils commencent par une lettre (P pour moteur, C pour
          châssis, B pour carrosserie, U pour réseau) suivie de quatre
          chiffres. Un code comme P0420 veut toujours dire la même chose,
          que votre voiture soit une Renault, une BMW ou une Fiat.
        </p>
        <p>
          Pour lire ces codes, vous avez deux options. Option 1 : aller chez
          un garagiste. Comptez entre 30 et 80 euros pour une simple lecture,
          sans aucune réparation. Option 2 : utiliser un dongle ELM327
          Bluetooth (à partir de 15 euros) avec une application comme
          AutoDiag EU. Vous branchez le dongle sur la prise OBD2 de votre
          voiture (sous le volant dans la plupart des cas), vous ouvrez
          l&apos;app, et en dix secondes vous voyez tous les codes actifs,
          expliques en français, avec les causes probables et une estimation
          du coût de réparation.
        </p>

        <h2>3. Identifiez la cause probable</h2>
        <p>
          Certains codes reviennent tellement souvent qu&apos;on peut
          presque les deviner rien qu&apos;en écoutant la voiture. Voici les
          suspects habituels que vous pouvez explorer directement :
        </p>
        <ul>
          <li>
            <Link href="/codes/p0420">P0420 — efficacité catalyseur</Link>{" "}
            : très fréquent sur les voitures de plus de 8 ans, lie a la
            sonde lambda ou au catalyseur lui-même.
          </li>
          <li>
            <Link href="/codes/p0171">P0171 — mélange pauvre</Link> :
            souvent une prise d&apos;air au collecteur ou un capteur MAF
            encrassé.
          </li>
          <li>
            <Link href="/codes/p0300">P0300 — ratés d&apos;allumage</Link>{" "}
            : bougies ou bobines usées dans la majorité des cas.
          </li>
          <li>
            <Link href="/codes/p0442">P0442 — petite fuite EVAP</Link> :
            souvent juste un bouchon de réservoir mal vissé.
          </li>
          <li>
            <Link href="/codes/p0128">P0128 — thermostat</Link> : moteur
            qui ne monte pas en température, thermostat bloqué ouvert.
          </li>
        </ul>
        <p>
          Si votre code correspond à l&apos;un de ces cinq, vous tombez dans
          60% des cas les plus fréquents en Europe. La réparation est souvent
          moins chère que ce que vous imaginez, surtout si vous pouvez la
          faire vous-même sur des interventions simples comme un bouchon de
          réservoir ou un nettoyage de capteur.
        </p>

        <h2>4. Les 5 réflexes immédiats</h2>
        <p>
          Avant même de lire les codes, voici cinq choses à vérifier qui
          peuvent parfois éteindre un voyant moteur sans aucun outil.
          D&apos;abord, revissez correctement le bouchon de votre réservoir
          de carburant. Un bouchon mal vissé est responsable de 20% des
          voyants moteur allumés en Europe. Ensuite, vérifiez le niveau
          d&apos;huile : un niveau trop bas peut déclencher un voyant. Puis
          le niveau de liquide de refroidissement. Écoutez aussi les bruits
          inhabituels au ralenti — un sifflement peut indiquer une prise
          d&apos;air, un cliquetis une bougie défaillante. Enfin, notez si
          vous avez remarque un changement récent : perte de puissance,
          consommation en hausse, démarrage difficile. Ces indices aident
          énormément au diagnostic.
        </p>

        <h2>5. Quand faut-il aller au garage ?</h2>
        <p>
          Tout ce qui touche à la sécurité (freins, direction, airbags) ou
          aux systèmes de dépollution complexes (catalyseur, FAP, vanne EGR
          en panne totale) mérite l&apos;intervention d&apos;un
          professionnel. Mais pour les interventions simples — bougies,
          capteur MAF encrassé, bouchon de réservoir, capteur de température
          — un tutoriel YouTube et un jeu de clés suffisent. L&apos;erreur
          classique est de payer 300 euros chez le garagiste pour une
          intervention à 30 euros de pièce et 15 minutes de travail. AutoDiag
          EU vous aide à faire la différence entre les deux : quand le
          diagnostic indique un simple nettoyage de capteur, vous savez que
          vous pouvez y aller vous-même.
        </p>

        <h2>6. Comment éviter que ça recommence</h2>
        <p>
          La meilleure façon de ne pas voir de voyant moteur allumé, c&apos;est
          l&apos;entretien préventif. Respectez les intervalles de vidange,
          changez vos bougies tous les 60 000 km, nettoyez votre capteur MAF
          une fois par an avec un produit spécifique, et surtout : utilisez
          un carburant de qualité. Beaucoup de pannes liées aux injecteurs et
          au catalyseur viennent d&apos;un carburant souille ou de longues
          périodes sans rouler. Un diagnostic mensuel avec AutoDiag EU prend
          deux minutes et vous permet de détecter les petits soucis avant
          qu&apos;ils deviennent de gros problèmes.
        </p>

        <h2>En résume</h2>
        <p>
          Un voyant moteur allumé n&apos;est pas une condamnation. Regardez
          sa couleur, lisez le code, identifiez la cause, et agissez en
          conséquence. Avec l&apos;app AutoDiag EU et un dongle à 15 euros,
          vous avez un outil de diagnostic professionnel dans votre poche.
          Vous économisez 80 euros à chaque visite évitée au garage pour une
          simple lecture de code, et vous roulez en sachant exactement ce
          qui se passe sous votre capot.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
