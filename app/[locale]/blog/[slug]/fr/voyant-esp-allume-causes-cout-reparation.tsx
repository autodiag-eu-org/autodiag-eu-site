import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleVoyantESPAllume() {
  const faq: FaqItem[] = [
    {
      q: "Peut-on rouler avec le voyant ESP allumé ?",
      a: "Oui, mais sans les assistances électroniques de stabilité. Le freinage classique et les assistances de base fonctionnent toujours. Réduisez votre vitesse, évitez les manœuvres brutales, et faites réparer rapidement. En conditions humides, verglacées ou en virage serré, l&apos;absence d&apos;ESP augmente significativement le risque de perte de contrôle.",
    },
    {
      q: "Quelle est la différence entre ESP et ABS ?",
      a: "L&apos;ABS empêche le blocage des roues au freinage. L&apos;ESP (contrôle de trajectoire) corrige une perte de trajectoire en freinant sélectivement une ou plusieurs roues et en réduisant le couple moteur. ESP et ABS partagent certains capteurs (vitesse de roue), donc une panne commune peut allumer les deux voyants. L&apos;ESP utilise en plus un capteur de lacet et un capteur d&apos;angle du volant.",
    },
    {
      q: "Combien coûte une réparation ESP ?",
      a: "Capteur de vitesse de roue : 80 à 200 euros pièce plus main d&apos;œuvre. Capteur de lacet : 250 à 450 euros. Capteur d&apos;angle volant : 150 à 400 euros. Bloc hydraulique ESP complet : 600 à 1800 euros. Contacteur de stop (cause fréquente négligée) : 30 à 100 euros. Identifiez précisément la cause avant de commander la pièce.",
    },
    {
      q: "Le voyant ESP peut-il s&apos;allumer sans panne réelle ?",
      a: "Oui, dans quelques cas bénins. Une batterie faible peut déclencher un défaut transitoire. Un démontage récent de pneu peut désadapter temporairement un capteur de vitesse. Une désactivation manuelle via le bouton ESP OFF allume un voyant différent. Un réapprentissage du capteur d&apos;angle du volant après remplacement de rotule peut être nécessaire.",
    },
    {
      q: "Quels codes OBD2 accompagnent généralement un voyant ESP ?",
      a: "Les codes C0035 à C0050 pour les capteurs de vitesse de roue, C0196 pour le capteur d&apos;angle du volant, C0265 pour le bloc hydraulique ESP, C0710 pour le capteur de lacet. Un scan OBD2 avec accès aux modules châssis (pas seulement moteur) est nécessaire pour les lire — tous les scanners grand public ne le permettent pas.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="fr"
        title="Voyant ESP allumé : causes, diagnostic et coût de réparation"
        date="2026-04-15"
        author="AutoDiag EU"
        readingTime={9}
        category="Diagnostic"
      >
        <p>
          Le voyant ESP, ce petit triangle ou cette voiture en dérapage
          sur votre tableau de bord, inquiète à juste titre. Il signale
          que la stabilité électronique est désactivée, partiellement ou
          totalement. Contrairement au voyant moteur qui peut rester
          allumé des mois sans drame, le voyant ESP doit être traité
          rapidement : il concerne directement la sécurité active du
          véhicule.
        </p>

        <h2>Ce qu&apos;est réellement l&apos;ESP</h2>
        <p>
          ESP signifie Electronic Stability Program. C&apos;est un système
          qui compare en permanence la trajectoire voulue par le
          conducteur (angle du volant, pédale d'accélérateur) avec la
          trajectoire réelle (capteur de lacet, vitesses de roue). En cas
          d&apos;écart, il freine sélectivement une ou plusieurs roues et
          réduit le couple moteur pour ramener le véhicule en
          trajectoire. C&apos;est obligatoire sur toutes les voitures
          neuves vendues en Europe depuis 2014.
        </p>

        <h2>Cause 1 : capteur de vitesse de roue</h2>
        <p>
          C&apos;est la cause la plus fréquente, environ 40% des cas. Le
          capteur lit une cible crantée sur le moyeu. Il s'encrasse par
          dépôts de frein, se coupe par choc, ou vieillit simplement. Le
          remplacement coûte 80 à 200 euros pièce, plus 60 à 120 euros de
          main d&apos;œuvre. Un code C0035 (roue avant gauche) ou C0040
          (avant droite) identifie la roue concernée.
        </p>

        <h2>Cause 2 : capteur d&apos;angle du volant désadapté</h2>
        <p>
          Après un changement de rotule, un alignement géométrique mal
          fait, ou un choc, le capteur d&apos;angle du volant peut perdre
          son zéro. L&apos;ESP détecte l&apos;incohérence et se désactive
          par sécurité. La solution : un réapprentissage en atelier avec
          un outil de diagnostic, généralement 30 à 60 euros. Si le capteur
          lui-même est défaillant, remplacement entre 150 et 400 euros.
        </p>

        <h2>Cause 3 : capteur de lacet et accéléromètre</h2>
        <p>
          Situé sous le siège ou dans la console centrale, ce capteur
          mesure les rotations autour de l&apos;axe vertical et les
          accélérations transverses. Quand il tombe en panne, l&apos;ESP
          n&apos;a plus de référence de trajectoire et se désactive.
          Remplacement 250 à 450 euros avec codage.
        </p>

        <h2>Cause 4 : contacteur de stop défaillant</h2>
        <p>
          Cause souvent ignorée. Le contacteur de stop sous la pédale de
          frein informe l&apos;ESP que vous freinez. Quand il envoie un
          signal incohérent (par exemple allumé en permanence), l&apos;ESP
          se met en défaut. Remplacement rapide 30 à 100 euros, une
          aubaine comparée aux autres causes.
        </p>

        <h2>Cause 5 : bloc hydraulique ESP</h2>
        <p>
          Le bloc hydraulique ESP contient les électrovannes qui freinent
          sélectivement chaque roue. Quand il défaille, c&apos;est la
          réparation la plus chère : 600 à 1800 euros pièce plus 150 à
          300 euros de main d&apos;œuvre et de codage. Les réparations
          électroniques spécialisées (environ 400 euros) sont une
          alternative viable sur certains modèles.
        </p>

        <h2>Scan OBD2 et codes châssis</h2>
        <p>
          Contrairement aux codes moteur, les codes châssis commencent
          par C. Ils ne sont pas accessibles à tous les scanners grand
          public. Il faut un outil qui dialogue avec le module ABS/ESP sur le CAN bus châssis. Une fois le code identifié, la cause
          est presque toujours claire. Voir{" "}
          <Link href="/blog/lire-codes-obd2-telephone">
            comment lire les codes OBD2 avec un téléphone
          </Link>
          .
        </p>

        <h2>Comment éviter le problème</h2>
        <p>
          Première règle : ne lavez jamais les capteurs de roue au
          nettoyeur haute pression en jet direct, vous pouvez les arracher ou faire remonter
          l&apos;eau dans le connecteur. Deuxième règle : un entretien
          sérieux des plaquettes et disques évite l&apos;encrassement des
          capteurs par la limaille. Troisième règle : un contrôle visuel
          régulier des faisceaux sous le véhicule détecte les rongeurs et
          les frottements prématurés. Voir{" "}
          <Link href="/blog/checkup-visuel-ia-5-points-vehicule-sain">
            le contrôle visuel en 5 points
          </Link>
          .
        </p>

        <h2>Et si ça revient après réparation ?</h2>
        <p>
          Un voyant ESP qui revient après remplacement du capteur doit
          faire suspecter un problème de câblage (fil coupé dans le
          faisceau, connecteur oxydé) ou un module ABS défaillant qui
          continue à émettre des erreurs malgré le nouveau capteur. Le
          diagnostic doit alors être poussé chez un spécialiste,
          notamment sur voitures allemandes, où les codes secondaires sont
          plus difficiles à interpréter. Voir aussi{" "}
          <Link href="/blog/voyant-huile-allume-rouler-ou-arreter">
            voyant huile allumé : rouler ou s&apos;arrêter
          </Link>
          .
        </p>
      </ArticleLayoutV2>
    </>
  );
}
