import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleDEKennzeichenScannen() {
  const faq: FaqItem[] = [
    {
      q: "Wie lange dauert das Scannen eines Kennzeichens?",
      a: "Unter zwei Sekunden bei normalen Bedingungen. Die OCR liest die Zeichen, fragt die europäische Datenbank ab und liefert Marke, Modell, Baujahr, Hubraum und Kraftstoff zurück. Bei schlechtem Licht oder verschmutztem Kennzeichen kann die Zeit auf vier Sekunden steigen, das Ergebnis bleibt aber zu mehr als 95 Prozent zuverlässig.",
    },
    {
      q: "Funktioniert das Kennzeichen-Scannen in allen europäischen Ländern?",
      a: "Es funktioniert bei den EU-Standardformaten plus Schweiz und Vereinigtes Königreich. Einige personalisierte oder Diplomatenkennzeichen liefern keine technischen Daten, die OCR erkennt die Zeichen aber dennoch korrekt. Technisch abgedeckt sind Frankreich, Deutschland, Belgien, Spanien, Italien, Portugal, Vereinigtes Königreich, Niederlande und Schweiz.",
    },
    {
      q: "Kann ich das Kennzeichen eines Autos scannen, das ich gebraucht kaufen will?",
      a: "Das ist genau der Hauptanwendungsfall. Sie stehen vor dem Fahrzeug, scannen das Kennzeichen und vergleichen sofort mit der Anzeige. Marke, Modell, Baujahr, Energie: alles muss passen. Wenn die Anzeige Benzin sagt und die Datenbank Diesel sagt, drehen Sie sich um, bevor der Preis überhaupt verhandelt wird.",
    },
    {
      q: "Erkennt die Vision-KI, ob ein Kennzeichen manipuliert wurde?",
      a: "Sie erkennt grundlegende Inkohärenzen: Format nicht konform zum angegebenen Land, falsch ausgerichtete Zeichen, anormaler Hintergrund. Sie ersetzt aber keine vollständige behördliche Prüfung. Für eine Transaktion verlangen Sie immer Fahrzeugschein und Titelnachweis ergänzend.",
    },
    {
      q: "Enthalten die abgerufenen Daten Kilometerstand und Historie?",
      a: "Nein, das Kennzeichen-Scannen liefert nur die technischen Fahrzeugdaten: Marke, Modell, Motorisierung, Baujahr, Kraftstoff, Emissionen. Für die vollständige Historie (Unfälle, km, Wartung) muss die VIN mit ihren 17 eindeutigen Zeichen gescannt werden.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="de"
        title="Kennzeichen scannen: sofortige Fahrzeugidentifikation"
        date="2026-04-13"
        author="AutoDiag EU"
        readingTime={8}
        category="Gebrauchtwagenkauf"
      >
        <p>
          Stellen Sie sich vor: Sie stehen auf einem Parkplatz vor einem
          Golf VII, der Sie interessiert, der Verkäufer besteht auf einer
          TSI-Version von 2016 mit wenig Kilometern. Sie zücken Ihr
          Telefon, richten die Kamera auf das Kennzeichen, drücken
          einmal. Zwei Sekunden später antwortet die App: Volkswagen Golf
          VII, 1.6 TDI 110 PS, Erstzulassung 2014. Gespräch beendet. Sie
          haben gerade einen Betrug vermieden. Genau das macht der
          Kennzeichen-Scanner von AutoDiag EU, und es ist die
          nützlichste Funktion, die wir je für Gebrauchtwagenkäufer
          hinzugefügt haben.
        </p>

        <h2>Die OCR im Dienst des misstrauischen Käufers</h2>
        <p>
          Das System basiert auf zwei technischen Bausteinen: einer für
          europäische Kennzeichenformate optimierten OCR und einer
          Zulassungsdatenbank, die die technischen Daten des Fahrzeugs
          liefert. Die OCR beherrscht die neun wichtigsten EU-Formate
          plus Schweiz und UK. Sie unterscheidet die Null vom Buchstaben
          O, die Eins vom I und korrigiert automatisch Verzerrungen durch
          den Aufnahmewinkel. Sobald die Zeichen gelesen sind, werden sie
          an die Referenz-API gesendet, die das technische Datenblatt in
          wenigen hundert Millisekunden zurückliefert.
        </p>

        <h2>Was Sie in zwei Sekunden bekommen</h2>
        <p>
          Die Antwort enthält: Marke, das genaue Modell mit
          Ausstattungsstufe falls verfügbar, Hubraum und Leistung,
          Kraftstofftyp (Benzin, Diesel, Hybrid, Elektro, LPG, CNG, E85),
          Jahr der Erstzulassung und die Euro-Abgasnorm (Euro 4, 5, 6,
          6d). Für einen Käufer erlauben diese Informationen zu
          prüfen, ob das Fahrzeug mit den Umweltzonen Ihrer Stadt
          kompatibel ist, ob die angegebene Motorisierung der Realität
          entspricht und ob das Baujahr mit dem Tachostand konsistent
          ist.
        </p>

        <h2>Der Kaffeetest</h2>
        <p>
          Meine Lieblingsanwendung: Bevor ich ein Fahrzeug besichtige,
          scanne ich das Kennzeichen von den Fotos der Online-Anzeige.
          Wenn der Verkäufer das Kennzeichen verpixelt hat, bitte ich
          um ein scharfes Foto. Wenn die KI-Antwort nicht zur Anzeige
          passt (andere Energie, Baujahr um zwei Jahre verschoben,
          niedrigeres Modell), muss ich gar nicht erst hinfahren. Ich
          habe eine unnötige Fahrt, eine Stunde Verhandlung und
          wahrscheinlich einen manipulierten Tacho gespart. Bei zehn so
          gescannten Anzeigen sind im Schnitt zwei problematisch.
        </p>

        <h2>Die europäische Regelung und Ihre Privatsphäre</h2>
        <p>
          Eine Frage kommt wieder: Ist es legal, irgendein Kennzeichen zu
          scannen? Ja. Ein Kennzeichen ist per Definition öffentlich.
          Dagegen ist es verboten, dieses Kennzeichen mit den
          persönlichen Daten des Halters zu verknüpfen, und AutoDiag
          EU tut das nicht. Sie erhalten das technische Datenblatt des
          Fahrzeugs, nicht Name oder Adresse des Halters. Diese
          Unterscheidung ist wesentlich und respektiert die DSGVO
          buchstabengetreu. Die Anfragen werden nicht gespeichert, sie
          bilden kein Profil.
        </p>

        <h2>Der Fall des Eigentümers</h2>
        <p>
          Wenn Sie das Kennzeichen Ihres eigenen Autos scannen, kann die
          App automatisch ein Fahrzeugprofil anlegen: Marke, Modell,
          Baujahr, Kraftstoff vorausgefüllt. Sie sparen fünf Minuten
          manuelle Eingabe. Dieses Profil dient anschließend zur
          Personalisierung der OBD2-Diagnosen, zur Ausrichtung der{" "}
          <Link href="/de/blog/preparer-ct-2026">TÜV-Vorbereitung</Link>{" "}
          und zur Anpassung der Wartungsempfehlungen. Der Scan ist eine
          Eingangstür, keine bloße Neugier.
        </p>

        <h2>Wenn der Scan scheitert</h2>
        <p>
          Drei Fälle sind problematisch. Personalisierte Kennzeichen
          oder solche mit zu vielen Fantasiezeichen liefern eine saubere
          OCR, aber keine technischen Daten. Alte Kennzeichen (in
          Frankreich vor 2009, Format FNI) funktionieren, die Daten sind
          aber weniger vollständig. Ausländische Kennzeichen außerhalb
          der EU (Norwegen, Serbien, Türkei) liegen außerhalb des
          Bereichs. In diesen Fällen schlägt die App vor, direkt die
          VIN zu scannen, um die gleichen, vollständigeren Informationen
          zu erhalten.
        </p>

        <h2>Die Gewinnkombination Kennzeichen + VIN + OBD2</h2>
        <p>
          Für eine vollständige Prüfung vor dem Kauf kombiniert das
          AutoDiag-EU-Protokoll drei Schichten. Erste Schicht: das
          Kennzeichen-Scannen in zehn Sekunden zur Basisprüfung. Zweite
          Schicht: der{" "}
          <Link href="/de/blog/scanner-vin-decoder-historique-complet-voiture">
            VIN-Scan
          </Link>{" "}
          zum Abrufen der Historie (Unfälle, Kilometerstand, Wartung).
          Dritte Schicht: die OBD2-Verbindung, falls ein Dongle
          verfügbar ist, um gespeicherte und ausstehende Codes zu
          lesen. Mit diesen drei Schichten sehen Sie in fünfzehn
          Minuten, wofür eine traditionelle Inspektion eine Stunde
          braucht. Das ist die Kraft der{" "}
          <Link href="/de/blog/autodiag-vs-werkstatt-ersparnisse">
            Selbstdiagnose im Vergleich zum Werkstattbesuch
          </Link>
          .
        </p>
      </ArticleLayoutV2>
    </>
  );
}
