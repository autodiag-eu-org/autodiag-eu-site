import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleDE2_TeuersteAutopannenVermeiden() {
  const faq: FaqItem[] = [
    { q: "Welche Panne ist bei einem Verbrenner am teuersten?", a: "Meist ein Motorschaden, etwa nach einem gerissenen Zahnriemen oder nach dem Fahren ohne Öldruck. Bei Hybrid- und Elektroautos ist es die Hochvoltbatterie." },
    { q: "Lassen sich teure Pannen vorhersehen?", a: "Viele ja. Geräusche, Flecken unter dem Auto, steigender Verbrauch oder ein Fehlercode kommen oft Wochen vorher. Manche Defekte treten trotzdem ohne Vorwarnung auf." },
    { q: "Lohnt sich eine Garantieversicherung für Gebrauchtwagen?", a: "Das hängt vom Kleingedruckten ab. Prüfen Sie, welche Teile ausgeschlossen sind, ob mit steigendem Kilometerstand nur ein Teil erstattet wird und welche Wartung nachgewiesen werden muss." },
    { q: "Wie prüfe ich, ob ein Preis fair ist?", a: "Holen Sie zwei bis drei schriftliche Kostenvoranschläge mit Teilenummern und Arbeitszeit ein. Fragen Sie nach einem Teil in Erstausrüsterqualität oder einem Austauschteil." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="de"
        title={"Teure Autopannen: welche es sind und wie Sie sie vermeiden"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={3}
        category={"Reparaturkosten"}
      >
        <p>{"Teuer wird eine Panne selten wegen eines einzigen Teils. Teuer wird sie, weil ein kleines Teil ein großes mitreißt. Wer diese Ketten kennt, weiß, wo sich Vorsorge lohnt."}</p>
        <h2>{"1. Zahnriemen oder Steuerkette"}</h2>
        <p>{"Reißt der Riemen, stoßen bei vielen Motoren Ventile und Kolben zusammen. Der Riemen selbst kündigt das kaum an. Halten Sie das Wechselintervall des Herstellers ein, in Kilometern "}<strong>{"und"}</strong>{" in Jahren. Eine Steuerkette rasselt dagegen oft beim Kaltstart: Lassen Sie das bald prüfen."}</p>
        <h2>{"2. Motorschaden durch fehlendes Öl"}</h2>
        <p>{"Zu wenig Öl zerstört die Lager in kurzer Zeit. Prüfen Sie den Ölstand einmal im Monat. Leuchtet die rote Öllampe, sofort anhalten: "}<Link href="/de/blog/oellampe-an-weiterfahren-oder-anhalten">{"so reagieren Sie richtig"}</Link>{"."}</p>
        <h2>{"3. Turbolader"}</h2>
        <p>{"Ein Turbolader lebt von sauberem Öl. Pfeifen, blauer Rauch und Leistungsverlust sind die typischen Zeichen. Bevor er getauscht wird, sollte die Ursache klar sein, zum Beispiel eine verstopfte Ölleitung. Sonst stirbt auch der neue."}</p>
        <h2>{"4. Automatik- und Doppelkupplungsgetriebe"}</h2>
        <p>{"Ruckeln beim Anfahren, verzögerte Schaltvorgänge oder ein Leuchten der Ganganzeige sind Warnzeichen. Ein Ölwechsel nach Herstellervorgabe verlängert bei vielen Getrieben die Lebensdauer."}</p>
        <h2>{"5. Dieselpartikelfilter"}</h2>
        <p>{"Er verstopft bei vielen Kurzstrecken. Oft reicht eine Reinigung, wenn man früh reagiert. Die Ursache dahinter, etwa ein defekter Injektor, muss mit behoben werden."}</p>
        <h2>{"6. Katalysator"}</h2>
        <p>{"Er geht selten von selbst kaputt. Fast immer hat vorher etwas anderes nicht gestimmt: Zündaussetzer, zu fettes Gemisch oder Ölverbrauch. Mehr dazu: "}<Link href="/de/blog/katalysator-verstopft-symptome">{"verstopfter Katalysator"}</Link>{"."}</p>
        <h2>{"7. Zylinderkopfdichtung"}</h2>
        <p>{"Meist folgt sie auf eine Überhitzung. Steigt die Temperaturanzeige in den roten Bereich, anhalten und Motor aus. Den Kühlmittelbehälter niemals heiß öffnen."}</p>
        <h2>{"8. Hochvoltbatterie"}</h2>
        <p>{"Bei Hybrid- und Elektroautos deckt oft eine eigene, längere Garantie des Herstellers die Batterie ab. Fragen Sie beim Gebrauchtkauf nach dem Garantieheft und nach einem Batteriezertifikat."}</p>
        <h2>{"Was wirklich vorbeugt"}</h2>
        <ul>
          <li>{"Wartung nach Herstellervorgabe, nicht nach Gefühl."}</li>
          <li>{"Einmal im Monat Ölstand und Kühlmittel prüfen und unter das Auto schauen."}</li>
          <li>{"Fehlercodes lesen, sobald eine Leuchte angeht, statt abzuwarten."}</li>
          <li>{"Neue Geräusche ernst nehmen und notieren, wann sie auftreten."}</li>
        </ul>
        <p>{"Eine feste Routine finden Sie in der "}<Link href="/de/blog/sichtpruefung-auto-5-punkte">{"Sichtprüfung in fünf Punkten"}</Link>{"."}</p>
      </ArticleLayoutV2>
    </>
  );
}
