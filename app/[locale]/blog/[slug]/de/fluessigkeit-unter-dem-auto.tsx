import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleDE2_FluessigkeitUnterDemAuto() {
  const faq: FaqItem[] = [
    { q: "Bei welcher Flüssigkeit darf ich auf keinen Fall fahren?", a: "Bei Bremsflüssigkeit und bei Kraftstoff. Bremsflüssigkeit ist klar bis gelblich, fühlt sich ölig an und findet sich oft innen an einem Rad oder unter dem Bremspedal. Bei Kraftstoffgeruch den Motor nicht starten und Abstand halten." },
    { q: "Unter dem Auto ist klares Wasser. Ist das schlimm?", a: "Meist nicht. Nach einer Fahrt mit Klimaanlage tropft Kondenswasser. Es ist klar, geruchlos und fühlt sich wie Wasser an, nicht ölig." },
    { q: "Es ist nur ein Tropfen Öl am Tag. Was nun?", a: "Ölstand jede Woche prüfen und einen Werkstatttermin machen. Wird der Fleck größer oder leuchtet eine Lampe, nicht mehr warten." },
    { q: "Der Fleck ist weg. Ist alles wieder gut?", a: "Nicht unbedingt. Vielleicht ist der Behälter jetzt leer. Prüfen Sie immer auch den Stand der Flüssigkeit." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="de"
        title={"Fleck unter dem Auto: was tropft da, und darf ich noch fahren?"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={3}
        category={"Sichtprüfung"}
      >
        <p>{"Ein Fleck auf dem Parkplatz beantwortet drei Fragen: was tropft, wo es tropft und wie schnell. Dafür brauchen Sie einen hellen Karton und etwas Geduld."}</p>
        <h2>{"Der Kartontest"}</h2>
        <ul>
          <li>{"Auto eben und trocken abstellen, Motor aus."}</li>
          <li>{"Einen großen hellen Karton unter Motor und Getriebe legen."}</li>
          <li>{"Über Nacht stehen lassen und die Vorderkante markieren."}</li>
          <li>{"Am Morgen Farbe, Stelle und Größe ansehen und fotografieren."}</li>
          <li>{"Nach einer Woche wiederholen und vergleichen."}</li>
        </ul>
        <p>{"Kriechen Sie niemals unter ein Auto, das nur auf dem Wagenheber steht."}</p>
        <h2>{"Was könnte es sein?"}</h2>
        <ul>
          <li><strong>{"Braun bis schwarz, schmierig:"}</strong>{" Motoröl, meist unter dem Motor."}</li>
          <li><strong>{"Grün, blau, rosa, orange oder gelb, dünnflüssig, süßlicher Geruch:"}</strong>{" Kühlmittel. Es ist giftig, auch für Haustiere. Wischen Sie es weg."}</li>
          <li><strong>{"Rötlich, ölig:"}</strong>{" oft Getriebe- oder Servoöl."}</li>
          <li><strong>{"Klar bis gelblich, ölig, am Rad:"}</strong>{" Bremsflüssigkeit. Nicht fahren."}</li>
          <li><strong>{"Riecht nach Benzin oder Diesel:"}</strong>{" Kraftstoff. Nicht starten."}</li>
          <li><strong>{"Weiße Kristalle:"}</strong>{" getrocknetes AdBlue beim Diesel."}</li>
          <li><strong>{"Klar wie Wasser:"}</strong>{" Kondenswasser der Klimaanlage."}</li>
        </ul>
        <p>{"Die Farben sind nicht genormt. Mehr dazu: "}<Link href="/de/blog/farbe-der-fluessigkeit-leck">{"Was die Farbe der Flüssigkeit verrät"}</Link>{"."}</p>
        <h2>{"Wie dringend ist es?"}</h2>
        <ul>
          <li><strong>{"Sofort stehen lassen:"}</strong>{" Bremsflüssigkeit, Kraftstoff oder eine große Lache, egal welche."}</li>
          <li><strong>{"Heute noch in die Werkstatt:"}</strong>{" Kühlmittel, das sichtbar fehlt, oder Öl, das in wenigen Stunden einen neuen Fleck macht."}</li>
          <li><strong>{"In den nächsten Tagen:"}</strong>{" einzelne Tropfen, der Stand bleibt stabil."}</li>
          <li><strong>{"Beobachten:"}</strong>{" eine feuchte Stelle ohne Tropfen."}</li>
        </ul>
        <h2>{"Kühlmittel: Vorsicht, heiß"}</h2>
        <p>{"Den Behälter nie bei warmem Motor öffnen, der Inhalt steht unter Druck und verbrüht. Steigt die Temperatur in den roten Bereich, anhalten und Motor aus."}</p>
        <h2>{"Was die Werkstatt wissen will"}</h2>
        <p>{"Zeigen Sie das Foto vom Karton, nennen Sie die Standzeit und wie viel Sie nachgefüllt haben. Dann ist das Leck schneller gefunden."}</p>
      </ArticleLayoutV2>
    </>
  );
}
