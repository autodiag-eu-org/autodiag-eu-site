import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleDERadlagergeraeusch() {
  const faq: FaqItem[] = [
    {
      q: "Wie erkenne ich, welches Radlager defekt ist?",
      a: "Lenken Sie leicht nach rechts auf freier Strasse: Wird das Geräusch leiser, ist das LINKE Radlager betroffen (die Last verschiebt sich nach rechts, das gesund ist). Wird es lauter, ist es das RECHTE. Der Klang-Scan liefert die Objektivität, dieser manuelle Test hilft bei der Bestätigung.",
    },
    {
      q: "Ist das Radlager ein TÜV-Ausschlusskriterium?",
      a: "Ja, seit 2019 in Frankreich und ebenso beim TÜV in Deutschland. Uebermaessiges Lagerspiel oder ein anormales Geräusch auf dem Rollenpruefstand führt zur Nachprüfung. Gleiches gilt für MOT in Grossbritannien.",
    },
    {
      q: "Was kostet ein Radlagerwechsel?",
      a: "Zwischen 180 und 450&nbsp;EUR pro Rad, je nach Fahrzeug und Typ (Radlager in Nabe integriert oder separat). Bei einigen deutschen Fahrzeugen muss ausserdem das ABS neu codiert werden, das kostet 30 bis 60&nbsp;EUR zusätzliche Arbeitszeit.",
    },
    {
      q: "Kann ich mit einem brummenden Radlager weiterfahren?",
      a: "Einige hundert Kilometer ohne unmittelbares Risiko, wenn das Geräusch leicht ist. Darüber hinaus heizt der Lagerring auf, das Spiel wächst, und schliesslich kann das Rad einen anormalen Winkel annehmen. Dann ist ein Unfall möglich.",
    },
    {
      q: "Erkennt der Scan ein beginnendes Radlagergeraeusch?",
      a: "Ja, genau darin liegt seine Stärke. Ein beginnendes Radlager erzeugt ein leises Brummen um 200&ndash;400&nbsp;Hz, das das menschliche Ohr im lauten Innenraum nicht wahrnimmt. Der SVM isoliert es unter 138 Merkmalen.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="de"
        title="Radlagergeraeusch: Verschleiss vor dem TÜV erkennen"
        date="2026-04-12"
        author="AutoDiag EU"
        readingTime={8}
        category="Praevention"
      >
        <p>
          Das Radlager ist eines der heimtückischsten Bauteile am Auto. Es
          beginnt bei etwa 90.000&nbsp;km zu ermüden, gibt gegen
          110.000&nbsp;km erste hörbare Signale und läuft bis
          150.000&nbsp;km weiter, bevor es wirklich gefährlich wird. Das
          Problem: Während dieser ganzen Zeit gewöhnt sich der Fahrer an
          den Klang. Ein Jahr später ist er das &laquo;normale Geräusch&raquo;
          seines Autos. Der Klang-Scan dagegen vergisst das Referenzgeraeusch
          nie.
        </p>

        <h2>Physik des ermüdeten Radlagers</h2>
        <p>
          Ein intaktes Kugel- oder Rollenlager läuft nahezu geräuschlos. Das
          sogenannte &laquo;Brummen&raquo; entsteht, wenn die Kontaktflaechen
          zu markieren beginnen: Das Fett zersetzt sich, die inneren Laufbahnen
          zeigen Mikro-Absplitterungen, und jede Umdrehung erzeugt einen
          akustischen Schlag, der durch die Geschwindigkeit moduliert wird.
          Die Grundfrequenz liegt bei 80&nbsp;km/h zwischen 100 und
          300&nbsp;Hz, mit Oberschwingungen bis 2&nbsp;kHz. In diesem Bereich
          ist der SVM am präzisesten.
        </p>

        <h2>Die Signatur, die verrät</h2>
        <p>
          Drei Merkmale identifizieren ein Radlager mit Sicherheit: Das
          Geräusch nimmt mit der Geschwindigkeit zu (proportional), es
          moduliert mit der Seitenlast (leichte Kurvenfahrt), und es
          verschwindet, wenn Sie das Rad beim Verzögern leicht entlasten.
          Sind alle drei vorhanden, ist es zu 90&nbsp;% ein Radlager. Der
          Klang-Scan integriert diese Abhängigkeiten in seinen 138 Merkmalen:
          Er betrachtet nicht nur das Spektrum im Moment, sondern auch dessen
          Entwicklung über die dreissig Sekunden der Aufnahme.
        </p>

        <h2>TUeV-Relevanz</h2>
        <p>
          Seit der Neuregelung der Hauptuntersuchung sind die Prüfpunkte für
          Fahrwerk und Antrieb strenger. Ein mit der Messuhr festgestelltes
          Lagerspiel bedeutet einen erheblichen Mangel mit Nachprüfung. Der
          TÜV Deutschland, MFK Schweiz, ITV Spanien und IPO Portugal folgen
          derselben Logik. Das Radlager zwei Wochen vor der Prüfung zu
          erkennen, erlaubt eine stressfreie Reparatur und den Durchlauf
          beim ersten Versuch.
        </p>

        <h2>Kaskadeneffekt des vernachlässigten Radlagers</h2>
        <p>
          Ein kaputtes Radlager ist nicht nur ein Ersatzteil. Es bedeutet
          Hitze in der Nabe, den integrierten ABS-Sensor, der durchbrennt
          (150&nbsp;EUR zusätzlich), die Bremsscheibe, die asymmetrisch
          heiss wird und sich verzieht (weitere 150&nbsp;EUR), und in
          Extremfällen den Achsschenkel, der überhitzt und ebenfalls Spiel
          bekommt (450&nbsp;EUR). Ein Radlager für 220&nbsp;EUR, früh
          erkannt, wird zur Rechnung von 970&nbsp;EUR, wenn man es ein
          halbes Jahr laufen lässt.
        </p>

        <h2>Scan-Protokoll für Radlager</h2>
        <p>
          Für eine verlässliche Erkennung muss man fahren. Ein Scan im
          Stand erfasst fast nichts von der Signatur. Das richtige Protokoll:
          dreissig Sekunden auf ebener Strasse bei konstanten 70&ndash;90&nbsp;km/h,
          mit zwei leichten Spurwechseln, um die Modulation durch Seitenlast
          zu testen. Vermeiden Sie stark holprige Strassen, die die Signatur
          in Fahrwerksgeraeuschen untergehen lassen. Der SVM liefert eine
          Radlager-Konfidenz zwischen 0 und 100&nbsp;%. Über 60&nbsp;%
          wissen Sie, welche Seite zuerst zu prüfen ist.
        </p>

        <h2>Was Ihre Hoergewoehnung verbirgt</h2>
        <p>
          Dieser Punkt ist zentral: Ihr Gehirn passt seine Wahrnehmung an
          wiederkehrende Geräusche an. Ein beginnendes Radlagerbrummen bei
          70&nbsp;km/h hören Sie am ersten Tag, vergessen es in der zweiten
          Woche und bemerken es nach einem Monat nicht mehr. Die KI dagegen
          vergleicht jeden Scan objektiv mit dem vorherigen. Ist die
          Radlager-Konfidenz innerhalb von zwei Monaten von 20&nbsp;% auf
          55&nbsp;% gestiegen, muss gehandelt werden &mdash; auch wenn Ihr
          Ohr sagt &laquo;alles in Ordnung&raquo;.
        </p>

        <h2>Weiterfuehrendes</h2>
        <p>
          Lesen Sie auch{" "}
          <Link href="/de/blog/controle-preventif-son-eviter-facture-cascade">
            den präventiven Klang-Scan vor dem TÜV
          </Link>{" "}
          und{" "}
          <Link href="/de/blog/usure-invisible-composant-fatigue-endommage-autre">
            wie ein ermüdetes Teil andere beschädigt
          </Link>
          . Wenn zusätzlich ein Code{" "}
          <Link href="/de/codes/p0011">P0011</Link>{" "}
          oder ein ABS-Problem auftritt, ist möglicherweise der
          Raddrehzahlsensor durch das Lagerspiel gestört. OBD2 allein
          verrät nicht, welches die Grundursache ist.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
