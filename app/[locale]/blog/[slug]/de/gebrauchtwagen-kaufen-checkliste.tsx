import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleDE2_GebrauchtwagenKaufenCheckliste() {
  const faq: FaqItem[] = [
    { q: "Was ist vor dem Kauf am wichtigsten?", a: "Der Kaltstart und die Papiere. Bitten Sie den Verkäufer, den Motor vor Ihrem Termin nicht zu starten. Viele Geräusche und Rauch zeigen sich nur kalt." },
    { q: "Woran erkenne ich, dass Fehlercodes gerade gelöscht wurden?", a: "An den Selbsttests des Motors, den Readiness-Tests. Nach dem Löschen stehen sie auf „nicht bereit“ und laufen erst nach einigen Fahrten wieder durch. Sind viele Tests offen, fragen Sie nach dem Grund: Auch eine abgeklemmte Batterie setzt sie zurück." },
    { q: "Wie prüfe ich den Kilometerstand?", a: "Vergleichen Sie HU-Berichte, Serviceheft, Rechnungen und Ölwechselzettel. Die Zahlen müssen mit der Zeit steigen. In Deutschland gibt es keine kostenlose staatliche Datenbank mit allen Kilometerständen; alte HU-Berichte sind deshalb besonders wertvoll." },
    { q: "Lohnt sich ein Gebrauchtwagencheck in der Werkstatt?", a: "Ja, vor allem bei teureren Autos oder wenn Ihnen etwas auffällt. Auf der Hebebühne sieht ein Fachmann Rost, Lecks und Unfallspuren, die am Straßenrand verborgen bleiben. Lehnt der Verkäufer das ab, ist das auch eine Antwort." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="de"
        title={"Gebrauchtwagen kaufen: die Checkliste für die Besichtigung"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={3}
        category={"Gebrauchtkauf"}
      >
        <p>{"Ein guter Eindruck auf Fotos sagt wenig. Mit einer festen Reihenfolge brauchen Sie rund eine Stunde und vergessen nichts."}</p>
        <h2>{"Vor der Fahrt zum Verkäufer"}</h2>
        <p>{"Fragen Sie nach dem letzten HU-Bericht, der Anzahl der Halter, der Unfallfreiheit und der Zahnriemen- oder Kettenwartung. Lassen Sie sich die "}<Link href="/de/blog/fahrgestellnummer-vin-lesen">{"Fahrgestellnummer"}</Link>{" schicken. Über das Kraftfahrt-Bundesamt oder den Hersteller erfahren Sie, ob ein Rückruf offen ist."}</p>
        <h2>{"Karosserie bei Tageslicht"}</h2>
        <p>{"Unterschiedliche Farbtöne, ungleiche Spaltmaße oder Lacknebel auf Gummis weisen auf eine Reparatur hin. Das ist kein Ausschlussgrund, muss aber im Kaufvertrag stehen. Suchen Sie Rost an Schwellern, Radläufen und Türunterkanten. Riecht es innen muffig, heben Sie die Fußmatten an."}</p>
        <h2>{"Reifen und Bremsen"}</h2>
        <p>{"Vier gleiche Reifen mit gleichmäßigem Profil sind ein gutes Zeichen. Einseitiger Verschleiß deutet auf Fahrwerk oder Achsgeometrie hin. Die vierstellige DOT-Nummer nennt Woche und Jahr der Herstellung."}</p>
        <h2>{"Der Kaltstart"}</h2>
        <p>{"Hören und schauen Sie in den ersten 30 Sekunden genau hin. Rasseln, das bleibt, blauer Rauch oder ein unruhiger Leerlauf gehören geklärt. Weißer Dampf an einem kalten Tag ist normal, wenn er nach kurzer Zeit verschwindet. Beim Einschalten der Zündung müssen alle Warnleuchten kurz angehen: Bleibt eine dunkel, könnte sie stillgelegt sein."}</p>
        <h2>{"Fehlercodes auslesen"}</h2>
        <p>{"Mit einem OBD2-Adapter sehen Sie gespeicherte und schwebende Codes, die Selbsttests und Werte wie die Gemischkorrektur. Airbag, ABS und Komfortelektronik lassen sich mit einfachen Geräten bei vielen Autos nicht lesen. Wie es geht: "}<Link href="/de/blog/obd2-codes-mit-handy-auslesen">{"OBD2-Codes mit dem Handy auslesen"}</Link>{"."}</p>
        <h2>{"Die Probefahrt"}</h2>
        <ul>
          <li>{"Mindestens 20 Minuten, Stadt und schnellere Straße."}</li>
          <li>{"Zieht das Auto beim Bremsen zur Seite? Vibriert das Lenkrad?"}</li>
          <li>{"Schalten alle Gänge sauber? Rutscht die Kupplung beim Beschleunigen im hohen Gang?"}</li>
          <li>{"Wird die Klimaanlage kalt? Funktionieren alle Fenster?"}</li>
          <li>{"Danach den Motor abstellen, kurz warten, neu starten und unter das Auto schauen."}</li>
        </ul>
        <h2>{"Papiere und Vertrag"}</h2>
        <p>{"Zulassungsbescheinigung Teil I und Teil II, HU-Bericht, Serviceheft und Rechnungen gehören dazu. Die Fahrgestellnummer am Auto muss mit den Papieren übereinstimmen. Lassen Sie bekannte Mängel, Kilometerstand und Unfallfreiheit in den Vertrag schreiben."}</p>
        <h2>{"Wann Sie gehen sollten"}</h2>
        <p>{"Zeitdruck, fehlende Papiere, eine abweichende Fahrgestellnummer oder ein bereits warmer Motor trotz Absprache: Dann ist das nächste Inserat die bessere Wahl."}</p>
      </ArticleLayoutV2>
    </>
  );
}
