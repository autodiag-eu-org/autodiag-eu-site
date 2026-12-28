import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleDE2_BremsbelaegeBremsscheibenVerschleiss() {
  const faq: FaqItem[] = [
    { q: "Ab welcher Dicke müssen Bremsbeläge gewechselt werden?", a: "Maßgeblich ist die Angabe des Herstellers. Viele Werkstätten empfehlen den Wechsel, wenn noch etwa drei Millimeter Belag ohne Trägerplatte übrig sind. Warten Sie nicht, bis Metall auf Metall reibt." },
    { q: "Meine Bremsen quietschen. Ist das gefährlich?", a: "Nicht immer. Morgens oder nach Regen quietscht oft nur Flugrost. Bleibt es, können die Beläge verschlissen sein. Bei Schleifen oder Knirschen fahren Sie direkt in die Werkstatt." },
    { q: "Müssen die Scheiben immer mit gewechselt werden?", a: "Nein. Entscheidend sind Dicke und Zustand. Die Mindestdicke steht oft auf der Scheibe. Beläge und Scheiben werden immer achsweise ersetzt, also links und rechts zusammen." },
    { q: "Warum vibriert das Lenkrad beim Bremsen?", a: "Oft ist die Scheibe ungleichmäßig dick oder verzogen. Auch Radlager, Gelenke oder eine schlecht sitzende Felge kommen infrage. Lassen Sie es prüfen." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="de"
        title={"Bremsbeläge und Bremsscheiben: Verschleiß selbst erkennen"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={3}
        category={"Sichtprüfung"}
      >
        <p>{"Bei Bremsen gibt es keine Kompromisse. Ein Blick durch die Felge ersetzt keine Prüfung bei abgenommenem Rad, zeigt aber oft früh genug, dass es Zeit wird."}</p>
        <h2>{"Durch die Felge schauen"}</h2>
        <p>{"Auto eben abstellen, Handbremse an, Lenkrad einschlagen, Lampe durch die Speichen halten. Sie sehen den Bremssattel, die Scheibe und dazwischen den Belag auf seiner Metallplatte. Zählen Sie nur den Belag, nicht die Platte."}</p>
        <p>{"Meist sehen Sie nur den "}<strong>{"äußeren"}</strong>{" Belag. Der innere kann stärker abgenutzt sein. Deshalb gehört die sichere Messung in die Werkstatt, zum Beispiel beim Räderwechsel. Fassen Sie Scheiben nach der Fahrt nicht an: Sie sind sehr heiß."}</p>
        <h2>{"Was die Scheibe verrät"}</h2>
        <ul>
          <li><strong>{"Leichter Rost nach Regen:"}</strong>{" normal, verschwindet nach einigen Bremsungen."}</li>
          <li><strong>{"Tiefe Rillen:"}</strong>{" Der Belag war zu lange im Einsatz."}</li>
          <li><strong>{"Deutlicher Grat am Rand:"}</strong>{" Die Scheibe ist abgefahren, Dicke messen lassen."}</li>
          <li><strong>{"Blaue Flecken:"}</strong>{" Überhitzung, etwa durch einen klemmenden Sattel."}</li>
          <li><strong>{"Risse:"}</strong>{" sofort ersetzen lassen."}</li>
        </ul>
        <h2>{"Warnzeichen beim Fahren"}</h2>
        <ul>
          <li>{"Das Pedal ist weich oder lässt sich weit durchtreten: "}<strong>{"anhalten, nicht weiterfahren"}</strong>{"."}</li>
          <li>{"Rote Bremswarnleuchte: anhalten. Ist die Handbremse gelöst, kann Bremsflüssigkeit fehlen."}</li>
          <li>{"Das Auto zieht beim Bremsen zur Seite."}</li>
          <li>{"Metallisches Schleifen."}</li>
          <li>{"Ein Rad ist viel heißer als die anderen oder riecht verbrannt: Die Bremse klemmt."}</li>
        </ul>
        <h2>{"Warum eine Seite schneller verschleißt"}</h2>
        <p>{"Ein Sattel oder seine Führungsbolzen klemmen, oder ein Bremsschlauch ist innen zugequollen. Neue Beläge allein helfen dann nicht lange."}</p>
        <h2>{"Bremsflüssigkeit nicht vergessen"}</h2>
        <p>{"Sie nimmt mit der Zeit Wasser auf und kocht dann früher. Der Hersteller schreibt ein Wechselintervall vor, häufig alle zwei Jahre. Sinkt der Stand, sind die Beläge abgenutzt, oder das System ist undicht. Bei einem "}<Link href="/de/blog/farbe-der-fluessigkeit-leck">{"Fleck am Rad"}</Link>{" nicht mehr fahren."}</p>
        <h2>{"Nach dem Wechsel"}</h2>
        <p>{"Pumpen Sie vor der ersten Fahrt das Pedal, bis es fest ist. Bremsen Sie die ersten Kilometer sanft, damit sich Beläge und Scheiben aufeinander einstellen. Arbeiten an Bremsen gehören in geübte Hände."}</p>
        <h2>{"Elektroautos und Hybride"}</h2>
        <p>{"Sie bremsen oft über den Motor. Die Beläge halten länger, die Scheiben rosten dafür eher. Ein paar kräftige Bremsungen auf freier Strecke halten sie sauber."}</p>
      </ArticleLayoutV2>
    </>
  );
}
