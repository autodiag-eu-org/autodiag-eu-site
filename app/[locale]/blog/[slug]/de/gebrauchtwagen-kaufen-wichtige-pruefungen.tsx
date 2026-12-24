import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleDEGebrauchtwagenKaufen() {
  const faq: FaqItem[] = [
    {
      q: "Was ist die wichtigste Prüfung vor dem Kauf?",
      a: "Der komplette OBD2-Scan, direkt gefolgt von einem Motor-Klang-Scan. Der erste enthüllt versteckte Codes und Alterungswerte (Lambda, Katalysator, Fuel Trims). Der zweite erkennt mechanischen Verschleiss, den der Verkäufer auch durch Löschen der Codes nicht verbergen kann. Zusammen geben sie in weniger als zehn Minuten ein verlässliches Bild vom realen Zustand.",
    },
    {
      q: "Kann man eine Warnleuchte kurz vor dem Verkauf löschen?",
      a: "Ja, und viele zweifelhafte Verkäufer tun das. Aber einige Codes kommen nach wenigen Kilometern zurück, und vor allem stehen die Readiness-Werte (OBD2-Monitore) dann auf Null. Ein ehrlicher Verkäufer löscht nicht kurz vor der Besichtigung: die Monitore sind bereit, das heisst, das Steuergerät hatte Zeit, sich nach Reparaturen zu initialisieren.",
    },
    {
      q: "Wie erkennt man einen manipulierten Tacho?",
      a: "Kreuzen Sie drei Quellen ab: Scheckheft mit Daten und Kilometerstaenden, TÜV-Report oder ähnliches, und der reale Kilometerstand, den der OBD2-Scanner aus bestimmten Steuergeräten (ABS, Getriebe) auslesen kann. Eine Abweichung von mehr als 5000&nbsp;km ist ein klares Signal. Die groessten Manipulationen überschreiten die 50000&nbsp;km.",
    },
    {
      q: "Soll ich einen Ankauftest beim Mechaniker bezahlen?",
      a: "Für ein Auto über 10000&nbsp;EUR ja, rechnen Sie mit 100 bis 200&nbsp;EUR. Unter diesem Betrag deckt ein kompletter Scan mit der App plus aufmerksame Probefahrt 85&nbsp;% der Fälle ab. Bei konkretem Zweifel (Kupplung, Getriebe) bleibt ein Besuch beim Markenspezialisten beruhigend.",
    },
    {
      q: "Welche Dokumente sind zwingend zu verlangen?",
      a: "Originalfahrzeugbrief, Unbedenklichkeitsbescheinigung, HU jünger als 6 Monate, Scheckheft, Rechnungen grosser Eingriffe (Zahnriemen, Kupplung, Turbo). Bei Importfahrzeug prüfen, dass die EU-Uebereinstimmungsbescheinigung vorliegt. Verweigern Sie jeden Kauf ohne diese Grunddokumente.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="de"
        title="Gebrauchtwagen kaufen: die wichtigen Prüfungen in 2026"
        date="2026-04-15"
        author="AutoDiag EU"
        readingTime={11}
        category="Gebrauchtwagenkauf"
      >
        <p>
          Der Gebrauchtwagenmarkt ist eine Falle. Die Inserate glänzen, die
          Verkäufer sind freundlich, die Fotos sind schmeichelhaft, und
          dennoch bereut jeder dritte Käufer seinen Kauf innerhalb von
          sechs Monaten, so europäische Verbraucherstudien. Die gute
          Nachricht: 80&nbsp;% der schlechten Geschäfte hätten durch eine
          methodische 30-Minuten-Inspektion vermieden werden können. Hier
          ist die komplette Checkliste, die ein versierter Käufer in 2026
          befolgen sollte.
        </p>

        <h2>Bevor Sie sich überhaupt auf den Weg machen</h2>
        <p>
          Scannen Sie das Kennzeichen oder die VIN per OCR aus dem Inserat,
          um die Grundkonformitaet zu prüfen: Marke, Modell, Baujahr,
          Kraftstoff, Motorisierung. Ein Verkäufer, der sich beim eigenen
          Auto irrt, ist ein Signal. Konsultieren Sie TÜV-Report
          (Deutschland), Car-Pass (Belgien) oder Äquivalent, um
          Kilometerhistorie, gemeldete Unfälle und Rueckrufe zu prüfen.
          Siehe{" "}
          <Link href="/blog/scanner-vin-decoder-historique-complet-voiture">
            die VIN scannen, um die Historie zu dekodieren
          </Link>
          .
        </p>

        <h2>Sichtpruefung Karosserie</h2>
        <p>
          Beginnen Sie mit einer Runde ums Auto bei Tageslicht. Suchen Sie
          Farbtonunterschiede zwischen den Blechen (Zeichen einer
          Neulackierung), Spachtelspuren unter den Kotflügel-Kunststoffen,
          Ausrichtungsabweichungen an Motorhaube oder Türen. Messen Sie
          die Lackdicke mit einem Lackschichtmessgeraet (15 bis 30&nbsp;EUR)
          &mdash; eine Dicke über 250&nbsp;Mikron verrät eine groessere
          Reparatur. Prüfen Sie die Fahrwerksschrauben am Radkasten: sind
          sie markiert, hatte das Auto einen Aufprall.
        </p>

        <h2>Unter dem Auto: was Lecks verraten</h2>
        <p>
          Schauen Sie auf den Boden, wo das Auto steht. Ein frischer brauner
          Fleck signalisiert ein Oelleck. Grün, rosa oder orange: das ist
          Kühlmittel. Rot: ATF des Automatikgetriebes. Transparent:
          Bremsfluessigkeit oder Klima-Kondensat (harmlos). Die Farben
          sprechen.
        </p>

        <h2>Die Reifen: eine Geschichte in vier Kapiteln</h2>
        <p>
          Reifen erzählen die Geometrie und den Verschleiss. Verschleiss
          Mitte: chronischer Überdruck. Verschleiss an den Schultern:
          Unterdruck oder defekter Stossdaempfer. Schräger Verschleiss
          (Cupping): Fahrwerk oder Achsvermessung. Gleichmaessiger
          Verschleiss mit weniger als 3&nbsp;mm Profil: Reifen zum Wechseln,
          Verhandlungsfaktor. Prüfen Sie auch die Herstellungsdaten (DOT):
          Reifen über 6 Jahre verhärten und verlieren Grip, selbst mit
          Profil.
        </p>

        <h2>OBD2-Scan: die Ehrlichkeit des Steuergeräts</h2>
        <p>
          Schliessen Sie Ihren ELM327-Dongle an und führen Sie einen
          kompletten Scan durch. Drei Dinge unbedingt prüfen. Erstens: die
          aktiven und ausstehenden Codes. Zweitens: die OBD2-Monitore
          (Readiness Tests) &mdash; sie müssen mehrheitlich auf ready
          stehen, Zeichen dass das Auto lange genug normal fährt, damit
          das Steuergerät alle Systeme testen konnte. Drittens: die
          Kilometerstaende aus bestimmten Steuergeräten (ABS, Getriebe) zur
          Kreuzpruefung mit dem Tacho. Ein anstehender Code{" "}
          <Link href="/de/codes/p0300">P0300</Link> ist eine ernste
          Warnung.
        </p>

        <h2>Klang-Scan: was der Verkäufer nicht verbergen kann</h2>
        <p>
          Selbst wenn der Verkäufer die Fehlercodes gelöscht hat, ist mechanischer Verschleiss oft hörbar. Nehmen Sie 30 Sekunden warm im Leerlauf und 30 Sekunden bei 2500&nbsp;U/min auf. Der Klang-Scan (Beta-Funktion) kann ein auffälliges Geräusch melden: ein Hinweis, den eine Werkstatt bestätigen sollte, kein Urteil.
        </p>

        <h2>Methodische Probefahrt</h2>
        <p>
          Minimum 20 Minuten unter vielfältigen Bedingungen: Stadt,
          Anfahrt aus dem Stand, Autobahn, kräftige Bremsung, enger
          Kurvenradius. Horchen Sie auf verdächtige Geräusche, prüfen
          Sie, dass Gänge ohne Stoss schalten, dass die Bremse klar und
          gerade greift, dass die Lenkung nicht zieht, dass die Klima
          schnell kühlt. Motor warm abstellen, neu starten: ein Anlasser,
          der kämpft, oder Rauch beim Start sind grosse Warnungen.
        </p>

        <h2>Dokumente prüfen</h2>
        <p>
          Originalfahrzeugbrief auf den Namen des Verkäufers,
          Unbedenklichkeitsbescheinigung nicht älter als 15 Tage, HU
          jünger als 6 Monate, mit dem Kilometerstand stimmiges
          Scheckheft, Rechnungen wichtiger Eingriffe. Bei Fahrzeugen über
          5 Jahre ist die Zahnriemenrechnung entscheidend. Siehe auch{" "}
          <Link href="/de/codes/p0420">den Code P0420</Link>, ein häufiger
          Verhandlungsgrund.
        </p>

        <h2>Auf faktischer Basis verhandeln</h2>
        <p>
          Wenn die Inspektion Mängel zeigt, verhandeln Sie mit Zahlen:
          Reparaturkostenvoranschlag, Instandsetzungskosten, Wertminderung.
          Ein seriouser Verkäufer akzeptiert eine dokumentierte
          Verhandlung. Ein Verkäufer, der sich bei einem Kostenvoranschlag
          von 400&nbsp;EUR aufregt, ist wahrscheinlich selbst überrascht
          von dem, was Sie gefunden haben. Gehen Sie notfalls &mdash; es
          gibt immer ein anderes Inserat.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
