import { ArticleLayout } from "../_shared/ArticleLayout";

export function ArticleAutodiagVsGarage() {
  return (
    <ArticleLayout
      locale="fr"
      title="AutoDiag EU ou garage : qui fait quoi ?"
      date="2026-02-20"
      author="AutoDiag EU"
      readingTime={4}
      category="Guide pratique"
    >
      <p>Le voyant moteur s&apos;allume. Faut-il aller tout de suite au garage, ou lire le code soi-même ? Les deux sont utiles, mais pas pour la même chose. Voici ce que chacun sait faire, sans promesse d&apos;économies miracles.</p>
      <h2>Ce que vous pouvez faire chez vous</h2>
      <p>Avec un adaptateur ELM327 Bluetooth (environ 25 euros) branché sur la prise OBD2 et une application comme AutoDiag EU, vous pouvez :</p>
      <ul>
        <li><strong>Lire les codes défaut</strong> du moteur et comprendre ce qu&apos;ils veulent dire</li>
        <li><strong>Suivre des mesures en direct</strong> : température, régime, sonde lambda, selon ce que la voiture donne</li>
        <li><strong>Voir si la voiture est prête</strong> pour le contrôle antipollution</li>
        <li><strong>Effacer les codes</strong> après une réparation, puis relire pour vérifier</li>
      </ul>
      <p>C&apos;est suffisant pour savoir si le problème est urgent et pour arriver au garage avec une information précise.</p>
      <h2>Ce que seul le garage peut faire</h2>
      <ul>
        <li><strong>Trouver la pièce en cause.</strong> Un code désigne un symptôme, pas une pièce : il faut souvent mesurer, démonter ou comparer</li>
        <li><strong>Lire tous les calculateurs</strong> avec l&apos;outil de la marque (ABS, airbags, boîte), surtout sur les voitures d&apos;avant 2008</li>
        <li><strong>Réparer en sécurité</strong> les freins, la direction, les airbags et la suspension</li>
        <li><strong>Garder la garantie</strong> du constructeur ou de la réparation</li>
      </ul>
      <h2>Combien ça coûte ?</h2>
      <p>Le prix d&apos;un diagnostic est libre et change beaucoup d&apos;un garage à l&apos;autre. Demandez-le avant de laisser la voiture, et demandez ce qu&apos;il comprend : une simple lecture des codes, ou la recherche de la panne. Certains garages le déduisent de la réparation.</p>
      <p>De notre côté, AutoDiag EU est en bêta fermée et gratuite. Au lancement, une version gratuite et une version Premium à 49 euros par an (49 CHF en Suisse) sont prévues.</p>
      <h2>Trois situations courantes</h2>
      <h3>Le voyant moteur est allumé, fixe</h3>
      <p>Lisez le code, notez-le, regardez s&apos;il revient après effacement. Avec un code P0420, par exemple, la sonde lambda arrière se contrôle avant de parler de catalyseur : demandez au garage quelle mesure justifie le remplacement.</p>
      <h3>Le voyant clignote, ou la voiture perd de la puissance</h3>
      <p>Ne cherchez pas l&apos;économie : levez le pied et faites contrôler la voiture rapidement. Un voyant qui clignote signale des ratés d&apos;allumage qui peuvent détruire le catalyseur.</p>
      <h3>Le contrôle technique approche</h3>
      <p>Lisez les codes trois à quatre semaines avant. Vous aurez le temps de réparer et de rouler assez pour que les tests antipollution se terminent.</p>
      <h2>En résumé</h2>
      <p>Une application ne remplace pas un mécanicien. Elle vous évite d&apos;arriver sans savoir, et elle aide à poser les bonnes questions. Lisez d&apos;abord, faites réparer ensuite.</p>
    </ArticleLayout>
  );
}
