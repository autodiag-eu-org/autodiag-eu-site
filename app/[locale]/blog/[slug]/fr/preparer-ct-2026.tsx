import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePreparerCT2026() {
  const faq: FaqItem[] = [
    {
      q: "Qu'est-ce qui change au contrôle technique en 2026 ?",
      a: "En 2026, le CT français reste centré sur 133 points de contrôle répartis en 9 fonctions, mais les mesures d'émissions sont durcies pour les diesels Euro 5 et Euro 6. La vérification du niveau de NOx devient plus stricte, et les véhicules avec FAP endommagé ont moins de marge. Le contrôle visuel de l'éclairage LED et matriciel est également renforcé.",
    },
    {
      q: "Combien coûte un contrôle technique en France en 2026 ?",
      a: "Le prix moyen d'un CT en France en 2026 se situe entre 75 et 95 euros selon la région et le centre. Une contre-visite coûte entre 20 et 35 euros. Les centres bon marché pratiquent autour de 65 euros, tandis que les agglomérations parisiennes peuvent monter à 110 euros.",
    },
    {
      q: "Puis-je passer le CT avec un voyant moteur allumé ?",
      a: "Oui, mais vous risquez une contre-visite si le voyant est lié aux émissions ou au système OBD. Depuis 2019, le contrôleur lit l'OBD de votre véhicule : si des codes défaut liés à la dépollution sont actifs, c'est un motif de défaillance majeure. Faites un pré-diagnostic OBD2 avant le CT pour éviter les mauvaises surprises.",
    },
    {
      q: "Combien de temps à l'avance faut-il préparer son CT ?",
      a: "Idéalement, commencez à préparer votre CT 3 à 4 semaines à l'avance. Cela laisse le temps de corriger les petits défauts (éclairage, essuie-glaces, pneus) et, surtout, de résoudre d'éventuels codes défaut liés aux émissions qui nécessitent plusieurs cycles de conduite pour que les moniteurs OBD redeviennent prêts.",
    },
    {
      q: "Quels sont les motifs de contre-visite les plus fréquents ?",
      a: "Les quatre motifs qui reviennent le plus sont : l'éclairage (ampoules grillées, feux mal réglés), le freinage (disques usés, plaquettes, écarts de freinage gauche/droite), les émissions (codes défaut moteur actifs, fumée diesel) et les pneus (usure inégale, profondeur insuffisante). En 2025, 18,9% des voitures particulières ont dû repasser une contre-visite (bilan UTAC-OTC).",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
      locale="fr"
        title="Préparer son contrôle technique 2026 : guide complet"
        date="2026-04-10"
        author="AutoDiag EU"
        readingTime={10}
        category="Contrôle technique"
      >
        <p>
          Le contrôle technique, c&apos;est le moment de vérité pour votre
          voiture. En 2026, les normes se sont encore durcies, surtout pour
          les moteurs diesel et les systèmes électroniques. Un CT réussi du
          premier coup, c&apos;est 75 euros. Un CT avec contre-visite,
          c&apos;est facilement 200 à 400 euros supplémentaires entre les
          réparations et la nouvelle visite. Voici comment préparer votre
          voiture pour passer du premier coup, sans stress et sans facture
          cachée.
        </p>

        <h2>Ce qui change en 2026</h2>
        <p>
          Le CT français s&apos;appuie toujours sur les mêmes 133 points de
          contrôle répartis en 9 fonctions principales : identification,
          freinage, direction, visibilité, éclairage, liaisons au sol,
          structure/carrosserie, équipements, nuisances. Ce qui évolue,
          c&apos;est la sévérité des mesures, notamment sur la dépollution.
          Depuis mi-2019, le contrôleur lit directement le port OBD de
          votre véhicule et détecte les codes défaut actifs. En 2026, cette
          vérification est encore plus fine : un code P0420 (efficacité
          catalyseur), un P0401 (débit EGR insuffisant) ou un P2002 (FAP
          saturé) sont des motifs quasi automatiques de contre-visite.
        </p>

        <h2>Le pré-diagnostic OBD2 : votre meilleure assurance</h2>
        <p>
          La première chose à faire, trois semaines avant votre rendez-vous,
          c&apos;est un scan OBD2 complet. Avec un dongle ELM327 Bluetooth
          et AutoDiag EU, vous voyez immédiatement si votre voiture a des
          codes défaut actifs. Vous vérifiez aussi l&apos;état des moniteurs
          OBD, qui doivent tous être &laquo; prêts &raquo; le jour du
          contrôle. Si vous avez effacé des codes récemment ou débranché la
          batterie, certains moniteurs peuvent être &laquo; non prêts &raquo;,
          ce qui est refusé par le CT.
        </p>
        <p>
          Les codes à surveiller en priorité sont :{" "}
          <Link href="/codes/p0420">P0420</Link>,{" "}
          <Link href="/codes/p0430">P0430</Link>,{" "}
          <Link href="/codes/p0401">P0401</Link>,{" "}
          <Link href="/codes/p0402">P0402</Link>, et{" "}
          <Link href="/codes/p0171">P0171</Link>. Ces cinq codes
          représentent à eux seuls la majorité des contre-visites liées
          aux émissions. Détectés tôt, ils vous laissent le temps de
          réparer sans paniquer.
        </p>

        <h2>Checklist 3 semaines avant</h2>
        <p>
          À trois semaines du CT, vous faites un tour complet du véhicule
          pour repérer tous les petits défauts visibles. Commencez par{" "}
          <strong>l&apos;éclairage</strong> : feux de croisement, feux de
          route, feux de position, clignotants avant et arrière, feux de
          stop (demandez à quelqu&apos;un d&apos;appuyer pendant que vous
          regardez), feux de recul, feux de plaque, feux de brouillard si
          présents. Une ampoule grillée, c&apos;est automatiquement une
          contre-visite. Remplacez-les maintenant, pas la veille.
        </p>
        <p>
          Ensuite, <strong>les essuie-glaces</strong>. S&apos;ils laissent
          des traces ou sifflent, changez les lames. Vérifiez que le
          lave-glace fonctionne avant et arrière. <strong>Les pneus</strong> :
          profondeur minimum 1,6 mm dans les rainures principales, pression
          conforme aux recommandations du constructeur, usure régulière. Si
          un pneu s&apos;use plus d&apos;un côté, c&apos;est un problème de
          parallélisme ou de suspension à corriger avant le CT.
        </p>

        <h2>Checklist 1 semaine avant</h2>
        <p>
          À une semaine du CT, vous vérifiez les éléments qui demandent
          plus d&apos;attention. <strong>Le freinage</strong> : faites un
          test à 50 km/h sur route dégagée, la voiture ne doit pas tirer
          d&apos;un côté. Vérifiez que la pédale n&apos;est pas spongieuse
          et que le frein à main tient sur une pente. Si vos plaquettes
          sifflent ou grincent, faites-les changer.{" "}
          <strong>La direction</strong> : pas de jeu excessif dans le
          volant, pas de bruit de cardan dans les virages serrés à basse
          vitesse.
        </p>
        <p>
          <strong>L&apos;habitacle</strong> : ceintures de sécurité qui
          s&apos;enroulent correctement, klaxon qui fonctionne, rétroviseurs
          en bon état, pare-brise sans impact dans le champ de vision du
          conducteur (un impact plus grand que 30 mm dans la zone critique
          est un motif de contre-visite). Les airbags ne doivent pas avoir
          de voyant allumé.
        </p>
        <p>
          <strong>Les émissions</strong> : si vous conduisez un diesel,
          roulez sur autoroute pendant 30 à 45 minutes pour brûler les
          suies accumulées dans le FAP. C&apos;est particulièrement
          important si vous faites surtout des petits trajets urbains. Cela
          régénère le filtre et améliore vos chances sur la mesure
          d&apos;opacité.
        </p>

        <h2>La veille et le jour J</h2>
        <p>
          La veille du CT, nettoyez les plaques d&apos;immatriculation et
          assurez-vous que le numéro de série (frappé à froid) est lisible.
          Videz le coffre et l&apos;habitacle des objets lourds qui
          pourraient gêner les contrôles. Emportez votre carte grise et
          votre attestation d&apos;assurance, même si l&apos;assurance
          n&apos;est pas vérifiée au CT : c&apos;est plus simple pour le
          centre de vous identifier.
        </p>
        <p>
          Le jour même, démarrez le moteur 10 à 15 minutes avant d&apos;y
          aller pour qu&apos;il soit chaud. Un moteur froid, c&apos;est
          plus d&apos;émissions et plus de risques sur la mesure de
          dépollution. Allez directement au centre sans faire de détour, et
          si possible évitez les petits trajets dans les 24 heures
          précédentes.
        </p>

        <h2>Les motifs de contre-visite les plus fréquents</h2>
        <ul>
          <li>
            <strong>Éclairage</strong> : ampoules grillées, feux mal réglés
            ou éblouissants, ampoules de mauvaise couleur.
          </li>
          <li>
            <strong>Freinage</strong> : disques trop usés (épaisseur
            minimale dépassée), écarts de freinage gauche/droite supérieurs
            à 30%, frein à main inefficace.
          </li>
          <li>
            <strong>Émissions</strong> : codes défaut actifs (P0420, P0401,
            P2002), opacité diesel hors norme, sonde lambda défaillante.
          </li>
          <li>
            <strong>Liaisons au sol</strong> : rotules fatiguées, silentblocs usés, amortisseurs qui fuient.
          </li>
          <li>
            <strong>Visibilité</strong> : essuie-glaces inefficaces, impact
            pare-brise dans la zone critique, rétroviseur cassé.
          </li>
        </ul>

        <h2>Le pré-CT AutoDiag EU</h2>
        <p>
          L&apos;app AutoDiag EU propose un mode Pré-contrôle technique qui
          simule les vérifications OBD du centre CT. Il vous indique si vos
          moniteurs sont prêts, liste les codes défaut actifs et en attente,
          et vous donne un verdict en vert, orange ou rouge. Vous savez en
          deux minutes si votre voiture est prête à passer le contrôle ou
          si vous avez encore du travail. Ça marche en France, Allemagne,
          Suisse, Espagne et Portugal, avec les spécificités de chaque pays.
        </p>

        <h2>En résumé</h2>
        <p>
          Un CT réussi, ça se prépare. Trois semaines avant pour les
          défauts visibles et le pré-diagnostic OBD. Une semaine avant pour
          le freinage et les émissions. La veille pour les détails. Le jour
          J avec un moteur chaud. Avec cette méthode et l&apos;app
          AutoDiag EU pour le pré-diagnostic, vous mettez toutes les
          chances de votre côté et vous évitez les contre-visites qui
          coûtent souvent plus cher que le CT lui-même.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
