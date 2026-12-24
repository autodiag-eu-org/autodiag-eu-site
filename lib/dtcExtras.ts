/**
 * Compléments des fiches de codes (24/12/2026) :
 * - contrôle technique par pays (texte court + source officielle ou reconnue) ;
 * - note sur les prix (ordre de grandeur calculé à partir des taux horaires publiés, sources citées) ;
 * - valeurs réellement mesurées par l'app AutoDiag EU sur un véhicule de test (sans VIN ni plaque) ;
 * - marques les plus recherchées avec le code (Google Search Console, 3 avril – 22 décembre 2026).
 * Règle : aucune valeur sans source ; ce qui est incertain est formulé au conditionnel.
 */

type Lang = "fr" | "en" | "de" | "es" | "pt";
export interface Src { label: string; url: string }
export interface CtCountry { country: string; text: string; source: Src }

const EU: Src = { label: "Directive 2014/45/UE (EUR-Lex)", url: "https://eur-lex.europa.eu/eli/dir/2014/45/oj" };

/** Catégorie du code → type de témoin concerné */
function lampKind(category: string, code: string): "mil" | "abs" | "airbag" | "ac" | "network" {
  if (category === "abs") return "abs";
  if (category === "airbag") return "airbag";
  if (category === "climatisation") return "ac";
  if (category === "reseau" || code[0] === "U" || code[0] === "B") return "network";
  return "mil";
}

const LAMP: Record<Lang, Record<string, string>> = {
  fr: { mil: "le voyant moteur", abs: "le voyant ABS", airbag: "le voyant airbag", ac: "le voyant moteur (si ce code l'allume)", network: "un voyant moteur, ABS ou airbag" },
  de: { mil: "die Motorkontrollleuchte", abs: "die ABS-Leuchte", airbag: "die Airbag-Leuchte", ac: "die Motorkontrollleuchte (falls dieser Code sie einschaltet)", network: "eine Motor-, ABS- oder Airbag-Leuchte" },
  es: { mil: "el testigo de motor", abs: "el testigo ABS", airbag: "el testigo de airbag", ac: "el testigo de motor (si este código lo enciende)", network: "un testigo de motor, ABS o airbag" },
  pt: { mil: "a luz do motor", abs: "a luz do ABS", airbag: "a luz do airbag", ac: "a luz do motor (se este código a acender)", network: "uma luz do motor, ABS ou airbag" },
  en: { mil: "the engine warning lamp", abs: "the ABS warning lamp", airbag: "the airbag warning lamp", ac: "the engine warning lamp (if this code switches it on)", network: "an engine, ABS or airbag warning lamp" },
};

export function ctCountries(locale: string, category: string, code: string): CtCountry[] {
  const l = (["fr", "de", "es", "pt"].includes(locale) ? locale : "") as Lang | "";
  if (!l) return [];
  const lamp = LAMP[l][lampKind(category, code)];
  switch (l) {
    case "fr":
      return [
        { country: "France", text: `Si ${lamp} reste allumé moteur tournant, ou si la lecture de la prise OBD signale un dysfonctionnement important, le contrôleur relève une défaillance majeure : contre-visite dans les deux mois.`, source: { label: "Ministère de la Transition écologique — contrôle technique", url: "https://www.ecologie.gouv.fr/politiques-publiques/controle-technique-vehicules" } },
        { country: "Belgique", text: `Le contrôle technique applique la directive européenne 2014/45/UE : un témoin de défaut allumé (${lamp}) relève des défaillances à corriger avant de repasser.`, source: EU },
        { country: "Suisse", text: `Lors de l'expertise périodique (MFK), le fonctionnement des témoins est vérifié et la mémoire de défauts peut être lue par la prise OBD : un défaut actif peut entraîner un renvoi.`, source: { label: "ch.ch — contrôle du véhicule", url: "https://www.ch.ch/fr/controle-vehicule" } },
      ];
    case "de":
      return [
        { country: "Deutschland", text: `Bei der Hauptuntersuchung wird der Fehlerspeicher über die OBD-Schnittstelle ausgelesen. Leuchtet ${lamp}, gilt das als erheblicher Mangel: keine Plakette, Nachprüfung innerhalb eines Monats.`, source: { label: "TÜV Rheinland — HU-Mängelklassen", url: "https://www.tuv.com/germany/de/lp/lp-haupt-und-abgasuntersuchung/distribution-pages/m%C3%A4ngelklassen/" } },
        { country: "Österreich", text: `Die wiederkehrende Begutachtung („Pickerl") folgt der EU-Richtlinie 2014/45/EU: eine Warnleuchte, die einen Fehler anzeigt (${lamp}), ist ein Mangel, der vor der Plakette behoben werden muss.`, source: EU },
        { country: "Schweiz", text: `Bei der periodischen Fahrzeugprüfung (MFK) werden die Kontrollleuchten geprüft und der Fehlerspeicher kann über OBD ausgelesen werden: ein aktiver Fehler kann zur Nachkontrolle führen.`, source: { label: "ch.ch — Fahrzeugprüfung", url: "https://www.ch.ch/de/fahrzeugprufung" } },
      ];
    case "es":
      return [
        { country: "España", text: `Si ${lamp} permanece encendido en la ITV, el resultado es un defecto grave: inspección desfavorable y nueva visita en un plazo de dos meses.`, source: { label: "TÜV SÜD — Qué testigos no pasan la ITV", url: "https://www.tuvsud.com/es-es/centro-recursos/articulos-de-opinion/que-testigos-no-pasan-la-itv" } },
      ];
    case "pt":
      return [
        { country: "Portugal", text: `Na inspeção periódica obrigatória (IPO), uma deficiência grave (tipo 2) reprova o veículo de imediato. Apresente o carro sem ${lamp} acesa para evitar a reprovação.`, source: { label: "Caetano — causas de reprovação na IPO", url: "https://caetano.pt/blog/razoes-chumbar-inspecao-automovel/" } },
      ];
  }
  return [];
}

