import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleDEHoherKraftstoffverbrauch() {
  const faq: FaqItem[] = [
    {
      q: "Ab welchem Unterschied ist ein Verbrauch anormal?",
      a: "Über 15&nbsp;% Abweichung vom angegebenen Verbrauch (WLTP oder Hersteller), oder über 20&nbsp;% von Ihrem üblichen Schnitt, ist ein Signal. Wenn Ihr Auto normal 6&nbsp;L/100&nbsp;km verbraucht und plotzlich auf 7,5&nbsp;L ansteigt ohne Nutzungsaenderung, hat etwas gedriftet. Jahreszeit erklärt 5 bis 10&nbsp;%, darüber hinaus muss man suchen.",
    },
    {
      q: "Was ist die häufigste Ursache für Mehrverbrauch?",
      a: "Der verschmutzte MAF-Sensor (Luftmassenmesser). Er sendet einen verfälschten Wert an das Steuergerät, das durch Anfettung kompensiert. Reinigung mit Spezialspray: 15&nbsp;EUR und 10 Minuten. Genügt das nicht, Tausch: 80 bis 250&nbsp;EUR. Direkt danach folgen ermüdete Lambdasonden und Kraftstoffdruecke ausser Bereich.",
    },
    {
      q: "Zählt der Fahrstil wirklich?",
      a: "Enorm. Ein schwerer Fuss kann den Stadtverbrauch verdoppeln. Heftige Beschleunigungen, hartes Bremsen und hohe Autobahngeschwindigkeiten sind die drei Hauptfaktoren. Bei 130&nbsp;km/h verbraucht man typisch 30&nbsp;% mehr als bei 110. Ein aufmerksamer Fahrer spart leicht 1 bis 2 Liter auf 100&nbsp;km ohne Fahrzeugaenderung.",
    },
    {
      q: "Wie diagnostizieren per OBD2?",
      a: "Die Schluesselwerte: Short Term Fuel Trim (STFT) und Long Term Fuel Trim (LTFT). Normal zwischen -5&nbsp;% und +5&nbsp;%. Über +10&nbsp;% dauerhaft, fettet das Steuergerät an, um Falschluft oder einen unterlesenden Sensor zu kompensieren. Über +20&nbsp;% ist kritisch. Schauen Sie auch den MAF-Wert in g/s bei verschiedenen Drehzahlen und vergleichen mit den erwarteten Werten.",
    },
    {
      q: "Kann ein Oelwechsel den Verbrauch senken?",
      a: "Maessig, 1 bis 3&nbsp;%. Zu altes Öl erhöht die internen Reibungen und treibt den Verbrauch hoch. Wenn Sie den Oelwechselintervall weit überschritten haben, machen Sie ihn, Sie gewinnen ein paar Zehntel. Rechnen Sie nicht damit, eine groessere Drift zu kompensieren &mdash; wenn der Verbrauch gesprungen ist, suchen Sie anderswo.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="de"
        title="Hoher Kraftstoffverbrauch: Ursachen und OBD2-Diagnose"
        date="2026-04-15"
        author="AutoDiag EU"
        readingTime={10}
        category="Diagnose"
      >
        <p>
          Wenn der Verbrauch ohne erkennbaren Grund steigt, ist das selten
          Schicksal. In 80&nbsp;% der Fälle findet eine methodische
          OBD2-Diagnose die Ursache in weniger als einer Stunde. Dieser
          Leitfaden gibt Ihnen die exakte Checkliste, den Übeltäter zu
          identifizieren &mdash; von harmlosen Ursachen bis zu ernsteren
          Störungen, mit Preisspannen jeder Massnahme.
        </p>

        <h2>Zuerst prüfen, was nichts kostet</h2>
        <p>
          Bevor Sie das OBD2 herausholen, beseitigen Sie Fehlalarme.
          Reifendruck: ein Unterdruck von 0,5&nbsp;bar erhöht den Verbrauch
          um 3 bis 5&nbsp;%. Luftfilter: ein verstopfter Filter kann 0,3
          bis 0,5&nbsp;L/100&nbsp;km kosten. Dachtraeger oder Dachkoffer:
          bis zu 1,5&nbsp;L mehr auf der Autobahn. Schlechter Kraftstoff
          oder unbeabsichtigtes E85-Gemisch: kommt öfter vor als man
          denkt. Wetter: Winter, Kälte und Winterreifen bringen natürlich
          0,5 bis 1&nbsp;L mehr.
        </p>

        <h2>Der OBD2-Scan: Fuel Trims vor allem</h2>
        <p>
          Die Fuel Trims sind die aussagekraeftigsten Indikatoren. STFT
          (short term) ist die Sofortkorrektur, LTFT (long term) der
          gelernte Mittelwert. Normal sind beide zwischen -5&nbsp;% und
          +5&nbsp;%. Überschreitet LTFT dauerhaft +10&nbsp;%, fettet das
          Steuergerät an. Suchen Sie: nicht gemessene Falschluft
          (Schlauch, Kruemmer, Ansaugdichtung), unterlesender MAF, ermüdete
          vordere Lambda, niedriger Kraftstoffdruck. Siehe den Code{" "}
          <Link href="/de/codes/p0171">P0171</Link>, der typisch diese
          Drifts begleitet.
        </p>

        <h2>MAF und MAP: die Luftmess-Sensoren</h2>
        <p>
          Der MAF-Sensor (Luftmassenmesser) oder MAP (Saugrohrdruck) teilt
          dem Steuergerät die ins Triebwerk eintretende Luftmenge mit.
          Lügt er, ist das Gemisch falsch. Ein verschmutzter MAF
          unterschätzt den Durchfluss, das Steuergerät gibt zunächst
          weniger Kraftstoff, hört dann die Lambdas und korrigiert durch
          dauerhafte Anfettung. Ergebnis: hoher LTFT, Verbrauch steigt.
          Reinigung mit Spray: 15&nbsp;EUR und 10 Minuten. Ein MAF über
          200000&nbsp;km verdient einen Tausch auch nach Reinigung.
        </p>

        <h2>Lambdasonden: das Regelungsrelais</h2>
        <p>
          Die Vorkat-Sonde regelt das Gemisch jede Sekunde. Eine ermüdete
          Sonde (über 150000&nbsp;km) reagiert langsam, die Regelung
          schlechter, der Verbrauch driftet. Der Tausch kostet 80 bis
          200&nbsp;EUR pro Teil plus Einbau. Universalsonden (NTK, Bosch)
          sind ebenso leistungsfähig wie Herstellerteile zum halben
          Preis.
        </p>

        <h2>Ermüdete oder verschmutzte Injektoren</h2>
        <p>
          Beim Diesel laufen Injektoren mit dem Alter leicht nach und
          geben mehr Kraftstoff als vorgesehen. Beim Benziner können sie
          verschmutzen und schlechter zerstäuben. In beiden Fällen
          steigt der Verbrauch. Eine Bankreinigung (50 bis 100&nbsp;EUR
          pro Injektor) bringt Benzininjektoren oft wieder in Ordnung.
          Beim Diesel identifiziert der Ruecklaufmengentest direkt die
          schuldigen Injektoren.
        </p>

        <h2>AGR und Abgasnachbehandlung</h2>
        <p>
          Ein in Offenstellung blockiertes AGR-Ventil verdünnt die
          Ansaugluft und lässt den Verbrauch steigen. In Geschlossenstellung
          sättigt es die NOx, berührt aber den Verbrauch nicht. Ein
          verstopfter DPF erhöht den Abgasgegendruck und damit die
          Motorarbeit: spürbarer Mehrverbrauch. Eine OBD2-Diagnose liest
          die AGR-Positionen und die Drifts, aber nur eine Strassenfahrt
          bestätigt.
        </p>

        <h2>Reifen, Bremsen und Fahrwerk</h2>
        <p>
          Ein festsitzender Bremssattel, der den Belag an der Scheibe
          schleifen lässt, erzeugt dauerhaften Widerstand &mdash;
          uebermaessige Wärme einseitig, ungleicher Verschleiss, höherer
          Verbrauch. Ein stark ermüdetes Radlager erzeugt ebenfalls
          Rollwiderstand. Im Sommer belassene Winterreifen heben den
          Verbrauch um 0,5&nbsp;L.
        </p>

        <h2>Fahrstil: Faktor Nummer eins</h2>
        <p>
          Bevor Sie eine Störung suchen, befragen Sie Ihre Gewohnheiten.
          Haben Sie die Strecke geändert? Die Bedingungen? Machen Sie
          mehr Kurzstrecken? Oekofahren spart leicht 15&nbsp;% an demselben
          Fahrzeug. Vorausschauen, rechtzeitig vom Gas, 110 statt 130
          fahren, Motor im längeren Stillstand ausmachen, alles
          zusammen macht einen echten Unterschied. Siehe auch{" "}
          
          die vorbeugende Klangpruefung
          
          .
        </p>

        <h2>Wann zum Profi</h2>
        <p>
          Bleibt der Verbrauch trotz der obigen Prüfungen anormal, erlaubt
          ein Besuch beim Mechaniker mit fortgeschrittenem Diagnosegerät
          das Auslesen von Herstellermodi und den Zugang zu Parametern,
          die Standard-OBD2 nicht zeigt. Rechnen Sie mit 50 bis
          100&nbsp;EUR für eine solide Motor-Diagnose, die sich durch
          gesparte Spritkosten in den Folgemonaten leicht rechnet.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
