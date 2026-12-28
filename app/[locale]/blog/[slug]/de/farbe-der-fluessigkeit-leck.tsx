import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleDE2_FarbeDerFluessigkeitLeck() {
  const faq: FaqItem[] = [
    { q: "Kann ich mich auf die Farbe verlassen?", a: "Nur als Hinweis. Farben sind nicht genormt, und gebrauchte Flüssigkeiten werden dunkler. Sicherer wird es, wenn Farbe, Geruch, Gefühl und Stelle zusammenpassen und ein Behälter sichtbar leerer wird." },
    { q: "Welche Flüssigkeit ist am gefährlichsten?", a: "Bremsflüssigkeit, weil die Bremse ausfallen kann, und Kraftstoff, weil er sich entzündet. In beiden Fällen das Auto stehen lassen." },
    { q: "Mein Kühlmittel ist braun. Was bedeutet das?", a: "Es ist alt oder verschmutzt, oder es gelangt Öl hinein. Ist der Belag hell und cremig, kann die Zylinderkopfdichtung defekt sein. Lassen Sie das bald prüfen und fahren Sie nicht weit." },
    { q: "Darf ich verschiedene Kühlmittel mischen?", a: "Besser nicht. Manche Sorten vertragen sich nicht. Entscheidend ist die Freigabe in der Betriebsanleitung, nicht die Farbe." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="de"
        title={"Auslaufende Flüssigkeit: was Farbe, Geruch und Stelle verraten"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={3}
        category={"Sichtprüfung"}
      >
        <p>{"Jede Flüssigkeit hat ihren Platz am Auto. Mit einem weißen Tuch, etwas Abstand zur Nase und einem Blick auf die Stelle grenzen Sie schnell ein, was fehlt."}</p>
        <h2>{"Motoröl"}</h2>
        <p>{"Neu ist es honiggelb, gebraucht braun bis schwarz. Es fühlt sich schmierig an und riecht oft leicht verbrannt. Der Fleck liegt meist unter dem Motor. Häufige Stellen sind Ventildeckeldichtung, Ölwanne, Ölfilter und Ablassschraube."}</p>
        <p>{"Tropft Öl auf den heißen Auspuff, riecht und raucht es. Dann nicht aufschieben: Brandgefahr."}</p>
        <h2>{"Kühlmittel"}</h2>
        <p>{"Grün, blau, gelb, orange, rosa oder violett, je nach Hersteller. Es ist dünnflüssig, riecht süßlich und hinterlässt oft einen farbigen Rand. Typische Stellen sind Kühler, Schläuche und Wasserpumpe."}</p>
        <p>{"Kühlmittel ist "}<strong>{"giftig"}</strong>{". Tiere lecken es wegen des süßen Geschmacks auf. Wischen Sie es sofort weg."}</p>
        <h2>{"Bremsflüssigkeit"}</h2>
        <p>{"Neu ist sie fast klar bis hellgelb, alt bernsteinfarben bis braun. Sie ist dünn, fühlt sich aber ölig an und greift Lack an. Man findet sie innen am Rad, unter dem Hauptbremszylinder oder im Fußraum. "}<strong>{"Nicht mehr fahren"}</strong>{", auch wenn das Pedal noch normal wirkt."}</p>
        <h2>{"Getriebe- und Servoöl"}</h2>
        <p>{"Viele Automatik- und Servoöle sind rot, einige aber gelb oder grün. Alt werden sie braun. Riecht Getriebeöl verbrannt, war es zu heiß. Schwergängige Lenkung oder ein Heulen beim Einschlagen passt zur Servolenkung."}</p>
        <h2>{"Kraftstoff"}</h2>
        <p>{"Benzin verdunstet schnell und riecht stark. Diesel bleibt als öliger Fleck. Motor nicht starten, nicht rauchen, keine elektrischen Schalter in der Nähe betätigen, Pannendienst rufen."}</p>
        <h2>{"AdBlue, Wischwasser, Kondenswasser"}</h2>
        <p>{"AdBlue ist klar und trocknet zu weißen Kristallen. Wischwasser ist oft blau und riecht nach Reiniger. Klares Wasser unter dem Auto kommt meist von der Klimaanlage und ist harmlos."}</p>
        <h2>{"Drei Fragen zum Schluss"}</h2>
        <ul>
          <li>{"Welcher Behälter hat weniger Inhalt als vorher?"}</li>
          <li>{"Wo genau liegt der Fleck: Rad, Motor, Mitte, vorn?"}</li>
          <li>{"Kommt er nach jeder Fahrt oder nur nach langem Stehen?"}</li>
        </ul>
        <p>{"Mit diesen Antworten findet die Werkstatt das Leck schneller. So machen Sie den "}<Link href="/de/blog/fluessigkeit-unter-dem-auto">{"Kartontest"}</Link>{"."}</p>
      </ArticleLayoutV2>
    </>
  );
}
