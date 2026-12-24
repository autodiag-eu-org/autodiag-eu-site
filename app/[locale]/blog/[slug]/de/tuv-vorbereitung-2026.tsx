import Link from "next/link";
import { ArticleLayout } from "../_shared/ArticleLayout";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleDETUVVorbereitung2026() {
  const faq: FaqItem[] = [
    {
      q: "Wie oft muss ich zur Hauptuntersuchung in Deutschland?",
      a: "Neuwagen müssen nach 36 Monaten zum ersten Mal zur HU. Danach alle 24 Monate. Bei Motorraedern identisch. Taxi und Mietwagen haben kürzere Intervalle (jährlich). Der Termin steht auf der TÜV-Plakette am hinteren Kennzeichen.",
    },
    {
      q: "Was kostet die HU 2026 in Deutschland?",
      a: "Die Hauptuntersuchung inklusive Abgasuntersuchung kostet 2026 je nach Prüfstelle und Bundesland zwischen 80 und 150 EUR für einen PKW. TÜV Süd und Rheinland liegen meist um 130 EUR, DEKRA und GTUe etwas darunter. Eine Nachprüfung kostet 15 bis 30 EUR zusätzlich.",
    },
    {
      q: "Was passiert, wenn die MKL bei der HU leuchtet?",
      a: "Eine aktive Motorkontrollleuchte ist seit 2010 ein erheblicher Mangel. Sie fallen direkt durch. Der Prüfer liest zudem den Fehlerspeicher aus. Löschen kurz vor dem Termin hilft nicht, da die Readiness-Monitore dann unvollständig sind.",
    },
    {
      q: "Wie lange habe ich Zeit für eine Nachprüfung?",
      a: "Nach einer nicht bestandenen HU haben Sie einen Monat Zeit, die Mängel zu beheben und zur Nachprüfung in derselben Prüfstelle zu erscheinen. Danach wird die komplette HU fällig &mdash; mit voller Gebühr.",
    },
    {
      q: "Kann AutoDiag EU eine HU-Vorprüfung ersetzen?",
      a: "Nein, eine echte HU muss immer von einer zugelassenen Organisation durchgeführt werden. AutoDiag EU ist ein Vorbereitungswerkzeug: Fehlerspeicher auslesen, Live-Daten prüfen, Audio-Scan für Motorgeraeusche. So vermeiden Sie böse Überraschungen beim Prüfer.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayout
        locale="de"
        title="TÜV-Vorbereitung 2026: Beim ersten Mal bestehen"
        date="2026-04-10"
        author="AutoDiag EU"
        readingTime={10}
        category="TUeV-Ratgeber"
      >
        <p>
          Alle zwei Jahre steht der TÜV an, und jedes Jahr fallen in
          Deutschland rund 20 Prozent der Fahrzeuge durch die
          Hauptuntersuchung. Die gute Nachricht: Die Hälfte dieser
          Durchfaelle wäre mit einer strukturierten Vorbereitung vermeidbar.
          In diesem Guide finden Sie die aktuelle Checkliste für 2026,
          angepasst an die verschärften Abgaskontrollen, und eine klare
          Vorgehensweise &mdash; vom OBD-Vorscan bis zum Morgen des Termins.
        </p>

        <h2>HU und AU in Deutschland 2026</h2>
        <p>
          Die Hauptuntersuchung wird von TÜV Süd, TÜV Nord, TÜV Rheinland,
          DEKRA, GTUe und KUeS durchgeführt. Seit 2010 ist die
          Abgasuntersuchung (AU) in die HU integriert. Die Kosten liegen 2026
          zwischen 80 und 150 EUR. Achtung: ab zwei Monaten Überziehung wird
          eine erweiterte HU fällig (Aufpreis ca. 20 Prozent), ab acht
          Monaten drohen Punkte in Flensburg und 60 EUR Bussgeld.
        </p>

        <h2>Schritt 1: OBD-Vorscan &mdash; der wichtigste Test</h2>
        <p>
          Vier Wochen vor dem Termin: Schliessen Sie einen ELM327-Adapter an
          die OBD2-Buchse an und starten Sie AutoDiag EU. Prüfen Sie drei
          Dinge: aktive Fehlercodes, Readiness-Monitore und Lambdawerte. Jeder
          Code muss VOR dem Termin behoben werden &mdash; nicht gelöscht.
          Häufige Kandidaten sind{" "}
          <Link href="/de/codes/p0420">P0420</Link>,{" "}
          <Link href="/de/codes/p0171">P0171</Link> und{" "}
          <Link href="/de/codes/p0128">P0128</Link>. Ist ein Code gelöscht,
          müssen die Readiness-Monitore durch eine längere Fahrstrecke wieder
          auf &laquo;ready&raquo; gesetzt werden.
        </p>

        <h2>Schritt 2: Dieselpartikelfilter und Abgaswerte</h2>
        <p>
          Diesel-PKW haben es 2026 besonders schwer. Die Truebungsmessung
          (Opazitaet) ist strenger geworden. Ein verstopfter DPF führt fast
          immer zum Durchfallen. Vor dem Termin: mindestens 30 Minuten
          Autobahnfahrt bei 2500 bis 3000 Umdrehungen, um eine
          Regeneration auszulösen. Mit AutoDiag EU können Sie den
          DPF-Russbeladungswert live auslesen. Liegt er über 70 Prozent,
          müssen Sie zwingend handeln. Benziner: Katalysator mindestens 20
          Minuten warmfahren vor dem Termin.
        </p>

        <h2>Schritt 3: Bremsen, Lenkung, Fahrwerk</h2>
        <p>
          Nach der Beleuchtung sind Bremsen, Achsen und Reifen die Top-Gründe
          für Beanstandungen. Der Rollenpruefstand fordert 58 Prozent
          Bremswirkung an der Betriebsbremse und 16 Prozent an der Feststell-
          bremse. Prüfen Sie: Bremsbeläge (Verschleissanzeiger), Scheiben
          auf Rillen, Bremsfluessigkeit (DOT4 alle 2 Jahre wechseln). Beim
          Fahrwerk achten Sie auf ausgeschlagene Spurstangenkoepfe, defekte
          Koppelstangen und oelfeuchte Stossdaempfer. Kosten in Deutschland
          2026: Bremsbeläge 90 bis 160 EUR pro Achse, Stossdaempfer 180 bis
          400 EUR pro Paar.
        </p>

        <h2>Schritt 4: Beleuchtung und Sicht</h2>
        <p>
          Die Nummer 1 der Durchfallgruende: defekte Glühbirnen und falsch
          eingestellte Scheinwerfer (rund 26 Prozent aller Beanstandungen).
          Prüfen Sie jede einzelne Leuchte: Abblend-, Fern-, Stand-, Brems-,
          Blinker-, Rueckfahr-, Nebelschluss- und Kennzeichenleuchte. Bei
          Xenon- oder LED-Scheinwerfern muss die Leuchtweitenregulierung
          funktionieren. Wischerblaetter gehören im Herbst sowieso getauscht.
          Risse in der Windschutzscheibe groesser als 10 mm im Sichtfeld des
          Fahrers = erheblicher Mangel.
        </p>

        <h2>Schritt 5: Reifen und Karosserie</h2>
        <p>
          Mindestprofil 1,6 mm gesetzlich, aber der Prüfer empfiehlt 3 mm bei
          Sommer- und 4 mm bei Winterreifen. Ungleichmaessiger Verschleiss
          deutet auf Fahrwerks- oder Spurprobleme hin &mdash; beheben lassen.
          Beulen oder Risse in der Seitenwand = sofortiger Tausch. Bei der
          Karosserie ist Rost an tragenden Teilen (Schweller, Laengstraeger,
          Radaufnahmen) die groesste Gefahr, besonders bei Fahrzeugen ab 10
          Jahren.
        </p>

        <h2>Schritt 6: Der ideale Vorbereitungskalender</h2>
        <ul>
          <li>
            <strong>4 Wochen vorher:</strong> OBD-Scan mit AutoDiag EU,
            Fehlercodes recherchieren, Audio-Scan des Motors.
          </li>
          <li>
            <strong>3 Wochen vorher:</strong> Reparaturen in der Werkstatt.
          </li>
          <li>
            <strong>2 Wochen vorher:</strong> Beleuchtung, Wischer, Reifen-
            profil.
          </li>
          <li>
            <strong>1 Woche vorher:</strong> Flüssigkeiten (Brems, Kühl,
            Waschwasser, Öl), zweiter OBD-Scan zur Bestätigung.
          </li>
          <li>
            <strong>Am Tag selbst:</strong> 30 Minuten Autobahnfahrt, sauberes
            Fahrzeug, Fahrzeugpapiere und letzte HU-Bescheinigung mitnehmen.
          </li>
        </ul>

        <h2>Fazit</h2>
        <p>
          Der TÜV muss kein Stressfaktor sein. Wer vier Wochen vorher mit dem
          OBD-Scan beginnt, die häufigsten Fehlercodes abarbeitet, die
          DPF-Regeneration fährt und die Beleuchtung kontrolliert, besteht
          die HU 2026 beim ersten Mal. AutoDiag EU ist Ihr kostenloses
          Vorbereitungswerkzeug &mdash; kein Ersatz für die HU, aber der
          beste Weg, teure Nachprüfungen zu vermeiden.
        </p>
      </ArticleLayout>
    </>
  );
}
