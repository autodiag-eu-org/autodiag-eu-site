import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleDE2_DieselHuAuVorbereiten() {
  const faq: FaqItem[] = [
    { q: "Was wird bei der Abgasuntersuchung eines Diesels gemessen?", a: "Bei Euro 6 zählt das Messgerät seit dem 1. Juli 2023 die Partikel im Abgas. Der Grenzwert liegt bei 250.000 Partikeln pro Kubikzentimeter. Bei älteren Dieseln wird weiterhin die Trübung des Abgases gemessen; maßgeblich ist der Wert, den der Hersteller für das Fahrzeug angibt." },
    { q: "Fällt mein Diesel mit leuchtender Motorkontrollleuchte durch?", a: "Damit müssen Sie rechnen. Eine leuchtende Motorkontrollleuchte gilt als erheblicher Mangel. Lassen Sie die Ursache vorher beheben. Den Code nur zu löschen hilft nicht: Die Selbsttests stehen danach auf „nicht bereit“, und die Leuchte kommt meist zurück." },
    { q: "Wie lange habe ich Zeit für die Nachprüfung?", a: "Einen Monat. Bei erheblichen oder gefährlichen Mängeln muss das Fahrzeug innerhalb dieser Frist wieder vorgeführt werden." },
    { q: "Hilft eine Autobahnfahrt vor der AU?", a: "Oft ja, wenn das Auto sonst nur kurze Strecken fährt: Der Motor wird richtig warm, und der Partikelfilter kann Ruß verbrennen. Einen gerissenen oder ausgebauten Filter repariert keine Fahrt." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="de"
        title={"Diesel zur HU und AU: so bereiten Sie sich vor"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={3}
        category={"TÜV-Ratgeber"}
      >
        <p>{"Diesel scheitern bei der Hauptuntersuchung oft an den Abgasen. Vieles davon kündigt sich an: eine Warnleuchte, Leistungsverlust, sichtbarer Rauch. Wer zwei Wochen vorher prüft, hat noch Zeit für die Werkstatt."}</p>
        <h2>{"Euro 6: jetzt werden Partikel gezählt"}</h2>
        <p>{"Seit Juli 2023 ersetzt die Partikelzählung bei Euro-6-Dieseln die Trübungsmessung. Das Verfahren ist viel empfindlicher. Ein Partikelfilter mit feinen Rissen fiel früher kaum auf, heute fällt er durch. Die Abgasnorm steht in der Zulassungsbescheinigung Teil I im Feld 14."}</p>
        <p>{"Ein intakter Filter liegt weit unter dem Grenzwert. Liegt das Ergebnis darüber, ist meist der Filter beschädigt oder wurde manipuliert. Ein fehlender Partikelfilter ist verboten und führt zum Durchfallen."}</p>
        <h2>{"Ältere Diesel: die Trübung"}</h2>
        <p>{"Bei Euro 5 und älter gibt der Prüfer bei warmem Motor mehrmals Gas und misst, wie dunkel das Abgas ist. Schwarzer Rauch beim Beschleunigen ist ein Warnzeichen. Häufige Gründe sind ein verstopfter Luftfilter, undichte Ladeluftschläuche, ein klemmendes AGR-Ventil oder verschlissene Injektoren."}</p>
        <h2>{"Zwei Wochen vorher: die Checkliste"}</h2>
        <ul>
          <li>{"Fehlercodes auslesen und Ursachen beheben. Danach einige Tage normal fahren, damit die Selbsttests wieder durchlaufen."}</li>
          <li>{"Eine längere Fahrt bei zügigem, gleichmäßigem Tempo machen, wenn das Auto sonst nur in der Stadt unterwegs ist."}</li>
          <li>{"AdBlue nachfüllen, falls das Auto es verwendet, und Meldungen im Display ernst nehmen."}</li>
          <li>{"Ölstand prüfen: zu viel Öl kann bei Dieseln durch Kraftstoff im Öl entstehen."}</li>
          <li>{"Unter das Auto schauen: Ölspuren, lose Halter, Ruß an der Auspuffanlage."}</li>
          <li>{"Beleuchtung, Reifen und Wischer prüfen. Das kostet fünf Minuten."}</li>
        </ul>
        <p>{"Am Prüftag gehört der Motor warm gefahren. Eine kalte Anfahrt über zwei Kilometer verfälscht das Ergebnis eher zu Ihren Ungunsten."}</p>
        <h2>{"AdBlue: nicht aufschieben"}</h2>
        <p>{"Euro-6-Diesel mit SCR-Katalysator spritzen AdBlue ein, um Stickoxide zu senken. Bei einer Störung zeigt das Auto oft eine Restreichweite an. Läuft sie ab, lässt sich der Motor nach dem Abstellen nicht mehr starten. Häufige Ursachen sind der NOx-Sensor, die Dosierung, die Pumpe oder kristallisiertes AdBlue. Lassen Sie den Fehler auslesen, bevor Teile getauscht werden."}</p>
        <h2>{"Undichter Auspuff"}</h2>
        <p>{"Zischen, Tackern im Takt des Motors oder Rußspuren an einer Verbindung deuten auf ein Leck hin. Vor dem Filter stört es die Messung, außerdem können Abgase in den Innenraum gelangen. Das gehört vor der HU repariert."}</p>
        <h2>{"Durchgefallen: was jetzt?"}</h2>
        <p>{"Der Prüfbericht nennt den genauen Mangel. Lassen Sie zuerst die Ursache klären: Ein voller Filter lässt sich manchmal reinigen, ein gerissener nicht. Mehr dazu im allgemeinen Leitfaden zur "}<Link href="/de/blog/tuev-vorbereitung-2026">{"TÜV-Vorbereitung"}</Link>{" und auf der Seite zum "}<Link href="/de/codes/p0420">{"Code P0420"}</Link>{"."}</p>
      </ArticleLayoutV2>
    </>
  );
}
