import { isPublished } from "./blog-unpublished";

/**
 * Articles traduits : une entrée par article, un slug par langue.
 * Fichier à part : le middleware le lit pour ouvrir un article dans la langue du visiteur.
 */
export const blogTranslationGroups: Array<Record<string, string>> = [
  {
    fr: "preparer-controle-technique-diesel-2026-guide",
    en: "diesel-mot-preparation-2026-complete-guide",
    de: "diesel-hu-au-vorbereiten",
    es: "preparar-itv-diesel",
    pt: "preparar-inspecao-diesel",
  },
  {
    fr: "pannes-les-plus-cheres-2026-comment-eviter",
    en: "most-expensive-car-repairs-2026-how-to-avoid",
    de: "teuerste-autopannen-vermeiden",
    es: "averias-mas-caras-como-evitarlas",
    pt: "avarias-mais-caras-como-evitar",
  },
  {
    fr: "acheter-voiture-occasion-verifications-essentielles",
    en: "buying-used-car-essential-checks",
    de: "gebrauchtwagen-kaufen-checkliste",
    es: "comprar-coche-segunda-mano-lista",
    pt: "comprar-carro-usado-lista",
  },
  {
    fr: "voyant-esp-allume-causes-cout-reparation",
    en: "esp-warning-light-causes-repair-cost",
    de: "esp-leuchte-an-ursachen",
    es: "testigo-esp-encendido-causas",
    pt: "luz-esp-acesa-causas",
  },
  {
    fr: "voyant-huile-allume-rouler-ou-arreter",
    en: "oil-warning-light-keep-driving-or-stop",
    de: "oellampe-an-weiterfahren-oder-anhalten",
    es: "testigo-aceite-encendido-que-hacer",
    pt: "luz-oleo-acesa-o-que-fazer",
  },
  {
    fr: "consommation-excessive-carburant-causes-obd2",
    en: "excessive-fuel-consumption-causes-obd2",
    de: "hoher-kraftstoffverbrauch-ursachen",
    es: "consumo-alto-combustible-causas",
    pt: "consumo-alto-combustivel-causas",
  },
  {
    fr: "catalyseur-bouche-symptomes-diagnostic-solutions",
    en: "clogged-catalytic-converter-symptoms-diagnosis",
    de: "katalysator-verstopft-symptome",
    es: "catalizador-obstruido-sintomas",
    pt: "catalisador-entupido-sintomas",
  },
  {
    fr: "batterie-voiture-signes-faiblesse-avant-panne",
    en: "car-battery-weakness-signs-before-failure",
    de: "autobatterie-schwach-anzeichen",
    es: "bateria-coche-debil-senales",
    pt: "bateria-carro-fraca-sinais",
  },
  {
    fr: "triple-diagnostic-son-vision-obd2-se-completent",
    en: "triple-diagnosis-sound-vision-obd2-work-together",
  },
  {
    fr: "pourquoi-scanner-obd2-seul-ne-suffit-plus-2026",
    en: "why-obd2-scanner-alone-not-enough-2026",
  },
  {
    fr: "diagnostic-automobile-futur-dans-votre-poche",
    en: "future-car-diagnostics-already-in-your-pocket",
  },
  {
    fr: "autodiag-eu-vs-outils-traditionnels-comparaison",
    en: "autodiag-eu-vs-traditional-tools-comparison",
  },
  {
    fr: "score-sante-vehicule-comment-calculer-note-100",
    en: "vehicle-health-score-how-we-calculate-rating",
  },
  {
    fr: "diagnostic-preventif-economiser-milliers-euros",
    en: "preventive-diagnostics-save-thousands-per-year",
    de: "auto-vorbeugend-pruefen",
    es: "revision-preventiva-coche",
    pt: "verificacao-preventiva-carro",
  },
  {
    fr: "vision-ia-detecter-fuites-sous-voiture-telephone",
    en: "vision-ai-detect-leaks-under-car-with-phone",
    de: "fluessigkeit-unter-dem-auto",
    es: "mancha-debajo-del-coche",
    pt: "mancha-debaixo-do-carro",
  },
  {
    fr: "usure-prematuree-pneus-ia-voit-ce-que-vous-ne-remarquez-pas",
    en: "premature-tyre-wear-ai-sees-what-you-dont-notice",
    de: "reifenverschleiss-ursachen",
    es: "desgaste-neumaticos-causas",
    pt: "desgaste-pneus-causas",
  },
  {
    fr: "scanner-plaque-immatriculation-identification-instantanee",
    en: "scan-number-plate-instant-vehicle-identification",
  },
  {
    fr: "detecter-corrosion-rouille-vision-ia-avant-ct",
    en: "detect-corrosion-rust-vision-ai-before-mot",
  },
  {
    fr: "checkup-visuel-ia-5-points-vehicule-sain",
    en: "ai-visual-checkup-5-points-healthy-vehicle",
    de: "sichtpruefung-auto-5-punkte",
    es: "revision-visual-coche-5-puntos",
    pt: "verificacao-visual-carro-5-pontos",
  },
  {
    fr: "fuite-huile-liquide-frein-coolant-couleur-revele-panne",
    en: "oil-brake-fluid-coolant-leak-colour-reveals-fault",
    de: "farbe-der-fluessigkeit-leck",
    es: "color-fluido-fuga-coche",
    pt: "cor-fluido-fuga-carro",
  },
  {
    fr: "scanner-vin-decoder-historique-complet-voiture",
    en: "scan-vin-decode-car-complete-history",
    de: "fahrgestellnummer-vin-lesen",
    es: "numero-bastidor-vin-leer",
    pt: "numero-chassis-vin-ler",
  },
  {
    fr: "usure-plaquettes-disques-vision-ia-detecte",
    en: "brake-pad-disc-wear-vision-ai-detects",
    de: "bremsbelaege-bremsscheiben-verschleiss",
    es: "desgaste-pastillas-discos-freno",
    pt: "desgaste-pastilhas-discos-travao",
  },
  {
    fr: "7-bruits-habitacle-jamais-ignorer",
    en: "7-cabin-noises-never-ignore",
  },
  {
    fr: "grincement-freins-usure-normale-ou-danger",
    en: "brake-squealing-normal-wear-or-danger",
  },
  {
    fr: "bruit-suspension-ia-identifie-amortisseur",
    en: "suspension-noise-ai-identifies-failing-shock",
  },
  {
    fr: "claquement-direction-rotule-cremaillere-cardan",
    en: "steering-clunk-ball-joint-rack-cv-joint",
  },
  {
    fr: "bruit-roulement-roue-detecter-usure-avant-ct",
    en: "wheel-bearing-noise-detect-wear-before-mot",
  },
  {
    fr: "sifflement-ventilation-diagnostic-climatisation",
    en: "hvac-whistling-diagnosing-ac-noises",
  },
  {
    fr: "usure-invisible-composant-fatigue-endommage-autre",
    en: "invisible-wear-tired-component-damages-another",
  },
  {
    fr: "controle-preventif-son-eviter-facture-cascade",
    en: "preventive-sound-check-avoid-cascade-repair-bill",
  },
  {
    fr: "votre-moteur-parle-detection-pannes-par-son",
    en: "your-engine-speaks-ai-fault-detection-by-sound",
  },
  {
    fr: "11-pannes-detectables-analyse-sonore-moteur",
    en: "11-engine-faults-detectable-by-sound-analysis",
  },
  {
    fr: "sons-inaudibles-ia-detecte-ce-que-oreille-ne-peut-pas",
    en: "inaudible-sounds-ai-catches-what-your-ear-misses",
  },
  {
    fr: "bruit-claquement-moteur-causes-diagnostic-ia",
    en: "engine-knocking-noise-causes-ai-diagnosis",
  },
  {
    fr: "prevenir-casse-moteur-diagnostic-sonore-preventif",
    en: "prevent-engine-failure-preventive-sound-diagnosis",
  },
  {
    fr: "courroie-distribution-usee-detecter-par-son",
    en: "worn-timing-belt-detect-by-sound-before-it-snaps",
  },
  {
    fr: "roulement-moteur-fatigue-ia-entend",
    en: "worn-engine-bearing-ai-hears-what-you-cant",
  },
  {
    fr: "turbo-qui-siffle-panne-ou-normal",
    en: "turbo-whistle-imminent-failure-or-normal",
  },
  {
    fr: "comment-fonctionne-svm-technologie-scan-sonore",
    en: "how-our-svm-works-technology-behind-sound-scanning",
  },
  {
    fr: "diesel-vs-essence-diagnostic-sonore-ia",
    en: "diesel-vs-petrol-sound-diagnosis-differences",
  },
  {
    fr: "voyant-moteur-allume-que-faire",
    en: "check-engine-light-what-to-do",
    de: "motorkontrollleuchte-leuchtet-was-tun",
    es: "testigo-motor-encendido-que-hacer",
    pt: "luz-motor-acesa-o-que-fazer",
  },
  {
    fr: "preparer-controle-technique-2026",
    en: "mot-preparation-guide-2026",
    de: "tuev-vorbereitung-2026",
    es: "preparar-itv-2026",
    pt: "preparar-inspecao-2026",
  },
  {
    fr: "10-codes-defaut-frequents-europe",
    en: "top-10-common-fault-codes-europe",
    de: "10-haeufigste-fehlercodes-europa",
    es: "10-codigos-averia-frecuentes-europa",
    pt: "10-codigos-erro-frequentes-europa",
  },
  {
    fr: "lire-codes-obd2-telephone",
    en: "read-obd2-codes-phone",
    de: "obd2-codes-mit-handy-auslesen",
    es: "leer-codigos-obd2-con-movil",
    pt: "ler-codigos-obd2-com-telemovel",
  },
  {
    fr: "cout-reparation-catalyseur-p0420",
    en: "p0420-catalytic-converter-cost",
    de: "katalysator-reparatur-kosten-p0420",
    es: "coste-reparacion-catalizador-p0420",
    pt: "custo-reparacao-catalisador-p0420",
  },
  {
    fr: "comment-lire-code-defaut-obd2",
    en: "obd2-fault-codes-explained-uk",
    de: "obd2-fehlercodes-lesen-anleitung",
    es: "como-leer-codigos-fallo-obd2",
    pt: "como-ler-codigos-erro-obd2",
  },
  {
    fr: "preparer-controle-technique",
    en: "how-to-prepare-car-for-mot",
    de: "tuv-vorbereitung-checkliste",
    es: "preparar-itv-lista-completa",
    pt: "preparar-ipo-lista-completa",
  },
  {
    fr: "5-bruits-moteur-a-ne-pas-ignorer",
    de: "5-motorgerausche-nicht-ignorieren",
    es: "5-ruidos-motor-no-ignorar",
    pt: "5-ruidos-motor-nao-ignorar",
  },
  {
    fr: "obd2-comprendre-en-5-minutes",
    de: "obd2-verstehen-in-5-minuten",
    es: "obd2-entender-en-5-minutos",
    pt: "obd2-compreender-em-5-minutos",
  },
  {
    fr: "autodiag-vs-garage-economies",
    en: "car-diagnostic-app-vs-garage-uk",
    de: "autodiag-vs-werkstatt-ersparnisse",
    es: "autodiag-vs-taller-ahorros",
    pt: "autodiag-vs-oficina-poupancas",
  },
];

/** Même article dans les autres langues (publiés seulement), par langue. */
export function getBlogAlternates(
  slug: string
): Record<string, string> | undefined {
  const group = blogTranslationGroups.find((g) =>
    Object.values(g).includes(slug)
  );
  if (!group) return undefined;
  const published = Object.fromEntries(
    Object.entries(group).filter(([locale, s]) => isPublished(locale, s))
  );
  return Object.keys(published).length > 0 ? published : undefined;
}
