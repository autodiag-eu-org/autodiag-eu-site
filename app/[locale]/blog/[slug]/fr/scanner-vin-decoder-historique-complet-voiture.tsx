import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleScannerVIN() {
  const faq: FaqItem[] = [
    {
      q: "Qu&apos;est-ce qu&apos;un VIN et où le trouver ?",
      a: "Le VIN (Vehicle Identification Number) est un numéro unique de 17 caractères gravé sur chaque véhicule depuis 1981. On le trouve gravé au bas du pare-brise côté conducteur, sur l&apos;encadrement de portière conducteur, sous le capot sur une plaque constructeur, et sur la carte grise en case E. La Vision IA lit directement les 17 caractères en photographiant la plaque ou la grave.",
    },
    {
      q: "Que contient exactement le VIN ?",
      a: "Le VIN se décompose en trois sections : WMI (3 caractères, identifie le constructeur et le pays), VDS (6 caractères, décrit le modèle, type de carrosserie et motorisation), VIS (8 caractères, inclut année modèle, usine d&apos;assemblage et numéro de série). Chaque caractère à une signification précise et ne peut pas être inventé au hasard.",
    },
    {
      q: "Un scan VIN donne-t-il l&apos;historique complet du véhicule ?",
      a: "Il donne accès à l&apos;historique agrégé par les bases européennes : déclarations d&apos;accidents, kilométrages successifs aux CT, entretiens déclarés chez les concessionnaires, rappels constructeurs. La profondeur dépend du pays d&apos;origine et de la coopération des services officiels. C&apos;est sans commune mesure avec un simple scan de plaque.",
    },
    {
      q: "Pourquoi le VIN est-il plus fiable que la plaque pour un achat ?",
      a: "Parce que la plaque peut être remplacée, changée, falsifiée. Le VIN est gravé dans le métal, il suit le véhicule pour toute sa vie. Un véhicule dont le VIN ne correspond pas à la carte grise est probablement volé ou trafiqué. C&apos;est le numéro de sécurité de la voiture.",
    },
    {
      q: "Y a-t-il des risques de confidentialité à scanner un VIN ?",
      a: "Pour votre propre véhicule, aucun. Pour un véhicule que vous voulez acheter, vous êtes dans votre droit de consulter son historique — le vendeur est même tenu de vous communiquer certaines informations en Europe. AutoDiag EU ne stocke pas les VIN scannés dans un profil lié à votre identité.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="fr"
        title="Scanner le VIN : décoder l&apos;historique complet d&apos;une voiture"
        date="2026-04-13"
        author="AutoDiag EU"
        readingTime={9}
        category="Achat occasion"
      >
        <p>
          Dix-sept caractères. C&apos;est tout ce qu&apos;il faut pour
          connaître toute l&apos;histoire d&apos;une voiture. Le VIN
          (Vehicle Identification Number) est le véritable ADN du
          véhicule : il encode le constructeur, l&apos;usine, l&apos;année
          modèle, le type de moteur, la carrosserie, et chaque exemplaire
          reçoit un numéro de série unique. Scanner ce VIN avec votre
          téléphone, c&apos;est ouvrir un dossier complet en deux
          secondes — et éviter, dans le cas d&apos;un achat d&apos;occasion,
          des milliers d&apos;euros de mauvaise surprise.
        </p>

        <h2>L&apos;anatomie des 17 caractères</h2>
        <p>
          Le VIN est standardisé mondialement depuis 1981. Les trois
          premiers caractères forment le WMI (World Manufacturer
          Identifier) : ils désignent le pays et le constructeur. WDB pour
          Mercedes-Benz en Allemagne, VF1 pour Renault en France, WVW
          pour Volkswagen en Allemagne. Les six caractères suivants
          forment le VDS (Vehicle Descriptor Section) : ils encodent le
          modèle, le type de carrosserie, la motorisation et parfois le
          système de retenue. Les huit derniers caractères forment le VIS
          (Vehicle Identifier Section) : le dixième caractère est l&apos;année
          modèle (A = 2010, B = 2011, etc., en sautant I, O, Q, U, Z), le
          onzième est l&apos;usine d&apos;assemblage, les six derniers
          sont le numéro de série unique dans cette usine pour cette
          année.
        </p>

        <h2>Ce que l&apos;OCR Vision IA capte</h2>
        <p>
          Le VIN est gravé ou apposé à plusieurs endroits sur une voiture.
          Le plus accessible est la partie basse du pare-brise côté
          conducteur, visible de l&apos;extérieur à travers la vitre. La
          gravure est petite, réfléchissante, parfois masquée par une
          touche de saletés. La Vision IA gère ces conditions : elle
          égalise l&apos;exposition, éliminé les reflets, et lit les 17
          caractères avec une tolérance sur les confusions classiques (zéro
          contre lettre O, un contre lettre I). Elle peut aussi lire le
          VIN sur la plaque constructeur sous le capot, ou même sur une
          photo de la carte grise — utile pour scanner à distance avant
          de déplacer.
        </p>

        <h2>L&apos;achat d&apos;occasion qui change de nature</h2>
        <p>
          Scénario typique : vous répondez à une annonce pour une Audi A4
          Avant 2.0 TDI de 2016, 145 000 km annoncés. Le vendeur a des
          factures d&apos;entretien, la voiture paraît propre, tout semble
          bon. Vous scannez le VIN avec votre téléphone. La réponse arrive
          en trois secondes : l&apos;année modèle est bien 2016, mais le
          kilométrage moyen enregistré au dernier CT (il y a 14 mois)
          était de 168 000 km. Conclusion : le compteur a été rembobiné
          de 23 000 km. Vous partez. Cette fraude est la plus courante du
          marché de l&apos;occasion et la Vision IA la détecte en trois
          secondes. Sur cinquante achats, la moyenne des retours terrains
          indique qu&apos;un à deux véhicules présentent ce type
          d&apos;incohérence.
        </p>

        <h2>Les rappels constructeurs oubliés</h2>
        <p>
          Chaque constructeur émet régulièrement des campagnes de rappel
          pour des défauts identifiés après la commercialisation. Airbag
          Takata, vanne EGR, pompe haute pression, module antiblocage,
          injecteurs, la liste est longue. Le propriétaire est censé
          recevoir un courrier, mais avec les changements d&apos;adresse,
          les ventes successives et les courriers perdus, beaucoup de
          véhicules roulent encore avec des défauts non corrigés. Le scan
          VIN interroge les bases des constructeurs et vous affiche la liste
          des rappels applicables à ce véhicule précis, avec leur statut
          (traité ou non). Si un rappel est toujours ouvert, vous pouvez
          exiger sa prise en charge gratuite chez un concessionnaire avant
          l&apos;achat.
        </p>

        <h2>La commande de pièces sans erreur</h2>
        <p>
          Un autre usage, moins spectaculaire mais très pratique : la
          commande de pièces. Quand vous commandez une plaquette de frein
          pour une Peugeot 308, il y a souvent trois ou quatre références
          différentes selon le type de freins (diamètre de disque), le
          niveau de finition, l&apos;année de production exacte. Le VIN
          transmet cette info précise au vendeur qui retrouve la bonne
          référence du premier coup. Fini les allers-retours chez le
          vendeur de pièces, finies les erreurs à 30 euros de frais de retour.
          Pour l&apos;entretien régulier, voyez aussi l&apos;article sur
          le{" "}
          
          diagnostic préventif
          
          .
        </p>

        <h2>L&apos;assurance et les devis</h2>
        <p>
          Quand vous demandez un devis d&apos;assurance, les compagnies
          demandent parfois uniquement l&apos;immatriculation, parfois le
          VIN complet. Les devis basés sur VIN sont plus précis parce
          qu&apos;ils tiennent compte du modèle exact, du niveau
          d&apos;équipement, et des éventuelles modifications déclarées.
          Un scan VIN avant de faire jouer la concurrence entre assureurs
          peut faire varier le devis de 10 à 25% dans un sens ou
          l&apos;autre. Pour un budget annuel typique de 600 à 1200 euros
          d&apos;assurance, c&apos;est 60 à 300 euros par an
          potentiellement économisés.
        </p>

        <h2>Les limites et la confidentialité</h2>
        <p>
          Le scan VIN ne donne pas tout. Les accidents non déclarés
          n&apos;apparaissent pas dans les bases. Les interventions chez
          des garages indépendants (non concessionnaires) ne sont pas
          toujours remontées. La profondeur d&apos;historique dépend du
          pays : la France, l&apos;Allemagne et la Belgique ont des bases
          CT solides, d&apos;autres pays sont plus lacunaires. Côté
          confidentialité, AutoDiag EU n&apos;associe pas le VIN scanné
          à votre compte personnel, et les requêtes sont purgées au bout
          de sept jours. Vous consultez, vous décidez, vous oubliez. Pour
          compléter avec une vérification électronique, passez par un
          scan OBD2 qui révèle les codes en mémoire comme le{" "}
          <Link href="/codes/p0011">P0011</Link> souvent lié à un
          entretien négligé de la distribution.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
