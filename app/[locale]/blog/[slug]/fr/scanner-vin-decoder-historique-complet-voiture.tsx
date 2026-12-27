import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleScannerVIN() {
  const faq: FaqItem[] = [
    {
      q: "Qu&apos;est-ce qu&apos;un VIN et où le trouver ?",
      a: "Le VIN (Vehicle Identification Number) est un numéro unique de 17 caractères gravé sur chaque véhicule depuis 1981. On le trouve gravé au bas du pare-brise côté conducteur, sur l&apos;encadrement de portière conducteur, sous le capot sur une plaque constructeur, et sur la carte grise en case E. ",
    },
    {
      q: "Que contient exactement le VIN ?",
      a: "Le VIN se décompose en trois sections : WMI (3 caractères, identifie le constructeur et le pays), VDS (6 caractères, décrit le modèle, type de carrosserie et motorisation), VIS (8 caractères, inclut année modèle, usine d&apos;assemblage et numéro de série). Chaque caractère a une signification précise et ne peut pas être inventé au hasard.",
    },
    {
      q: "Le VIN donne-t-il l&apos;historique complet du véhicule ?",
      a: "Non. Le VIN identifie la voiture, pas son passé. En France, l&apos;historique officiel se demande sur HistoVec, le service gratuit du ministère de l&apos;Intérieur ; au Royaume-Uni, le site gov.uk donne l&apos;historique des MOT.",
    },
    {
      q: "Pourquoi le VIN est-il plus fiable que la plaque pour un achat ?",
      a: "Parce que la plaque peut être remplacée, changée, falsifiée. Le VIN est gravé dans le métal, il suit le véhicule pour toute sa vie. Un véhicule dont le VIN ne correspond pas à la carte grise est probablement volé ou trafiqué. C&apos;est le numéro de sécurité de la voiture.",
    },
    {
      q: "Y a-t-il des risques de confidentialité à scanner un VIN ?",
      a: "Pour votre propre véhicule, aucun. Pour un véhicule que vous voulez acheter, vous êtes dans votre droit de consulter son historique — le vendeur est même tenu de vous communiquer certaines informations en Europe. Dans AutoDiag EU, le VIN saisi est rangé dans votre garage, lié à votre compte.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="fr"
        title="Numéro de châssis (VIN) : ce qu&apos;il dit, et où trouver l&apos;historique"
        date="2026-04-13"
        author="AutoDiag EU"
        readingTime={9}
        category="Achat occasion"
      >
        <p>
          Dix-sept caractères. C&apos;est la carte d&apos;identité d&apos;une voiture. Le VIN
          (Vehicle Identification Number) est le véritable ADN du
          véhicule : il encode le constructeur, l&apos;usine, l&apos;année
          modèle, le type de moteur, la carrosserie, et chaque exemplaire
          reçoit un numéro de série unique. Le VIN dit quelle voiture vous avez devant vous. Il ne contient pas son passé : l&apos;historique se demande ailleurs, et cet article vous dit où.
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
          (Vehicle Indicator Section) : le dixième caractère est l&apos;année
          modèle (A = 2010, B = 2011, etc., en sautant I, O, Q, U, Z), le
          onzième est l&apos;usine d&apos;assemblage, les six derniers
          sont le numéro de série unique dans cette usine pour cette
          année.
        </p>

        <h2>Où lire le VIN</h2>
        <p>
          Le VIN est gravé ou apposé à plusieurs endroits sur une voiture.
          Le plus accessible est la partie basse du pare-brise côté
          conducteur, visible de l&apos;extérieur à travers la vitre. On le trouve aussi sur la plaque constructeur et sur la carte grise, case E. Recopiez-le avec soin : un VIN ne contient jamais les lettres I, O et Q. Dans AutoDiag EU, vous le tapez à la main ; l&apos;application en déduit la marque et, quand c&apos;est possible, le modèle et l&apos;année.
        </p>

        <h2>Acheter d&apos;occasion : où trouver l&apos;historique</h2>
        <p>En France, demandez au vendeur le rapport HistoVec : ce service gratuit du ministère de l&apos;Intérieur montre notamment les changements de propriétaire, les sinistres déclarés et les kilométrages relevés aux contrôles techniques. Au Royaume-Uni, le site gov.uk donne l&apos;historique des MOT. Comparez les kilométrages entre eux et avec les factures : un chiffre qui baisse révèle un compteur trafiqué. AutoDiag EU ne donne pas cet historique aujourd&apos;hui.</p>

        <h2>Les rappels constructeurs oubliés</h2>
        <p>
          Chaque constructeur émet régulièrement des campagnes de rappel
          pour des défauts identifiés après la commercialisation. Airbag
          Takata, vanne EGR, pompe haute pression, module d'antiblocage,
          injecteurs, la liste est longue. Le propriétaire est censé
          recevoir un courrier, mais avec les changements d&apos;adresse,
          les ventes successives et les courriers perdus, beaucoup de
          véhicules roulent encore avec des défauts non corrigés. Avec le VIN, le site du constructeur ou un concessionnaire de la marque vous dit si un rappel concerne ce véhicule précis et s&apos;il a été fait. Si un rappel est toujours ouvert, vous pouvez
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
          Donnez la version exacte à chaque assureur pour comparer des devis comparables.
        </p>

        <h2>Les limites et la confidentialité</h2>
        <p>
          Aucun historique n&apos;est complet. Les accidents non déclarés
          n&apos;apparaissent pas dans les bases. Les interventions chez
          des garages indépendants (non concessionnaires) ne sont pas
          toujours remontées. La profondeur d&apos;historique dépend du
          pays : la France, l&apos;Allemagne et la Belgique ont des bases
          CT solides, d&apos;autres pays sont plus lacunaires. Côté confidentialité, le VIN que vous saisissez dans AutoDiag EU est rangé dans votre garage, lié à votre compte ; notre politique de confidentialité explique à qui il est envoyé pour être décodé. Pour
          compléter avec une vérification électronique, passez par un
          scan OBD2 qui révèle les codes en mémoire comme le{" "}
          <Link href="/codes/p0011">P0011</Link> souvent lié à un
          entretien négligé de la distribution.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
