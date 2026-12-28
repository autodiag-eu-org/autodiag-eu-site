import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleDE2_SichtpruefungAuto5Punkte() {
  const faq: FaqItem[] = [
    { q: "Wie oft soll ich mein Auto so prüfen?", a: "Einmal im Monat genügt für die meisten. Vor einer langen Reise und vor der Hauptuntersuchung machen Sie die Runde zusätzlich." },
    { q: "Brauche ich Werkzeug?", a: "Nein. Eine Lampe, ein Lappen und ein Luftdruckprüfer reichen. Ein Profiltiefenmesser für wenige Euro ist praktisch." },
    { q: "Ersetzt das die Inspektion?", a: "Nein. Sie sehen nur, was von außen sichtbar ist. Bremsen, Fahrwerk und Motor gehören nach Wartungsplan in die Werkstatt." },
    { q: "Was darf nicht warten?", a: "Bremsflüssigkeit unter dem Auto, ein weiches Bremspedal, Kraftstoffgeruch, eine Beule am Reifen oder eine rote Warnleuchte. In diesen Fällen nicht weiterfahren." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="de"
        title={"Sichtprüfung in fünf Punkten: zehn Minuten im Monat"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={3}
        category={"Vorbeugung"}
      >
        <p>{"Machen Sie die Runde immer in derselben Reihenfolge, bei Tageslicht, auf ebenem Boden und mit kaltem Motor. Dann vergessen Sie nichts, und Veränderungen fallen auf."}</p>
        <h2>{"1. Der Boden unter dem Auto"}</h2>
        <p>{"Schauen Sie, wo das Auto über Nacht stand. Neuer Fleck? Farbe und Stelle merken. Was dahintersteckt, lesen Sie unter "}<Link href="/de/blog/fluessigkeit-unter-dem-auto">{"Fleck unter dem Auto"}</Link>{"."}</p>
        <h2>{"2. Die Reifen"}</h2>
        <p>{"Luftdruck bei kalten Reifen messen, Profil innen und außen ansehen, Flanken auf Beulen und Schnitte prüfen. Ungleicher Verschleiß hat immer einen Grund: "}<Link href="/de/blog/reifenverschleiss-ursachen">{"Verschleißbilder verstehen"}</Link>{"."}</p>
        <h2>{"3. Die Bremsen"}</h2>
        <p>{"Durch die Felge leuchten: Der Belag ist die Schicht zwischen Metallträger und Scheibe. Ist er dünner als etwa drei Millimeter oder sehen Sie tiefe Rillen in der Scheibe, vereinbaren Sie einen Termin. Eine leichte Rostschicht nach Regen ist normal. Mehr dazu: "}<Link href="/de/blog/bremsbelaege-bremsscheiben-verschleiss">{"Bremsbeläge und Scheiben"}</Link>{"."}</p>
        <h2>{"4. Der Motorraum"}</h2>
        <ul>
          <li><strong>{"Motoröl:"}</strong>{" am Messstab zwischen Minimum und Maximum."}</li>
          <li><strong>{"Kühlmittel:"}</strong>{" am Behälter zwischen den Marken. Nie heiß öffnen."}</li>
          <li><strong>{"Bremsflüssigkeit:"}</strong>{" Sinkt der Stand, sind die Beläge abgenutzt, oder das System ist undicht. Nicht einfach nachfüllen, sondern prüfen lassen."}</li>
          <li><strong>{"Wischwasser:"}</strong>{" im Winter mit Frostschutz."}</li>
          <li><strong>{"Riemen und Schläuche:"}</strong>{" Risse, Ausfransungen, feuchte Stellen."}</li>
        </ul>
        <p>{"Halten Sie Finger und Kleidung vom Lüfter fern. Er kann auch bei ausgeschaltetem Motor anlaufen."}</p>
        <h2>{"5. Licht und Sicht"}</h2>
        <p>{"Abblendlicht, Fernlicht, Blinker, Bremslicht, Rückfahrlicht, Nebelschlussleuchte und Kennzeichenlicht einschalten. Das Bremslicht sehen Sie allein, wenn Sie rückwärts vor eine Wand fahren. Prüfen Sie auch Wischer und Steinschläge in der Scheibe."}</p>
        <h2>{"Zum Schluss: die Warnleuchten"}</h2>
        <p>{"Zündung an: Alle Leuchten gehen kurz an. Motor starten: Alle müssen ausgehen. Bleibt eine an, lesen Sie die "}<Link href="/de/blog/obd2-codes-mit-handy-auslesen">{"Fehlercodes"}</Link>{" und klären Sie die Ursache."}</p>
        <h2>{"Notieren Sie das Ergebnis"}</h2>
        <p>{"Datum, Kilometerstand, Auffälligkeiten. Nach drei Monaten sehen Sie, was sich verändert."}</p>
      </ArticleLayoutV2>
    </>
  );
}
