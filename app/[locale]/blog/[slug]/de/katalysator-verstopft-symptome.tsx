import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleDE2_KatalysatorVerstopftSymptome() {
  const faq: FaqItem[] = [
    { q: "Verstopft oder nur schwach: Was ist der Unterschied?", a: "Ein schwacher Katalysator reinigt das Abgas nicht mehr gut. Das meldet oft der Code P0420, und das Auto fährt normal. Ein verstopfter Katalysator lässt das Abgas nicht mehr durch: Der Motor verliert Kraft. Er kann, muss aber keinen Code setzen." },
    { q: "Kann ich mit verstopftem Katalysator weiterfahren?", a: "Besser nicht. Er kann sehr heiß werden, und unter dem Auto kann trockenes Gras Feuer fangen. Fahren Sie nur noch direkt in die Werkstatt oder lassen Sie das Auto abschleppen, wenn es kaum noch zieht." },
    { q: "Lässt sich ein Katalysator reinigen?", a: "Leichte Ablagerungen verschwinden manchmal, wenn die Ursache behoben ist und das Auto länger warm gefahren wird. Ist der Keramikkern geschmolzen oder zerbrochen, hilft nur der Austausch." },
    { q: "Darf ich ihn durch ein Rohr ersetzen?", a: "Nein. Das ist verboten, die Betriebserlaubnis erlischt, und bei der HU fällt das Auto durch." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="de"
        title={"Katalysator verstopft: Symptome, Prüfung und Ursachen"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={3}
        category={"Diagnose"}
      >
        <p>{"Der Katalysator ist fast nie der eigentliche Schuldige. Meist hat ihn etwas anderes zerstört. Wer nur ihn tauscht, bezahlt bald zweimal."}</p>
        <h2>{"Typische Anzeichen"}</h2>
        <ul>
          <li>{"Der Motor zieht nicht mehr, vor allem bergauf oder auf der Autobahn."}</li>
          <li>{"Die Drehzahl steigt nicht über einen bestimmten Punkt."}</li>
          <li>{"Starke Hitze oder Brandgeruch unter dem Boden."}</li>
          <li>{"Geruch nach faulen Eiern."}</li>
          <li>{"Klappern unter dem Auto: Der Keramikkern ist lose."}</li>
          <li>{"Der Verbrauch steigt, der Motor geht im Leerlauf aus."}</li>
        </ul>
        <p>{"Ein einzelnes Zeichen beweist nichts. Ein klemmender Turbolader oder ein verstopfter Kraftstofffilter fühlt sich ähnlich an."}</p>
        <h2>{"So prüft die Werkstatt"}</h2>
        <p>{"Der sichere Test ist die Messung des Abgasgegendrucks vor dem Katalysator, zum Beispiel an der Öffnung der Lambdasonde. Der Wert wird mit der Herstellerangabe verglichen. Mit einer Endoskopkamera lässt sich ein gebrochener Kern oft direkt sehen."}</p>
        <h2>{"Was ihn zerstört"}</h2>
        <ul>
          <li>{"Zündaussetzer: Unverbrannter Kraftstoff verbrennt erst im Katalysator. Das passt oft zu "}<Link href="/de/codes/p0300">{"P0300"}</Link>{"."}</li>
          <li>{"Zu fettes Gemisch, etwa durch einen undichten Injektor."}</li>
          <li>{"Ölverbrauch oder Kühlmittel im Abgas: Die Beschichtung wird vergiftet."}</li>
          <li>{"Stöße von unten oder ein Kälteschock."}</li>
        </ul>
        <p>{"Diese Ursachen müssen "}<strong>{"vor"}</strong>{" dem Einbau des neuen Katalysators behoben sein."}</p>
        <h2>{"Das passende Ersatzteil"}</h2>
        <p>{"Achten Sie auf eine Genehmigung für genau Ihren Motor. Sehr billige Teile enthalten oft wenig Edelmetall, und der Code "}<Link href="/de/codes/p0420">{"P0420"}</Link>{" kommt nach kurzer Zeit zurück. Heben Sie die Papiere für die HU auf. Zu den Kosten: "}<Link href="/de/blog/katalysator-reparatur-kosten-p0420">{"Katalysator-Reparatur bei P0420"}</Link>{"."}</p>
        <h2>{"Diesel: oft ist es der Partikelfilter"}</h2>
        <p>{"Beim Diesel verstopft eher der Partikelfilter. Die Zeichen sind ähnlich, der Weg ist ein anderer: Er kann sich bei längerer Fahrt selbst reinigen oder in der Werkstatt regeneriert werden. Siehe "}<Link href="/de/blog/diesel-hu-au-vorbereiten">{"Diesel zur HU"}</Link>{"."}</p>
        <h2>{"So hält er lange"}</h2>
        <p>{"Zündkerzen rechtzeitig wechseln, eine blinkende Motorkontrollleuchte nie ignorieren, Ölverbrauch klären und das Auto regelmäßig richtig warm fahren."}</p>
      </ArticleLayoutV2>
    </>
  );
}
