import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleDEFluessigkeitFarbeVerraet() {
  const faq: FaqItem[] = [
    {
      q: "Warum haben Autofluessigkeiten unterschiedliche Farben?",
      a: "Jede Flüssigkeit hat eine spezifische Funktion und eine angepasste Chemie, was zu natürlichen oder zugesetzten Färbungen führt. Motoroel wird durch Oxidation braun, Kühlmittel wird absichtlich eingefärbt, um identifizierbar zu sein und Lecks zu erkennen, Bremsfluessigkeit ist nahezu transparent, um chemisch neutral zu bleiben. Diese Farben sind wertvolle Hinweise für die Diagnose.",
    },
    {
      q: "Ist ein kirschrotes Leck immer Automatikgetriebeoel?",
      a: "Fast immer. Automatikgetriebe nutzen ATF (Automatic Transmission Fluid), das neu kirschrot eingefärbt ist, um es von anderen zu unterscheiden. Die Servolenkung teilt manchmal diese Farbe, aber in einem bernsteinfarbenen Ton. Die Position unter dem Fahrzeug entscheidet: Getriebe&nbsp;= Mitte, Lenkung&nbsp;= nahe der Zahnstange.",
    },
    {
      q: "Mein Kühlmittel wird braun, ist das schlimm?",
      a: "Ja. Ein braun werdendes Kühlmittel ist durch innere Rostablagerungen (Kühler, Motorblock) verunreinigt oder mit Öl vermischt, wenn eine Zylinderkopfdichtung nachgibt. In jedem Fall ist es ein Alarm: schnelle Spülung und gründliche Inspektion.",
    },
    {
      q: "Kann transparente Bremsfluessigkeit trotzdem schlecht sein?",
      a: "Ja, durchaus. Neue Bremsfluessigkeit ist transparent bis strohgelb, aber sie nimmt mit der Zeit Feuchtigkeit auf und dunkelt schrittweise nach. Eine dunkelbraun gewordene Flüssigkeit hat ihre Eigenschaften verloren und muss ersetzt werden &mdash; auch ohne sichtbares Leck.",
    },
    {
      q: "Kann blaues Scheibenwischwasser mit anderen Flüssigkeiten verwechselt werden?",
      a: "Selten. Das satte Blau des Wischwassers ist sehr unterscheidbar. Manche Frostschutzkuehlmittel sind ebenfalls blau, aber dunkler und dichter. Im Zweifel entscheidet die Position des Flecks: Eine Wischwasserleckage liegt nahe am vorderen Behälter oder unter dem Kofferraum (bei Modellen mit Heckduesen).",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="de"
        title="Öl-, Bremsfluessigkeits- oder Kuehlmittelleck: Die Farbe verrät den Defekt"
        date="2026-04-13"
        author="AutoDiag EU"
        readingTime={10}
        category="Sichtdiagnose"
      >
        <p>
          Jede Flüssigkeit in Ihrem Auto hat ihre eigene chemische
          Geschichte. Diese Geschichten lesen sich in Farbe, Textur und
          Geruch. Ein guter Kfz-Mechaniker kann ein Leck in drei Sekunden
          identifizieren, nur indem er den Fleck anschaut. Die KI-Vision
          von AutoDiag&nbsp;EU hat dieselbe Sprache gelernt, beim Studium
          Tausender annotierter Aufnahmen. In diesem Artikel zeige ich
          Ihnen den vollständigen Katalog, warum jede Flüssigkeit ihre
          Farbe hat, und was ein Leck Ihnen wirklich über die Gesundheit
          Ihres Fahrzeugs sagt.
        </p>

        <h2>Motoroel: das Gedächtnis der Zeit</h2>
        <p>
          Frisch aus der Dose ist Motoroel golden, fast bernsteinfarben,
          mit deutlicher Transparenz. Nach tausend Kilometern im Motor
          beginnt es nachzudunkeln: Verbrennungsrueckstaende, Kohlepartikel,
          metallische Verschleissspuren geben ihm nach und nach den
          charakteristischen braun-schwarzen Ton. Ein Oelleck ist deshalb
          fast immer braun auf dem Boden, mit mittlerer Viskosität: Es
          breitet sich langsam aus und hinterlässt einen fettigen Hof.
          Die Position liegt fast immer unter dem Motorblock oder unter der
          Oelwanne. Typische Reparaturkosten: Oelwannendichtung 80 bis
          180&nbsp;EUR, Kurbelwellensimmerring getriebeseitig 250 bis
          450&nbsp;EUR, Ventildeckeldichtung 120 bis 220&nbsp;EUR.
        </p>

        <h2>Kühlmittel: das farbige Chamäleon</h2>
        <p>
          Die Formulierungen variieren je nach Hersteller und Alter des
          Fahrzeugs. Die alten IAT (Inorganic Additive Technology) sind
          neongruen, noch auf alten Peugeot oder Citroen verwendet. OAT
          (Organic Acid Technology) sind orange oder rosa: G12+ rosa von
          Volkswagen, Dex-Cool orange von General Motors. HOAT (Hybrid
          Organic Acid Technology) mischen beide: gelb oder türkis. Jede
          Farbe signalisiert eine andere Chemie, und das Mischen zweier
          Familien verursacht eine Gelbildung, die den Kreislauf zerstört.
          Die KI-Vision erkennt die Farbe, identifiziert die Gruppe und
          warnt Sie bei Inkohaerenz mit Ihrem Modell. Die Flüssigkeit ist
          dünnflüssig (fast wie Wasser), der Geruch leicht suesslich.
          Typische Position: vor dem Motor oder unter dem Kühler.
        </p>

        <h2>Bremsfluessigkeit: die tödliche Transparenz</h2>
        <p>
          Ein Bremsfluessigkeitsleck ist das einzige, das einen sofortigen
          Fahrzeugstopp erfordert. Neu ist sie transparent bis strohgelb,
          sehr dünnflüssig, mit leicht chemischem Geruch. Alt wird sie
          braun, weil sie Feuchtigkeit aufnimmt (sie ist hygroskopisch,
          das ist ihre Aufgabe). Ein Leck findet sich nahe einem Rad
          (Radzylinder oder Bremssattel), unter dem Hauptbremszylinder im
          Motorraum oder entlang einer Bremsleitung. Das Risiko:
          Druckverlust im Kreislauf und fortschreitender Bremskraftverlust.
          Kosten: von 40&nbsp;EUR für eine einfache Entlüftung bis
          300&nbsp;EUR für einen kompletten Bremssattel. Die KI-Vision
          erkennt den fast transparenten Ton und stuft automatisch als
          kritischen Alarm ein. Bei Identifikation als Bremsfluessigkeit
          lautet die Empfehlung immer: nicht fahren, Abschleppen.
        </p>

        <h2>Automatikgetriebe: das Rot, das braun wird</h2>
        <p>
          ATF ist neu kirschrot eingefärbt, speziell um erkennbar zu
          sein. Verunreinigt, gealtert oder überhitzt, wird es zu einem
          wenig appetitlichen braun-rot. Der Geruch wird dann verbrannt
          &mdash; klares Zeichen, dass Ihr Drehmomentwandler überhitzt
          ist. Ein ATF-Leck ist selten, aber schwerwiegend: Getriebe, das
          ruckelt, langsame Schaltvorgaenge, Stoesse. Kosten:
          Getriebedichtung 300 bis 600&nbsp;EUR, Oelwechsel 150 bis
          250&nbsp;EUR, komplettes Getriebe 2500 bis 4500&nbsp;EUR. Siehe
          auch, wie sich die{" "}
          
            Eigendiagnose im Vergleich zur Werkstatt schlägt
          
          .
        </p>

        <h2>Servolenkung: das diskrete Bernsteinrot</h2>
        <p>
          Einige Fahrzeuge (vor allem ältere BMW, Mercedes, Renault)
          nutzen eine hydraulische Servolenkung mit bernsteinroter
          Flüssigkeit. Heller als ATF, dichter als Bremsfluessigkeit. Ein
          Leck liegt unter der Zahnstange oder nahe der Servopumpe. Sie
          spüren das Leck am Lenkrad: Lenkung wird schwer, Knarren beim
          Voll-Einschlag. Kosten: 120 bis 280&nbsp;EUR für eine Dichtung,
          400 bis 900&nbsp;EUR für eine Zahnstange. Die KI-Vision
          unterscheidet es vom ATF über die Position unter dem Fahrzeug:
          Zahnstange für Lenkung, Mitte für Getriebe.
        </p>

        <h2>Die anderen: Scheibenwischwasser, LPG, AdBlue</h2>
        <p>
          Scheibenwischwasser ist hellblau oder rosa je nach Saison, sehr
          flüssig, zitroniger oder alkoholischer Geruch. Harmlos &mdash;
          ausser für Ihr Portemonnaie, wenn der Behälter etwas
          touchiert. AdBlue, auf Euro&nbsp;6-Dieseln, ist transparent,
          hinterlässt aber weisse Spuren beim Trocknen (es ist
          Harnstoff). Ein AdBlue-Leck löst den{" "}
          <Link href="/de/codes/p0300">
            Code P0300 und manchmal einen P0420
          </Link>{" "}
          aus, wenn der SCR-Katalysator an Wirkung verliert. LPG tritt
          gasförmig aus und ist nicht am Boden sichtbar &mdash; die
          KI-Vision erkennt es nicht, hier braucht es einen Gassensor oder
          eine Werkstattkontrolle.
        </p>

        <h2>Das Protokoll im Zweifel</h2>
        <p>
          Wenn Sie zwischen zwei Flüssigkeiten zögern, nutzt die
          KI-Vision einen Entscheidungsbaum. Erste Frage: dominante Farbe?
          Braun-schwarz&nbsp;= Öl fast sicher. Rot&nbsp;= ATF oder
          Lenkung. Grün/orange/rosa&nbsp;= Kühlmittel fast sicher.
          Transparent&nbsp;= Bremse oder Wischwasser. Zweite Frage: Wo
          befindet sich der Fleck unter dem Fahrzeug? Mitte&nbsp;= Getriebe
          oder Lenkung. Block&nbsp;= Motor. Rad&nbsp;= Bremse. Vorne
          unten&nbsp;= Kühler. Dritte Frage: Wie lange steht das Fahrzeug
          bereits? Diese Angabe berechnet die Durchflussrate. Die drei
          Antworten konvergieren auf eine Diagnose mit Konfidenzindex.
          Über 85&nbsp;% bestätigt die KI. Zwischen 60&nbsp;% und
          85&nbsp;% schlägt sie zwei Hypothesen vor und bittet um
          Präzisierung (Geruch, Textur). Unter 60&nbsp;% verweist sie
          direkt an die Werkstatt. Zur Ergänzung lesen Sie auch{" "}
          <Link href="/de/blog/ki-vision-leckagen-unter-auto-mit-handy-erkennen">
            Leckageerkennung unter dem Fahrzeug
          </Link>
          .
        </p>
      </ArticleLayoutV2>
    </>
  );
}
