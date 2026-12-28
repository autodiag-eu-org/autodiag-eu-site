import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleDE2_OellampeAnWeiterfahrenOderAnhalten() {
  const faq: FaqItem[] = [
    { q: "Rote Öllampe: Was tun?", a: "Sicher anhalten und den Motor sofort abstellen. Rot meldet zu wenig Öldruck. Jede weitere Minute kann den Motor zerstören. Fahren Sie nicht „nur noch bis nach Hause“." },
    { q: "Gelbe Öllampe: Kann ich weiterfahren?", a: "Gelb oder orange meldet meist einen niedrigen Ölstand. Prüfen Sie ihn noch am selben Tag und füllen Sie nach. Danach können Sie weiterfahren. Muss häufig Öl nachgefüllt werden, gehört die Ursache geklärt." },
    { q: "Der Ölstand stimmt, die rote Lampe leuchtet trotzdem. Und jetzt?", a: "Motor aus lassen und abschleppen lassen. Es kann nur der Sensor sein, aber auch die Ölpumpe oder ein verstopftes Ansaugsieb. Das lässt sich nur mit einer Druckmessung unterscheiden." },
    { q: "Welches Öl darf ich im Notfall nachfüllen?", a: "Am besten die Freigabe aus der Betriebsanleitung. Ist sie nicht verfügbar, ist ein ähnliches Motoröl für kurze Zeit besser als zu wenig Öl. Sagen Sie es beim nächsten Ölwechsel der Werkstatt." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="de"
        title={"Öllampe an: sofort anhalten oder weiterfahren?"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={3}
        category={"Diagnose"}
      >
        <p>{"Bei keiner anderen Leuchte zählt die Farbe so sehr. Rot betrifft den Druck und ist ein Notfall. Gelb betrifft den Stand und lässt Ihnen Zeit für den Messstab."}</p>
        <h2>{"Rote Leuchte: die ersten Minuten"}</h2>
        <ul>
          <li>{"Warnblinker an, an einer sicheren Stelle anhalten, Motor sofort aus."}</li>
          <li>{"Rund zehn Minuten warten, damit das Öl zurückläuft."}</li>
          <li>{"Ölstand auf ebener Fläche am Messstab prüfen."}</li>
          <li>{"Liegt er unter Minimum: Öl bis zwischen Minimum und Maximum nachfüllen."}</li>
          <li>{"Motor kurz starten. Geht die Lampe nach wenigen Sekunden aus, langsam zur nächsten Werkstatt fahren und die Ursache suchen lassen."}</li>
          <li>{"Bleibt sie an oder war genug Öl drin: Motor aus und abschleppen lassen."}</li>
        </ul>
        <h2>{"Warum es so eilig ist"}</h2>
        <p>{"Kurbelwelle und Nockenwelle laufen auf einem dünnen Ölfilm. Fehlt der Druck, reibt Metall auf Metall. Aus einer defekten Pumpe wird dann schnell ein Motorschaden."}</p>
        <h2>{"Gelbe Leuchte: Ölstand oder Service"}</h2>
        <p>{"Je nach Auto meldet Gelb einen niedrigen Stand oder den fälligen Ölwechsel. Die Betriebsanleitung sagt, was für Ihr Modell gilt. Manche Autos haben keinen Messstab mehr: Dann zeigt das Bordmenü den Stand an."}</p>
        <h2>{"Typische Ursachen der roten Lampe"}</h2>
        <ul>
          <li>{"Zu wenig Öl durch Verbrauch oder ein Leck"}</li>
          <li>{"Defekte Ölpumpe oder verstopftes Ansaugsieb"}</li>
          <li>{"Verschlissene Motorlager, oft mit Klopfen"}</li>
          <li>{"Defekter Öldruckschalter oder beschädigtes Kabel"}</li>
        </ul>
        <h2>{"Den Ölstand richtig prüfen"}</h2>
        <p>{"Auto eben abstellen, Motor aus, einige Minuten warten. Messstab abwischen, ganz einstecken, wieder herausziehen. Der Stand soll zwischen beiden Marken liegen. Zu viel Öl schadet ebenfalls. Einmal im Monat genügt, vor langen Fahrten zusätzlich."}</p>
        <h2>{"Leuchtet beim Einschalten der Zündung"}</h2>
        <p>{"Das ist richtig so: Das Auto testet seine Leuchten. Die rote Lampe muss kurz nach dem Motorstart ausgehen. Bleibt sie an, gilt alles, was oben steht."}</p>
        <h2>{"Das Auto verbraucht Öl"}</h2>
        <p>{"Ein gewisser Verbrauch ist je nach Motor normal; der Hersteller nennt einen Höchstwert. Steigt er plötzlich, kommen ein Leck, der Turbolader oder verschlissene Kolbenringe infrage. Suchen Sie zuerst nach "}<Link href="/de/blog/fluessigkeit-unter-dem-auto">{"Flecken unter dem Auto"}</Link>{"."}</p>
      </ArticleLayoutV2>
    </>
  );
}
