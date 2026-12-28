import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleDE2_ReifenverschleissUrsachen() {
  const faq: FaqItem[] = [
    { q: "Wie viel Profil muss ein Reifen haben?", a: "Gesetzlich sind mindestens 1,6 Millimeter vorgeschrieben. Der ADAC empfiehlt mehr: 3 Millimeter bei Sommerreifen und 4 Millimeter bei Winterreifen, weil die Haftung bei Nässe und Schnee vorher deutlich nachlässt." },
    { q: "Warum ist ein Reifen nur innen abgefahren?", a: "Meist stimmt die Achsgeometrie nicht, oder ein Gelenk oder Lager am Fahrwerk hat Spiel. Eine Vermessung zeigt das. Defekte Teile müssen vor dem Einstellen ersetzt werden." },
    { q: "Was bedeuten Wellen im Profil?", a: "Das Rad springt. Oft sind die Stoßdämpfer verschlissen, manchmal ist das Rad nicht ausgewuchtet. Neue Reifen allein lösen das Problem nicht." },
    { q: "Wie alt dürfen Reifen sein?", a: "Es gibt für normale Pkw keine gesetzliche Höchstgrenze. Gummi altert aber auch ohne Kilometer. Das Herstellungsdatum steht in der DOT-Nummer: 2324 bedeutet Woche 23 im Jahr 2024. Achten Sie bei älteren Reifen auf Risse." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="de"
        title={"Reifen einseitig abgefahren: was das Verschleißbild verrät"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={3}
        category={"Sichtprüfung"}
      >
        <p>{"Ein Reifen zeigt, wie es dem Fahrwerk geht. Sie müssen nur das ganze Profil ansehen, auch die Innenseite."}</p>
        <h2>{"Die fünf Verschleißbilder"}</h2>
        <ul>
          <li><strong>{"Mitte stärker abgefahren:"}</strong>{" zu viel Luftdruck."}</li>
          <li><strong>{"Beide Außenkanten stärker abgefahren:"}</strong>{" zu wenig Luftdruck."}</li>
          <li><strong>{"Nur eine Seite abgefahren:"}</strong>{" Spur oder Sturz falsch, oder Spiel im Fahrwerk."}</li>
          <li><strong>{"Wellen oder Mulden:"}</strong>{" Stoßdämpfer, Unwucht."}</li>
          <li><strong>{"Sägezahn, das Profil fühlt sich in einer Richtung rau an:"}</strong>{" Spur, Luftdruck oder zu lange an derselben Position gefahren."}</li>
        </ul>
        <h2>{"Profil richtig messen"}</h2>
        <p>{"Ein Profiltiefenmesser kostet wenige Euro. Messen Sie in den Hauptrillen, innen, in der Mitte und außen, an mehreren Stellen. Der kleinste Wert zählt. Zum Vergleich: Die kleinen Stege in den Rillen liegen bei 1,6 Millimetern."}</p>
        <p>{"Lenken Sie zum Prüfen der Vorderreifen voll ein. Hinten hilft das Handy: Kamera in den Radkasten halten und die Innenseite filmen."}</p>
        <h2>{"Der Luftdruck"}</h2>
        <p>{"Prüfen Sie ihn einmal im Monat bei kalten Reifen. Die Werte stehen am Türrahmen, in der Tankklappe oder in der Betriebsanleitung, oft getrennt für halbe und volle Beladung. Verliert ein Reifen immer wieder Luft, suchen Sie Nagel, Ventil oder Felge ab."}</p>
        <h2>{"Sofort wechseln"}</h2>
        <ul>
          <li>{"Beulen an der Flanke: Der Reifen kann platzen."}</li>
          <li>{"Sichtbare Fäden oder Drahtgewebe."}</li>
          <li>{"Tiefe Schnitte oder Risse."}</li>
          <li>{"Profil unter 1,6 Millimetern."}</li>
        </ul>
        <p>{"Fahren Sie mit einer Beule nicht mehr auf die Autobahn, sondern wechseln Sie das Rad."}</p>
        <h2>{"Erst die Ursache, dann neue Reifen"}</h2>
        <p>{"Lassen Sie bei einseitigem Verschleiß Gelenke, Lager und Stoßdämpfer prüfen und danach die Achse vermessen. Sonst sind auch die neuen Reifen schnell abgefahren. Nach einem harten Bordsteinkontakt gilt dasselbe."}</p>
        <h2>{"Reifen und HU"}</h2>
        <p>{"Zu wenig Profil oder Schäden führen zum Durchfallen. Prüfen Sie einige Wochen vorher. Alles Weitere: "}<Link href="/de/blog/tuev-vorbereitung-2026">{"TÜV-Vorbereitung"}</Link>{"."}</p>
      </ArticleLayoutV2>
    </>
  );
}
