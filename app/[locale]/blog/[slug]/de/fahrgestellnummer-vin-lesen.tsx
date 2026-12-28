import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleDE2_FahrgestellnummerVinLesen() {
  const faq: FaqItem[] = [
    { q: "Wo finde ich die Fahrgestellnummer?", a: "In der Zulassungsbescheinigung Teil I im Feld E, oft hinter der Windschutzscheibe unten auf der Fahrerseite, auf dem Typenschild an der Türsäule oder im Motorraum und eingeschlagen in die Karosserie." },
    { q: "Steht die Vorgeschichte des Autos in der Nummer?", a: "Nein. Sie bezeichnet das Auto, nicht seine Vergangenheit. Kilometerstände, Unfälle und Vorbesitzer müssen Sie aus Unterlagen erfahren." },
    { q: "Ist es gefährlich, die Nummer weiterzugeben?", a: "Für eine Anfrage beim Hersteller oder einer Werkstatt ist sie nötig. Veröffentlichen Sie sie aber nicht zusammen mit Namen und Adresse, zum Beispiel in einem Inserat." },
    { q: "Was, wenn die Nummer nicht mit den Papieren übereinstimmt?", a: "Nicht kaufen. Das kann auf ein gestohlenes oder umgebautes Fahrzeug hinweisen. Bitten Sie im Zweifel die Zulassungsstelle oder die Polizei um Rat." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="de"
        title={"Fahrgestellnummer (VIN): wo sie steht und was sie verrät"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={3}
        category={"Gebrauchtkauf"}
      >
        <p>{"Die Fahrgestellnummer heißt offiziell Fahrzeug-Identifizierungsnummer, international VIN. Sie hat 17 Zeichen, ohne die Buchstaben I, O und Q, damit nichts mit 1 und 0 verwechselt wird."}</p>
        <h2>{"So ist sie aufgebaut"}</h2>
        <ul>
          <li><strong>{"Zeichen 1 bis 3:"}</strong>{" Hersteller und Region. WVW steht für Volkswagen, WDB für Mercedes-Benz, WBA für BMW."}</li>
          <li><strong>{"Zeichen 4 bis 9:"}</strong>{" Modell und Ausführung. Jeder Hersteller nutzt sie auf seine Weise, manche füllen Stellen mit Z auf."}</li>
          <li><strong>{"Zeichen 10 bis 17:"}</strong>{" unter anderem Werk und laufende Nummer."}</li>
        </ul>
        <p>{"Das zehnte Zeichen steht bei vielen Herstellern für das Modelljahr. In Europa ist das nicht vorgeschrieben. Verlassen Sie sich für das Alter auf die Papiere."}</p>
        <h2>{"Vor dem Gebrauchtkauf"}</h2>
        <ul>
          <li>{"Nummer an der Karosserie, hinter der Scheibe und in den Papieren vergleichen."}</li>
          <li>{"Auf Kratzer, neue Nieten oder überlackierte Stellen achten."}</li>
          <li>{"Alte HU-Berichte, Serviceheft und Rechnungen zeigen lassen: Die Kilometer müssen stetig steigen."}</li>
          <li>{"Beim Hersteller oder in der Rückrufdatenbank des Kraftfahrt-Bundesamts nach offenen Rückrufen fragen."}</li>
        </ul>
        <p>{"Kostenpflichtige Auskunftsdienste können ergänzen, sind aber nie vollständig. Ein Unfall, der nie gemeldet wurde, steht in keiner Datenbank. Weiter mit der "}<Link href="/de/blog/gebrauchtwagen-kaufen-checkliste">{"Checkliste für den Gebrauchtkauf"}</Link>{"."}</p>
        <h2>{"Ersatzteile richtig bestellen"}</h2>
        <p>{"Für ein Modell gibt es oft mehrere Bremsen, Filter oder Sensoren. Mit der Fahrgestellnummer findet der Händler das passende Teil. Halten Sie sie bei jeder Bestellung bereit."}</p>
        <h2>{"Die Nummer in AutoDiag EU"}</h2>
        <p>{"In der Beta tippen Sie die Fahrgestellnummer selbst ein. Die App erkennt daraus die Marke und, wenn möglich, Modell und Jahr. Viele Autos melden ihre Nummer auch über die OBD2-Buchse, ältere oft nicht. Eine Fahrzeughistorie liefert die App nicht."}</p>
      </ArticleLayoutV2>
    </>
  );
}
