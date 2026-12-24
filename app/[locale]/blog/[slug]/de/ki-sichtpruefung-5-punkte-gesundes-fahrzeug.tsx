import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleDECheckup5Punkte() {
  const faq: FaqItem[] = [
    {
      q: "Wie lange dauert die KI-Sichtpruefung in fünf Punkten?",
      a: "Fünf Minuten, wenn Sie dem Protokoll folgen, zehn als Anfänger. Die App führt Sie Punkt für Punkt, erkennt jede Aufnahme und bestätigt, wenn das Bild auswertbar ist. Das ist weniger Zeit, als eine Tankfuellung braucht.",
    },
    {
      q: "Wie oft sollte ich diese Prüfung machen?",
      a: "Einmal im Monat bei täglicher Nutzung. Alle zwei Wochen, wenn Sie viel fahren oder das Fahrzeug älter als zwölf Jahre ist. Vor einer langen Fahrt ist es die rentabelste Routine überhaupt &mdash; fünf Minuten, um ein Problem zu entdecken, das Sie sonst die Reise kosten könnte.",
    },
    {
      q: "Brauche ich spezielles Material?",
      a: "Nur ein Handy und eine Lampe für dunkle Bereiche (die Handylampe reicht). Ein weisses A4-Blatt hilft beim Punkt Leckagen, ist aber nicht Pflicht. Kein Werkzeug, keine Demontage.",
    },
    {
      q: "Was macht die App mit meinen Fotos?",
      a: "Sie werden auf dem Server analysiert, das Ergebnis kommt als Diagnose zurück, dann werden die Bilder innerhalb von 48&nbsp;Stunden gelöscht &mdash; es sei denn, Sie erlauben ihre Aufbewahrung zur Verbesserung des Modells. Sie behalten nur den Bericht, nicht die Fotos.",
    },
    {
      q: "Erkennt die Prüfung alles?",
      a: "Sie erkennt, was von aussen sichtbar ist. Für elektronische Pannen oder interne Motorprobleme braucht es zusätzlich einen OBD2-Scan oder einen Klang-Scan. Die drei Technologien ergänzen sich und decken zusammen über 90&nbsp;% der häufigen Pannen ab.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="de"
        title="KI-Sichtpruefung in fünf Punkten: Ihr Fahrzeug gesund halten"
        date="2026-04-13"
        author="AutoDiag EU"
        readingTime={8}
        category="Praevention"
      >
        <p>
          Die beste Panne ist die, die man erwischt, bevor sie eine Panne
          wird. Das ist kein Slogan, das ist eine wirtschaftliche Wahrheit:
          Eine vorgezogene Reparatur kostet im Schnitt viermal weniger als
          eine Notreparatur. Das Problem: Die meisten wissen nicht, wohin
          sie schauen sollen, und wann. Die Sichtpruefung in fünf Punkten
          ist die Routine, die wir genau dafür entworfen haben: fünf
          Minuten, fünf Zonen, ein Handy, und die KI-Vision erledigt die
          Expertenarbeit.
        </p>

        <h2>Punkt 1: Der Boden unter dem Auto</h2>
        <p>
          Parken Sie das Auto auf hellem, trockenem Grund und warten Sie
          mindestens zwei Stunden. Gehen Sie in einem Meter Abstand in die
          Hocke und fotografieren Sie die Zone unter dem Motorblock. Dann
          ein zweites Bild unter dem Getriebe. Die KI sucht drei Dinge:
          einen sichtbaren Fluessigkeitsfleck, einen Unterschied zu
          vorherigen Aufnahmen, eine ungewöhnliche Farbe. Wenn nichts
          auftaucht, geht es in zehn Sekunden zu Punkt 2. Taucht etwas auf,
          erhalten Sie sofort das volle Detail: wahrscheinliche
          Flüssigkeit, Schweregrad, empfohlene Massnahme. Dieser Schritt
          ist ausführlich im Artikel{" "}
          <Link href="/de/blog/ki-vision-leckagen-unter-auto-mit-handy-erkennen">
            Leckage-Erkennung mit KI-Vision
          </Link>{" "}
          behandelt.
        </p>

        <h2>Punkt 2: Die Reifen</h2>
        <p>
          Ein Foto pro Reifen, senkrecht zur Lauflaeche. Das Modell misst
          die Restprofiltiefe in den Rillen, erkennt anormale
          Verschleissmuster (Mitte, Schultern, Ränder, Cupping), vergleicht
          mit dem Verlauf und alarmiert Sie, wenn ein Reifen abweicht.
          Dieser Schritt zahlt sich am schnellsten aus: Ein falsch
          aufgepumpter Reifen, früh erkannt, erspart zweihundert Euro
          vorzeitigen Wechsel. Die Methode im Detail im Artikel{" "}
          <Link href="/de/blog/vorzeitiger-reifenverschleiss-ki-sieht-was-sie-nicht-bemerken">
            vorzeitiger Reifenverschleiss
          </Link>
          .
        </p>

        <h2>Punkt 3: Die Bremsbeläge durch die Speichen</h2>
        <p>
          Drehen Sie das Lenkrad voll ein, um den vorderen rechten Belag
          freizulegen, schieben Sie das Handy zwischen die Speichen, Lampe
          an, Foto. Dann links das Gleiche. Die KI-Vision misst die
          Restdicke des Belages, erkennt Riefen auf der Scheibe (gestreiftes
          Aussehen), beginnende Verglasung und Hitzemarken (bläuliche
          Verfärbung, die Überhitzung verrät). Ein Belag unter 3&nbsp;mm
          löst eine rote Warnung aus: etwa 2000&nbsp;km Restreichweite. Ein
          Belag bei 6&nbsp;mm ist grün. Diese präzise Messung erspart
          Überraschungen auf langer Fahrt. Details im Artikel{" "}
          <Link href="/de/blog/bremsbelag-bremsscheiben-verschleiss-ki-vision-erkennt">
            Bremsbelag- und Bremsscheibenverschleiss durch KI-Vision
          </Link>
          .
        </p>

        <h2>Punkt 4: Unter der Motorhaube</h2>
        <p>
          Öffnen Sie die Motorhaube. Vier Fotos: der Oeldeckel mit
          herausgezogenem Peilstab zur Niveaukontrolle, der
          Kuehlmittelausgleichsbehaelter, der Bremsfluessigkeitsbehaelter
          und eine Gesamtansicht der sichtbaren Riemen. Die KI misst die
          Fuellstaende über die Position der Flüssigkeit in den
          lichtdurchlässigen Behältern, erkennt beginnende Risse an den
          Nebenaggregateriemen, sieht Sickerspuren an einem Schlauch. Ist
          Ihr Kühlmittel von sattem Grün auf Rostbraun gewechselt, ist das
          die Signatur einer zu beobachtenden Verunreinigung. Ist Ihr Öl
          auf dem Peilstab trübe, ist der Oelwechsel überfällig. Vier
          Fotos, vier Kontrollen.
        </p>

        <h2>Punkt 5: Die Aussenbeleuchtung</h2>
        <p>
          Lassen Sie jemanden nacheinander Abblendlicht, Fernlicht, Blinker
          und Bremslichter einschalten. Für die Bremslichter reicht ein
          Fuss auf dem Pedal, wenn Sie alleine sind. Ein Foto von vorne,
          eines im Dreiviertelprofil, eines von hinten. Die KI zählt die
          aktiven Lichtquellen, erkennt eine durchgebrannte Glühbirne,
          signalisiert eine Leistungsasymmetrie (ein Scheinwerfer gelber als
          der andere&nbsp;= Glühbirne am Lebensende). Eine defekte
          Glühbirne ist ein TÜV-Ausschlusskriterium und das am einfachsten
          zu behebende Problem vor dem Pruefungstag.
        </p>

        <h2>Der synthetische Bericht</h2>
        <p>
          Am Ende der fünf Punkte erstellt die App einen einzigen Bericht
          mit Farbcode: grün, wenn alles gut ist, orange, wenn ein Punkt
          Beobachtung erfordert, rot, wenn ein Punkt Handeln verlangt.
          Dieser Bericht wird im Verlauf Ihres Fahrzeugs archiviert. Monat
          für Monat sehen Sie die Kurven: Profiltiefe, die sinkt,
          Belagstaerke, die abnimmt, Fuellstaende, die schwanken. An dem
          Tag, an dem eine Kurve ins Anormale kippt, werden Sie gewarnt,
          bevor Sie selbst etwas bemerken.
        </p>

        <h2>Die Kombination, die 90&nbsp;% abdeckt</h2>
        <p>
          Die Sichtpruefung ist kein Einzelwerkzeug. Sie ist Teil einer
          Dreifaltigkeit: KI-Vision für aussen, Klang-Scan für die
          Geräusche (siehe{" "}
          
          11 Pannen, die am Klang erkennbar sind
          
          ), OBD2-Scan für die Elektronik (siehe{" "}
          <Link href="/de/codes/p0171">
            Code P0171 und Mager-Gemisch-Codes
          </Link>
          ). Zusammen decken die drei über 90&nbsp;% der häufigen Pannen
          europäischer Fahrzeuge in ihrer Fruehphase ab, wo die Reparatur
          bezahlbar bleibt. Fünf Minuten pro Monat für den visuellen Teil,
          drei Minuten für den sonoren, zwei Minuten für den
          elektronischen. Zehn monatliche Minuten, die nach unseren
          Felddaten im Schnitt 800&nbsp;EUR pro Jahr sparen.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