export const CT_TITLE: Record<Lang, string> = {
  fr: "Au contrôle technique", en: "At the MOT", de: "Bei der Hauptuntersuchung", es: "En la ITV", pt: "Na inspeção periódica",
};

/** Note sur les prix : taux horaires publiés (sources ouvertes le 24/12/2026). */
export const PRICE_NOTE: Record<Lang, { text: string; sources: Src[] }> = {
  fr: { text: "Fourchettes indicatives, du prix de la pièce seule (si vous la changez vous-même) au remplacement en garage indépendant, ajustées par pays avec les taux horaires publiés : France 65 à 100 € de l'heure, Allemagne environ 200 €, Suisse environ 145 CHF, Espagne environ 46 €, Portugal environ 39 €, Royaume-Uni environ 76 £. Le prix réel dépend du modèle : demandez un devis.", sources: [] },
  en: { text: "Indicative ranges, from the part alone (if you fit it yourself) to replacement at an independent garage, adjusted by country with published hourly rates: UK about £76, France €65–100, Germany about €200, Switzerland about CHF 145, Spain about €46, Portugal about €39. The real price depends on the car: ask for a quote.", sources: [] },
  de: { text: "Richtwerte, vom reinen Teilepreis (bei Selbstmontage) bis zum Austausch in einer freien Werkstatt, je Land angepasst mit veröffentlichten Stundensätzen: Deutschland rund 200 €, Schweiz rund 145 CHF, Frankreich 65 bis 100 €, Spanien rund 46 €, Portugal rund 39 €, Vereinigtes Königreich rund 76 £. Der echte Preis hängt vom Modell ab: Kostenvoranschlag einholen.", sources: [] },
  es: { text: "Rangos orientativos, desde la pieza sola (si la cambia usted) hasta la sustitución en un taller independiente, ajustados por país con las tarifas por hora publicadas: España unos 46 €, Portugal unos 39 €, Francia de 65 a 100 €, Alemania unos 200 €, Suiza unos 145 CHF, Reino Unido unas 76 £. El precio real depende del modelo: pida presupuesto.", sources: [] },
  pt: { text: "Intervalos indicativos, desde a peça sozinha (se a trocar você mesmo) até à substituição numa oficina independente, ajustados por país com as tarifas por hora publicadas: Portugal cerca de 39 €, Espanha cerca de 46 €, França de 65 a 100 €, Alemanha cerca de 200 €, Suíça cerca de 145 CHF, Reino Unido cerca de 76 £. O preço real depende do modelo: peça orçamento.", sources: [] },
};
export const PRICE_SOURCES: Src[] = [
  { label: "Fiches-auto (France)", url: "https://www.fiches-auto.fr/articles-auto/entretien-automobile/s-470-tarifs-main-d-oeuvre.php" },
  { label: "economie.gouv.fr (France)", url: "https://www.economie.gouv.fr/node/3238450" },
  { label: "GDV via Autohaus (Deutschland)", url: "https://www.autohaus.de/nachrichten/werkstatt/kostenexplosion-stundensatz-von-kfz-werkstaetten-erstmals-ueber-200-euro-3717519" },
  { label: "TCS (Suisse)", url: "https://www.tcs.ch/mam/Digital-Media/PDF/Booklets/contr-le-des-factures-de-garage.pdf" },
  { label: "Autofácil (España)", url: "https://www.autofacil.es/el-precio-medio-de-la-mano-de-obra-es-de-46/" },
  { label: "ANECRA via DNotícias (Portugal)", url: "https://www.dnoticias.pt/2026/4/28/490026-aumentos-de-precos-de-mao-de-obra-e-de-materiais-encarecem-reparacoes-automoveis/" },
  { label: "What Car? via Car Dealer Magazine (UK)", url: "https://cardealermagazine.co.uk/revealed-the-cheapest-and-most-expensive-garage-labour-rates-across-uk/282688" },
];

