import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleDE2_EspLeuchteAnUrsachen() {
  const faq: FaqItem[] = [
    { q: "Darf ich mit leuchtender ESP-Lampe weiterfahren?", a: "Ist nur die ESP-Leuchte an, funktioniert die normale Bremse weiter. Fahren Sie vorsichtig und direkt in die Werkstatt, vor allem bei Nässe. Leuchtet zusätzlich die rote Bremswarnleuchte oder fühlt sich das Pedal weich an, halten Sie an und lassen Sie das Auto abschleppen." },
    { q: "Was ist der Unterschied zwischen ABS und ESP?", a: "ABS verhindert, dass die Räder beim Bremsen blockieren. ESP bremst einzelne Räder ab, wenn das Auto ausbricht. Beide nutzen dieselben Raddrehzahlsensoren. Deshalb gehen oft beide Leuchten zusammen an." },
    { q: "Warum blinkt die Leuchte beim Fahren?", a: "Blinkt sie kurz auf glatter Straße, arbeitet das System gerade. Das ist normal. Bleibt sie dauerhaft an, ist das System gestört oder abgeschaltet." },
    { q: "Kann ich den Fehler selbst auslesen?", a: "Nicht immer. ESP-Fehler liegen im Brems-Steuergerät. Einfache OBD2-Geräte lesen meist nur den Motor. Fragen Sie vor dem Kauf eines Geräts, ob es das ABS/ESP Ihres Modells lesen kann." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="de"
        title={"ESP-Leuchte an: Ursachen und was Sie tun sollten"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={3}
        category={"Diagnose"}
      >
        <p>{"Eine dauerhaft leuchtende ESP-Lampe heißt: Die Schleuderhilfe ist aus. Das Auto fährt und bremst, aber im Notfall fehlt die Unterstützung. Seit 2014 ist ESP in der EU bei neuen Autos Pflicht."}</p>
        <h2>{"Zuerst: Ist es nur ausgeschaltet?"}</h2>
        <p>{"Viele Autos haben eine Taste „ESP OFF“. Drücken Sie sie einmal und starten Sie den Motor neu. Bleibt die Leuchte an, liegt eine Störung vor."}</p>
        <h2>{"Ursache 1: Raddrehzahlsensor"}</h2>
        <p>{"Er sitzt an jedem Rad und ist Schmutz, Wasser und Salz ausgesetzt. Auch ein korrodierter Magnetring am Radlager oder ein beschädigtes Kabel lösen denselben Fehler aus. Eine gute Werkstatt misst das Signal, bevor sie den Sensor tauscht."}</p>
        <h2>{"Ursache 2: Lenkwinkelsensor"}</h2>
        <p>{"Nach Arbeiten an Lenkung, Fahrwerk oder nach einer Achsvermessung stimmt der Nullpunkt manchmal nicht mehr. Dann genügt oft ein Anlernen mit dem Diagnosegerät."}</p>
        <h2>{"Ursache 3: Bremslichtschalter"}</h2>
        <p>{"Der Schalter am Bremspedal meldet, dass Sie bremsen. Ist er defekt, passt die Meldung nicht zu den anderen Werten. Ein einfacher Test: Gehen die Bremslichter an und wieder aus? Lassen Sie jemanden hinter dem Auto schauen."}</p>
        <h2>{"Ursache 4: Spannung zu niedrig"}</h2>
        <p>{"Eine schwache Batterie kann nach dem Start mehrere Warnleuchten gleichzeitig auslösen. Kommen sie vor allem bei Kälte, prüfen Sie zuerst die "}<Link href="/de/blog/autobatterie-schwach-anzeichen">{"Batterie"}</Link>{"."}</p>
        <h2>{"Ursache 5: Drehratensensor oder Hydraulikblock"}</h2>
        <p>{"Das ist seltener und teurer. Vor dem Tausch des Hydraulikblocks sollten Kabel, Stecker und Sicherungen geprüft sein. Spezialbetriebe können manche Steuergeräte reparieren."}</p>
        <h2>{"ESP-Leuchte und Hauptuntersuchung"}</h2>
        <p>{"Eine dauerhaft leuchtende Warnleuchte von ABS oder ESP wird bei der HU beanstandet. Lassen Sie den Fehler vorher beheben."}</p>
        <h2>{"Was Sie der Werkstatt sagen sollten"}</h2>
        <ul>
          <li>{"Seit wann leuchtet die Lampe, und welche anderen Leuchten sind an?"}</li>
          <li>{"Kommt sie bei Nässe, in Kurven oder direkt nach dem Start?"}</li>
          <li>{"Wurde zuletzt an Rädern, Bremsen, Lenkung oder Batterie gearbeitet?"}</li>
        </ul>
        <p>{"Diese drei Antworten sparen oft eine Stunde Suche. Mehr zu den anderen Lampen: "}<Link href="/de/blog/motorkontrollleuchte-leuchtet-was-tun">{"Motorkontrollleuchte leuchtet"}</Link>{"."}</p>
      </ArticleLayoutV2>
    </>
  );
}
