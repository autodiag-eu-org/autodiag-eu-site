import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleDE2_HoherKraftstoffverbrauchUrsachen() {
  const faq: FaqItem[] = [
    { q: "Ab wann ist der Verbrauch wirklich zu hoch?", a: "Vergleichen Sie mit Ihrem eigenen Durchschnitt, nicht mit dem Prospekt. Steigt der Verbrauch über mehrere Tankfüllungen deutlich, bei gleichen Strecken und gleichem Wetter, lohnt sich die Suche." },
    { q: "Warum verbraucht das Auto im Winter mehr?", a: "Der Motor braucht länger, bis er warm ist, die Luft ist dichter, und Heizung, Licht und Winterreifen kosten Energie. Auf kurzen Strecken fällt das besonders auf." },
    { q: "Welche OBD2-Werte helfen bei der Suche?", a: "Die Kühlmitteltemperatur, die Gemischkorrektur und die Messung der Ansaugluft. Bei warmem Motor liegt die Gemischkorrektur meist nahe null. Bleibt sie dauerhaft über etwa plus oder minus zehn Prozent, gleicht das Steuergerät etwas aus." },
    { q: "Bringt ein Ölwechsel etwas?", a: "Wenig. Das richtige Öl nach Vorgabe hilft, einen plötzlichen Mehrverbrauch erklärt das Öl aber nicht." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="de"
        title={"Hoher Kraftstoffverbrauch: Ursachen finden, Schritt für Schritt"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={3}
        category={"Diagnose"}
      >
        <p>{"Mehrverbrauch hat oft einfache Gründe. Gehen Sie von billig nach teuer vor. So tauschen Sie keine Teile auf Verdacht."}</p>
        <h2>{"Schritt 1: richtig messen"}</h2>
        <p>{"Volltanken, Kilometer notieren, normal fahren, wieder volltanken. Liter geteilt durch Kilometer mal 100 ergibt den Verbrauch. Machen Sie das dreimal. Der Bordcomputer weicht oft etwas ab."}</p>
        <h2>{"Schritt 2: was nichts kostet"}</h2>
        <ul>
          <li>{"Reifendruck bei kalten Reifen prüfen. Zu wenig Druck erhöht den Rollwiderstand."}</li>
          <li>{"Dachträger und Dachbox abnehmen, wenn sie leer sind."}</li>
          <li>{"Unnötiges Gewicht ausladen."}</li>
          <li>{"Mehr Kurzstrecken, Baustellen oder Stau als früher? Auch das erklärt vieles."}</li>
          <li>{"Tempo: Bei 130 km/h verbraucht ein Auto deutlich mehr als bei 110."}</li>
        </ul>
        <h2>{"Schritt 3: schleifende Bremse"}</h2>
        <p>{"Ist nach einer Fahrt ohne starkes Bremsen ein Rad deutlich heißer als die anderen, kann eine Bremse klemmen. Halten Sie nur die Hand in die Nähe und fassen Sie die Bremsscheibe nicht an. Eine klemmende Bremse gehört sofort in die Werkstatt."}</p>
        <h2>{"Schritt 4: der Motor wird nicht warm"}</h2>
        <p>{"Bleibt die Temperaturanzeige auf langer Fahrt niedrig, hängt oft der Thermostat offen. Der Motor läuft dann ständig wie kalt und bekommt mehr Kraftstoff. Der passende Fehlercode ist häufig "}<Link href="/de/codes/p0128">{"P0128"}</Link>{"."}</p>
        <h2>{"Schritt 5: Luft und Gemisch"}</h2>
        <p>{"Ein verschmutzter Luftmassenmesser, ein Riss in einem Ansaugschlauch oder ein falscher Kraftstoffdruck verfälschen das Gemisch. Typische Codes sind "}<Link href="/de/codes/p0171">{"P0171"}</Link>{" für zu mager und "}<Link href="/de/codes/p0172">{"P0172"}</Link>{" für zu fett. Den Luftmassenmesser nur mit dem dafür vorgesehenen Spray reinigen und nie berühren."}</p>
        <h2>{"Schritt 6: Lambdasonde und Zündung"}</h2>
        <p>{"Eine träge Lambdasonde regelt schlechter. Verschlissene Zündkerzen oder defekte Zündspulen führen zu Aussetzern: Kraftstoff verbrennt dann nicht im Motor, sondern belastet den Katalysator. Blinkt die Motorkontrollleuchte, fahren Sie sanft und direkt in die Werkstatt."}</p>
        <h2>{"Schritt 7: Diesel"}</h2>
        <p>{"Ein voller Partikelfilter erhöht den Gegendruck, häufige Regenerationen kosten Kraftstoff. Auch undichte Injektoren kommen infrage. Die Werkstatt misst dafür die Rücklaufmenge."}</p>
        <h2>{"Sicherheitshinweis"}</h2>
        <p>{"Riecht es nach Kraftstoff oder sehen Sie einen frischen Kraftstofffleck unter dem Auto, starten Sie den Motor nicht. Dann verbraucht das Auto nicht mehr, es ist undicht. Lassen Sie es abschleppen."}</p>
      </ArticleLayoutV2>
    </>
  );
}