/** Valeurs mesurées par AutoDiag EU — Volkswagen Golf 7 1.4 TSI essence (2015), ralenti, moteur chaud, 23-24/12/2026. */
interface Measure { fr: string; en: string; de: string; es: string; pt: string }
const M: Record<string, Measure> = {
  coolant: { fr: "Température moteur : 95 à 97 °C", en: "Coolant temperature: 95 to 97 °C", de: "Kühlmitteltemperatur: 95 bis 97 °C", es: "Temperatura del motor: 95 a 97 °C", pt: "Temperatura do motor: 95 a 97 °C" },
  volt: { fr: "Tension de charge : 14,1 à 14,2 V", en: "Charging voltage: 14.1 to 14.2 V", de: "Ladespannung: 14,1 bis 14,2 V", es: "Tensión de carga: 14,1 a 14,2 V", pt: "Tensão de carga: 14,1 a 14,2 V" },
  trim: { fr: "Correction de richesse long terme : +7,8 % (boucle fermée)", en: "Long-term fuel trim: +7.8 % (closed loop)", de: "Langzeit-Gemischadaption: +7,8 % (geschlossener Regelkreis)", es: "Corrección de mezcla a largo plazo: +7,8 % (lazo cerrado)", pt: "Correção de mistura de longo prazo: +7,8 % (circuito fechado)" },
  rail: { fr: "Pression de rampe (injection directe) : environ 139 bar", en: "Fuel rail pressure (direct injection): about 139 bar", de: "Raildruck (Direkteinspritzung): etwa 139 bar", es: "Presión del rail (inyección directa): unos 139 bar", pt: "Pressão da rampa (injeção direta): cerca de 139 bar" },
  cat: { fr: "Température du catalyseur : 209 à 212 °C", en: "Catalyst temperature: 209 to 212 °C", de: "Katalysatortemperatur: 209 bis 212 °C", es: "Temperatura del catalizador: 209 a 212 °C", pt: "Temperatura do catalisador: 209 a 212 °C" },
  baro: { fr: "Pression atmosphérique : 99 kPa", en: "Barometric pressure: 99 kPa", de: "Umgebungsdruck: 99 kPa", es: "Presión barométrica: 99 kPa", pt: "Pressão barométrica: 99 kPa" },
  ambient: { fr: "Température extérieure : 7 à 8 °C", en: "Outside temperature: 7 to 8 °C", de: "Außentemperatur: 7 bis 8 °C", es: "Temperatura exterior: 7 a 8 °C", pt: "Temperatura exterior: 7 a 8 °C" },
  idle: { fr: "Régime de ralenti : 665 à 709 tr/min", en: "Idle speed: 665 to 709 rpm", de: "Leerlaufdrehzahl: 665 bis 709 1/min", es: "Régimen de ralentí: 665 a 709 rpm", pt: "Regime de ralenti: 665 a 709 rpm" },
  fuel: { fr: "Consommation au ralenti : 0,52 L/h", en: "Fuel use at idle: 0.52 L/h", de: "Verbrauch im Leerlauf: 0,52 L/h", es: "Consumo al ralentí: 0,52 L/h", pt: "Consumo ao ralenti: 0,52 L/h" },
};
const MAP_CODES: Array<[RegExp, (keyof typeof M)[]]> = [
  [/^P011[5-9]$|^P012[58]$|^P0217$/, ["coolant"]],
  [/^P056[0-3]$/, ["volt"]],
  [/^P017[0-5]$|^P2096$|^P2097$|^P2195$|^P2196$/, ["trim"]],
  [/^P008[78]$|^P019[0-3]$/, ["rail"]],
  [/^P042[0-4]$|^P043[0-4]$/, ["cat", "trim"]],
  [/^P006[89]$|^P010[5-8]$|^P222[7-9]$/, ["baro"]],
  [/^P007[0-3]$/, ["ambient"]],
  [/^P050[5-7]$/, ["idle", "fuel"]],
];
export function measuredFor(code: string, locale: string): string[] {
  const l = (["fr", "en", "de", "es", "pt"].includes(locale) ? locale : "en") as Lang;
  for (const [re, keys] of MAP_CODES) if (re.test(code)) return keys.map((k) => M[k][l]);
  return [];
}
export const MEASURED_TITLE: Record<Lang, string> = {
  fr: "Valeurs mesurées par AutoDiag EU", en: "Values measured by AutoDiag EU", de: "Von AutoDiag EU gemessene Werte", es: "Valores medidos por AutoDiag EU", pt: "Valores medidos pela AutoDiag EU",
};
export const MEASURED_CONTEXT: Record<Lang, string> = {
  fr: "Relevé réel sur une Volkswagen Golf 7 1.4 TSI essence de 2015 en bon état, au ralenti, moteur chaud, avec l'app AutoDiag EU et une interface OBD2 (23 et 24 décembre 2026). Repère utile pour comparer avec votre voiture ; les valeurs normales varient selon le moteur.",
  en: "Real readings from a healthy 2015 Volkswagen Golf 7 1.4 TSI petrol at idle, engine warm, taken with the AutoDiag EU app and an OBD2 adapter (23 and 24 December 2026). A useful reference to compare with your car; normal values vary by engine.",
  de: "Echte Messwerte eines intakten VW Golf 7 1.4 TSI Benziner (2015) im Leerlauf bei warmem Motor, aufgenommen mit der App AutoDiag EU und einem OBD2-Adapter (23. und 24. Dezember 2026). Ein Anhaltspunkt zum Vergleich; Normalwerte hängen vom Motor ab.",
  es: "Lecturas reales de un Volkswagen Golf 7 1.4 TSI gasolina de 2015 en buen estado, al ralentí y con el motor caliente, tomadas con la app AutoDiag EU y un adaptador OBD2 (23 y 24 de diciembre de 2026). Una referencia para comparar; los valores normales varían según el motor.",
  pt: "Leituras reais de um Volkswagen Golf 7 1.4 TSI a gasolina de 2015 em bom estado, ao ralenti e com o motor quente, feitas com a app AutoDiag EU e um adaptador OBD2 (23 e 24 de dezembro de 2026). Uma referência para comparar; os valores normais variam conforme o motor.",
};

