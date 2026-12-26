import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleDEOellampeLeuchtet() {
  const faq: FaqItem[] = [
    {
      q: "Rot oder orange? Wie unterscheide ich die beiden Öllampen?",
      a: "ROT: rote Ölkanne oder Symbol mit Text STOP &mdash; das ist eine Öldruckwarnung. Sie müssen sofort anhalten, den Motor abschalten und nicht vor der Prüfung neu starten. ORANGE: je nach Fahrzeug zu niedriger Ölstand oder Ölwechselerinnerung. Prüfen Sie den Ölstand noch am selben Tag am Peilstab und füllen Sie bei Bedarf nach; danach können Sie zur Werkstatt fahren.",
    },
    {
      q: "Wie lange darf ich mit roter Öllampe fahren?",
      a: "Null Sekunden. Jede Umdrehung ohne Öldruck zerstört die Lager, den Zylinderkopf und die Kolben. Der Motor kann bei totalem Kreislaufverlust in weniger als 30&nbsp;Sekunden sterben. Sofort abstellen, abkühlen lassen, Ölstand prüfen, und wenn der Stand korrekt ist, abschleppen lassen.",
    },
    {
      q: "Was, wenn der Ölstand passt, die Lampe aber an bleibt?",
      a: "Ernste Lage. Der Kreislauf baut keinen Druck mehr auf: defekte Ölpumpe, verstopfter Saugkorb, klemmendes Regelventil oder wirklich anormaler Druck. Auch ein defekter Sensor ist möglich. Abschleppen und diagnostizieren lassen. Eine Pumpe kostet 200 bis 600&nbsp;EUR, ein zerstörter Motor 10 bis 30-mal mehr.",
    },
    {
      q: "Wie oft soll ich den Ölstand prüfen?",
      a: "Mindestens einmal pro Monat, einmal pro Woche bei verbrauchendem Motor. Kalt, auf ebener Fläche, 5&nbsp;Minuten nach dem Abstellen warten. Ein Unterschied von mehr als 1&nbsp;Liter zwischen zwei Monatskontrollen ist anormal.",
    },
    {
      q: "Darf man im Notfall anderes Öl nachfüllen?",
      a: "Ja, besser ein leicht anderes Öl als gar keines. Wenn möglich die Viskosität beachten (z. B. 5W30 bleibt bevorzugt), aber blockieren Sie die Situation nicht wegen der Marke. Nach dieser Notfuellung einen kompletten Ölwechsel bei nächster Gelegenheit.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="de"
        title="Öllampe leuchtet: weiterfahren oder sofort anhalten?"
        date="2026-04-15"
        author="AutoDiag EU"
        readingTime={9}
        category="Diagnose"
      >
        <p>
          Die Öllampe ist die einzige Lampe, bei der die richtige Reaktion
          allein von ihrer Farbe abhängt. Rot und Orange zu verwechseln,
          kann zwischen 5000 und 15&nbsp;000&nbsp;EUR Reparatur oder sogar
          den Totalausfall des Motors kosten. Diese Anleitung lehrt Sie,
          sie in zwei Sekunden zu unterscheiden und je nach Fall korrekt
          zu reagieren.
        </p>

        <h2>Rote Lampe: sofortiger Halt obligatorisch</h2>
        <p>
          Die rote Lampe zeigt eine rote Ölkanne oder ein Symbol mit dem
          Wort STOP. Bedeutung: der Öldruck reicht nicht aus, den Motor
          korrekt zu schmieren. Ursache: zu niedriger Ölstand, defekte
          Pumpe, verstopfter Saugkorb oder defekter Sensor. In den ersten
          drei Fällen zählt jede Sekunde. Die Kurbelwellen- und
          Nockenwellenlager laufen auf einem Ölfilm von etwa zehn
          Mikrometern. Ohne diesen Film reibt Metall auf Metall und die
          Teile zerstören sich in wenigen Dutzend Sekunden.
        </p>

        <h2>Die Notfallprozedur in 5 Schritten</h2>
        <p>
          Schritt 1: Blinker setzen, sicher an den Rand fahren. Schritt 2:
          Motor sofort abstellen. Schritt 3: 5 bis 10 Minuten abkühlen
          lassen. Schritt 4: Ölstand prüfen. Schritt 5: Ist der Stand
          unter Minimum, bis zum Maximum nachfüllen und kurz neu starten,
          um zu sehen, ob die Lampe ausgeht. Ja: vorsichtig zur Werkstatt.
          Nein oder Stand war schon korrekt: abschleppen lassen.
        </p>

        <h2>Orange Lampe: Ölstand noch am selben Tag prüfen</h2>
        <p>
          Die orange Lampe sagt je nach Fahrzeug eines von beidem: Der Ölstand ist niedrig, oder der Ölwechsel steht an (oft mit dem Text OIL CHANGE oder SERVICE). Beginnen Sie also mit dem Peilstab: Ist der Stand niedrig, füllen Sie vor der Weiterfahrt nach. Ist er in Ordnung, handelt es sich um eine Ölwechselerinnerung, und Sie können in den nächsten Wochen einen Werkstatttermin ausmachen. Der Ölwechsel kostet allgemein 60 bis
          150&nbsp;EUR.
        </p>

        <h2>Typische Ursachen der roten Lampe</h2>
        <p>
          Sehr niedriger Ölstand: häufigste Ursache, oft durch ignorierten
          Verbrauch. Ermüdete Ölpumpe: 200 bis 600&nbsp;EUR Ersatz.
          Durch Ablagerungen verstopfter Saugkorb: oft verbunden mit zu
          altem Öl. Defekter Drucksensor: 40 bis 150&nbsp;EUR, das
          beruhigendste Szenario. Klemmendes Regelventil: 150 bis
          400&nbsp;EUR.
        </p>

        <h2>Folgen einer längeren Fahrt ohne Druck</h2>
        <p>
          Nach 30 Sekunden: Anfang des Lagerfressens. Nach 2 Minuten:
          Zylinderzerkratzen. Nach 5 Minuten: Pleuelbruch wahrscheinlich.
          Die Schäden sind irreversibel. Aus einer 400&nbsp;EUR-Pumpe
          wird ein 5000&nbsp;EUR-Motor mindestens, oft mehr. Die teuerste
          Panne durch einen einfachen menschlichen Fehler: mit roter Lampe
          weiterfahren.
        </p>

        <h2>Ölverbrauch, das Vorzeichen</h2>
        <p>
          Ein Auto, das mehr als einen halben Liter auf 1000&nbsp;km
          verbraucht, sagt Ihnen etwas. Häufige Ursachen: verschlissene
          Kolbenringe, Ventilschaftdichtungen, Turbo, der zur Ansaugung
          leckt, beginnende Kopfdichtungsundichtigkeit. Eine monatliche
          Standkontrolle verhindert Überraschungen. Siehe{" "}
          
          die 11 durch Klanganalyse erkennbaren Pannen
          
          .
        </p>

        <h2>Aktive Prävention</h2>
        <p>
          Respektieren Sie die Herstellerintervalle. Verwenden Sie ein Öl
          nach den Spezifikationen (ACEA, API, Herstellerfreigabe). Prüfen
          Sie den Stand mindestens monatlich, öfter bei Langstrecke.
          Halten Sie einen Kanister des richtigen Öls im Kofferraum.
          Siehe auch{" "}
          
            Motorkontrollleuchte: was tun
          {" "}
          und{" "}
          <Link href="/de/codes/p0011">den Code P0011</Link> zu variablen
          Steuerzeiten.
        </p>

        <h2>Sonderfall: Lampe beim Start</h2>
        <p>
          Viele Autos schalten alle Lampen beim Start 2 Sekunden ein zum
          Test. Die rote Öllampe geht aus, sobald der Motor läuft. Bleibt
          sie mehr als 3 Sekunden nach Start an, als aktive Lampe
          behandeln und die Notprozedur anwenden.
        </p>

        <h2>Der Reflex, der rettet</h2>
        <p>
          Rot = sofort anhalten. Orange = noch am selben Tag Ölstand prüfen, dann Termin. Wenn Sie
          nur eines merken: das. Diese Regel hat mehr Motoren gerettet als
          jede Diagnosetechnologie.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
