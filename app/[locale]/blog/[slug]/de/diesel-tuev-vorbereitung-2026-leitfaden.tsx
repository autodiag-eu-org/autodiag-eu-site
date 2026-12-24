import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleDEDieselTUVVorbereitung2026() {
  const faq: FaqItem[] = [
    {
      q: "Was ändert sich beim Diesel-TÜV 2026?",
      a: "Die Opazimetergrenzen bleiben streng: 1,5&nbsp;m-1 für Diesel nach 2008 und 2,5&nbsp;m-1 für ältere. Die Sichtpruefung des DPF ist Pflicht: fehlender oder herausgeschnittener DPF bedeutet automatische Nachprüfung. AdBlue wird bei Euro&nbsp;6 kontrolliert, jeder SCR-Ausfall wird sanktioniert. 2026 gewinnen die verschärften Kontrollen an Abgassystemen nochmals an Bedeutung.",
    },
    {
      q: "Wie vermeide ich eine Nachprüfung wegen Opazitaet?",
      a: "Führen Sie zwei Wochen vorher mehrere forcierte Regenerationen durch: fahren Sie zweimal 30&nbsp;Minuten auf der Autobahn bei mindestens 3000&nbsp;U/min. Nutzen Sie einen Katalysator-Additiv, wenn Sie hauptsächlich Stadt fahren. Prüfen Sie, ob das AGR-Ventil nicht blockiert ist. Prüfen Sie Ansaugleckagen, die das Gemisch verfälschen.",
    },
    {
      q: "Was kostet eine DPF-Reparatur?",
      a: "Eine Profireinigung in einer Fachstation kostet 200 bis 400&nbsp;EUR. Eine forcierte Regeneration in der Werkstatt wird mit 80 bis 150&nbsp;EUR berechnet. Ein vollständiger DPF-Tausch kostet je nach Fahrzeug 1000 bis 2500&nbsp;EUR. Prävention ist also deutlich günstiger als die kurative Intervention.",
    },
    {
      q: "Was tun, wenn das Auto wegen AdBlue abgewiesen wird?",
      a: "Niemals lange im Notlaufmodus fahren: das Steuergerät sperrt irgendwann den Start. Prüfen Sie zuerst den NOx-Sensor (Tausch 200 bis 450&nbsp;EUR), dann den AdBlue-Injektor (180 bis 350&nbsp;EUR). Ein Code P229F oder P2BAD im OBD2 zeigt direkt auf die Störung. Danach einen kompletten Entgiftungszyklus fahren, bevor Sie erneut zum TÜV gehen.",
    },
    {
      q: "Bestehen alte Dieselfahrzeuge 2026 noch den TÜV?",
      a: "Ja, aber mit geringerer Toleranz. Euro&nbsp;3- und Euro&nbsp;4-Diesel werden visuell strenger auf DPF geprüft. Euro&nbsp;2 und ältere werden mit spezifischen Grenzwerten behandelt. In den Umweltzonen ist der Zugang eingeschränkt, der TÜV selbst bleibt aber zugänglich, solange das Fahrzeug die Opazitaets- und Geraeuschwerte einhält.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="de"
        title="Diesel-TÜV 2026 vorbereiten: der komplette Leitfaden"
        date="2026-04-15"
        author="AutoDiag EU"
        readingTime={10}
        category="Praktischer Leitfaden"
      >
        <p>
          Der Diesel-TÜV macht Angst. Die Opazitaetsgrenzen sind strenger als
          bei Benzinern, die Abgasnachbehandlungssysteme sind fragil, und eine
          DPF-Nachprüfung kann bis zu 2500&nbsp;EUR kosten. Dennoch lassen
          sich mit guter Vorbereitung und gezielten Kontrollen die meisten
          Ablehnungen vermeiden. Dieser Leitfaden erklärt Ihnen genau, was
          zu tun ist, wann und was eine Reparatur kostet.
        </p>

        <h2>Die 5 Punkte, an denen ein Diesel-TÜV scheitert</h2>
        <p>
          Statistisch betreffen 60&nbsp;% der Diesel-Nachprüfungen einen
          dieser fünf Punkte: zu hohe Opazitaet, herausgeschnittener oder
          fehlender DPF, AdBlue-Ausfall (SCR), Auspuffleckage oder verstopfter
          Differenzdrucksensor. Die ersten vier sind gravierend, der letzte
          ist oft vorab per OBD2-Scan zu erkennen.
        </p>

        <h2>Opazitaetsmessung: den Test verstehen</h2>
        <p>
          Der Prüfer montiert ein Opazimeter am Auspuffausgang und führt
          drei Freibeschleunigungen bei warmem Motor durch. Das Gerät misst
          die Lichtabsorption der Abgase. Grenzen 2026: 1,5&nbsp;m-1 bei
          Euro&nbsp;5 und Euro&nbsp;6 (nach 2011), 2,5&nbsp;m-1 bei älteren
          Dieseln. Ein gesunder DPF liefert typischerweise Werte zwischen 0,2
          und 0,8&nbsp;m-1. Über 1,2 ist bereits eine ernste Warnung.
        </p>

        <h2>Den DPF vor dem TÜV vorbereiten</h2>
        <p>
          Der DPF regeneriert sich passiv (über 60&nbsp;km/h) und aktiv
          (Nacheinspritzung, 600&nbsp;Grad). Fahren Sie hauptsächlich Stadt,
          regeneriert der DPF nicht vollständig und setzt sich zu. Nehmen
          Sie zwei Wochen vor dem TÜV die Autobahn für zwei Fahrten von
          mindestens 30&nbsp;Minuten bei über 2500&nbsp;U/min. Das zwingt
          mehrere Regenerationszyklen und reinigt die Russablagerungen.
          Weitere Tipps im{" "}
          
            allgemeinen TÜV-2026-Leitfaden
          
          .
        </p>

        <h2>AdBlue und SCR: die Falle der Euro&nbsp;6</h2>
        <p>
          Euro&nbsp;6-Diesel nutzen AdBlue zur NOx-Reduktion über einen
          SCR-Katalysator. Wenn das System ausfällt, geht das Steuergerät
          in den Notlauf und sperrt schliesslich den Start. Häufige
          Ursachen: NOx-Sensor nach Lebensdauerende (200 bis 450&nbsp;EUR),
          verschmutzter AdBlue-Injektor (180 bis 350&nbsp;EUR), Kristallisation
          des Tanks im Winter oder erschöpfte AdBlue-Pumpe (350 bis
          600&nbsp;EUR). Ein Code{" "}
          <Link href="/de/codes/p0420">P0420</Link> zusammen mit P229F, P20EE
          oder P2BAD ist typisch. Scannen Sie vor dem TÜV.
        </p>

        <h2>Auspuffleckagen: der Schalldämpfer im Visier</h2>
        <p>
          Eine Leckage vor dem Katalysator oder dem DPF verfälscht die
          Messungen und senkt die Entgiftungseffizienz. Der Prüfer inspiziert
          optisch und testet mit dem Opazimeter. Häufige Lecks: Kruemmer
          (ermüdete Dichtung), Flexrohr nach dem Turbo (Risse) oder
          Schalldämpfer hinten (Korrosion). Eine kleine Schweissreparatur
          kostet 80 bis 150&nbsp;EUR. Ein kompletter Hinterteiltausch 400 bis
          900&nbsp;EUR. Der Klang-Scan erkennt Leckagen an ihrer Signatur
          &mdash; siehe{" "}
          
          die vorbeugende Klangpruefung
          
          .
        </p>

        <h2>Zusätzliche Sichtkontrollen</h2>
        <p>
          Über die reine Mechanik hinaus kontrolliert der Prüfer auch:
          Oelspuren unter dem Motor, Turboschlauch-Zustand, fehlende
          Warnleuchten (Motor, ABS, Airbag, AdBlue), Lichtfunktion,
          Reifenzustand, Spiel in Traggelenken und Silentbloecken. Eine
          visuelle Vorkontrolle mit unserer{" "}
          <Link href="/blog/checkup-visuel-ia-5-points-vehicule-sain">
            5-Punkte-Methode
          </Link>{" "}
          deckt das Wesentliche in weniger als fünf Minuten ab.
        </p>

        <h2>Zwei Wochen vorher: die komplette Checkliste</h2>
        <p>
          Tag T-14: zwei lange Autobahnfahrten zur DPF-Regeneration. Tag T-10:
          kompletter OBD2-Scan, Korrektur etwaiger Codes. Tag T-7: optische
          Prüfung auf Auspuff- und Oellecks. Tag T-5: Reifen, Lichter,
          Scheibenwasser prüfen. Tag T-3: Klang-Scan auf anormale
          Motorgeraeusche. Tag T: Termin bestätigt, Auto warm, AdBlue-Tank
          mindestens halbvoll.
        </p>

        <h2>Umweltzone und TÜV: zwei verschiedene Dinge</h2>
        <p>
          Viele verwechseln: Der TÜV prüft die technische Konformität
          (gemessene Emissionen, vorhandene Systeme), die Umweltzone prüft
          die Umweltplakette (administrative Kategorie nach
          Erstzulassungsdatum). Sie können den TÜV mit einer
          gelb-plakettierten Gebrauchten bestehen, aber nicht unbedingt in
          die Innenstadt fahren. Der TÜV ändert nichts an Ihrer Plakette.
        </p>

        <h2>Wenn die Nachprüfung kommt</h2>
        <p>
          Keine Panik. Die Nachprüfung findet innerhalb von zwei Monaten
          statt und prüft nur die abgelehnten Punkte. Priorität: den
          blockierenden Punkt präzise identifizieren, schnell korrigieren
          und erneut vorfahren. Bei abgelehntem DPF eher Profireinigung als
          Tausch. Bei Auspuffleckage oft eine gezielte Schweissnaht.
          Bei AdBlue-Problem erst scannen, bevor man ausgibt. Siehe auch{" "}
          <Link href="/de/codes/p0300">den Code P0300</Link>, der oft
          Verbrennungsfehler bei Dieseln begleitet.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
