import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleSifflementVentilation() {
  const faq: FaqItem[] = [
    {
      q: "Un sifflement de ventilation est-il dangereux ?",
      a: "Non, jamais directement. Mais c&apos;est souvent un signe précurseur d&apos;un problème plus coûteux : filtre colmaté, roulement de soufflante mort, ou embrayage de compresseur de clim en fin de vie. Détecter tôt évite de passer d&apos;une réparation à 30 euros à une facture à 900 euros.",
    },
    {
      q: "Comment différencier un bruit de compresseur et un bruit de soufflante ?",
      a: "Le compresseur de clim claque à l&apos;enclenchement (quand on allume l&apos;AC) et son bruit est constant en vitesse. La soufflante, elle, change de fréquence quand vous montez la vitesse de ventilation. Le Scan Sonore sépare les deux grâce à la modulation temporelle.",
    },
    {
      q: "Pourquoi ma ventilation siffle plus en hiver ?",
      a: "Deux raisons : l&apos;air froid est plus dense et passe plus difficilement dans un filtre colmaté, et le système fonctionne presque en permanence pour le dégivrage. Un filtre d&apos;habitacle à 15 euros résout 60% des cas.",
    },
    {
      q: "Le scan habitacle détecte-t-il une fuite de clim ?",
      a: "Indirectement. Une fuite de clim se traduit par un compresseur qui s&apos;enclenche plus souvent (bruit répète) et parfois par un sifflement du detendeur en sous-charge. Le SVM ne classe pas directement une fuite mais signale l&apos;anomalie de signature.",
    },
    {
      q: "Un sifflement constant peut-il venir d&apos;ailleurs que la clim ?",
      a: "Oui : un joint de porte défaillant qui siffle à 110 km/h, une prise d&apos;air moteur qui remonte par le tablier, ou un rétroviseur mal ajuste. L&apos;IA fait la différence grâce à la zone spectrale : 2-4 kHz pour les joints, 6-10 kHz pour la ventilation.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="fr"
        title="Sifflement de ventilation : diagnostic des bruits de climatisation"
        date="2026-04-12"
        author="AutoDiag EU"
        readingTime={8}
        category="Scan sonore habitacle"
      >
        <p>
          On a tendance à négliger les bruits de ventilation parce
          qu&apos;ils ne touchent pas la sécurité. Grosse erreur
          d&apos;appréciation : ce sont souvent les premiers signaux
          faibles d&apos;un système de climatisation qui commence à
          fatiguer, et le passage d&apos;un problème à 20 euros (filtre)
          à un problème à 900 euros (compresseur) se joue sur trois a
          six mois. Le Scan Sonore habitacle capte ces signaux très tôt.
        </p>

        <h2>La soufflante et son roulement</h2>
        <p>
          Le moteur de ventilation est un petit moteur électrique avec
          un roulement a billes interne. Quand il commence à fatiguer,
          il émet un sifflement module par la vitesse de rotation :
          faible a vitesse 1, fort a vitesse 4. C&apos;est très
          caractéristique. Sur le plan spectral, le roulement fatigue
          ajoute des harmoniques vers 2-5 kHz qui n&apos;existent pas
          sur un moteur sain. Le SVM habitacle reconnaît cette
          signature dans sa classe &quot;ventilation&quot; et la
          sépare des autres bruits.
        </p>

        <h2>Le filtre d&apos;habitacle colmaté</h2>
        <p>
          C&apos;est la cause la plus fréquente et la plus bénigne.
          Quand le filtre se remplit de pollen, feuilles et poussières,
          l&apos;air passe plus difficilement et créé un sifflement à
          l&apos;entrée. Le bruit augmente quand vous poussez la
          ventilation. Solution : 15 euros de filtre et dix minutes de
          remplacement. Le problème, c&apos;est que si on laisse
          courir, le moteur de soufflante force, son roulement chauffe,
          et la facture passe de 15 euros à 180 euros en quelques mois.
        </p>

        <h2>Le volet de distribution d&apos;air</h2>
        <p>
          Un claquement ou un grincement répétitif quand vous changez la
          direction d&apos;air (pieds, visage, pare-brise) indique un
          moteur de volet fatigue ou une came plastique cassée. Sur
          beaucoup de vehicules, le problème devient invisible dans le
          tableau de bord et vous ne pouvez plus diriger l&apos;air. Le
          remplacement coûte entre 200 et 600 euros selon
          l&apos;accessibilité. Détecte à l&apos;étape &quot;claquement
          occasionnel&quot;, c&apos;est souvent un simple nettoyage et
          graissage qui suffit.
        </p>

        <h2>Le compresseur de clim</h2>
        <p>
          Le compresseur lui-même peut produire plusieurs sons. Un
          claquement sec à l&apos;enclenchement du bouton AC indique un
          embrayage magnétique use. Un ronronnement rauque continu
          indique les roulements internes du compresseur qui
          s&apos;essoufflent. Un sifflement aigu pendant la régulation
          indique souvent un detendeur bouché. Les trois signatures ont
          des zones spectrales bien distinctes que l&apos;analyse 138
          caractéristiques isole. Budget : 120 euros pour un embrayage,
          400 à 900 euros pour un compresseur complet.
        </p>

        <h2>Pourquoi détecter tôt fait la différence</h2>
        <p>
          Un compresseur qui commence à fatiguer force le circuit de
          réfrigérant à chauffer plus, ce qui dégrade l&apos;huile, qui
          use plus vite les joints, qui créent une micro-fuite, qui
          fait tourner plus le compresseur, qui chauffe encore plus. En
          six mois vous passez d&apos;un sifflement à une recharge de
          gaz ET un remplacement de compresseur ET un désinfectant à
          cause des moisissures dans l&apos;evaporateur. Facture totale
          de l&apos;inaction : 1 100 euros. Facture d&apos;une
          intervention au premier signe : 180 euros.
        </p>

        <h2>SVM 7 classes et la ventilation</h2>
        <p>
          La classe &quot;ventilation&quot; de notre modèle habitacle
          est l&apos;une des plus precises car ses bruits sont très
          caractéristiques et peu melanges avec le reste. Sur notre jeu
          de test, elle dépasse les 80% de précision individuelle
          (tandis que la précision globale 7 classes est de 75.05%).
          C&apos;est une classe ou vous pouvez faire confiance au
          diagnostic même avec une seule mesure.
        </p>

        <h2>Pour aller plus loin</h2>
        <p>
          Completez votre lecture avec les{" "}
          <Link href="/blog/7-bruits-habitacle-jamais-ignorer">
            7 bruits à ne jamais ignorer
          </Link>{" "}
          et le{" "}
          <Link href="/blog/controle-preventif-son-eviter-facture-cascade">
            scan préventif avant facture en cascade
          </Link>
          . Si votre sifflement est accompagne d&apos;un code{" "}
          <Link href="/codes/p0128">P0128</Link>{" "}
          (temperature moteur basse), c&apos;est possiblement le
          thermostat qui garde le circuit trop froid, forcant la
          ventilation a tourner plus fort pour compenser au
          degivrage.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
