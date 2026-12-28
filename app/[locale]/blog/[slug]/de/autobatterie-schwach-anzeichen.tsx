import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleDE2_AutobatterieSchwachAnzeichen() {
  const faq: FaqItem[] = [
    { q: "Welche Spannung hat eine gute Batterie?", a: "Nach einigen Stunden Ruhe etwa 12,6 Volt oder mehr. Um 12,4 Volt ist sie noch zu etwa drei Vierteln geladen, um 12,2 Volt nur noch etwa halb. Diese Werte gelten für übliche 12-Volt-Bleibatterien." },
    { q: "Wie lange hält eine Autobatterie?", a: "Das hängt von Klima, Kurzstrecken und Ausstattung ab. Ab dem vierten oder fünften Jahr lohnt sich vor jedem Winter ein Test, den viele Werkstätten schnell erledigen." },
    { q: "Darf ich statt AGM eine normale Batterie einbauen?", a: "Nein. Hat das Auto ab Werk eine AGM- oder EFB-Batterie, brauchen Sie wieder denselben Typ. Eine normale Batterie verträgt das ständige Laden und Entladen mit Start-Stopp nicht lange." },
    { q: "Warum muss die neue Batterie angelernt werden?", a: "Viele moderne Autos passen das Laden an Alter und Größe der Batterie an. Sie müssen wissen, dass eine neue eingebaut ist. Die Betriebsanleitung oder die Werkstatt sagt, ob das bei Ihrem Modell gilt." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="de"
        title={"Autobatterie schwach: Anzeichen erkennen und richtig messen"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={3}
        category={"Diagnose"}
      >
        <p>{"Eine Batterie gibt selten ohne Vorwarnung auf. Meist wird der Start über Wochen zäher. Wer dann misst, steht am ersten Frosttag nicht auf dem Parkplatz."}</p>
        <h2>{"Die häufigsten Anzeichen"}</h2>
        <ul>
          <li>{"Der Anlasser dreht langsamer, vor allem morgens und bei Kälte."}</li>
          <li>{"Start-Stopp schaltet den Motor nicht mehr ab."}</li>
          <li>{"Uhr oder Radiosender sind verstellt."}</li>
          <li>{"Mehrere Warnleuchten gehen kurz nach dem Start an und wieder aus."}</li>
          <li>{"Nur ein Klicken beim Startversuch."}</li>
        </ul>
        <p>{"Start-Stopp pausiert auch aus anderen Gründen, etwa bei Kälte oder laufender Klimaanlage. Erst wenn es dauerhaft fehlt, ist die Batterie verdächtig."}</p>
        <h2>{"Selbst messen"}</h2>
        <p>{"Sie brauchen ein einfaches Multimeter."}</p>
        <ul>
          <li><strong>{"In Ruhe:"}</strong>{" Auto einige Stunden stehen lassen, dann an den Polen messen. Rund 12,6 Volt sind gut."}</li>
          <li><strong>{"Beim Starten:"}</strong>{" Die Spannung darf kurz fallen. Sinkt sie deutlich unter 10 Volt, ist die Batterie schwach oder leer."}</li>
          <li><strong>{"Bei laufendem Motor:"}</strong>{" Meist liegen 13,5 bis 14,8 Volt an. Moderne Autos regeln das und zeigen zeitweise weniger. Bleibt der Wert dauerhaft unter 13 Volt, die Lichtmaschine prüfen lassen."}</li>
        </ul>
        <h2>{"Batterie oder Lichtmaschine?"}</h2>
        <p>{"Leuchtet das rote Batteriesymbol während der Fahrt, lädt die Lichtmaschine nicht. Schalten Sie unnötige Verbraucher ab und fahren Sie direkt zur Werkstatt. Fällt gleichzeitig die Lenkhilfe aus oder steigt die Temperatur, sofort anhalten: Der Keilrippenriemen kann gerissen sein."}</p>
        <h2>{"Warum Kurzstrecken schaden"}</h2>
        <p>{"Der Start kostet Energie, und auf wenigen Kilometern wird sie nicht zurückgeladen. Eine längere Fahrt pro Woche oder ein Ladegerät mit Erhaltungsladung hilft."}</p>
        <h2>{"Sicher überbrücken"}</h2>
        <ul>
          <li>{"Rotes Kabel zuerst an den Pluspol der leeren, dann an den Pluspol der vollen Batterie."}</li>
          <li>{"Schwarzes Kabel an den Minuspol der vollen Batterie, das andere Ende an blankes Metall im Motorraum des liegengebliebenen Autos."}</li>
          <li>{"Keine Funken und kein offenes Feuer in der Nähe: Batterien können explosives Gas abgeben."}</li>
          <li>{"Eine gefrorene oder beschädigte Batterie niemals überbrücken oder laden."}</li>
        </ul>
        <p>{"Hybrid- und Elektroautos haben eigene Regeln. Lesen Sie dort zuerst die Betriebsanleitung."}</p>
        <h2>{"Beim Austausch beachten"}</h2>
        <p>{"Gleicher Typ, gleiche Größe, passende Kapazität und passender Kälteprüfstrom. Die alte Batterie nimmt der Händler zurück. Leuchten danach noch Warnlampen, lesen Sie die "}<Link href="/de/blog/obd2-fehlercodes-lesen-anleitung">{"Fehlercodes"}</Link>{"."}</p>
      </ArticleLayoutV2>
    </>
  );
}
