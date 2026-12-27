/**
 * Pages légales en allemand, espagnol et portugais (le français et l'anglais sont dans les pages elles-mêmes).
 * Traduction de la version française. Mise en forme lue par components/legal/LegalText.tsx :
 * « ## » titre, « ### » sous-titre, « - » puce, « 1. » étape, « [[ » et « ]] » cadre, **gras**.
 */
export type LegalPage = 'mentions-legales' | 'cgv' | 'confidentialite';
export type LegalLocale = 'de' | 'es' | 'pt';
/** Les conditions de vente sont ici dans les 5 langues. */
type Everywhere = Record<LegalLocale | 'fr' | 'en', LegalContent>;
export interface LegalContent { title: string; metaTitle: string; description: string; body: string }

export const LEGAL: Record<Exclude<LegalPage, 'cgv'>, Record<LegalLocale, LegalContent>> & { cgv: Everywhere } = {
  'mentions-legales': {
    de: {
      title: 'Impressum',
      metaTitle: 'Impressum',
      description: 'Impressum von AutoDiag EU, einem Schweizer Projekt mit Sitz in Boncourt, Kanton Jura.',
      body: `
## Herausgeber der Website
[[
**Firmenname:** AutoDiag EU (Unternehmen noch nicht eingetragen)
**Rechtsform:** Noch nicht eingetragen — Gründung einer GmbH nach Schweizer Recht geplant
**Adresse:** Route du Jura 10, 2926 Boncourt, Schweiz
**E-Mail:** info@autodiag-eu.com
**Verantwortlich für den Inhalt:** AutoDiag EU
**UID / CHE-Nummer:** Eintragung ausstehend
**Handelsregister:** Noch nicht eingetragen (Kanton Jura, Schweiz)
]]
## Hosting der Website
[[
**Hosting-Anbieter:** Vercel Inc.
**Adresse:** 440 N Barranca Ave #4133, Covina, CA 91723, USA
**Website:** vercel.com
]]
## Geistiges Eigentum
Der gesamte Inhalt dieser Website (Texte, Bilder, Grafiken, Logo, Symbole, Software) ist ausschließliches Eigentum von AutoDiag EU oder seiner Partner und durch die schweizerischen und internationalen Gesetze zum geistigen Eigentum geschützt.
Jede vollständige oder teilweise Vervielfältigung, Darstellung, Änderung, Veröffentlichung oder Bearbeitung der Inhalte der Website, gleich auf welchem Weg, ist ohne vorherige schriftliche Genehmigung von AutoDiag EU untersagt.
## Haftungsbeschränkung
Die Informationen auf dieser Website dienen nur zur Orientierung. AutoDiag EU kann die Richtigkeit, Vollständigkeit oder Aktualität der veröffentlichten Informationen nicht garantieren. Die Diagnosen der App AutoDiag EU sind Hinweise und ersetzen in keinem Fall den Rat einer qualifizierten Fachwerkstatt.
AutoDiag EU haftet weder für direkte oder indirekte Schäden an den Geräten der Nutzer beim Zugriff auf die Website oder die App noch für Schäden, die aus der Verwendung der bereitgestellten Diagnoseinformationen entstehen.
## Hyperlinks
Die Website kann Links zu anderen Websites enthalten. AutoDiag EU hat keinen Einfluss auf diese Websites und übernimmt keine Verantwortung für deren Inhalte oder deren Umgang mit dem Datenschutz.
## Anwendbares Recht und Gerichtsstand
Dieses Impressum unterliegt schweizerischem Recht. Für alle Streitigkeiten im Zusammenhang mit der Nutzung der Website sind ausschließlich die Gerichte des Kantons Jura, Schweiz, zuständig, sofern keine zwingenden Verbraucherschutzvorschriften etwas anderes bestimmen.
## Kontakt
Bei Fragen zu diesem Impressum schreiben Sie uns an info@autodiag-eu.com.
~~Letzte Aktualisierung: 22. Dezember 2026`,
    },
    es: {
      title: 'Aviso legal',
      metaTitle: 'Aviso legal',
      description: 'Aviso legal de AutoDiag EU, proyecto suizo con sede en Boncourt, cantón del Jura.',
      body: `
## Editor del sitio
[[
**Razón social:** AutoDiag EU (sociedad aún no inscrita)
**Forma jurídica:** Aún no inscrita — está prevista la creación de una sociedad de responsabilidad limitada de derecho suizo
**Dirección:** Route du Jura 10, 2926 Boncourt, Suiza
**Correo electrónico:** info@autodiag-eu.com
**Responsable de la publicación:** AutoDiag EU
**IDE / CHE:** Pendiente de inscripción
**Registro mercantil:** Aún no inscrito (cantón del Jura, Suiza)
]]
## Alojamiento del sitio
[[
**Proveedor:** Vercel Inc.
**Dirección:** 440 N Barranca Ave #4133, Covina, CA 91723, Estados Unidos
**Sitio web:** vercel.com
]]
## Propiedad intelectual
Todo el contenido de este sitio (textos, imágenes, gráficos, logotipo, iconos, programas) es propiedad exclusiva de AutoDiag EU o de sus socios y está protegido por las leyes suizas e internacionales de propiedad intelectual.
Queda prohibida toda reproducción, representación, modificación, publicación o adaptación total o parcial de los elementos del sitio, sea cual sea el medio utilizado, sin la autorización previa y por escrito de AutoDiag EU.
## Limitación de responsabilidad
La información de este sitio se ofrece a título orientativo. AutoDiag EU no puede garantizar la exactitud, la integridad ni la actualidad de la información publicada. Los diagnósticos de la app AutoDiag EU son indicaciones y no sustituyen en ningún caso la opinión de un mecánico profesional cualificado.
AutoDiag EU no será responsable de los daños directos o indirectos causados al equipo del usuario al acceder al sitio o a la app, ni de los daños derivados del uso de la información de diagnóstico facilitada.
## Enlaces
El sitio puede contener enlaces a otros sitios web. AutoDiag EU no tiene ningún control sobre ellos y no se hace responsable de su contenido ni de sus prácticas de protección de datos.
## Ley aplicable y jurisdicción
Este aviso legal se rige por el derecho suizo. Cualquier litigio relativo al uso del sitio se someterá a la competencia exclusiva de los tribunales del cantón del Jura, Suiza, salvo que una norma imperativa aplicable al consumidor disponga lo contrario.
## Contacto
Para cualquier pregunta sobre este aviso legal, escríbenos a info@autodiag-eu.com.
~~Última actualización: 22 de diciembre de 2026`,
    },
    pt: {
      title: 'Aviso legal',
      metaTitle: 'Aviso legal',
      description: 'Aviso legal da AutoDiag EU, projeto suíço com sede em Boncourt, cantão do Jura.',
      body: `
## Editor do site
[[
**Denominação social:** AutoDiag EU (sociedade ainda não registada)
**Forma jurídica:** Ainda não registada — está prevista a criação de uma sociedade por quotas de direito suíço
**Morada:** Route du Jura 10, 2926 Boncourt, Suíça
**E-mail:** info@autodiag-eu.com
**Responsável pela publicação:** AutoDiag EU
**IDE / CHE:** Registo pendente
**Registo comercial:** Ainda não inscrito (cantão do Jura, Suíça)
]]
## Alojamento do site
[[
**Fornecedor:** Vercel Inc.
**Morada:** 440 N Barranca Ave #4133, Covina, CA 91723, Estados Unidos
**Site:** vercel.com
]]
## Propriedade intelectual
Todo o conteúdo deste site (textos, imagens, gráficos, logótipo, ícones, software) é propriedade exclusiva da AutoDiag EU ou dos seus parceiros e está protegido pelas leis suíças e internacionais de propriedade intelectual.
É proibida qualquer reprodução, representação, modificação, publicação ou adaptação, total ou parcial, dos elementos do site, seja qual for o meio utilizado, sem autorização prévia por escrito da AutoDiag EU.
## Limitação de responsabilidade
As informações deste site são fornecidas a título indicativo. A AutoDiag EU não pode garantir a exatidão, a integridade ou a atualidade das informações publicadas. Os diagnósticos da app AutoDiag EU são indicações e não substituem, em caso algum, a opinião de um mecânico profissional qualificado.
A AutoDiag EU não é responsável por danos diretos ou indiretos causados ao equipamento do utilizador ao aceder ao site ou à app, nem por danos resultantes da utilização das informações de diagnóstico fornecidas.
## Ligações
O site pode conter ligações para outros sites. A AutoDiag EU não tem qualquer controlo sobre esses sites e não se responsabiliza pelo seu conteúdo nem pelas suas práticas de proteção de dados.
## Lei aplicável e jurisdição
O presente aviso legal rege-se pelo direito suíço. Qualquer litígio relativo à utilização do site será submetido à competência exclusiva dos tribunais do cantão do Jura, Suíça, salvo disposição legal imperativa em contrário aplicável ao consumidor.
## Contacto
Para qualquer questão sobre este aviso legal, escreva-nos para info@autodiag-eu.com.
~~Última atualização: 22 de dezembro de 2026`,
    },
  },
  cgv: {
    fr: {
      title: "Conditions générales de vente",
      metaTitle: "Conditions générales de vente",
      description: "Conditions de vente d'AutoDiag EU : l'app est en bêta fermée et gratuite. Aucun abonnement n'est en vente. Prix prévu au lancement : 49 € par an.",
      body: `
[[
**AutoDiag EU est en bêta fermée et gratuite.** Aucun abonnement n'est en vente, aucun paiement n'est demandé et aucune carte bancaire n'est enregistrée.
]]
## 1. Qui propose l'application
AutoDiag EU (société pas encore immatriculée), Route du Jura 10, 2926 Boncourt, Suisse. E-mail : info@autodiag-eu.com
## 2. Ce que comprend la bêta
L'application fonctionne sur Android. Elle n'est pas encore sur Google Play : l'accès se fait sur inscription et sur invitation.
- **Disponible :** lecture et effacement des codes défaut, mesures en direct, test rapide, préparation au contrôle technique, enregistrement volontaire de sons de moteur
- **Pas encore disponible :** analyse automatique des sons, analyse de photos, assistant mécanicien
Pendant la bêta, des fonctions peuvent changer, être mises en pause ou contenir des erreurs.
## 3. Prix prévu au lancement
[[
**Une version gratuite, et une version Premium à 49 € par an (49 CHF en Suisse, 42 £ au Royaume-Uni).**
Ce prix est donné à titre indicatif et peut changer avant le lancement. Un essai gratuit de 7 jours est prévu.
]]
## 4. Avant toute vente
Les conditions complètes seront publiées sur cette page avant l'ouverture des abonnements : prix définitif, paiement, renouvellement, annulation, remboursement et droit de rétractation de 14 jours pour les consommateurs de l'Union européenne et du Royaume-Uni.
Un compte ouvert pendant la bêta ne deviendra jamais payant sans votre accord.
## 5. Âge minimum
L'application est réservée aux personnes de **18 ans et plus**.
## 6. Limites du diagnostic
Les informations de l'application sont indicatives. Elles ne remplacent pas l'avis d'un mécanicien professionnel. AutoDiag EU ne peut être tenu responsable des décisions prises sur la seule base de ces informations, dans les limites permises par la loi.
## 7. Droit applicable
Ces conditions sont soumises au droit suisse. Les tribunaux du canton du Jura, en Suisse, sont compétents, sous réserve des règles de protection du consommateur de votre pays de résidence.
## Contact
Une question ? Écrivez-nous à info@autodiag-eu.com.
~~Dernière mise à jour : 27 décembre 2026`,
    },
    en: {
      title: "Terms and Conditions",
      metaTitle: "Terms and Conditions",
      description: "AutoDiag EU terms of sale: the app is in a free, closed beta. No subscription is on sale. Planned launch price: £42 per year.",
      body: `
[[
**AutoDiag EU is in a free, closed beta.** No subscription is on sale, no payment is requested and no bank card is stored.
]]
## 1. Who provides the app
AutoDiag EU (company not yet registered), Route du Jura 10, 2926 Boncourt, Switzerland. Email: info@autodiag-eu.com
## 2. What the beta includes
The app runs on Android. It is not on Google Play yet: access is by registration and invitation.
- **Available:** reading and clearing fault codes, live readings, quick test, MOT preparation, voluntary recording of engine sounds
- **Not available yet:** automatic sound analysis, photo analysis, mechanic assistant
During the beta, features may change, be paused or contain errors.
## 3. Planned launch price
[[
**A free version, and a Premium version at £42 per year (€49 in the European Union, CHF 49 in Switzerland).**
This price is indicative and may change before launch. A 7-day free trial is planned.
]]
## 4. Before any sale
The full terms will be published on this page before subscriptions open: final price, payment, renewal, cancellation, refunds and the 14-day right to cancel for consumers in the United Kingdom and the European Union.
An account opened during the beta will never become a paid account without your consent.
## 5. Minimum age
The app is reserved for people aged **18 and over**.
## 6. Limits of the diagnosis
The information in the app is for guidance only. It does not replace the advice of a professional mechanic. AutoDiag EU cannot be held liable for decisions based solely on this information, to the extent permitted by law.
## 7. Applicable law
These terms are governed by Swiss law. The courts of the canton of Jura, Switzerland, have jurisdiction, subject to the consumer protection rules of your country of residence. Nothing in these terms affects your statutory rights.
## Contact
Any questions? Write to us at info@autodiag-eu.com.
~~Last updated: 27 December 2026`,
    },
    de: {
      title: "Allgemeine Geschäftsbedingungen",
      metaTitle: "Allgemeine Geschäftsbedingungen",
      description: "Verkaufsbedingungen von AutoDiag EU: Die App ist in einer kostenlosen, geschlossenen Beta. Es wird kein Abo verkauft. Geplanter Preis zum Start: 49 € pro Jahr.",
      body: `
[[
**AutoDiag EU befindet sich in einer kostenlosen, geschlossenen Beta.** Es wird kein Abo verkauft, keine Zahlung verlangt und keine Bankkarte gespeichert.
]]
## 1. Wer die App anbietet
AutoDiag EU (Unternehmen noch nicht eingetragen), Route du Jura 10, 2926 Boncourt, Schweiz. E-Mail: info@autodiag-eu.com
## 2. Was die Beta umfasst
Die App läuft auf Android. Sie ist noch nicht bei Google Play: Der Zugang erfolgt nach Anmeldung und auf Einladung.
- **Verfügbar:** Auslesen und Löschen der Fehlercodes, Messwerte in Echtzeit, Schnelltest, Vorbereitung auf die Hauptuntersuchung, freiwillige Aufnahme von Motorgeräuschen
- **Noch nicht verfügbar:** automatische Klanganalyse, Fotoanalyse, Mechaniker-Assistent
Während der Beta können sich Funktionen ändern, pausieren oder Fehler enthalten.
## 3. Geplanter Preis zum Start
[[
**Eine kostenlose Version und eine Premium-Version für 49 € pro Jahr (49 CHF in der Schweiz, 42 £ im Vereinigten Königreich).**
Dieser Preis ist unverbindlich und kann sich bis zum Start ändern. Eine kostenlose Testphase von 7 Tagen ist geplant.
]]
## 4. Vor jedem Verkauf
Die vollständigen Bedingungen werden auf dieser Seite veröffentlicht, bevor Abos angeboten werden: endgültiger Preis, Zahlung, Verlängerung, Kündigung, Erstattung und das 14-tägige Widerrufsrecht für Verbraucher in der Europäischen Union und im Vereinigten Königreich.
Ein während der Beta eröffnetes Konto wird nie ohne Ihre Zustimmung kostenpflichtig.
## 5. Mindestalter
Die App ist Personen ab **18 Jahren** vorbehalten.
## 6. Grenzen der Diagnose
Die Informationen der App dienen zur Orientierung. Sie ersetzen nicht den Rat einer Fachwerkstatt. AutoDiag EU haftet im gesetzlich zulässigen Rahmen nicht für Entscheidungen, die allein auf diesen Informationen beruhen.
## 7. Anwendbares Recht
Diese Bedingungen unterliegen schweizerischem Recht. Zuständig sind die Gerichte des Kantons Jura, Schweiz, vorbehaltlich der Verbraucherschutzvorschriften Ihres Wohnsitzlandes.
## Kontakt
Haben Sie Fragen? Schreiben Sie uns an info@autodiag-eu.com.
~~Letzte Aktualisierung: 27. Dezember 2026`,
    },
    es: {
      title: "Condiciones generales de venta",
      metaTitle: "Condiciones generales de venta",
      description: "Condiciones de venta de AutoDiag EU: la app está en beta cerrada y gratuita. No hay ninguna suscripción a la venta. Precio previsto en el lanzamiento: 49 € al año.",
      body: `
[[
**AutoDiag EU está en beta cerrada y gratuita.** No hay ninguna suscripción a la venta, no se pide ningún pago y no se guarda ninguna tarjeta bancaria.
]]
## 1. Quién ofrece la app
AutoDiag EU (sociedad aún no inscrita), Route du Jura 10, 2926 Boncourt, Suiza. Correo electrónico: info@autodiag-eu.com
## 2. Qué incluye la beta
La app funciona en Android. Todavía no está en Google Play: el acceso es por inscripción y por invitación.
- **Disponible:** lectura y borrado de los códigos de avería, mediciones en directo, prueba rápida, preparación de la ITV, grabación voluntaria de sonidos del motor
- **Aún no disponible:** análisis automático de sonidos, análisis de fotos, asistente mecánico
Durante la beta, algunas funciones pueden cambiar, quedar en pausa o contener errores.
## 3. Precio previsto en el lanzamiento
[[
**Una versión gratuita y una versión Premium de 49 € al año (49 CHF en Suiza, 42 £ en el Reino Unido).**
Este precio es orientativo y puede cambiar antes del lanzamiento. Está prevista una prueba gratuita de 7 días.
]]
## 4. Antes de cualquier venta
Las condiciones completas se publicarán en esta página antes de abrir las suscripciones: precio definitivo, pago, renovación, cancelación, reembolso y derecho de desistimiento de 14 días para los consumidores de la Unión Europea y del Reino Unido.
Una cuenta abierta durante la beta nunca pasará a ser de pago sin tu consentimiento.
## 5. Edad mínima
La app está reservada a personas de **18 años o más**.
## 6. Límites del diagnóstico
La información de la app es orientativa. No sustituye la opinión de un mecánico profesional. AutoDiag EU no será responsable de las decisiones tomadas únicamente a partir de esta información, dentro de los límites que permite la ley.
## 7. Ley aplicable
Estas condiciones se rigen por el derecho suizo. Son competentes los tribunales del cantón del Jura, Suiza, sin perjuicio de las normas de protección del consumidor de tu país de residencia.
## Contacto
¿Tienes alguna pregunta? Escríbenos a info@autodiag-eu.com.
~~Última actualización: 27 de diciembre de 2026`,
    },
    pt: {
      title: "Condições gerais de venda",
      metaTitle: "Condições gerais de venda",
      description: "Condições de venda da AutoDiag EU: a app está em beta fechada e gratuita. Não há nenhuma subscrição à venda. Preço previsto no lançamento: 49 € por ano.",
      body: `
[[
**A AutoDiag EU está em beta fechada e gratuita.** Não há nenhuma subscrição à venda, não é pedido qualquer pagamento e não é guardado nenhum cartão bancário.
]]
## 1. Quem disponibiliza a app
AutoDiag EU (sociedade ainda não registada), Route du Jura 10, 2926 Boncourt, Suíça. E-mail: info@autodiag-eu.com
## 2. O que inclui a beta
A app funciona em Android. Ainda não está no Google Play: o acesso faz-se por inscrição e por convite.
- **Disponível:** leitura e apagamento dos códigos de erro, medições em direto, teste rápido, preparação da inspeção, gravação voluntária de sons do motor
- **Ainda não disponível:** análise automática dos sons, análise de fotos, assistente mecânico
Durante a beta, algumas funções podem mudar, ficar em pausa ou conter erros.
## 3. Preço previsto no lançamento
[[
**Uma versão gratuita e uma versão Premium a 49 € por ano (49 CHF na Suíça, 42 £ no Reino Unido).**
Este preço é indicativo e pode mudar antes do lançamento. Está previsto um teste gratuito de 7 dias.
]]
## 4. Antes de qualquer venda
As condições completas serão publicadas nesta página antes da abertura das subscrições: preço definitivo, pagamento, renovação, cancelamento, reembolso e direito de livre resolução de 14 dias para os consumidores da União Europeia e do Reino Unido.
Uma conta aberta durante a beta nunca passará a ser paga sem o seu acordo.
## 5. Idade mínima
A app é reservada a pessoas com **18 anos ou mais**.
## 6. Limites do diagnóstico
As informações da app são indicativas. Não substituem a opinião de um mecânico profissional. A AutoDiag EU não pode ser responsabilizada por decisões tomadas apenas com base nestas informações, nos limites permitidos pela lei.
## 7. Lei aplicável
Estas condições regem-se pelo direito suíço. São competentes os tribunais do cantão do Jura, Suíça, sem prejuízo das regras de proteção do consumidor do seu país de residência.
## Contacto
Tem alguma pergunta? Escreva-nos para info@autodiag-eu.com.
~~Última atualização: 27 de dezembro de 2026`,
    },
  },
  confidentialite: {
    de: {
      title: 'Datenschutzerklärung',
      metaTitle: 'Datenschutzerklärung — DSGVO und revDSG',
      description: 'Datenschutzerklärung von AutoDiag EU: konform mit der DSGVO (EU) und dem Schweizer Datenschutzgesetz. Volle Transparenz über Ihre Daten.',
      body: `
[[
AutoDiag EU beachtet das **Schweizer Bundesgesetz über den Datenschutz (revDSG)**, in Kraft seit dem 1. September 2023, sowie die **Datenschutz-Grundverordnung (DSGVO)** der Europäischen Union. Diese doppelte Konformität sorgt für ein hohes Schutzniveau Ihrer personenbezogenen Daten, ob Sie in der Schweiz oder in der EU leben.
]]
## 1. Verantwortlicher
AutoDiag EU (Unternehmen noch nicht eingetragen)
Route du Jura 10, 2926 Boncourt, Schweiz
E-Mail: info@autodiag-eu.com
## 2. Erhobene Daten und Zwecke
Wir erheben nur die Daten, die für den Betrieb unserer Dienste nötig sind. Im Einzelnen:
[[
### Anmeldeformular für Betatester
**Daten:** Name, E-Mail-Adresse, Fahrzeug (optional), Land
**Rechtsgrundlage:** ausdrückliche Einwilligung (Art. 6 Abs. 1 lit. a DSGVO / Art. 31 revDSG)
**Zweck:** Versand des Zugangslinks zur Betaversion der App und Mitteilungen zum Start
]]
[[
### Vercel Web Analytics
**Daten:** zusammengefasste Seitenaufrufe (Seite, Herkunftsseite, Land, Browser und Gerätetyp). Es wird kein Cookie gesetzt und kein Besucher über mehrere Websites hinweg verfolgt.
**Rechtsgrundlage:** berechtigtes Interesse an der Messung der Besucherzahlen (Art. 6 Abs. 1 lit. f DSGVO / Art. 31 revDSG)
**Zweck:** Besuche zählen, um die Seiten zu verbessern. Kostenloser Dienst unseres Hosting-Anbieters Vercel.
]]
[[
### Diagnosen über die App
**Daten:** Konto (E-Mail-Adresse), Fahrzeug samt Fahrgestellnummer, Fehlercodes und Ergebnisse, Tonaufnahmen des Motors (nur wenn Sie zustimmen), Standort für Wetter, Kraftstoffpreise und Werkstätten in der Nähe (nur mit Ihrer Erlaubnis, nicht auf unserem Server gespeichert)
**Rechtsgrundlage:** Vertragserfüllung (Art. 6 Abs. 1 lit. b DSGVO)
**Zweck:** Bereitstellung des Diagnosedienstes
]]
## 3. Speicherdauer
- **E-Mail-Adressen und Betadaten:** bis zu Ihrer Abmeldung oder Ihrem Löschantrag
- **Diagnosen der App:** solange Ihr Konto besteht. Sie können die Löschung Ihres Kontos in der App oder per E-Mail verlangen; sie erfolgt innerhalb von 30 Tagen
- **Tonaufnahmen des Motors:** bis Sie sie in der App löschen, höchstens solange Ihr Konto besteht
## 4. Weitergabe der Daten
Wir verkaufen Ihre Daten nie. Nur folgende Auftragsverarbeiter haben Zugriff auf bestimmte Daten:
- **Supabase (Server in Frankfurt, US-Unternehmen):** Datenbank, Konten, Tonaufnahmen und Server der App
- **Vercel (USA):** Hosting der Website
- **Infomaniak (Schweiz):** Hosting des Domainnamens und der E-Mail
- **Dienste der App:** auto.dev und NHTSA (USA) erhalten die Fahrgestellnummer, um sie zu entschlüsseln; OpenWeather (Vereinigtes Königreich), data.economie.gouv.fr (Frankreich) und OpenStreetMap (Deutschland) erhalten den Standort. Ihr Name und Ihre E-Mail-Adresse werden nie an sie gesendet
Übermittlungen in Drittländer (USA) erfolgen auf Grundlage der Standardvertragsklauseln der Europäischen Kommission und des EU-US Data Privacy Framework.
## 5. Ihre Rechte
Nach der DSGVO und dem revDSG haben Sie folgende Rechte:
- **Auskunftsrecht:** erfahren, welche Daten wir über Sie haben
- **Recht auf Berichtigung:** unrichtige Daten korrigieren lassen
- **Recht auf Löschung:** die Löschung Ihrer Daten verlangen
- **Recht auf Datenübertragbarkeit:** Ihre Daten in einem strukturierten, maschinenlesbaren Format erhalten
- **Widerspruchsrecht:** der Verarbeitung Ihrer Daten zu Werbezwecken widersprechen
- **Recht auf Widerruf der Einwilligung:** jederzeit, ohne dass die Rechtmäßigkeit der bis dahin erfolgten Verarbeitung berührt wird
Um Ihre Rechte auszuüben, schreiben Sie eine E-Mail mit Ihrem Anliegen an info@autodiag-eu.com. Wir antworten innerhalb von 30 Tagen.
## 6. Cookies
Diese Website setzt keine Cookies zur Reichweitenmessung, für Werbung oder zur Nachverfolgung. Die Besuche werden von Vercel Web Analytics ohne Cookies gezählt (siehe oben).
Auf dieser Website werden keine Werbe- oder Targeting-Cookies verwendet. Für unbedingt erforderliche Cookies (Spracheinstellung, Sitzung) ist keine Einwilligung nötig.
## 7. Datensicherheit
Wir schützen Ihre Daten durch geeignete technische und organisatorische Maßnahmen: Verschlüsselung bei der Übertragung (TLS 1.3), Verschlüsselung im Ruhezustand (AES-256), Zwei-Faktor-Authentifizierung für Administratorzugänge und Protokollierung der Zugriffe.
## 8. Aufsichtsbehörden
Wenn Sie der Ansicht sind, dass die Verarbeitung Ihrer personenbezogenen Daten Ihre Rechte verletzt, können Sie sich beschweren bei:
- **Schweiz:** Eidgenössischer Datenschutz- und Öffentlichkeitsbeauftragter (EDÖB)
- **Deutschland:** die Datenschutzaufsichtsbehörde Ihres Bundeslandes
- **Österreich:** Datenschutzbehörde (DSB)
- **Übrige EU:** die Datenschutzbehörde Ihres Wohnsitzlandes
## 9. Änderungen
Wir behalten uns das Recht vor, diese Datenschutzerklärung jederzeit zu ändern. Jede Änderung wird auf dieser Seite mit dem Datum der Aktualisierung veröffentlicht. Bei wesentlichen Änderungen informieren wir Sie per E-Mail oder durch einen Hinweis auf der Website.
## Kontakt
Bei Fragen zum Schutz Ihrer Daten schreiben Sie uns an info@autodiag-eu.com.
~~Letzte Aktualisierung: 27. Dezember 2026`,
    },
    es: {
      title: 'Política de privacidad',
      metaTitle: 'Política de privacidad — RGPD y LPD suiza',
      description: 'Política de privacidad de AutoDiag EU: conforme con el RGPD (UE) y la ley suiza de protección de datos. Transparencia total sobre tus datos.',
      body: `
[[
AutoDiag EU respeta la **Ley Federal suiza de Protección de Datos (nLPD)**, en vigor desde el 1 de septiembre de 2023, y el **Reglamento General de Protección de Datos (RGPD)** de la Unión Europea. Esta doble conformidad garantiza un alto nivel de protección de tus datos personales, tanto si estás en Suiza como en la UE.
]]
## 1. Responsable del tratamiento
AutoDiag EU (sociedad aún no inscrita)
Route du Jura 10, 2926 Boncourt, Suiza
Correo electrónico: info@autodiag-eu.com
## 2. Datos recogidos y finalidades
Solo recogemos los datos necesarios para que funcionen nuestros servicios. Este es el detalle:
[[
### Formulario de inscripción a la beta
**Datos:** nombre, correo electrónico, vehículo (opcional), país
**Base legal:** consentimiento explícito (artículo 6.1.a del RGPD / artículo 31 de la nLPD)
**Finalidad:** envío del enlace de acceso a la versión beta de la app y comunicaciones sobre el lanzamiento
]]
[[
### Vercel Web Analytics
**Datos:** páginas vistas agregadas (página, sitio de origen, país, navegador y tipo de dispositivo). No se instala ninguna cookie y no se sigue a ningún visitante de un sitio a otro.
**Base legal:** interés legítimo en medir la audiencia del sitio (artículo 6.1.f del RGPD / artículo 31 de la nLPD)
**Finalidad:** contar las visitas para mejorar las páginas. Servicio gratuito de nuestro proveedor de alojamiento, Vercel.
]]
[[
### Diagnósticos con la app
**Datos:** cuenta (correo electrónico), vehículo y su número de bastidor, códigos de avería y resultados, grabaciones de sonido del motor (solo si das tu consentimiento), ubicación para la meteorología, los precios de los carburantes y los talleres cercanos (solo con tu autorización, no se conserva en nuestro servidor)
**Base legal:** ejecución del contrato (artículo 6.1.b del RGPD)
**Finalidad:** prestación del servicio de diagnóstico
]]
## 3. Plazos de conservación
- **Correos y datos de la beta:** hasta que te des de baja o pidas su supresión
- **Diagnósticos de la app:** mientras exista tu cuenta. Puedes pedir la supresión de tu cuenta en la app o por correo; se realiza en un plazo de 30 días
- **Grabaciones de sonido del motor:** hasta que las elimines en la app, como máximo mientras exista tu cuenta
## 4. Cesión de datos
Nunca vendemos tus datos. Los únicos encargados del tratamiento con acceso a ciertos datos son:
- **Supabase (servidores en Fráncfort, empresa estadounidense):** base de datos, cuentas, grabaciones de sonido y servidor de la app
- **Vercel (EE. UU.):** alojamiento del sitio web
- **Infomaniak (Suiza):** alojamiento del nombre de dominio y del correo
- **Servicios de la app:** auto.dev y NHTSA (EE. UU.) reciben el número de bastidor para descodificarlo; OpenWeather (Reino Unido), data.economie.gouv.fr (Francia) y OpenStreetMap (Alemania) reciben la ubicación. Nunca se les envía tu nombre ni tu correo
Las transferencias a terceros países (EE. UU.) se rigen por las cláusulas contractuales tipo de la Comisión Europea y por el Marco de Privacidad de Datos UE-EE. UU.
## 5. Tus derechos
De acuerdo con el RGPD y la nLPD, tienes los siguientes derechos:
- **Derecho de acceso:** saber qué datos tenemos sobre ti
- **Derecho de rectificación:** corregir datos inexactos
- **Derecho de supresión:** pedir que se borren tus datos
- **Derecho a la portabilidad:** recibir tus datos en un formato estructurado y legible por máquina
- **Derecho de oposición:** oponerte al tratamiento de tus datos con fines de marketing
- **Derecho a retirar tu consentimiento:** en cualquier momento, sin que afecte a la licitud del tratamiento anterior
Para ejercer tus derechos, envía un correo a info@autodiag-eu.com indicando tu solicitud. Respondemos en un plazo de 30 días.
## 6. Cookies
Este sitio no instala ninguna cookie de medición de audiencia, publicidad o seguimiento. Las visitas las cuenta Vercel Web Analytics, sin cookies (véase más arriba).
En este sitio no se usan cookies publicitarias ni de segmentación. Las cookies estrictamente necesarias (preferencia de idioma, sesión) no requieren consentimiento.
## 7. Seguridad de los datos
Aplicamos medidas técnicas y organizativas adecuadas para proteger tus datos: cifrado en tránsito (TLS 1.3), cifrado en reposo (AES-256), autenticación de dos factores para los accesos de administración y registro de los accesos.
## 8. Autoridades de control
Si crees que el tratamiento de tus datos personales vulnera tus derechos, puedes presentar una reclamación ante:
- **España:** Agencia Española de Protección de Datos (AEPD)
- **Suiza:** Comisionado Federal de Protección de Datos y Transparencia (PFPDT)
- **Resto de la UE:** la autoridad de protección de datos de tu país de residencia
## 9. Cambios
Nos reservamos el derecho de modificar esta política de privacidad en cualquier momento. Todo cambio se publicará en esta página con la fecha de actualización. Si el cambio es sustancial, te avisaremos por correo o con un aviso en el sitio.
## Contacto
Para cualquier pregunta sobre la protección de tus datos, escríbenos a info@autodiag-eu.com.
~~Última actualización: 27 de diciembre de 2026`,
    },
    pt: {
      title: 'Política de privacidade',
      metaTitle: 'Política de privacidade — RGPD e LPD suíça',
      description: 'Política de privacidade da AutoDiag EU: em conformidade com o RGPD (UE) e a lei suíça de proteção de dados. Transparência total sobre os seus dados.',
      body: `
[[
A AutoDiag EU respeita a **Lei Federal suíça sobre a Proteção de Dados (nLPD)**, em vigor desde 1 de setembro de 2023, e o **Regulamento Geral sobre a Proteção de Dados (RGPD)** da União Europeia. Esta dupla conformidade garante um elevado nível de proteção dos seus dados pessoais, quer esteja na Suíça ou na UE.
]]
## 1. Responsável pelo tratamento
AutoDiag EU (sociedade ainda não registada)
Route du Jura 10, 2926 Boncourt, Suíça
E-mail: info@autodiag-eu.com
## 2. Dados recolhidos e finalidades
Recolhemos apenas os dados necessários ao funcionamento dos nossos serviços. Eis o detalhe:
[[
### Formulário de inscrição na beta
**Dados:** nome, e-mail, veículo (opcional), país
**Base legal:** consentimento explícito (artigo 6.1.a do RGPD / artigo 31 da nLPD)
**Finalidade:** envio da ligação de acesso à versão beta da app e comunicações sobre o lançamento
]]
[[
### Vercel Web Analytics
**Dados:** páginas vistas agregadas (página, site de origem, país, navegador e tipo de dispositivo). Não é colocado qualquer cookie e nenhum visitante é seguido de um site para outro.
**Base legal:** interesse legítimo em medir a audiência do site (artigo 6.1.f do RGPD / artigo 31 da nLPD)
**Finalidade:** contar as visitas para melhorar as páginas. Serviço gratuito do nosso fornecedor de alojamento, Vercel.
]]
[[
### Diagnósticos através da app
**Dados:** conta (e-mail), veículo e respetivo número de chassis, códigos de erro e resultados, gravações do som do motor (apenas se der o seu consentimento), localização para a meteorologia, os preços dos combustíveis e as oficinas próximas (apenas com a sua autorização, não é conservada no nosso servidor)
**Base legal:** execução do contrato (artigo 6.1.b do RGPD)
**Finalidade:** prestação do serviço de diagnóstico
]]
## 3. Prazos de conservação
- **E-mails e dados da beta:** até cancelar a inscrição ou pedir a eliminação
- **Diagnósticos da app:** enquanto a sua conta existir. Pode pedir a eliminação da conta na app ou por e-mail; é feita no prazo de 30 dias
- **Gravações do som do motor:** até as eliminar na app, no máximo enquanto a sua conta existir
## 4. Partilha de dados
Nunca vendemos os seus dados. Os únicos subcontratantes com acesso a certos dados são:
- **Supabase (servidores em Frankfurt, empresa americana):** base de dados, contas, gravações de som e servidor da app
- **Vercel (EUA):** alojamento do site
- **Infomaniak (Suíça):** alojamento do nome de domínio e do correio eletrónico
- **Serviços da app:** a auto.dev e a NHTSA (EUA) recebem o número de chassis para o descodificar; a OpenWeather (Reino Unido), o data.economie.gouv.fr (França) e o OpenStreetMap (Alemanha) recebem a localização. O seu nome e o seu e-mail nunca lhes são enviados
As transferências para países terceiros (EUA) são enquadradas pelas cláusulas contratuais-tipo da Comissão Europeia e pelo Quadro de Privacidade de Dados UE-EUA.
## 5. Os seus direitos
Nos termos do RGPD e da nLPD, tem os seguintes direitos:
- **Direito de acesso:** saber que dados temos sobre si
- **Direito de retificação:** corrigir dados inexatos
- **Direito ao apagamento:** pedir a eliminação dos seus dados
- **Direito à portabilidade:** receber os seus dados num formato estruturado e legível por máquina
- **Direito de oposição:** opor-se ao tratamento dos seus dados para fins de marketing
- **Direito de retirar o consentimento:** a qualquer momento, sem afetar a licitude do tratamento anterior
Para exercer os seus direitos, envie um e-mail para info@autodiag-eu.com com o seu pedido. Respondemos no prazo de 30 dias.
## 6. Cookies
Este site não coloca cookies de medição de audiência, de publicidade ou de rastreio. As visitas são contadas pelo Vercel Web Analytics, sem cookies (ver acima).
Neste site não são utilizados cookies publicitários ou de segmentação. Os cookies estritamente necessários (preferência de idioma, sessão) não exigem consentimento.
## 7. Segurança dos dados
Aplicamos medidas técnicas e organizativas adequadas para proteger os seus dados: cifragem em trânsito (TLS 1.3), cifragem em repouso (AES-256), autenticação de dois fatores para os acessos de administração e registo dos acessos.
## 8. Autoridades de controlo
Se considerar que o tratamento dos seus dados pessoais viola os seus direitos, pode apresentar uma reclamação junto de:
- **Portugal:** Comissão Nacional de Proteção de Dados (CNPD)
- **Suíça:** Encarregado Federal da Proteção de Dados e da Transparência (PFPDT)
- **Restante UE:** a autoridade de proteção de dados do seu país de residência
## 9. Alterações
Reservamo-nos o direito de alterar esta política de privacidade a qualquer momento. Qualquer alteração será publicada nesta página com a data de atualização. Em caso de alteração substancial, informá-lo-emos por e-mail ou por um aviso no site.
## Contacto
Para qualquer questão sobre a proteção dos seus dados, escreva-nos para info@autodiag-eu.com.
~~Última atualização: 27 de dezembro de 2026`,
    },
  },
};

export const legalContent = (page: LegalPage, locale: string): LegalContent | null =>
  (LEGAL[page] as Record<string, LegalContent>)[locale] ?? null;
