import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleScoreSanteVehicule() {
  const faq: FaqItem[] = [
    {
      q: "Comment le score est-il calculé ?",
      a: "On part de 100 points. Chaque anomalie détectée retire un nombre de points fonction de sa gravité, de sa source et de la confiance associée. Un code OBD2 critique retire entre 15 et 25 points. Une signature sonore anormale a plus de 80% de confiance retire entre 8 et 15 points. Un élément visuel comme une fuite majeure retire entre 10 et 20 points. Le score final est plafonné à 100 et jamais négatif.",
    },
    {
      q: "Quelle note correspond à quelle santé ?",
      a: "90 à 100 : excellent état, aucune action nécessaire. 75 à 89 : bon état, quelques points à surveiller. 60 à 74 : état correct mais plusieurs éléments demandent attention. 40 à 59 : état préoccupant, réparations à prévoir rapidement. 0 à 39 : état dégradé, intervention urgente recommandée. Les seuils sont calibrés pour ne pas alarmer inutilement sur une voiture qui roule normalement.",
    },
    {
      q: "Pourquoi la confiance du SVM influence-t-elle le score ?",
      a: "Parce qu&apos;une détection à 55% de confiance ne doit pas être traitée comme une détection à 92%. Le poids de la pénalité est proportionnel à la confiance. À 55%, on retire 40% de la pénalité de base. À 92%, on retire 100%. Cela évite les faux positifs qui feraient chuter un score injustement.",
    },
    {
      q: "Le score évolué-t-il dans le temps ?",
      a: "Oui, chaque scan est historisé. Vous voyez la courbe de santé de votre voiture sur les dernières semaines ou mois. Une tendance descendante est plus parlante qu&apos;une valeur ponctuelle. Si votre score glisse de 92 à 78 en trois mois, c&apos;est un signal clair que quelque chose se dégrade progressivement.",
    },
    {
      q: "Le score remplace-t-il un contrôle technique ?",
      a: "Non, il le complète. Le contrôle technique reste la référence légale et nous ne cherchons pas à le remplacer. Le score santé est un indicateur pédagogique qui vous aide à préparer votre voiture avant le CT et à éviter les mauvaises surprises le jour J.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="fr"
        title="Score de santé véhicule : comment on calcule votre note sur 100"
        date="2026-04-14"
        author="AutoDiag EU"
        readingTime={9}
        category="Technologie"
      >
        <p>
          Un chiffre unique qui résume la santé de votre voiture, c&apos;est
          un vieux rêve. Les tentatives existent depuis des années, souvent
          simplifiées à l&apos;extrême (nombre de codes défaut x coefficient)
          ou au contraire tellement complexes qu&apos;elles deviennent
          opaques. Le score AutoDiag EU a été conçu pour être à la fois
          robuste, compréhensible et vérifiable. Voici comment il
          fonctionne.
        </p>

        <h2>Principe de base : 100 points au départ</h2>
        <p>
          Une voiture parfaitement saine à 100 points. Elle n&apos;en a
          aucun à gagner, elle peut seulement en perdre. Chaque scan calcule
          le total des pénalités issues des trois sources (OBD2, son,
          vision) et le retranche de 100. Cette approche additive inversée
          a l&apos;avantage d&apos;être intuitive : plus le score est élevé,
          mieux ça va.
        </p>

        <h2>Source 1 : OBD2</h2>
        <p>
          Un code défaut retire entre 5 et 25 points selon sa gravité. Un
          code pending qui n&apos;est pas encore confirmé retire moitié
          moins qu&apos;un code confirme. Un code historique (DTC efface
          mais trace) retire encore moins. Les codes sont classés en
          quatre niveaux :
        </p>
        <p>
          Critique (retire 20 à 25 points) : ratés d&apos;allumage
          multiples, température moteur hors plage, pression huile basse.
          Élevé (retire 12 à 18 points) : lambda fatiguée, mélange riche ou
          pauvre prolonge, EGR bloquée. Moyen (retire 6 à 12 points) :
          catalyseur a la limite, capteur ABS, système airbag. Faible
          (retire 2 à 5 points) : défauts informatifs, voyants secondaires.
          Pour un exemple concret, voir{" "}
          <Link href="/codes/p0420">le code P0420</Link> qui est classe
          moyen.
        </p>

        <h2>Source 2 : scan sonore</h2>
        <p>
          Chaque anomalie détectée par le SVM a un poids de base et une
          confiance. La pénalité appliquée est : poids de base multiplié
          par confiance SVM, avec un seuil minimal de 30% en dessous duquel
          on n&apos;applique rien du tout. Un claquement moteur à 85% de
          confiance avec un poids de base de 18 retire 15 points. Un
          cliquetis à 62% avec un poids de base de 10 retire 6 points.
        </p>
        <p>
          Les 11 classes du SVM ont des poids calibres par gravité moteur :
          knock et bearing noise ont les poids les plus élevés (usure
          mécanique profonde), belt noise et tick ont des poids moyens
          (souvent des usures périphériques), air leak et exhaust leak ont
          des poids moyens à faibles (impact sur conso et émissions mais
          pas sur la vie du moteur).
        </p>

        <h2>Source 3 : Vision IA</h2>
        <p>
          Chaque finding visuel est classe en trois niveaux. Mineur (perte
          3 à 5 points) : trace d&apos;huile sèche, légère corrosion
          superficielle, pneu avec profondeur suffisante mais usure visible.
          Moyen (perte 8 à 12 points) : fuite active, corrosion active,
          plaquette sous 4 mm, pneu proche de la limite légale. Sévère
          (perte 15 à 20 points) : fuite majeure, rouille perforante,
          plaquette en fin de vie, pneu au témoin d&apos;usure. Ces poids
          sont inspirés des critères de contrôle technique européen et ne
          sortent pas de notre imagination.
        </p>

        <h2>Fusion et plafonnement</h2>
        <p>
          La somme brute des pénalités est plafonnée à 100 pour éviter les
          scores négatifs qui ne veulent rien dire. Il y a aussi une règle
          anti-double comptage : si un code OBD2 et un scan sonore pointent
          la même panne (par exemple un{" "}
          <Link href="/codes/p0300">P0300</Link> et un misfire sonore),
          on ne compte que la pénalité la plus élevée, pas les deux. Cette
          règle évite de sur-pénaliser une voiture qui a un seul problème
          réel détecté par deux sources.
        </p>

        <h2>Interprétation honnête des intervalles</h2>
        <p>
          Un score de 88 sur une voiture de 10 ans, c&apos;est excellent.
          Un score de 88 sur une voiture neuve, c&apos;est correct mais pas
          parfait. Le chiffre doit être lu en contexte. L&apos;application
          affiche aussi le delta par rapport au score moyen des voitures du
          même âge et de la même motorisation — ce comparatif donne une
          référence honnête. Une Clio 4 de 2016 à 82 points est dans la
          moyenne et ne doit pas vous inquiéter. La même voiture à 55
          points demande de l&apos;attention immédiate.
        </p>

        <h2>La tendance compte plus que la valeur</h2>
        <p>
          Ce qui nous intéresse le plus, ce n&apos;est pas le score
          d&apos;aujourd&apos;hui, c&apos;est la dérivée dans le temps. Si
          votre voiture perd 15 points en deux mois, quelque chose se
          passe. Si elle reste stable à 78 depuis un an, c&apos;est un
          équilibre. Chaque scan est horodaté et vous voyez la courbe.
          C&apos;est exactement le même principe que le suivi de tension
          artérielle ou de glycémie en médecine : une mesure ponctuelle dit
          peu, une série dit tout. Pour la méthode scan sonore derrière,
          voir{" "}
          <Link href="/blog/11-pannes-detectables-analyse-sonore-moteur">
            les 11 pannes détectables par analyse sonore
          </Link>{" "}
          et{" "}
          <Link href="/blog/checkup-visuel-ia-5-points-vehicule-sain">
            le contrôle visuel IA en 5 points
          </Link>
          .
        </p>

        <h2>Pas une note de garage</h2>
        <p>
          Ce score n&apos;est pas un verdict de contrôle technique ni un
          avis de mécanicien. C&apos;est un indicateur pédagogique qui vous
          aide à comprendre l&apos;état de votre voiture et à prendre des
          décisions informées. Quand le score baisse, vous savez où
          regarder. Quand il remonte après réparation, vous avez la preuve
          que l&apos;intervention a servi. C&apos;est un outil, pas un
          oracle.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
