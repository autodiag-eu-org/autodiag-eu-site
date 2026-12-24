import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleAcheterOccasionVerifs() {
  const faq: FaqItem[] = [
    {
      q: "Quelle est la vérification la plus importante avant d&apos;acheter ?",
      a: "Le scan OBD2 complet, suivi immédiatement d&apos;un scan sonore moteur. Le premier révèle les codes cachés et les valeurs de vieillissement (lambda, catalyseur, fuel trims). Le second détecte les usures mécaniques que le vendeur ne peut pas masquer même en effaçant les codes. A eux deux, ils donnent une photo fiable de la santé réelle du véhicule en moins de dix minutes.",
    },
    {
      q: "Peut-on effacer un voyant juste avant la vente ?",
      a: "Oui, et beaucoup de vendeurs peu scrupuleux le font. Mais certains codes reviennent après quelques kilomètres, et surtout les valeurs de readiness (monitors OBD2) sont alors toutes a zéro. Un vendeur honnête n&apos;efface pas les codes juste avant la visite : les monitors sont prêts, ce qui signifie que le calculateur a eu le temps de se réinitialiser après les réparations.",
    },
    {
      q: "Comment repérer un compteur trafique ?",
      a: "Recoupez trois sources : le carnet d&apos;entretien avec les dates et kilométrages, l&apos;historique Histovec ou équivalent européen, et le kilométrage réel mesure par le scanner OBD2 dans certains calculateurs (ABS, boîte). Un écart de plus de 5000 km entre les sources est un signal clair. Les plus grosses manipulations dépassent les 50000 km.",
    },
    {
      q: "Dois-je payer un pre-achat chez un mécanicien ?",
      a: "Pour une voiture au-delà de 10000 euros, oui c&apos;est une bonne idée, comptez 100 à 200 euros. Pour une voiture en dessous, un scan complet avec l&apos;application plus un essai routier attentif couvre 85% des cas. Si vous avez un doute spécifique (embrayage, boîte), un passage chez un mécanicien spécialiste de la marque reste rassurant.",
    },
    {
      q: "Quels documents exiger impérativement ?",
      a: "Carte grise originale, certificat de non-gage, contrôle technique de moins de 6 mois, carnet d&apos;entretien, factures des grosses interventions (distribution, embrayage, turbo). Pour une voiture importée, vérifiez que le certificat de conformité européen est présent. Refusez tout achat sans ces documents de base.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="fr"
        title="Acheter une voiture d&apos;occasion : les vérifications essentielles en 2026"
        date="2026-04-15"
        author="AutoDiag EU"
        readingTime={11}
        category="Achat occasion"
      >
        <p>
          L&apos;occasion est un marche piège. Les annonces brillent, les
          vendeurs sont aimables, les photos sont flatteuses, et pourtant
          un acheteur sur trois regrette son achat dans les six mois selon
          les études de consommation européennes. La bonne nouvelle :
          80% des mauvaises affaires auraient pu être évitées avec une
          inspection méthodique de trente minutes. Voici la checklist
          complete qu&apos;un acheteur averti doit suivre en 2026.
        </p>

        <h2>Avant même de se déplacer</h2>
        <p>
          Scannez la plaque d&apos;immatriculation ou le VIN par OCR depuis
          l&apos;annonce pour vérifier la conformité de base : marque,
          modèle, année, carburant, motorisation. Un vendeur qui se trompe
          sur sa propre voiture est un signal. Consultez Histovec (France),
          Car-Pass (Belgique), TUV Report (Allemagne) ou équivalent pour
          vérifier l&apos;historique de kilométrage, les sinistres déclarés
          et les rappels constructeur. Voir{" "}
          <Link href="/blog/scanner-vin-decoder-historique-complet-voiture">
            scanner le VIN pour décoder l&apos;historique
          </Link>
          .
        </p>

        <h2>Inspection visuelle carrosserie</h2>
        <p>
          Commencez par faire le tour de la voiture en plein jour.
          Cherchez les différences de teinte entre panneaux (signe de
          repeinture), les traces de mastic sous les plastiques
          d&apos;aile, les écarts d&apos;alignement de capot ou de portes.
          Mesurez l&apos;épaisseur de peinture avec un epaisseurmetre (15
          à 30 euros) — une épaisseur supérieure à 250 microns trahit une
          réparation importante. Vérifiez les écrous de suspension au
          passage de roue : s&apos;ils sont marques, la voiture a pris
          un choc.
        </p>

        <h2>Sous la voiture : les fuites qui parlent</h2>
        <p>
          Regardez le sol ou la voiture est stationnée. Une tache fraîche
          brune signale une fuite d&apos;huile. Verte, rose ou orange :
          c&apos;est du liquide de refroidissement. Rouge : ATF de boîte
          automatique. Transparente : liquide de frein ou condensat
          climatisation (bénin). Les couleurs parlent. Voir{" "}
          <Link href="/blog/fuite-huile-liquide-frein-coolant-couleur-revele-panne">
            la couleur des fluides révèle la panne
          </Link>
          .
        </p>

        <h2>Les pneus : une histoire en quatre chapitres</h2>
        <p>
          Les pneus racontent la géométrie et l&apos;usure. Usure centrale
          : surgonflage chronique. Usure sur les épaules : sous-gonflage
          ou amortisseur mort. Usure en biais (cupping) : suspension ou
          parallélisme. Usure uniforme avec profondeur inférieure à 3 mm : pneus à
          changer, facteur à négocier. Vérifiez aussi les dates de
          fabrication (DOT) : des pneus de plus de 6 ans durcissent et
          perdent en adhérence, même avec du profil.
        </p>

        <h2>Scan OBD2 : la sincérité du calculateur</h2>
        <p>
          Branchez votre dongle ELM327 et lancez un scan complet. Trois
          choses a vérifier absolument. Un : les codes actifs et en
          attente. Deux : les monitors OBD2 (readiness tests) — ils
          doivent être majoritairement a ready, signe que la voiture
          roule normalement depuis assez longtemps pour que le
          calculateur ait teste tous ses systèmes. Trois : les
          kilométrages remontes par certains calculateurs (ABS, boîte)
          pour recouper avec le compteur. Un code{" "}
          <Link href="/codes/p0300">P0300</Link> en attente est un
          avertissement sérieux.
        </p>

        <h2>Scan sonore : un indice de plus</h2>
        <p>
          Même si le vendeur a efface les codes défaut, l&apos;usure mécanique s&apos;entend souvent. Enregistrez 30 secondes moteur chaud au ralenti, puis 30 secondes à 2500 tr/min. Le scan sonore (fonction en bêta) peut signaler un bruit anormal : c&apos;est une indication à faire confirmer par un mécanicien, pas un verdict.
        </p>

        <h2>Essai routier méthodique</h2>
        <p>
          Minimum 20 minutes en conditions variées : urbain, départ
          arrête, autoroute, freinage appuyé, virage serre. Écoutez les
          bruits suspects, vérifiez que les rapports passent sans
          ressauts, que le freinage est franc et droit, que la direction
          ne tire pas, que le climatiseur refroidit rapidement. Arrêtez
          le moteur chaud, redémarrez : un démarreur qui force ou une
          fumée au démarrage sont des alertes majeures.
        </p>

        <h2>Vérifier les documents</h2>
        <p>
          Carte grise originale au nom du vendeur, certificat de non-gage
          de moins de 15 jours, contrôle technique de moins de 6 mois
          (ou vierge si véhicule exempte), carnet d&apos;entretien
          cohérent avec le kilométrage, factures des interventions
          importantes. Pour les voitures de plus de 5 ans, la facture de
          distribution est capitale. Voir aussi{" "}
          <Link href="/codes/p0420">le code P0420</Link> qui est un
          motif fréquent de négociation.
        </p>

        <h2>Négocier sur des bases factuelles</h2>
        <p>
          Si l&apos;inspection révèle des défauts, négociez sur chiffres
          : devis de réparation, coût de remise en état, décote du
          véhicule. Un vendeur sérieux accepte une négociation
          documentée. Un vendeur qui s&apos;agite pour un devis de 400
          euros est sans doute lui-même surpris par ce que vous avez
          trouve. Partez si besoin — il y a toujours une autre annonce.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
