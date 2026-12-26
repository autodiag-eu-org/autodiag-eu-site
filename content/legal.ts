/**
 * Pages légales en allemand, espagnol et portugais (le français et l'anglais sont dans les pages elles-mêmes).
 * Traduction de la version française. Mise en forme lue par components/legal/LegalText.tsx :
 * « ## » titre, « ### » sous-titre, « - » puce, « 1. » étape, « [[ » et « ]] » cadre, **gras**.
 */
export type LegalPage = 'mentions-legales' | 'cgv' | 'confidentialite';
export type LegalLocale = 'de' | 'es' | 'pt';
export interface LegalContent { title: string; metaTitle: string; description: string; body: string }

export const LEGAL: Record<LegalPage, Record<LegalLocale, LegalContent>> = {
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
    de: {
      title: 'Allgemeine Geschäftsbedingungen',
      metaTitle: 'Allgemeine Geschäftsbedingungen',
      description: 'AGB von AutoDiag EU: Premium-Abo für 49 CHF pro Jahr, 7 Tage kostenlos testen, Abrechnung über Google Play.',
      body: `
## 1. Präambel
Diese Allgemeinen Geschäftsbedingungen (nachfolgend „AGB“) regeln das Vertragsverhältnis zwischen AutoDiag EU (Unternehmen noch nicht eingetragen), Route du Jura 10, 2926 Boncourt, Schweiz (nachfolgend „der Anbieter“), und jeder natürlichen oder juristischen Person, die das Premium-Angebot der App AutoDiag EU abonnieren möchte (nachfolgend „der Nutzer“).
Mit dem Abschluss des Premium-Abos erklärt der Nutzer, diese AGB gelesen zu haben und sie ohne Vorbehalt zu akzeptieren.
## 2. Beschreibung des Produkts
AutoDiag EU ist eine mobile App zur Fahrzeugdiagnose für Android (Google Play Store). Die App bietet:
- **Kostenlose Version:** unbegrenztes Auslesen der Fehlercodes, 4 PIDs in Echtzeit, 1 Motor-Klangscan und 1 Innenraum-Klangscan pro Woche, 3 KI-Fragen pro Tag, Verlauf der letzten 7 Tage
- **Premium-Version:** alle Funktionen ohne Einschränkung — Klangscans, PIDs, Löschen der Fehlercodes, Kostenvoranschlag, Vorbereitung auf die Hauptuntersuchung für 5 Länder, PDF-Export, unbegrenzter KI-Mechaniker, unbegrenzter Verlauf
## 3. Preise
[[
**Premium: 49 CHF / Jahr**
Preis inklusive aller Steuern. Die Schweizer Mehrwertsteuer von 8,1 % ist im angezeigten Preis enthalten. Der Preis kann je nach Wohnsitzland aufgrund der Preispolitik von Google Play leicht abweichen.
]]
## 4. Kostenlose Testphase
Der Nutzer kann die Premium-Version 7 Tage lang kostenlos testen. In dieser Zeit sind alle Premium-Funktionen ohne Einschränkung verfügbar. Für den Start der Testphase ist keine Kreditkarte erforderlich.
Am Ende der Testphase wird der Nutzer eingeladen, ein Premium-Abo abzuschließen. Ohne Abo kehrt der Zugang automatisch zur kostenlosen Version zurück, ohne Verlust der bereits durchgeführten Diagnosen (im Rahmen der Aufbewahrungsdauer des kostenlosen Plans).
## 5. Abrechnung und Zahlung
Die Abrechnung erfolgt ausschließlich über **Google Play Billing**. Der Anbieter hat keinen Zugriff auf Ihre Zahlungsdaten (Kreditkarte, Google-Pay-Konto). Die Zahlung wird über das Google-Play-Konto des Nutzers abgebucht.
## 6. Automatische Verlängerung
Das Premium-Abo verlängert sich automatisch zu jedem Jahrestermin. Der Nutzer wird vor jeder Verlängerung von Google Play benachrichtigt. Abgebucht wird der zum Zeitpunkt der Verlängerung geltende Preis.
## 7. Kündigung des Abos
Der Nutzer kann sein Abo jederzeit direkt im **Google Play Store** kündigen:
1. Öffnen Sie den Google Play Store auf Ihrem Android-Gerät
1. Tippen Sie oben rechts auf Ihr Profilbild und dann auf „Zahlungen und Abos“
1. Wählen Sie „Abos“
1. Wählen Sie AutoDiag EU
1. Tippen Sie auf „Abo kündigen“
Die Kündigung wird zum Ende des laufenden Abrechnungszeitraums wirksam. Bis zu diesem Datum behält der Nutzer den Premium-Zugang.
## 8. Erstattungen
Für Erstattungen gilt Folgendes:
- **Innerhalb von 48 Stunden nach dem Kauf:** automatische Erstattung über Google Play, ohne Angabe von Gründen
- **Nach 48 Stunden:** Erstattung auf begründete Anfrage bei unserem Kundendienst unter info@autodiag-eu.com. Jede Anfrage wird einzeln geprüft.
## 9. Widerrufsrecht (EU)
Gemäß der europäischen Richtlinie 2011/83/EU über die Rechte der Verbraucher haben Nutzer mit Wohnsitz in der Europäischen Union ein Widerrufsrecht von **14 Tagen** ab dem Datum des Abschlusses des Abos.
Um dieses Recht auszuüben, senden Sie eine E-Mail an info@autodiag-eu.com. Teilen Sie uns darin klar mit, dass Sie widerrufen möchten, und geben Sie Ihre Google-Play-Kennung oder die mit Ihrem Konto verknüpfte E-Mail-Adresse an. Die Erstattung erfolgt innerhalb von 14 Tagen nach Eingang Ihrer Anfrage.
## 10. Mindestalter
Die Nutzung der App AutoDiag EU und der Abschluss des Premium-Abos sind Personen ab **18 Jahren** vorbehalten. Mit dem Abschluss erklärt der Nutzer, dieses Mindestalter erreicht zu haben.
## 11. Haftungsbeschränkung
Die App AutoDiag EU liefert Diagnoseinformationen zur Orientierung. Diese Informationen ersetzen in keinem Fall den Rat einer qualifizierten Fachwerkstatt. Der Anbieter haftet weder für Entscheidungen, die der Nutzer auf Grundlage der Diagnosen der App trifft, noch für daraus entstehende direkte oder indirekte Schäden.
## 12. Änderung der AGB
Der Anbieter behält sich das Recht vor, diese AGB jederzeit zu ändern. Änderungen treten mit ihrer Veröffentlichung auf der Website in Kraft. Über wesentliche Änderungen wird der Nutzer mindestens 30 Tage vor Inkrafttreten der neuen Bedingungen per E-Mail oder durch eine Mitteilung in der App informiert.
## 13. Anwendbares Recht und Gerichtsstand
Diese AGB unterliegen schweizerischem Recht. Für alle Streitigkeiten über die Auslegung oder Erfüllung dieser AGB sind ausschließlich die **Gerichte des Kantons Jura, Schweiz**, zuständig, vorbehaltlich der zwingenden Verbraucherschutzvorschriften im Wohnsitzland des Nutzers.
## Kontakt
Bei Fragen zu diesen Allgemeinen Geschäftsbedingungen schreiben Sie uns an info@autodiag-eu.com.
~~Letzte Aktualisierung: 22. Dezember 2026`,
    },
    es: {
      title: 'Condiciones generales de venta',
      metaTitle: 'Condiciones generales de venta',
      description: 'Condiciones generales de venta de AutoDiag EU: suscripción Premium de 49 CHF al año, 7 días de prueba gratis, facturación por Google Play.',
      body: `
## 1. Preámbulo
Las presentes condiciones generales de venta (en adelante, «CGV») regulan la relación contractual entre AutoDiag EU (sociedad aún no inscrita), Route du Jura 10, 2926 Boncourt, Suiza (en adelante, «el Editor»), y toda persona física o jurídica que desee suscribirse a la oferta Premium de la app AutoDiag EU (en adelante, «el Usuario»).
Al suscribirse a la oferta Premium, el Usuario declara haber leído estas CGV y aceptarlas sin reservas.
## 2. Descripción del producto
AutoDiag EU es una app móvil de diagnóstico de automóviles disponible en Android (Google Play Store). La app ofrece:
- **Versión gratuita:** lectura ilimitada de los códigos de avería, 4 PIDs en tiempo real, 1 escaneo sonoro del motor y 1 del habitáculo por semana, 3 preguntas a la IA al día, historial de 7 días
- **Versión Premium:** todas las funciones sin límite: escaneos sonoros, PIDs, borrado de códigos, presupuesto de reparación, pre-ITV para 5 países, exportación en PDF, mecánico IA ilimitado, historial ilimitado
## 3. Precios
[[
**Premium: 49 CHF / año**
Precio con todos los impuestos incluidos. El IVA suizo del 8,1 % está incluido en el precio indicado. El precio puede variar ligeramente según tu país de residencia debido a la política de precios de Google Play.
]]
## 4. Prueba gratuita
El Usuario dispone de una prueba gratuita de 7 días de la versión Premium. Durante ese período, todas las funciones Premium están disponibles sin restricciones. No se necesita tarjeta bancaria para empezar la prueba.
Al terminar la prueba, se invitará al Usuario a suscribirse a Premium. Sin suscripción, el acceso vuelve automáticamente a la versión gratuita, sin perder los diagnósticos ya realizados (dentro del plazo de conservación del plan gratuito).
## 5. Facturación y pago
La facturación se gestiona exclusivamente mediante **Google Play Billing**. El Editor no tiene acceso a tus datos de pago (tarjeta bancaria, cuenta de Google Pay). El pago se carga en la cuenta de Google Play del Usuario.
## 6. Renovación automática
La suscripción Premium se renueva automáticamente en cada vencimiento anual. Google Play avisa al Usuario antes de cada renovación. Se cobra el precio vigente en el momento de la renovación.
## 7. Cancelación de la suscripción
El Usuario puede cancelar su suscripción en cualquier momento directamente desde **Google Play Store**:
1. Abre Google Play Store en tu dispositivo Android
1. Toca tu foto de perfil, arriba a la derecha, y luego «Pagos y suscripciones»
1. Elige «Suscripciones»
1. Elige AutoDiag EU
1. Toca «Cancelar suscripción»
La cancelación surte efecto al final del período de facturación en curso. El Usuario conserva el acceso Premium hasta esa fecha.
## 8. Política de reembolso
La política de reembolso es la siguiente:
- **En las 48 horas siguientes a la compra:** reembolso automático a través de Google Play, sin necesidad de justificación
- **Después de 48 horas:** reembolso previa solicitud motivada a nuestro servicio de atención al cliente en info@autodiag-eu.com. Cada solicitud se estudia de forma individual.
## 9. Derecho de desistimiento (UE)
De acuerdo con la Directiva europea 2011/83/UE sobre los derechos de los consumidores, los Usuarios residentes en la Unión Europea disponen de un derecho de desistimiento de **14 días** a partir de la fecha de suscripción.
Para ejercerlo, envía un correo a info@autodiag-eu.com indicando claramente que deseas desistir, junto con tu identificador de Google Play o el correo asociado a tu cuenta. El reembolso se realizará en los 14 días siguientes a la recepción de tu solicitud.
## 10. Edad mínima
El uso de la app AutoDiag EU y la suscripción a la oferta Premium están reservados a personas de **18 años o más**. Al suscribirse, el Usuario declara haber alcanzado esa edad mínima.
## 11. Limitación de responsabilidad
La app AutoDiag EU ofrece información de diagnóstico a título orientativo. Esa información no sustituye en ningún caso la opinión de un mecánico profesional cualificado. El Editor no será responsable de las decisiones que tome el Usuario basándose en los diagnósticos de la app, ni de los daños directos o indirectos que puedan derivarse.
## 12. Modificación de las CGV
El Editor se reserva el derecho de modificar estas CGV en cualquier momento. Los cambios surten efecto desde su publicación en el sitio. Se informará al Usuario de todo cambio sustancial por correo electrónico o mediante un aviso en la app al menos 30 días antes de la entrada en vigor de las nuevas condiciones.
## 13. Ley aplicable y jurisdicción
Estas CGV se rigen por el derecho suizo. Cualquier litigio sobre la interpretación o la ejecución de estas CGV se someterá a la competencia exclusiva de los **tribunales del cantón del Jura, Suiza**, sin perjuicio de las normas imperativas de protección del consumidor del país de residencia del Usuario.
## Contacto
Para cualquier pregunta sobre estas condiciones generales de venta, escríbenos a info@autodiag-eu.com.
~~Última actualización: 22 de diciembre de 2026`,
    },
    pt: {
      title: 'Condições gerais de venda',
      metaTitle: 'Condições gerais de venda',
      description: 'Condições gerais de venda da AutoDiag EU: subscrição Premium de 49 CHF por ano, 7 dias de teste gratuito, faturação pelo Google Play.',
      body: `
## 1. Preâmbulo
As presentes condições gerais de venda (a seguir «CGV») regem as relações contratuais entre a AutoDiag EU (sociedade ainda não registada), Route du Jura 10, 2926 Boncourt, Suíça (a seguir «o Editor»), e qualquer pessoa singular ou coletiva que deseje subscrever a oferta Premium da app AutoDiag EU (a seguir «o Utilizador»).
Ao subscrever a oferta Premium, o Utilizador declara ter lido estas CGV e aceitá-las sem reservas.
## 2. Descrição do produto
A AutoDiag EU é uma app móvel de diagnóstico automóvel disponível em Android (Google Play Store). A app oferece:
- **Versão gratuita:** leitura ilimitada dos códigos de erro, 4 PIDs em tempo real, 1 scan sonoro do motor e 1 do habitáculo por semana, 3 perguntas à IA por dia, histórico de 7 dias
- **Versão Premium:** todas as funções sem limite: scans sonoros, PIDs, limpeza de códigos, orçamento de reparação, pré-inspeção para 5 países, exportação em PDF, mecânico IA ilimitado, histórico ilimitado
## 3. Preços
[[
**Premium: 49 CHF / ano**
Preço com todos os impostos incluídos. O IVA suíço de 8,1 % está incluído no preço indicado. O preço pode variar ligeiramente consoante o seu país de residência, devido à política de preços do Google Play.
]]
## 4. Teste gratuito
O Utilizador dispõe de um teste gratuito de 7 dias da versão Premium. Durante esse período, todas as funções Premium estão acessíveis sem restrições. Não é necessário cartão bancário para iniciar o teste.
No fim do teste, o Utilizador será convidado a subscrever o Premium. Sem subscrição, o acesso volta automaticamente à versão gratuita, sem perda dos diagnósticos já efetuados (dentro do prazo de conservação do plano gratuito).
## 5. Faturação e pagamento
A faturação é gerida exclusivamente pelo **Google Play Billing**. O Editor não tem acesso aos seus dados de pagamento (cartão bancário, conta Google Pay). O pagamento é debitado através da conta Google Play do Utilizador.
## 6. Renovação automática
A subscrição Premium renova-se automaticamente em cada data anual. O Google Play avisa o Utilizador antes de cada renovação. É debitado o preço em vigor no momento da renovação.
## 7. Cancelamento da subscrição
O Utilizador pode cancelar a sua subscrição a qualquer momento diretamente na **Google Play Store**:
1. Abra a Google Play Store no seu dispositivo Android
1. Toque na sua fotografia de perfil, no canto superior direito, e depois em «Pagamentos e subscrições»
1. Escolha «Subscrições»
1. Escolha AutoDiag EU
1. Toque em «Cancelar subscrição»
O cancelamento produz efeito no fim do período de faturação em curso. O Utilizador mantém o acesso Premium até essa data.
## 8. Política de reembolso
A política de reembolso é a seguinte:
- **Nas 48 horas seguintes à compra:** reembolso automático através do Google Play, sem necessidade de justificação
- **Após 48 horas:** reembolso mediante pedido fundamentado ao nosso serviço de apoio ao cliente em info@autodiag-eu.com. Cada pedido é analisado individualmente.
## 9. Direito de livre resolução (UE)
Nos termos da Diretiva europeia 2011/83/UE relativa aos direitos dos consumidores, os Utilizadores residentes na União Europeia dispõem de um direito de livre resolução de **14 dias** a contar da data da subscrição.
Para exercer este direito, envie um e-mail para info@autodiag-eu.com indicando claramente que deseja resolver o contrato, com o seu identificador Google Play ou o e-mail associado à sua conta. O reembolso será efetuado nos 14 dias seguintes à receção do seu pedido.
## 10. Idade mínima
A utilização da app AutoDiag EU e a subscrição da oferta Premium estão reservadas a pessoas com **18 anos ou mais**. Ao subscrever, o Utilizador declara ter atingido essa idade mínima.
## 11. Limitação de responsabilidade
A app AutoDiag EU fornece informações de diagnóstico a título indicativo. Essas informações não substituem, em caso algum, a opinião de um mecânico profissional qualificado. O Editor não é responsável pelas decisões tomadas pelo Utilizador com base nos diagnósticos da app, nem pelos danos diretos ou indiretos que daí possam resultar.
## 12. Alteração das CGV
O Editor reserva-se o direito de alterar estas CGV a qualquer momento. As alterações produzem efeito a partir da sua publicação no site. O Utilizador será informado de qualquer alteração substancial por e-mail ou por aviso na app, pelo menos 30 dias antes da entrada em vigor das novas condições.
## 13. Lei aplicável e jurisdição
Estas CGV regem-se pelo direito suíço. Qualquer litígio relativo à interpretação ou à execução destas CGV será submetido à competência exclusiva dos **tribunais do cantão do Jura, Suíça**, sem prejuízo das disposições imperativas de proteção do consumidor aplicáveis no país de residência do Utilizador.
## Contacto
Para qualquer questão sobre estas condições gerais de venda, escreva-nos para info@autodiag-eu.com.
~~Última atualização: 22 de dezembro de 2026`,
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
**Daten:** technische Fahrzeugdaten (Fehlercodes, Motorwerte), Tonaufnahmen des Motors (bei Nutzung des Klangscans)
**Rechtsgrundlage:** Vertragserfüllung (Art. 6 Abs. 1 lit. b DSGVO)
**Zweck:** Bereitstellung des Diagnosedienstes
]]
## 3. Speicherdauer
- **E-Mail-Adressen und Betadaten:** bis zu Ihrer Abmeldung oder Ihrem Löschantrag
- **Diagnosen der App:** automatische Löschung nach 30 Tagen (kostenloser Plan) oder 90 Tagen (Premium-Plan), außer der Nutzer wünscht die Aufbewahrung seines Verlaufs
## 4. Weitergabe der Daten
Wir verkaufen Ihre Daten nie. Nur folgende Auftragsverarbeiter haben Zugriff auf bestimmte Daten:
- **Supabase (Singapur/EU):** Hosting der Datenbank, DSGVO-konforme Infrastruktur
- **Vercel (USA):** Hosting der Website, Auftragsverarbeitungsvertrag unterzeichnet
- **Infomaniak (Schweiz):** Hosting des Domainnamens und der E-Mail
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
~~Letzte Aktualisierung: 24. Dezember 2026`,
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
**Datos:** datos técnicos del vehículo (códigos de avería, parámetros del motor), grabaciones de sonido del motor (si se usa el escaneo sonoro)
**Base legal:** ejecución del contrato (artículo 6.1.b del RGPD)
**Finalidad:** prestación del servicio de diagnóstico
]]
## 3. Plazos de conservación
- **Correos y datos de la beta:** hasta que te des de baja o pidas su supresión
- **Diagnósticos de la app:** borrado automático a los 30 días (plan gratuito) o a los 90 días (plan Premium), salvo que el usuario pida conservar su historial
## 4. Cesión de datos
Nunca vendemos tus datos. Los únicos encargados del tratamiento con acceso a ciertos datos son:
- **Supabase (Singapur/UE):** alojamiento de la base de datos, infraestructura conforme con el RGPD
- **Vercel (EE. UU.):** alojamiento del sitio web, contrato de tratamiento de datos firmado
- **Infomaniak (Suiza):** alojamiento del nombre de dominio y del correo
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
~~Última actualización: 24 de diciembre de 2026`,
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
**Dados:** dados técnicos do veículo (códigos de erro, parâmetros do motor), gravações do som do motor (se o scan sonoro for utilizado)
**Base legal:** execução do contrato (artigo 6.1.b do RGPD)
**Finalidade:** prestação do serviço de diagnóstico
]]
## 3. Prazos de conservação
- **E-mails e dados da beta:** até cancelar a inscrição ou pedir a eliminação
- **Diagnósticos da app:** eliminação automática após 30 dias (plano gratuito) ou 90 dias (plano Premium), salvo se o utilizador pedir para conservar o histórico
## 4. Partilha de dados
Nunca vendemos os seus dados. Os únicos subcontratantes com acesso a certos dados são:
- **Supabase (Singapura/UE):** alojamento da base de dados, infraestrutura conforme com o RGPD
- **Vercel (EUA):** alojamento do site, acordo de tratamento de dados assinado
- **Infomaniak (Suíça):** alojamento do nome de domínio e do correio eletrónico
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
~~Última atualização: 24 de dezembro de 2026`,
    },
  },
};

export const legalContent = (page: LegalPage, locale: string): LegalContent | null =>
  (LEGAL[page] as Record<string, LegalContent>)[locale] ?? null;