export const STEPS_TITLE: Record<Lang, string> = {
  fr: "Diagnostic pas à pas", en: "Step-by-step diagnosis", de: "Diagnose Schritt für Schritt", es: "Diagnóstico paso a paso", pt: "Diagnóstico passo a passo",
};

/** Marques le plus souvent recherchées avec ce code (Search Console, 3/04 → 22/12/2026, ≥ 250 impressions). */
export const SEARCHED_BRANDS: Record<string, string[]> = {
  P0030: ["Hyundai", "Peugeot"], P0301: ["Fiat"], P0603: ["Peugeot", "Citroën"], P0123: ["Peugeot", "Citroën"],
  C0040: ["Peugeot", "Citroën"], P0405: ["Peugeot", "Toyota"], P0038: ["Hyundai", "Kia"], P0069: ["Toyota", "Peugeot"],
  P0530: ["Nissan", "Peugeot"], P0115: ["Toyota", "Renault"], P0650: ["Kia", "Hyundai"], P0686: ["Peugeot", "Citroën"],
  P0235: ["Nissan", "Renault"], P0110: ["Fiat"], P0327: ["Volkswagen"], P0560: ["Peugeot", "Citroën"], P0303: ["Ford"],
  P0192: ["Citroën", "Peugeot"], P0020: ["Toyota"], P0045: ["Volkswagen", "Nissan"], P2195: ["Peugeot"], P0105: ["Fiat", "Renault"],
  P0601: ["Peugeot"], P0108: ["Toyota", "Peugeot"], P0103: ["Peugeot"], P0447: ["Hyundai"], P0520: ["Peugeot"], P0215: ["Peugeot"],
  P0444: ["Renault"], P0700: ["Opel"], U0028: ["Peugeot"], P2178: ["Peugeot"], P0443: ["Renault"], P0336: ["Peugeot"], P0304: ["Volkswagen"],
  P0221: ["Peugeot"], P2196: ["Volkswagen"],
};
