import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleDEKorrosionKIVision() {
  const faq: FaqItem[] = [
    {
      q: "Unterschied zwischen Oberflaechenrost und strukturellem Rost?",
      a: "Oberflaechenrost ist eine braune Oxidation nur in der obersten Metallschicht: geht beim Bürsten weg und wird mit Rostschutz behandelt. Strukturrost greift die Blechdicke an, verursacht Durchbrüche, schwächt das Teil und wird TÜV-Ablehnungsgrund. Die KI-Vision klassifiziert in vier Stufen, damit Sie wissen, ob Sie sechs Monate Zeit haben oder keine.",
    },
    {
      q: "Welche Zonen soll man vorrangig fotografieren?",
      a: "Das Rostdreieck eines europäischen Autos: Schweller, Radhaeuser hinten, Bodenwannen, Heckquertraeger, Fahrwerksgummis, und alle Befestigungspunkte der Aufhängung. Dazu die metallischen Bremsleitungen am Chassis: ein Rostpunkt darauf heisst sofortige Ablehnung.",
    },
    {
      q: "Wird mein 15 Jahre altes Auto zwangsläufig durchfallen?",
      a: "Nein, viele Fahrzeuge mit 15 bis 20 Jahren bestehen problemlos, wenn Rost überwacht wird. Das Problem entsteht, wenn er ignoriert wurde. Eine halbjährliche KI-Vision-Kontrolle erkennt die Ausbreitung früh und erlaubt eine Behandlung für 80 bis 150&nbsp;EUR statt einer Karosseriearbeit für 600 bis 1200&nbsp;EUR.",
    },
    {
      q: "Ist Blasenlack immer ein Zeichen aktiven Rosts?",
      a: "In 95&nbsp;% der Fälle ja. Eine Lackblase bedeutet, dass darunter ein Rostpunkt schwillt und die Schicht hebt. Die KI-Vision erkennt diese Blasen selbst sehr klein, manchmal unsichtbar für das Auge, durch Analyse von Farbton- und Reflex-Variationen auf der lackierten Oberfläche.",
    },
    {
      q: "Kann ich erkannte Korrosion selbst behandeln?",
      a: "Für Stufe 1 (Oberfläche) ja: Bürsten, Rostumwandler, Rostschutzlack, 40&nbsp;EUR Material. Für Stufe 2 und höher, oder wenn die Zone strukturell ist (Laengstraeger, Aufhaengepunkt), muss ein kompetenter Karosseriebauer eingreifen.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="de"
        title="Korrosion und Rost mit KI-Vision vor dem TÜV erkennen"
        date="2026-04-13"
        author="AutoDiag EU"
        readingTime={9}
        category="Praevention"
      >
        <p>
          Rost ist der stille Killer europäischer Fahrzeuge. In
          Frankreich, Deutschland, Belgien oder der Schweiz arbeiten
          Winter und Streusalz an Ihrem Unterboden, während Sie fahren.
          Ein Rostpunkt in der Groesse einer 2-Euro-Münze kann in
          achtzehn Monaten Untätigkeit zu einem Durchbruch werden, der
          zum TÜV-Durchfall führt. Die KI-Vision von AutoDiag EU
          identifiziert diese Anfänge, lange bevor sie irreversibel
          werden.
        </p>

        <h2>Warum frühes Erkennen alles ändert</h2>
        <p>
          Der Rostmechanismus ist exponentiell. Ein erster Oxidationspunkt
          schafft Mikroporositaet, die Feuchtigkeit hält, die Korrosion
          ausweitet, die die Poren vergroessert. In sechs Monaten
          verdoppelt sich die betroffene Fläche. In achtzehn Monaten
          gehen Sie von Oberflaechenrost (behandelbar für 80&nbsp;EUR
          Material) zu Strukturrost (Schweissen und Schneiden, 400 bis
          1500&nbsp;EUR). Wenn Sie ihn beim Kofferraumschliessen mit
          blossem Auge sehen, ist es spät. Die KI-Vision sieht die
          allerersten Punkte, wenn sie noch Millimeter messen.
        </p>

        <h2>Das Rostdreieck</h2>
        <p>
          Nicht alle Autos rosten an denselben Stellen. Aber neun von
          zehn haben dieselben empfindlichen Zonen. Zuerst die
          Schweller, wo von den Rädern geschleudertes Salz stehen
          bleibt. Die hinteren Radhaeuser, wo Feuchtigkeit hinter den
          Kunststoffverkleidungen gefangen bleibt. Die Bodenwannen
          zwischen den Quertraegern, wo Kondenswasser nie trocknet.
          Die Fahrwerksbefestigungspunkte, die Vibration und
          Feuchtigkeit kombinieren. Schliesslich die metallischen
          Bremsleitungen, der TÜV-Albtraum: ein tiefer Rostpunkt
          darauf bedeutet sofortige Ablehnung und Fahrverbot.
        </p>

        <h2>Vier Stufen, vier Entscheidungen</h2>
        <p>
          Das KI-Vision-Modell klassifiziert jedes Foto in vier
          Stufen. Stufe 1, Oberflaechenrost: brauner Fleck, keine
          Schwellung, Eigenbehandlung für 40 bis 80&nbsp;EUR möglich.
          Stufe 2, aktiver Rost mit Schwellung: Lack blasig, Ablosen
          beginnt, innerhalb 6 Monaten beim Karosseriebauer behandeln
          für 150 bis 300&nbsp;EUR. Stufe 3, drohender Durchbruch:
          Blech ausgeduennt, Teil verliert Steifigkeit, Eingriff
          binnen 3 Monaten Pflicht, 400 bis 800&nbsp;EUR. Stufe 4,
          Durchbruch oder strukturell: der TÜV lehnt ab, sofortiger
          Eingriff, 600 bis 1500&nbsp;EUR je nach Zone. Zu jeder Stufe
          klare Empfehlung, keine Grauzone.
        </p>

        <h2>Eine Yaris-Geschichte und die Hinterachse</h2>
        <p>
          Echter Fall: Toyota Yaris von 2012, 140000&nbsp;km, sehr
          sorgfältiger Besitzer, der monatlich wäscht. Beim
          Fotografieren unter der Hinterachse für einen Routine-Checkup
          erkennt die KI-Vision Stufe 2 an einem Befestigungspunkt des
          Panhardstabs. Das Auge sah nichts, nur einen braunen Fleck im
          schmutzigen Schwarz. Der Karosseriebauer bestätigt, behandelt
          die Zone für 180&nbsp;EUR. Sechs Monate später, gleiche
          Zone, gleiches Foto: Stufe 1, stabilisiert. Vermiedene Kosten:
          etwa 700&nbsp;EUR für den Stab-Ersatz, wenn das Teil
          während der Fahrt nachgegeben hätte.
        </p>

        <h2>Der Vorher-Nachher-Vergleich</h2>
        <p>
          Die wahre Stärke der KI-Vision ist nicht ein einzelnes
          Foto, sondern die Serie. Sie fotografieren dieselben Zonen
          alle sechs Monate, das System vergleicht die Historie und
          alarmiert, wenn eine Zone eine Stufe vorrückt. Dieser
          Verlauf ist informativer als ein Schnappschuss: eine Stufe
          1, die seit drei Jahren stabil ist, ist nicht dringend.
          Eine Stufe 1, die in sechs Monaten zu Stufe 2 wurde, ist
          ein Alarm. Die Zeit ist eine Eingangsdatenquelle.
        </p>

        <h2>Was der TÜV wirklich anschaut</h2>
        <p>
          Bei einem{" "}
          <Link href="/de/blog/diesel-tuev-vorbereitung-2026-leitfaden">
            TUeV 2026
          </Link>{" "}
          hat der Prüfer eine präzise Liste. Major-Defekte durch
          Korrosion: durchgehender Rost an einer strukturellen Zone,
          Rost an einer Bremsleitung oder Aufhaengefixierung,
          Durchbruch eines Laengstraegers oder Quertraegers. Indem
          Sie diese Punkte zwei Monate im Voraus mit KI-Vision
          antizipieren, kommen Sie mit erledigten Behandlungen zum
          TÜV. Der Prüfer stellt fest, hakt ab, Sie fahren mit der
          Plakette raus.
        </p>

        <h2>Die Hygiene der regelmaessigen Kontrolle</h2>
        <p>
          Eine KI-Vision-Kontrolle der empfindlichen Zonen dauert alle
          sechs Monate zehn Minuten. Acht Aufnahmen: Schweller rechts,
          Schweller links, hinteres Radhaus rechts, hinteres Radhaus
          links, unter der Vorderachse, unter der Hinterachse, und
          zwei Aufnahmen auf sichtbare Bremsleitungen. Die App führt
          Sie, erkennt die Winkel und signalisiert, wenn ein Bild nicht
          scharf genug ist. Zehn Minuten, zweimal im Jahr. Kombiniert
          mit dem{" "}
          <Link href="/de/blog/visueller-ki-checkup-5-punkte-gesundes-auto">
            visuellen 5-Punkte-Checkup
          </Link>{" "}
          und einem monatlichen OBD2-Scan halten Sie Ihr Fahrzeug vom
          unvorhergesehenen Bruch fern.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
