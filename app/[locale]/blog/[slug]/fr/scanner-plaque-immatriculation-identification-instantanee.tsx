import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleScannerPlaque() {
  const faq: FaqItem[] = [
    {
      q: "Combien de temps prend le scan d&apos;une plaque d&apos;immatriculation ?",
      a: "Moins de deux secondes en conditions normales. L&apos;OCR lit les caractères, interroge la base européenne, et renvoie marque, modèle, année, cylindrée et carburant. Si la lumière est mauvaise ou la plaque sale, le temps peut monter à quatre secondes mais le résultat reste fiable à plus de 95%.",
    },
    {
      q: "Le scan de plaque fonctionne-t-il dans tous les pays européens ?",
      a: "Il fonctionne sur les formats standards de l&apos;UE plus Suisse et Royaume-Uni. Certaines plaques personnalisées ou diplomatiques ne renvoient pas de données techniques, mais l&apos;OCR identifie quand même correctement les caractères. Les bases techniques sont couvertes pour la France, l&apos;Allemagne, la Belgique, l&apos;Espagne, l&apos;Italie, le Portugal, le Royaume-Uni, les Pays-Bas et la Suisse.",
    },
    {
      q: "Puis-je scanner la plaque d&apos;une voiture que je veux acheter en occasion ?",
      a: "C&apos;est précisément l&apos;usage principal. Vous arrivez devant le véhicule, vous scannez la plaque, vous comparez instantanément avec l&apos;annonce. Marque, modèle, année, énergie : tout doit coller. Si l&apos;annonce dit essence et que la base dit diesel, vous tournez les talons avant même de discuter prix.",
    },
    {
      q: "La Vision IA détecte-t-elle si une plaque a été maquillée ?",
      a: "Elle détecte les incohérences basiques : format non conforme au pays déclaré, caractères mal alignés, fond anormal. Mais elle ne remplace pas une vérification administrative complète. Pour une transaction, exigez toujours la carte grise et le certificat de non-gage en complément.",
    },
    {
      q: "Les données récupérées incluent-elles le kilométrage et l&apos;historique ?",
      a: "Non, le scan de plaque donne uniquement les caractéristiques techniques du véhicule : marque, modèle, motorisation, année, carburant, émissions. Pour l&apos;historique complet (accidents, km, entretien), il faut scanner le VIN qui contient 17 caractères uniques.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="fr"
        title="Scanner une plaque d&apos;immatriculation : identification instantanée du véhicule"
        date="2026-04-13"
        author="AutoDiag EU"
        readingTime={8}
        category="Achat occasion"
      >
        <p>
          Imaginez : vous êtes dans un parking devant une Golf VII qui vous
          intéresse, le vendeur insiste sur une version TSI de 2016 avec peu
          de kilomètres. Vous sortez votre téléphone, vous cadrez la plaque,
          vous appuyez une fois. Deux secondes plus tard, l&apos;application
          vous répond : Volkswagen Golf VII, 1.6 TDI 110 ch, mise en
          circulation 2014. Conversation terminée. Vous venez d&apos;éviter
          une arnaque. C&apos;est exactement ce que fait le scanner de plaque
          d&apos;AutoDiag EU, et c&apos;est la fonctionnalité la plus utile
          qu&apos;on ait jamais ajoutée pour les acheteurs d&apos;occasion.
        </p>

        <h2>L&apos;OCR au service de l&apos;acheteur méfiant</h2>
        <p>
          Le système repose sur deux briques techniques : un OCR optimisé
          pour les formats de plaques européennes, et une base de données
          d&apos;immatriculations qui renvoie les caractéristiques techniques
          du véhicule. L&apos;OCR gère les neuf formats principaux de
          l&apos;UE, plus Suisse et UK. Il sait distinguer le zéro de la
          lettre O, le un de la lettre I, et il corrige automatiquement les
          inversions dues à un angle de prise de vue. Une fois les caractères
          lus, ils sont envoyés à l&apos;API de référence qui renvoie la
          fiche technique en quelques centaines de millisecondes.
        </p>

        <h2>Ce que vous obtenez en deux secondes</h2>
        <p>
          La réponse contient : la marque, le modèle exact avec son niveau de
          finition si disponible, la cylindrée et la puissance, le type de
          carburant (essence, diesel, hybride, électrique, GPL, GNV, E85),
          l&apos;année de première mise en circulation, et la norme Euro
          d&apos;émissions (Euro 4, 5, 6, 6d). Pour un acheteur, ces
          informations permettent de vérifier si le véhicule est compatible
          avec les zones à faibles émissions de votre ville, si la
          motorisation annoncée correspond à la réalité, et si l&apos;année
          est cohérente avec le kilométrage affiché au compteur.
        </p>

        <h2>Le test du café</h2>
        <p>
          Mon usage préfère : avant d&apos;aller voir un véhicule, je scanne
          la plaque depuis les photos de l&apos;annonce en ligne. Si le
          vendeur a flou la plaque, je demande une photo nette. Si la réponse
          de l&apos;IA ne correspond pas à l&apos;annonce (énergie
          différente, année décalée de deux ans, modèle plus bas de gamme),
          je n&apos;ai même pas à me déplacer. J&apos;ai épargné un
          déplacement inutile, une heure de négociation et probablement un
          faux compteur. Sur dix annonces scannées de cette façon, en
          moyenne deux posent problème.
        </p>

        <h2>Le règlement européen et votre vie privée</h2>
        <p>
          Une question revient : est-ce légal de scanner n&apos;importe
          quelle plaque ? Oui. Une plaque est publique par définition. En
          revanche, croiser cette plaque avec les données personnelles du
          propriétaire est interdit, et AutoDiag EU ne le fait pas. Vous
          recevez la fiche technique du véhicule, pas le nom ou l&apos;adresse
          du propriétaire. Cette distinction est essentielle et respecte le
          RGPD à la lettre. Les requêtes ne sont pas stockées, elles ne
          constituent pas de profil.
        </p>

        <h2>Le cas du propriétaire</h2>
        <p>
          Si vous scannez la plaque de votre propre voiture, l&apos;application
          peut créer automatiquement un profil véhicule : marque, modèle,
          année, carburant pré-remplis. Vous gagnez cinq minutes de saisie
          manuelle. Ce profil sert ensuite pour personnaliser les diagnostics
          OBD2, orienter le{" "}
          <Link href="/blog/preparer-ct-2026">contrôle technique</Link>{" "}
          et adapter les conseils d&apos;entretien. Le scan est une porte
          d&apos;entrée, pas une simple curiosité.
        </p>

        <h2>Quand le scan échoue</h2>
        <p>
          Trois cas posent problème. Les plaques personnalisées ou
          contenant trop de caractères fantaisie renvoient un OCR propre
          mais aucune donnée technique. Les plaques anciennes (avant 2009 en
          France, format FNI) fonctionnent mais les données sont moins
          complètes. Les plaques étrangères hors UE (Norvège, Serbie,
          Turquie) sortent du périmètre. Dans ces cas, l&apos;application
          vous propose de scanner directement le VIN pour obtenir la même
          information, en plus complet.
        </p>

        <h2>La combinaison gagnante plaque + VIN + OBD2</h2>
        <p>
          Pour une vérification complète avant achat, le protocole AutoDiag
          EU combine trois couches. Première couche : le scan de plaque en
          dix secondes pour vérifier la cohérence de base. Deuxième couche :
          le{" "}
          <Link href="/blog/scanner-vin-decoder-historique-complet-voiture">
            scan VIN
          </Link>{" "}
          pour récupérer l&apos;historique (accidents, kilométrage,
          entretien). Troisième couche : la connexion OBD2 si un dongle est
          disponible, pour lire les codes stockés et les codes en attente.
          Avec ces trois couches, vous voyez en quinze minutes ce
          qu&apos;une inspection traditionnelle met une heure à trouver.
          C&apos;est le pouvoir de l&apos;{" "}
          <Link href="/blog/autodiag-vs-garage-economies">
            autodiagnostic comparé à la visite garage
          </Link>
          .
        </p>
      </ArticleLayoutV2>
    </>
  );
}
