import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleDE2_AutoVorbeugendPruefen() {
  const faq: FaqItem[] = [
    { q: "Lohnt sich eine Prüfung jeden Monat?", a: "Ja, denn sie dauert nur wenige Minuten. Viele Schäden entwickeln sich über Wochen. Wer regelmäßig schaut, bemerkt die Veränderung." },
    { q: "Was repariere ich zuerst, wenn mehreres ansteht?", a: "Zuerst alles, was die Sicherheit betrifft: Bremsen, Lenkung, Reifen, Licht. Dann alles, was andere Teile zerstören kann: Ölverlust, Überhitzung, Zündaussetzer. Komfort und Optik kommen zuletzt." },
    { q: "Kann ich etwas beobachten, statt es sofort zu reparieren?", a: "Leichtes Ölschwitzen oder ein leises Geräusch ohne Sicherheitsbezug: ja, wenn Sie es wirklich beobachten und notieren. Bremsflüssigkeit, Kraftstoffgeruch oder eine rote Leuchte: nein." },
    { q: "Reicht es, Fehlercodes zu lesen?", a: "Nein. Ein abgefahrener Reifen, ein Riss im Gummi oder ein undichter Stoßdämpfer erzeugt keinen Code. Lesen und Hinsehen ergänzen sich." },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="de"
        title={"Auto vorbeugend prüfen: kleine Mängel finden, bevor sie teuer werden"}
        date="2026-12-29"
        author="AutoDiag EU"
        readingTime={3}
        category={"Vorbeugung"}
      >
        <p>{"Große Rechnungen beginnen oft klein. Ein billiges Teil geht kaputt, niemand merkt es, und es zieht ein teures mit. Vorbeugen heißt, diese Kette früh zu unterbrechen."}</p>
        <h2>{"Fünf typische Ketten"}</h2>
        <ul>
          <li><strong>{"Lambdasonde und Katalysator:"}</strong>{" Eine defekte Regelung lässt den Motor falsch laufen. Hält das lange an, leidet der Katalysator."}</li>
          <li><strong>{"Zündkerze und Katalysator:"}</strong>{" Aussetzer schicken unverbrannten Kraftstoff in den Auspuff."}</li>
          <li><strong>{"Stoßdämpfer und Reifen:"}</strong>{" Ein müder Dämpfer lässt das Rad springen, das Profil wird wellig."}</li>
          <li><strong>{"Bremsbeläge und Scheiben:"}</strong>{" Sind die Beläge auf dem Metall, zerstören sie die Scheibe."}</li>
          <li><strong>{"Kleines Leck und Motor:"}</strong>{" Fehlt Kühlmittel oder Öl, überhitzt der Motor oder läuft trocken."}</li>
        </ul>
        <h2>{"Die Routine: zehn Minuten im Monat"}</h2>
        <ul>
          <li>{"Ölstand und Kühlmittel bei kaltem Motor prüfen."}</li>
          <li>{"Unter das Auto schauen: Gibt es neue Flecken?"}</li>
          <li>{"Reifendruck und Profil an allen vier Rädern prüfen."}</li>
          <li>{"Alle Lichter einmal einschalten."}</li>
          <li>{"Fehlercodes lesen und mit dem letzten Mal vergleichen."}</li>
          <li>{"Auf neue Geräusche beim Kaltstart achten."}</li>
        </ul>
        <p>{"Genaueres steht in der "}<Link href="/de/blog/sichtpruefung-auto-5-punkte">{"Sichtprüfung in fünf Punkten"}</Link>{"."}</p>
        <h2>{"Schreiben Sie es auf"}</h2>
        <p>{"Datum, Kilometerstand, was Ihnen auffiel, was gemacht wurde. Ein Heft genügt. Bei der Fehlersuche ist das Gold wert, und beim Verkauf schafft es Vertrauen."}</p>
        <h2>{"Der Wartungsplan geht vor"}</h2>
        <p>{"Manche Teile kündigen sich nicht an, zum Beispiel der Zahnriemen. Hier zählt allein das Intervall des Herstellers, in Kilometern und in Jahren. Auch Bremsflüssigkeit altert mit der Zeit."}</p>
        <h2>{"Was die App dabei tut"}</h2>
        <p>{"AutoDiag EU ist in einer geschlossenen Beta. Die App liest Motorfehlercodes und Messwerte über einen OBD2-Adapter und erklärt sie. Reifen, Lecks und Geräusche prüfen Sie selbst."}</p>
      </ArticleLayoutV2>
    </>
  );
}
