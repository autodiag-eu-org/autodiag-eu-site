import { UpcomingNotice } from "../_shared/UpcomingNotice";
import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleUsurePrematureePneus() {
  const faq: FaqItem[] = [
    {
      q: "Comment savoir si mes pneus s&apos;usent de manière anormale ?",
      a: "Regardez le profil de la bande de roulement : si le centre est plus usé que les bords, c&apos;est du surgonflage. Si les épaules sont plus usées que le centre, c&apos;est un sous-gonflage chronique. Si l&apos;intérieur est lisse et l&apos;extérieur intact, c&apos;est un problème de parallélisme ou de carrossage. La Vision IA reconnaît ces cinq motifs en une photo.",
    },
    {
      q: "Un pneu qui s&apos;use d&apos;un seul côté est-il toujours un problème mécanique ?",
      a: "Presque toujours. Une usure unilatérale signifie que l&apos;angle de contact n&apos;est pas droit : carrossage négatif excessif, silentblocs de triangle fatigués, rotule de direction avec du jeu, ou ressort affaissé. Un réglage géométrique règle le symptôme, mais la cause mécanique doit être traitée en amont.",
    },
    {
      q: "Qu&apos;est-ce que le cupping et comment le reconnaître ?",
      a: "Le cupping, ou usure en creux, donne un aspect de vaguelettes sur la bande de roulement. On le sent aussi à la conduite : bourdonnement régulier qui monte avec la vitesse. C&apos;est la signature d&apos;un amortisseur fatigué qui laisse la roue rebondir à chaque bosse.",
    },
    {
      q: "À quelle fréquence faut-il vérifier l&apos;usure des pneus ?",
      a: "Une photo par pneu tous les deux mois suffit pour tracer l&apos;évolution. Dix secondes par roue, quarante secondes au total. L&apos;IA compare les clichés successifs et vous alerte dès que le profil change de nature.",
    },
    {
      q: "Un pneu usé à 1,8 mm doit-il être changé immédiatement ?",
      a: "La limite légale en Europe est 1,6 mm, mais les performances en freinage sur sol mouillé chutent dès 3 mm. À 1,8 mm, vous êtes dans la zone rouge : commandez vos pneus la semaine suivante. Pour une mesure sûre, utilisez une jauge de profondeur : elle coûte quelques euros.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="fr"
        title="Usure prématurée des pneus : l&apos;IA voit ce que vous ne remarquez pas"
        date="2026-04-13"
        author="AutoDiag EU"
        readingTime={10}
        category="Diagnostic visuel"
      >
        <UpcomingNotice locale="fr" />
        <p>
          Un pneu n&apos;est pas juste une enveloppe noire. C&apos;est un
          carnet de bord qui raconte, cliché après cliché, ce que votre
          voiture vit vraiment. Chaque motif d&apos;usure est la signature
          d&apos;un problème mécanique précis, et la plupart du temps, le
          propriétaire ne voit rien jusqu&apos;au jour où le contrôle
          technique refuse le véhicule. La Vision IA d&apos;AutoDiag EU lit
          ce carnet à votre place. Vous prenez une photo de la bande de
          roulement, elle identifie le motif, elle vous dit d&apos;où il
          vient.
        </p>

        <h2>Cinq motifs, cinq causes</h2>
        <p>
          Dans quatre-vingt-dix pour cent des cas d&apos;usure anormale, on
          retombe sur cinq familles. Usure centrale : le pneu est surgonflé,
          le contact se concentre au milieu et épargne les épaules. Usure des
          épaules : le pneu est sous-gonflé en permanence, les flancs
          s&apos;écrasent et déforment le contact. Usure interne marquée :
          carrossage négatif excessif ou parallélisme en pincement, souvent
          après un choc de trottoir. Usure externe : parallélisme en ouverture ou rotule de triangle fatiguée. Cupping en creux : un
          amortisseur fatigué qui laisse la roue rebondir à chaque
          imperfection de la chaussée.
        </p>

        <h2>Ce que la photo capte que l&apos;œil ignore</h2>
        <p>
          Prenez une photo perpendiculaire à la bande, avec un bon éclairage.
          L&apos;IA fait trois choses que vous ne faites pas. Première chose,
          elle mesure la profondeur résiduelle dans chaque sillon avec une
          précision de trois dixièmes de millimètre, alors que votre œil
          estime vaguement en regardant les témoins. Deuxième chose, elle
          compare la profondeur interne et externe — si vous avez 3,2 mm à
          droite et 1,4 mm à gauche, l&apos;écart est énorme et invisible au
          premier regard. Troisième chose, elle détecte les débuts de cupping
          bien avant que vous n&apos;entendiez le bourdonnement en cabine.
        </p>

        <h2>L&apos;histoire du carrossage mal réglé</h2>
        <p>
          Prenons un cas concret : une Peugeot 308 qui a tapé un trottoir il
          y a quatre mois. Le conducteur n&apos;a pas pensé à faire contrôler
          la géométrie parce que la voiture roulait droit. Quatre mois plus
          tard, le pneu avant gauche est lisse sur l&apos;intérieur et
          presque neuf sur l&apos;extérieur. La photo de Vision IA détecte un
          écart de 2,4 mm entre les deux bords, estime le carrossage à moins
          de deux degrés et alerte immédiatement. Coût : 80 euros de
          géométrie et un pneu avant à 120 euros. Si le conducteur avait
          attendu six mois de plus, c&apos;étaient deux pneus et
          potentiellement une rotule. L&apos;anticipation vaut toujours
          l&apos;acte.
        </p>

        <h2>Le lien avec la suspension</h2>
        <p>
          Le cupping mérite sa section. C&apos;est l&apos;aveu que la
          suspension n&apos;amortit plus correctement : la roue rebondit, le
          pneu frotte irrégulièrement, le motif en vaguelettes apparaît. Si
          vous voyez du cupping, le problème n&apos;est pas le pneu, c&apos;est
          l&apos;amortisseur. Changer le pneu sans toucher à la suspension,
          c&apos;est garantir que le nouveau pneu reproduira le même motif
          en six mois. La Vision IA fait le lien automatiquement et vous
          redirige vers la bonne intervention. Vous pouvez aussi croiser avec
          une écoute de{" "}
          
          bruit de suspension
          {" "}
          pour confirmer le diagnostic avant d&apos;aller au garage.
        </p>

        <h2>Le timing qui change tout</h2>
        <p>
          Un pneu se joue à deux semaines près au moment du{" "}
          <Link href="/blog/preparer-controle-technique">
            contrôle technique
          </Link>
          . Si vous passez le CT avec des pneus à 1,8 mm, vous avez une contre-visite quasi garantie dès qu&apos;une inégalité droite-gauche
          dépasse quelques dixièmes. Avec la Vision IA, vous pouvez anticiper
          deux mois à l&apos;avance, commander le train de pneus quand vous
          trouvez les meilleurs prix, et arriver au CT serein. Pour un train
          complet de pneus milieu de gamme en 205/55 R16, on parle de 380 à
          520 euros selon la marque. Se précipiter la veille du CT, c&apos;est souvent payer plus cher.
        </p>

        <h2>Ce que l&apos;IA ne peut pas voir</h2>
        <p>
          La photo ne détecte pas les hernies internes, les fils de carcasse
          rongés par l&apos;humidité, ni les craquelures fines du flanc. Pour
          ça, une inspection tactile reste obligatoire une fois par an, de
          préférence au moment du changement de saison. L&apos;IA est très
          bonne sur la bande de roulement, la surface qui touche le sol, mais
          elle ne voit pas l&apos;intérieur du pneu. Considérez la Vision IA
          comme une surveillance continue à haute fréquence, et la visite
          annuelle chez le pneumaticien comme un contrôle en profondeur.
        </p>

        <h2>La routine recommandée</h2>
        <p>
          Tous les deux mois, prenez quatre photos : une par pneu,
          perpendiculaire à la bande, au même endroit a chaque fois (repère
          sur la valve par exemple). L&apos;historique s&apos;affiche en
          graphique dans l&apos;application et vous voyez la courbe de
          profondeur résiduelle descendre. Quand une roue prend du retard sur
          les autres, l&apos;alerte tombe. Vous intervenez avant que le
          problème se propage. C&apos;est la même philosophie que pour le{" "}
          <Link href="/codes/p0300">code P0300 de ratés d&apos;allumage</Link>
          {" "}: détecter tôt pour payer peu.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
