import { ArticleLayout } from "../_shared/ArticleLayout";

export function ArticleDEAutodiagVsWerkstatt() {
  return (
    <ArticleLayout
      locale="de"
      title="AutoDiag EU oder Werkstatt: Wer macht was?"
      date="2026-02-20"
      author="AutoDiag EU"
      readingTime={4}
      category="Ratgeber"
    >
      <p>Die Motorkontrollleuchte geht an. Sofort in die Werkstatt oder den Code selbst auslesen? Beides ist nützlich, aber nicht für dasselbe. Hier steht, was beide können, ohne Versprechen von Wunder-Ersparnissen.</p>
      <h2>Was Sie zu Hause tun können</h2>
      <p>Mit einem ELM327-Bluetooth-Adapter (rund 25 EUR) an der OBD2-Buchse und einer App wie AutoDiag EU können Sie:</p>
      <ul>
        <li><strong>Fehlercodes des Motors auslesen</strong> und verstehen, was sie bedeuten</li>
        <li><strong>Messwerte in Echtzeit verfolgen</strong>: Temperatur, Drehzahl, Lambdasonde, je nachdem, was das Auto liefert</li>
        <li><strong>Sehen, ob das Auto bereit ist</strong> für die Abgasprüfung</li>
        <li><strong>Codes löschen</strong> nach einer Reparatur und zur Kontrolle neu auslesen</li>
      </ul>
      <p>Das reicht, um zu wissen, ob das Problem dringend ist, und um mit einer genauen Information in die Werkstatt zu kommen.</p>
      <h2>Was nur die Werkstatt kann</h2>
      <ul>
        <li><strong>Das defekte Teil finden.</strong> Ein Code beschreibt ein Symptom, kein Teil: Oft muss gemessen, zerlegt oder verglichen werden</li>
        <li><strong>Alle Steuergeräte auslesen</strong> mit dem Werkzeug der Marke (ABS, Airbags, Getriebe), vor allem bei Autos von vor 2008</li>
        <li><strong>Sicher reparieren</strong>: Bremsen, Lenkung, Airbags und Fahrwerk</li>
        <li><strong>Die Garantie erhalten</strong>, vom Hersteller oder auf die Reparatur</li>
      </ul>
      <h2>Was kostet das?</h2>
      <p>Die Preise für eine Diagnose sind frei und sehr unterschiedlich. Fragen Sie vorher danach, und fragen Sie, was enthalten ist: nur das Auslesen der Codes oder die Suche nach dem Fehler. Manche Werkstätten rechnen den Betrag auf die Reparatur an.</p>
      <p>AutoDiag EU befindet sich in einer kostenlosen, geschlossenen Beta. Zum Start sind eine kostenlose Version und eine Premium-Version für 49 EUR pro Jahr geplant.</p>
      <h2>Drei typische Situationen</h2>
      <h3>Die Motorkontrollleuchte leuchtet dauerhaft</h3>
      <p>Lesen Sie den Code aus, notieren Sie ihn und prüfen Sie, ob er nach dem Löschen wiederkommt. Bei P0420 zum Beispiel wird zuerst die hintere Lambdasonde geprüft, bevor man über den Katalysator spricht: Fragen Sie die Werkstatt, welche Messung den Austausch begründet.</p>
      <h3>Die Leuchte blinkt oder das Auto verliert Leistung</h3>
      <p>Hier nicht sparen: Gas wegnehmen und das Auto schnell prüfen lassen. Eine blinkende Leuchte steht für Zündaussetzer, die den Katalysator zerstören können.</p>
      <h3>Der HU-Termin steht an</h3>
      <p>Lesen Sie die Codes drei bis vier Wochen vorher aus. So bleibt Zeit für die Reparatur und für genug Fahrstrecke, damit die Abgas-Selbsttests abgeschlossen werden.</p>
      <h2>Fazit</h2>
      <p>Eine App ersetzt keine Werkstatt. Sie sorgt dafür, dass Sie nicht ahnungslos ankommen, und hilft Ihnen, die richtigen Fragen zu stellen. Erst auslesen, dann reparieren lassen.</p>
    </ArticleLayout>
  );
}
