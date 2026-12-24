import { isPublished } from "./blog-unpublished";
/**
 * Blog utilities — Types and data for blog posts
 */

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  readingTime: number;
  category: string;
  locale: string;
}

export const blogPosts: BlogPost[] = [
  /* ---- FR articles ---- */
  {
    slug: "preparer-controle-technique-diesel-2026-guide",
    title: "Préparer le contrôle technique diesel 2026 : guide complet",
    description:
      "Seuils opacimetrie, FAP, AdBlue, fuites échappement : checklist complete en 14 jours pour éviter la contre-visite diesel en 2026. Coûts réparation inclus.",
    date: "2026-04-15",
    author: "AutoDiag EU",
    readingTime: 10,
    category: "Guide pratique",
    locale: "fr",
  },
  {
    slug: "pannes-les-plus-cheres-2026-comment-eviter",
    title: "Les pannes automobiles les plus chères en 2026 et comment les éviter",
    description:
      "Top 10 des pannes à 4 chiffres : turbo, FAP, DSG, EGR, distribution, catalyseur, joint culasse, batterie HV, ABS, clim. Fourchettes de prix et prévention.",
    date: "2026-04-15",
    author: "AutoDiag EU",
    readingTime: 11,
    category: "Coûts réparation",
    locale: "fr",
  },
  {
    slug: "acheter-voiture-occasion-verifications-essentielles",
    title: "Acheter une voiture d'occasion : les vérifications essentielles en 2026",
    description:
      "Checklist complete : historique VIN, inspection visuelle, scan OBD2, scan sonore, essai routier. 30 minutes qui évitent 80% des mauvaises affaires.",
    date: "2026-04-15",
    author: "AutoDiag EU",
    readingTime: 11,
    category: "Achat occasion",
    locale: "fr",
  },
  {
    slug: "voyant-esp-allume-causes-cout-reparation",
    title: "Voyant ESP allumé : causes, diagnostic et coût de réparation",
    description:
      "Capteur vitesse roue, angle volant, lacet, contacteur stop, bloc hydraulique : les 5 causes d'un voyant ESP avec fourchettes de prix et codes OBD2.",
    date: "2026-04-15",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Diagnostic",
    locale: "fr",
  },
  {
    slug: "voyant-huile-allume-rouler-ou-arreter",
    title: "Voyant huile allumé : rouler ou s'arrêter immédiatement ?",
    description:
      "Voyant rouge = arrêt immédiat, voyant orange = rappel vidange. La règle qui sauve les moteurs. Procédure d'urgence en 5 étapes et causes typiques détaillées.",
    date: "2026-04-15",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Diagnostic",
    locale: "fr",
  },
  {
    slug: "consommation-excessive-carburant-causes-obd2",
    title: "Consommation excessive de carburant : causes et diagnostic OBD2",
    description:
      "Fuel trims, MAF, lambda, injecteurs, EGR, FAP, style de conduite : checklist complete pour identifier la cause d'une surconsommation en moins d'une heure.",
    date: "2026-04-15",
    author: "AutoDiag EU",
    readingTime: 10,
    category: "Diagnostic",
    locale: "fr",
  },
  {
    slug: "catalyseur-bouche-symptomes-diagnostic-solutions",
    title: "Catalyseur bouché : symptômes, diagnostic et solutions",
    description:
      "Catalyseur bouché vs inefficace, test de contre-pression, causes amont, nettoyage ou remplacement : guide complet pour distinguer et résoudre.",
    date: "2026-04-15",
    author: "AutoDiag EU",
    readingTime: 10,
    category: "Diagnostic",
    locale: "fr",
  },
  {
    slug: "batterie-voiture-signes-faiblesse-avant-panne",
    title: "Batterie de voiture : signes de faiblesse avant la panne totale",
    description:
      "Démarrage lent, Start/Stop HS, horloge qui saute, tension basse : 5 signes avant-coureurs et la méthode pour tester votre batterie avec un simple multimètre.",
    date: "2026-04-15",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Diagnostic",
    locale: "fr",
  },
  {
    slug: "triple-diagnostic-son-vision-obd2-se-completent",
    title: "Triple diagnostic : comment le son, la vision et l'OBD2 se complètent",
    description:
      "Le scan sonore entend ce que l'OBD2 ignore, la Vision IA voit ce que le son rate, le code défaut confirme ce que les deux autres suspectent. Trois sources, une vérité.",
    date: "2026-04-14",
    author: "AutoDiag EU",
    readingTime: 10,
    category: "Technologie",
    locale: "fr",
  },
  {
    slug: "pourquoi-scanner-obd2-seul-ne-suffit-plus-2026",
    title: "Pourquoi un scanner OBD2 seul ne suffit plus en 2026",
    description:
      "35 à 45% des pannes mécaniques modernes ne déclenchent aucun code défaut. Roulements, suspension, fuites turbo : tout ce que le calculateur ne voit pas.",
    date: "2026-04-14",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Strategie",
    locale: "fr",
  },
  {
    slug: "diagnostic-automobile-futur-dans-votre-poche",
    title: "Le futur du diagnostic automobile est déjà dans votre poche",
    description:
      "Microphone, caméra, accelerometre, GPS : six capteurs que votre smartphone possède déjà et qui, avec les bons algorithmes, remplacent un outil de diagnostic professionnel.",
    date: "2026-04-14",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Technologie",
    locale: "fr",
  },
  {
    slug: "autodiag-eu-vs-outils-traditionnels-comparaison",
    title: "AutoDiag EU face aux outils traditionnels : comparaison honnête",
    description:
      "Torque Pro, Car Scanner, EOBD Facile, Bosch KTS, Launch X431 : ce que chacun fait bien et ce que seul AutoDiag EU propose (scan sonore SVM et Vision IA).",
    date: "2026-04-14",
    author: "AutoDiag EU",
    readingTime: 10,
    category: "Comparaison",
    locale: "fr",
  },
  {
    slug: "score-sante-vehicule-comment-calculer-note-100",
    title: "Score de santé véhicule : comment on calcule votre note sur 100",
    description:
      "100 points au départ, pénalités pondereees par confiance et gravité, fusion OBD2 plus son plus vision, historisation dans le temps. Transparence totale sur l'algorithme.",
    date: "2026-04-14",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Technologie",
    locale: "fr",
  },
  {
    slug: "diagnostic-preventif-economiser-milliers-euros",
    title: "Diagnostic préventif : comment économiser plusieurs milliers d'euros par an",
    description:
      "5 cas réels chiffres : lambda, distribution, turbo, amortisseurs, injecteurs. Bilan annuel concret : 760 euros depenses, 3650 euros économises, marge 2890 euros.",
    date: "2026-04-14",
    author: "AutoDiag EU",
    readingTime: 10,
    category: "Economies",
    locale: "fr",
  },
  {
    slug: "vision-ia-detecter-fuites-sous-voiture-telephone",
    title: "Vision IA : détecter les fuites sous votre voiture avec un téléphone",
    description:
      "Photographiez une tache au sol, la Vision IA identifie le liquide (huile, coolant, frein, ATF), mesure la gravité et vous dit si vous pouvez rouler ou non.",
    date: "2026-04-13",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Vision IA",
    locale: "fr",
  },
  {
    slug: "usure-prematuree-pneus-ia-voit-ce-que-vous-ne-remarquez-pas",
    title: "Usure prématurée des pneus : l'IA voit ce que vous ne remarquez pas",
    description:
      "Usure centrale, épaules, cupping, carrossage : 5 motifs d'usure et leur cause mécanique. La Vision IA mesure la profondeur résiduelle via photo.",
    date: "2026-04-13",
    author: "AutoDiag EU",
    readingTime: 10,
    category: "Diagnostic visuel",
    locale: "fr",
  },
  {
    slug: "scanner-plaque-immatriculation-identification-instantanee",
    title: "Scanner une plaque d'immatriculation : identification instantanée du véhicule",
    description:
      "OCR plaque en 2 secondes : marque, modèle, année, carburant, Euro. Parfait pour vérifier une annonce d'occasion avant de se déplacer.",
    date: "2026-04-13",
    author: "AutoDiag EU",
    readingTime: 8,
    category: "Achat occasion",
    locale: "fr",
  },
  {
    slug: "detecter-corrosion-rouille-vision-ia-avant-ct",
    title: "Détecter la corrosion avec la Vision IA avant le contrôle technique",
    description:
      "4 niveaux de rouille classes par l'IA : superficielle, active, perforation imminente, structurelle. Anticiper le CT 6 mois avant, économie jusqu'à 1200 euros.",
    date: "2026-04-13",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Prevention",
    locale: "fr",
  },
  {
    slug: "checkup-visuel-ia-5-points-vehicule-sain",
    title: "Checkup visuel IA en cinq points : garder votre véhicule en bonne santé",
    description:
      "Routine mensuelle de 5 minutes : sol, pneus, plaquettes, sous le capot, éclairage. La Vision IA guide chaque cliché et génère un rapport complet.",
    date: "2026-04-13",
    author: "AutoDiag EU",
    readingTime: 8,
    category: "Prevention",
    locale: "fr",
  },
  {
    slug: "fuite-huile-liquide-frein-coolant-couleur-revele-panne",
    title: "Fuite d'huile, de liquide de frein ou de coolant : la couleur révèle la panne",
    description:
      "Catalogue chromatique complet des liquides auto : huile brune, coolant vert/rose/orange, frein transparent, ATF rouge. Chaque couleur, chaque panne.",
    date: "2026-04-13",
    author: "AutoDiag EU",
    readingTime: 10,
    category: "Diagnostic visuel",
    locale: "fr",
  },
  {
    slug: "scanner-vin-decoder-historique-complet-voiture",
    title: "Scanner le VIN : décoder l'historique complet d'une voiture",
    description:
      "OCR VIN 17 caractères : constructeur, année, motorisation, historique kilométrique, rappels constructeur, entretien. Détecter un compteur trafique en 3 secondes.",
    date: "2026-04-13",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Achat occasion",
    locale: "fr",
  },
  {
    slug: "usure-plaquettes-disques-vision-ia-detecte",
    title: "Usure des plaquettes et disques : ce que la Vision IA détecte à travers les rayons",
    description:
      "Mesure d'épaisseur de plaquette à travers les rayons, détection de disque scored, bleuissement et vitrification. Anticiper le changement pour 300 à 600 euros économises.",
    date: "2026-04-13",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Vision IA",
    locale: "fr",
  },
  {
    slug: "7-bruits-habitacle-jamais-ignorer",
    title: "7 bruits d'habitacle à ne jamais ignorer",
    description:
      "Grincement, claquement, grondement, sifflement : 7 bruits d'habitacle et ce qu'ils annoncent. Le SVM 7 classes 75.05% détecte ce que votre oreille ne perçoit plus.",
    date: "2026-04-12",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Scan sonore habitacle",
    locale: "fr",
  },
  {
    slug: "grincement-freins-usure-normale-ou-danger",
    title: "Grincement de freins : usure normale ou vrai danger ?",
    description:
      "Témoin d'usure, vitrification, corrosion, étrier colle : 4 causes de grincement de frein. Comment le Scan Sonore les distingue et coupe l'effet cascade disque-étrier.",
    date: "2026-04-12",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Securite",
    locale: "fr",
  },
  {
    slug: "bruit-suspension-ia-identifie-amortisseur",
    title: "Bruit de suspension : comment l'IA identifie l'amortisseur fatigue",
    description:
      "Claquement, rebond, grincement : l'IA sépare les 3 familles de bruits de suspension. Détection précoce d'amortisseur pour éviter la cascade pneu-géométrie-crémaillère.",
    date: "2026-04-12",
    author: "AutoDiag EU",
    readingTime: 10,
    category: "Diagnostic",
    locale: "fr",
  },
  {
    slug: "claquement-direction-rotule-cremaillere-cardan",
    title: "Claquement dans la direction : rotule, crémaillère ou cardan ?",
    description:
      "Cardan à basse vitesse, rotule sur bosse, crémaillère en ligne droite : identifier l'origine d'un claquement de direction avec le scan sonore habitacle.",
    date: "2026-04-12",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Securite",
    locale: "fr",
  },
  {
    slug: "bruit-roulement-roue-detecter-usure-avant-ct",
    title: "Bruit de roulement de roue : détecter l'usure avant le CT",
    description:
      "Grondement qui monte avec la vitesse, modulation en virage : les signes d'un roulement fatigue. Protocole de scan et détection préventive deux semaines avant le contrôle technique.",
    date: "2026-04-12",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Prevention",
    locale: "fr",
  },
  {
    slug: "sifflement-ventilation-diagnostic-climatisation",
    title: "Sifflement de ventilation : diagnostic des bruits de climatisation",
    description:
      "Filtre habitacle, roulement de soufflante, embrayage compresseur clim : 4 causes de sifflement de ventilation. Détection précoce et économie jusqu'à 900 euros.",
    date: "2026-04-12",
    author: "AutoDiag EU",
    readingTime: 8,
    category: "Scan sonore habitacle",
    locale: "fr",
  },
  {
    slug: "usure-invisible-composant-fatigue-endommage-autre",
    title: "Usure invisible : quand une pièce fatiguée en endommagé une autre",
    description:
      "Effet cascade mécanique explique : support moteur qui fissure le collecteur, amortisseur qui tue la crémaillère. Comment le scan sonore coupe la chaîne à la racine.",
    date: "2026-04-12",
    author: "AutoDiag EU",
    readingTime: 10,
    category: "Prevention",
    locale: "fr",
  },
  {
    slug: "controle-preventif-son-eviter-facture-cascade",
    title: "Contrôle préventif sonore : éviter la facture en cascade avant le CT",
    description:
      "Protocole complet de scan sonore deux semaines avant le CT, TUV, MOT, ITV ou IPO. 5 enregistrements cibles, grillé d'interprétation et économie moyenne de 150 euros par cycle.",
    date: "2026-04-12",
    author: "AutoDiag EU",
    readingTime: 10,
    category: "Prevention",
    locale: "fr",
  },
  {
    slug: "votre-moteur-parle-detection-pannes-par-son",
    title: "Votre moteur vous parle : comment l'IA traduit ses bruits en diagnostic",
    description:
      "Comment l'IA AutoDiag EU décodé les sons de votre moteur. SVM 91.3%, 56 caractéristiques, 11 classes de pannes, pipeline en 7 couches explique simplement.",
    date: "2026-04-11",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Scan sonore",
    locale: "fr",
  },
  {
    slug: "11-pannes-detectables-analyse-sonore-moteur",
    title: "11 pannes moteur détectables par analyse sonore IA",
    description:
      "Liste complete des 11 classes de pannes détectées par scan sonore AutoDiag EU. Signatures, risques, coûts de réparation et retour sur investissement préventif.",
    date: "2026-04-11",
    author: "AutoDiag EU",
    readingTime: 10,
    category: "Diagnostic",
    locale: "fr",
  },
  {
    slug: "sons-inaudibles-ia-detecte-ce-que-oreille-ne-peut-pas",
    title: "Les sons inaudibles : ce que l'IA détecte que votre oreille rate",
    description:
      "Pourquoi un micro de smartphone capte bien plus que votre oreille. Ultrasons, infrasons, harmoniques subtiles : l'IA voit ce que vous n'entendez pas.",
    date: "2026-04-11",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Technologie",
    locale: "fr",
  },
  {
    slug: "bruit-claquement-moteur-causes-diagnostic-ia",
    title: "Claquement moteur : causes, risques et diagnostic par IA",
    description:
      "Les trois familles de claquement moteur : knock, piston slap, rod knock. Signatures spectrales, risques et comment l'IA les distingue avec 91.3% de précision.",
    date: "2026-04-11",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Diagnostic",
    locale: "fr",
  },
  {
    slug: "prevenir-casse-moteur-diagnostic-sonore-preventif",
    title: "Prévenir la casse moteur grâce au diagnostic sonore préventif",
    description:
      "70% des casses moteur donnent des signes détectables trois mois avant. Méthode complete pour mettre en place un suivi sonore mensuel et éviter les grosses factures.",
    date: "2026-04-11",
    author: "AutoDiag EU",
    readingTime: 10,
    category: "Prevention",
    locale: "fr",
  },
  {
    slug: "courroie-distribution-usee-detecter-par-son",
    title: "Courroie de distribution usée : la détecter par le son",
    description:
      "Pourquoi une distribution qui casse coûte 2000 à 8000 euros et comment le scan sonore détecte les signes d'usure avant la casse. Les 3 phases de dégradation.",
    date: "2026-04-11",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Prevention",
    locale: "fr",
  },
  {
    slug: "roulement-moteur-fatigue-ia-entend",
    title: "Roulement moteur fatigue : ce que l'IA entend avant vous",
    description:
      "Coussinets de bielle, vilebrequin, arbre a cames : signatures spectrales et détection précoce. La différence entre 500 et 5000 euros de réparation.",
    date: "2026-04-11",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Diagnostic",
    locale: "fr",
  },
  {
    slug: "turbo-qui-siffle-panne-ou-normal",
    title: "Turbo qui siffle : panne imminente ou bruit normal ?",
    description:
      "Comment distinguer un sifflement turbo normal d'un signe de panne. Les 4 causes anormales, signatures spectrales et coût de détection précoce vs tardive.",
    date: "2026-04-11",
    author: "AutoDiag EU",
    readingTime: 8,
    category: "Diagnostic",
    locale: "fr",
  },
  {
    slug: "comment-fonctionne-svm-technologie-scan-sonore",
    title: "Comment fonctionne notre SVM : la technologie du scan sonore",
    description:
      "Plongée technique dans le pipeline AutoDiag EU : 7 couches, 56 caractéristiques, SVM kernel RBF, 91.3% de précision. Pourquoi un SVM et pas un réseau de neurones.",
    date: "2026-04-11",
    author: "AutoDiag EU",
    readingTime: 11,
    category: "Technologie",
    locale: "fr",
  },
  {
    slug: "diesel-vs-essence-diagnostic-sonore-ia",
    title: "Diesel vs essence : pourquoi leur diagnostic sonore est différent",
    description:
      "Signatures spectrales opposées, pannes spécifiques, codes OBD2 différents : comment l'IA adapte son analyse selon le type de carburant de votre moteur.",
    date: "2026-04-11",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Diagnostic",
    locale: "fr",
  },
  {
    slug: "cout-reparation-catalyseur-p0420",
    title: "Combien coûte une réparation catalyseur P0420 ?",
    description:
      "Grillé de prix réelle 2026 pour la réparation d'un code P0420 : sonde lambda, catalyseur adaptable, constructeur, main d'oeuvre et pièges à éviter.",
    date: "2026-04-10",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Coûts réparation",
    locale: "fr",
  },
  {
    slug: "lire-codes-obd2-telephone",
    title: "Comment lire les codes OBD2 avec son téléphone",
    description:
      "Tutoriel complet pour lire les codes défaut OBD2 de votre voiture avec un smartphone et un dongle ELM327 à 25 euros. Étape par étape.",
    date: "2026-04-10",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Tutoriel",
    locale: "fr",
  },
  {
    slug: "10-codes-defaut-frequents-europe",
    title: "Les 10 codes défaut OBD2 les plus fréquents en Europe",
    description:
      "Top 10 des codes défaut OBD2 rencontres en Europe : P0420, P0171, P0300 et 7 autres. Causes, coûts de réparation et solutions concrètes.",
    date: "2026-04-10",
    author: "AutoDiag EU",
    readingTime: 11,
    category: "Codes défaut",
    locale: "fr",
  },
  {
    slug: "preparer-controle-technique-2026",
    title: "Préparer son contrôle technique 2026 : guide complet",
    description:
      "Checklist 2026 pour réussir votre contrôle technique du premier coup : pre-diagnostic OBD, émissions diesel, freinage, éclairage et contre-visites.",
    date: "2026-04-10",
    author: "AutoDiag EU",
    readingTime: 10,
    category: "Contrôle technique",
    locale: "fr",
  },
  {
    slug: "voyant-moteur-allume-que-faire",
    title: "Voyant moteur allumé : que faire ?",
    description:
      "Guide complet pour réagir face à un voyant moteur allumé : couleurs, codes défaut, réflexes immédiats et cas ou aller au garage.",
    date: "2026-04-10",
    author: "AutoDiag EU",
    readingTime: 8,
    category: "Guide pratique",
    locale: "fr",
  },
  {
    slug: "comment-lire-code-defaut-obd2",
    title: "Comment lire un code défaut OBD2 — guide complet",
    description:
      "Apprenez à lire et comprendre les codes défaut OBD2 de votre voiture. P, C, B, U : on vous explique tout simplement.",
    date: "2026-03-15",
    author: "AutoDiag EU",
    readingTime: 8,
    category: "Tutoriel",
    locale: "fr",
  },
  {
    slug: "preparer-controle-technique",
    title: "Préparer son contrôle technique : la checklist complete",
    description:
      "Checklist complete pour préparer votre CT, TUV ou MFK. Éclairage, freinage, émissions, pneus et plus encore.",
    date: "2026-03-10",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Guide pratique",
    locale: "fr",
  },
  {
    slug: "5-bruits-moteur-a-ne-pas-ignorer",
    title: "Les 5 bruits moteur à ne pas ignorer",
    description:
      "Cliquetis, grondement, sifflement, claquement, grincement : découvrez ce que chaque bruit moteur signifie et quand agir.",
    date: "2026-03-05",
    author: "AutoDiag EU",
    readingTime: 7,
    category: "Diagnostic",
    locale: "fr",
  },
  {
    slug: "obd2-comprendre-en-5-minutes",
    title: "OBD2 : tout comprendre en 5 minutes",
    description:
      "L'OBD2 explique simplement : histoire, fonctionnement, protocoles, dongles ELM327 et ce que vous pouvez faire avec.",
    date: "2026-02-28",
    author: "AutoDiag EU",
    readingTime: 6,
    category: "Tutoriel",
    locale: "fr",
  },
  {
    slug: "autodiag-vs-garage-economies",
    title: "AutoDiag EU vs garage : combien vous économisez vraiment",
    description:
      "Comparaison détaillée des coûts de diagnostic automobile entre AutoDiag EU et les garages en France, Allemagne et Suisse.",
    date: "2026-02-20",
    author: "AutoDiag EU",
    readingTime: 8,
    category: "Economies",
    locale: "fr",
  },
  /* ---- EN articles ---- */
  {
    slug: "diesel-mot-preparation-2026-complete-guide",
    title: "Diesel MOT preparation 2026: the complete guide",
    description:
      "Emissions, DPF, EGR, AdBlue: the checklist to pass your diesel MOT first time in 2026. Real costs and OBD2 pre-checks at home.",
    date: "2026-04-15",
    author: "AutoDiag EU",
    readingTime: 11,
    category: "Practical Guide",
    locale: "en",
  },
  {
    slug: "most-expensive-car-repairs-2026-how-to-avoid",
    title: "Most expensive car repairs in 2026 and how to avoid them",
    description:
      "The top 10 ruinous faults of 2026, their early warning signs, and how preventive diagnostics catch 80% of them before the invoice explodes.",
    date: "2026-04-15",
    author: "AutoDiag EU",
    readingTime: 11,
    category: "Repair Costs",
    locale: "en",
  },
  {
    slug: "buying-used-car-essential-checks",
    title: "Buying a used car: the essential checks in 2026",
    description:
      "The full 30-minute inspection checklist before handing over cash. OBD2, sound scan, paperwork, bodywork, tyres and test drive.",
    date: "2026-04-15",
    author: "AutoDiag EU",
    readingTime: 11,
    category: "Used Car Buying",
    locale: "en",
  },
  {
    slug: "esp-warning-light-causes-repair-cost",
    title: "ESP warning light: causes, diagnosis and repair cost",
    description:
      "Wheel speed, yaw, steering angle, hydraulic block: the 5 causes of an ESP warning light and real 2026 repair cost bands.",
    date: "2026-04-15",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Diagnostic",
    locale: "en",
  },
  {
    slug: "oil-warning-light-keep-driving-or-stop",
    title: "Oil warning light: keep driving or stop immediately?",
    description:
      "Red vs amber: the only warning light where colour decides between a 80 GBP service and a 6000 GBP rebuild. The 5-step emergency procedure.",
    date: "2026-04-15",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Diagnostic",
    locale: "en",
  },
  {
    slug: "excessive-fuel-consumption-causes-obd2",
    title: "Excessive fuel consumption: causes and OBD2 diagnosis",
    description:
      "Fuel trims, MAF, lambda, EGR, tyres, driving style: the complete OBD2 method to find overconsumption in under an hour.",
    date: "2026-04-15",
    author: "AutoDiag EU",
    readingTime: 10,
    category: "Diagnostic",
    locale: "en",
  },
  {
    slug: "clogged-catalytic-converter-symptoms-diagnosis",
    title: "Clogged catalytic converter: symptoms, diagnosis and solutions",
    description:
      "Back-pressure measurement, root causes, cleaning attempts and replacement cost. How to tell a clogged cat from a dead cat and fix the real problem.",
    date: "2026-04-15",
    author: "AutoDiag EU",
    readingTime: 10,
    category: "Diagnostic",
    locale: "en",
  },
  {
    slug: "car-battery-weakness-signs-before-failure",
    title: "Car battery: weakness signs to spot before it strands you",
    description:
      "Slow crank, dim lights, erratic electronics: the 8 weak-battery signals plus simple multimeter tests to anticipate failure before it happens.",
    date: "2026-04-15",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Diagnostic",
    locale: "en",
  },
  {
    slug: "triple-diagnosis-sound-vision-obd2-work-together",
    title: "Triple diagnosis: how sound, vision and OBD2 work together",
    description:
      "Sound scanning hears what OBD2 ignores, Vision AI sees what sound misses, fault codes confirm what the other two suspect. Three sources, one truth.",
    date: "2026-04-14",
    author: "AutoDiag EU",
    readingTime: 10,
    category: "Technology",
    locale: "en",
  },
  {
    slug: "why-obd2-scanner-alone-not-enough-2026",
    title: "Why an OBD2 scanner alone is not enough in 2026",
    description:
      "35 to 45% of modern mechanical faults never trigger a DTC. Bearings, suspension, turbo leaks: everything the ECU does not see.",
    date: "2026-04-14",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Strategy",
    locale: "en",
  },
  {
    slug: "future-car-diagnostics-already-in-your-pocket",
    title: "The future of car diagnostics is already in your pocket",
    description:
      "Microphone, camera, accelerometer, GPS: six sensors your smartphone already has and which, with the right algorithms, replace a professional diagnostic tool.",
    date: "2026-04-14",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Technology",
    locale: "en",
  },
  {
    slug: "autodiag-eu-vs-traditional-tools-comparison",
    title: "AutoDiag EU versus traditional tools: an honest comparison",
    description:
      "Torque Pro, Car Scanner, EOBD Facile, Bosch KTS, Launch X431: what each does well and what only AutoDiag EU offers (SVM sound scanning and Vision AI).",
    date: "2026-04-14",
    author: "AutoDiag EU",
    readingTime: 10,
    category: "Comparison",
    locale: "en",
  },
  {
    slug: "vehicle-health-score-how-we-calculate-rating",
    title: "Vehicle health score: how we calculate your rating out of 100",
    description:
      "Start at 100, confidence-weighted penalties, OBD2 plus sound plus vision fusion, timeline archived. Full transparency on the algorithm.",
    date: "2026-04-14",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Technology",
    locale: "en",
  },
  {
    slug: "preventive-diagnostics-save-thousands-per-year",
    title: "Preventive diagnostics: how to save thousands of pounds per year",
    description:
      "5 priced real cases: lambda, timing, turbo, shocks, injectors. Concrete yearly ledger: 650 GBP spent, 3220 GBP saved, net margin 2570 GBP.",
    date: "2026-04-14",
    author: "AutoDiag EU",
    readingTime: 10,
    category: "Savings",
    locale: "en",
  },
  {
    slug: "vision-ai-detect-leaks-under-car-with-phone",
    title: "Vision AI: spot the leak under your car with just a phone",
    description:
      "Photograph a stain on the ground, Vision AI identifies the fluid (oil, coolant, brake, ATF), grades severity and tells you whether it is safe to drive.",
    date: "2026-04-13",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Vision AI",
    locale: "en",
  },
  {
    slug: "premature-tyre-wear-ai-sees-what-you-dont-notice",
    title: "Premature tyre wear: AI sees what you do not notice",
    description:
      "Centre, shoulder, cupping, camber: 5 wear patterns and their mechanical root cause. Vision AI measures residual depth from a single photo.",
    date: "2026-04-13",
    author: "AutoDiag EU",
    readingTime: 10,
    category: "Visual Diagnostic",
    locale: "en",
  },
  {
    slug: "scan-number-plate-instant-vehicle-identification",
    title: "Scan a number plate: instant vehicle identification",
    description:
      "Plate OCR in 2 seconds: make, model, year, fuel, Euro standard. Perfect for vetting a used-car advert before you even drive there.",
    date: "2026-04-13",
    author: "AutoDiag EU",
    readingTime: 8,
    category: "Used Car Buying",
    locale: "en",
  },
  {
    slug: "detect-corrosion-rust-vision-ai-before-mot",
    title: "Detect corrosion with Vision AI before your MOT",
    description:
      "4 rust levels graded by AI: surface, active, imminent perforation, structural. Anticipate the MOT 6 months ahead and save up to 1000 GBP.",
    date: "2026-04-13",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Prevention",
    locale: "en",
  },
  {
    slug: "ai-visual-checkup-5-points-healthy-vehicle",
    title: "AI visual checkup in five points: keeping your vehicle healthy",
    description:
      "A 5-minute monthly routine: ground, tyres, pads, under the bonnet, lights. Vision AI guides every shot and generates a single report.",
    date: "2026-04-13",
    author: "AutoDiag EU",
    readingTime: 8,
    category: "Prevention",
    locale: "en",
  },
  {
    slug: "oil-brake-fluid-coolant-leak-colour-reveals-fault",
    title: "Oil, brake fluid or coolant leak: the colour reveals the fault",
    description:
      "Complete colour catalogue of car fluids: brown oil, green/pink/orange coolant, clear brake, red ATF. Each colour, each fault.",
    date: "2026-04-13",
    author: "AutoDiag EU",
    readingTime: 10,
    category: "Visual Diagnostic",
    locale: "en",
  },
  {
    slug: "scan-vin-decode-car-complete-history",
    title: "Scan the VIN: decode a car's complete history",
    description:
      "17-character VIN OCR: maker, year, engine, mileage history, manufacturer recalls, service. Spot a clocked odometer in 3 seconds.",
    date: "2026-04-13",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Used Car Buying",
    locale: "en",
  },
  {
    slug: "brake-pad-disc-wear-vision-ai-detects",
    title: "Brake pad and disc wear: what Vision AI detects through the spokes",
    description:
      "Pad thickness measurement through the spokes, detection of scored discs, blueing and glazing. Plan the change and save 250 to 500 GBP.",
    date: "2026-04-13",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Vision AI",
    locale: "en",
  },
  {
    slug: "7-cabin-noises-never-ignore",
    title: "7 cabin noises you should never ignore",
    description:
      "Squeal, clunk, drone, whistle: 7 cabin noises and what each one predicts. The 7-class SVM at 75.05% catches what your ear no longer notices.",
    date: "2026-04-12",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Cabin Sound Scan",
    locale: "en",
  },
  {
    slug: "brake-squealing-normal-wear-or-danger",
    title: "Brake squealing: normal wear or real danger?",
    description:
      "Wear indicator, glazing, corrosion, sticky caliper: 4 causes of brake squeal. How Cabin Sound Scan separates them and stops the disc-caliper cascade.",
    date: "2026-04-12",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Safety",
    locale: "en",
  },
  {
    slug: "suspension-noise-ai-identifies-failing-shock",
    title: "Suspension noise: how AI identifies a failing shock absorber",
    description:
      "Knock, rebound, creak: AI separates the 3 families of suspension noise. Early shock detection to stop the tyre-alignment-rack cascade.",
    date: "2026-04-12",
    author: "AutoDiag EU",
    readingTime: 10,
    category: "Diagnostic",
    locale: "en",
  },
  {
    slug: "steering-clunk-ball-joint-rack-cv-joint",
    title: "Steering clunk: ball joint, rack or CV joint?",
    description:
      "CV at low speed, ball joint over bumps, rack in a straight line: pinpointing the source of a steering clunk with cabin sound scan.",
    date: "2026-04-12",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Safety",
    locale: "en",
  },
  {
    slug: "wheel-bearing-noise-detect-wear-before-mot",
    title: "Wheel bearing noise: detect the wear before your MOT",
    description:
      "Drone that rises with speed, side-load modulation: the signs of a tired bearing. Scan protocol and preventive detection two weeks before your MOT.",
    date: "2026-04-12",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Prevention",
    locale: "en",
  },
  {
    slug: "hvac-whistling-diagnosing-ac-noises",
    title: "HVAC whistling: diagnosing the noises from your cabin AC",
    description:
      "Cabin filter, blower bearing, AC compressor clutch: 4 causes of HVAC whistling. Early catch and savings up to 800 pounds.",
    date: "2026-04-12",
    author: "AutoDiag EU",
    readingTime: 8,
    category: "Cabin Sound Scan",
    locale: "en",
  },
  {
    slug: "invisible-wear-tired-component-damages-another",
    title: "Invisible wear: when a tired component damages another",
    description:
      "The mechanical cascade effect explained: engine mount that cracks the manifold, shock that kills the rack. How sound scan cuts the chain at the root.",
    date: "2026-04-12",
    author: "AutoDiag EU",
    readingTime: 10,
    category: "Prevention",
    locale: "en",
  },
  {
    slug: "preventive-sound-check-avoid-cascade-repair-bill",
    title: "Preventive sound check: avoiding the cascade repair bill before the MOT",
    description:
      "Complete sound scan protocol two weeks before MOT, CT, TUV, ITV or IPO. 5 targeted recordings, interpretation grid and average 120-pound savings per cycle.",
    date: "2026-04-12",
    author: "AutoDiag EU",
    readingTime: 10,
    category: "Prevention",
    locale: "en",
  },
  {
    slug: "your-engine-speaks-ai-fault-detection-by-sound",
    title: "Your engine speaks: how AI translates its sounds into a diagnosis",
    description:
      "How AutoDiag EU's AI decodes the sounds your engine makes. 91.3% SVM accuracy, 56 features, 11 fault classes and a 7-layer pipeline explained simply.",
    date: "2026-04-11",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Sound Scan",
    locale: "en",
  },
  {
    slug: "11-engine-faults-detectable-by-sound-analysis",
    title: "11 engine faults detectable by AI sound analysis",
    description:
      "Complete list of the 11 fault classes detected by AutoDiag EU sound scan. Signatures, risks, repair costs and early-detection ROI.",
    date: "2026-04-11",
    author: "AutoDiag EU",
    readingTime: 10,
    category: "Diagnostic",
    locale: "en",
  },
  {
    slug: "inaudible-sounds-ai-catches-what-your-ear-misses",
    title: "Inaudible sounds: what AI catches that your ear misses",
    description:
      "Why a smartphone mic captures far more than your ear. Ultrasounds, infrasounds, subtle harmonics: AI sees what you cannot hear.",
    date: "2026-04-11",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Technology",
    locale: "en",
  },
  {
    slug: "engine-knocking-noise-causes-ai-diagnosis",
    title: "Engine knocking noise: causes, risks and AI diagnosis",
    description:
      "The three families of engine knock: combustion knock, piston slap, rod knock. Spectral signatures, risks and how AI distinguishes them with 91.3% precision.",
    date: "2026-04-11",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Diagnostic",
    locale: "en",
  },
  {
    slug: "prevent-engine-failure-preventive-sound-diagnosis",
    title: "Prevent engine failure with preventive sound diagnosis",
    description:
      "70% of engine failures show detectable signs three months before. Full method for monthly sound monitoring to avoid the expensive bills.",
    date: "2026-04-11",
    author: "AutoDiag EU",
    readingTime: 10,
    category: "Prevention",
    locale: "en",
  },
  {
    slug: "worn-timing-belt-detect-by-sound-before-it-snaps",
    title: "Worn timing belt: detect it by sound before it snaps",
    description:
      "Why a snapped timing belt costs GBP 1700-6500 and how sound scan detects wear before failure. The 3 detectable degradation phases explained.",
    date: "2026-04-11",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Prevention",
    locale: "en",
  },
  {
    slug: "worn-engine-bearing-ai-hears-what-you-cant",
    title: "Worn engine bearing: what AI hears before you can",
    description:
      "Rod, main and cam bearings: spectral signatures and early detection. The difference between a GBP 500 and a GBP 5000 repair.",
    date: "2026-04-11",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Diagnostic",
    locale: "en",
  },
  {
    slug: "turbo-whistle-imminent-failure-or-normal",
    title: "Turbo whistle: imminent failure or normal noise?",
    description:
      "How to tell a normal turbo whistle from a fault sign. The 4 abnormal causes, spectral fingerprints and early vs late detection cost.",
    date: "2026-04-11",
    author: "AutoDiag EU",
    readingTime: 8,
    category: "Diagnostic",
    locale: "en",
  },
  {
    slug: "how-our-svm-works-technology-behind-sound-scanning",
    title: "How our SVM works: the technology behind sound scanning",
    description:
      "Deep technical dive into the AutoDiag EU pipeline: 7 layers, 56 features, RBF-kernel SVM, 91.3% accuracy. Why an SVM and not a deep neural network.",
    date: "2026-04-11",
    author: "AutoDiag EU",
    readingTime: 11,
    category: "Technology",
    locale: "en",
  },
  {
    slug: "diesel-vs-petrol-sound-diagnosis-differences",
    title: "Diesel vs petrol: why their sound diagnosis is different",
    description:
      "Opposite spectral signatures, specific faults, different OBD2 codes: how the AI adapts its analysis to the fuel type of your engine.",
    date: "2026-04-11",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Diagnostic",
    locale: "en",
  },
  {
    slug: "p0420-catalytic-converter-cost",
    title: "P0420 catalytic converter repair cost",
    description:
      "Real 2026 UK price grid for a P0420 repair: lambda sensor, aftermarket catalyst, OEM, labour and traps to avoid when quoted.",
    date: "2026-04-10",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Repair Costs",
    locale: "en",
  },
  {
    slug: "read-obd2-codes-phone",
    title: "How to read OBD2 codes with your phone",
    description:
      "Complete tutorial to read OBD2 fault codes with a smartphone and a GBP 22 ELM327 Bluetooth adapter. Step by step, no technical skill needed.",
    date: "2026-04-10",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Tutorial",
    locale: "en",
  },
  {
    slug: "top-10-common-fault-codes-europe",
    title: "Top 10 most common OBD2 fault codes in Europe",
    description:
      "The top 10 OBD2 fault codes seen on European cars: P0420, P0171, P0300 and 7 more. Causes, repair costs and concrete solutions.",
    date: "2026-04-10",
    author: "AutoDiag EU",
    readingTime: 11,
    category: "Fault Codes",
    locale: "en",
  },
  {
    slug: "mot-preparation-guide-2026",
    title: "MOT preparation guide 2026 — pass first time",
    description:
      "Step-by-step 2026 MOT preparation guide: OBD pre-scan, diesel emissions, brakes, lighting and how to avoid costly retests.",
    date: "2026-04-10",
    author: "AutoDiag EU",
    readingTime: 10,
    category: "MOT Guide",
    locale: "en",
  },
  {
    slug: "check-engine-light-what-to-do",
    title: "Check engine light on: what to do?",
    description:
      "Step-by-step guide to reacting to a check engine light: colours, fault codes, immediate checks, and when to visit a garage.",
    date: "2026-04-10",
    author: "AutoDiag EU",
    readingTime: 8,
    category: "Practical Guide",
    locale: "en",
  },
  {
    slug: "top-10-mot-failure-reasons-2026",
    title: "Top 10 MOT Failure Reasons in 2026 — And How to Avoid Them",
    description:
      "The most common reasons cars fail their MOT in the UK, based on real DVSA statistics. Repair costs, prevention tips, and how AutoDiag EU helps.",
    date: "2026-04-01",
    author: "AutoDiag EU",
    readingTime: 12,
    category: "MOT Guide",
    locale: "en",
  },
  {
    slug: "how-to-prepare-car-for-mot",
    title: "How to Prepare Your Car for Its MOT — Complete Checklist",
    description:
      "A week-by-week MOT preparation guide with a complete checklist. Everything the tester checks and how to get it right first time.",
    date: "2026-03-28",
    author: "AutoDiag EU",
    readingTime: 11,
    category: "MOT Guide",
    locale: "en",
  },
  {
    slug: "best-obd2-app-uk-2026",
    title: "Best OBD2 Apps in the UK (2026) — Honest Comparison",
    description:
      "Comparing Torque Pro, Car Scanner, Carly, OBDeleven, and AutoDiag EU. Honest pros and cons for UK drivers in 2026.",
    date: "2026-03-20",
    author: "AutoDiag EU",
    readingTime: 10,
    category: "Comparison",
    locale: "en",
  },
  {
    slug: "obd2-fault-codes-explained-uk",
    title: "OBD2 Fault Codes Explained — A UK Driver's Guide",
    description:
      "What OBD2 fault codes mean, how they are structured, where to find your OBD2 port, and how to read them yourself. Includes MOT relevance.",
    date: "2026-03-15",
    author: "AutoDiag EU",
    readingTime: 10,
    category: "Tutorial",
    locale: "en",
  },
  {
    slug: "car-diagnostic-app-vs-garage-uk",
    title: "Car Diagnostic App vs Garage — What's Really Worth It in the UK?",
    description:
      "An honest cost comparison between using AutoDiag EU and visiting a garage for diagnostics. Annual savings breakdown in GBP.",
    date: "2026-03-10",
    author: "AutoDiag EU",
    readingTime: 10,
    category: "Savings",
    locale: "en",
  },
  /* ---- DE articles ---- */
  {
    slug: "motorkontrollleuchte-leuchtet-was-tun",
    title: "Motorkontrollleuchte leuchtet — was tun?",
    description:
      "Schritt-für-Schritt Anleitung bei leuchtender Motorkontrollleuchte: Farben, Fehlercodes, Sofortmassnahmen und wann Sie in die Werkstatt müssen.",
    date: "2026-04-10",
    author: "AutoDiag EU",
    readingTime: 8,
    category: "Ratgeber",
    locale: "de",
  },
  {
    slug: "tuev-vorbereitung-2026",
    title: "TÜV-Vorbereitung 2026: Beim ersten Mal bestehen",
    description:
      "Checkliste 2026 für die Hauptuntersuchung: OBD-Vordiagnose, Abgasuntersuchung, Bremsen, Beleuchtung und wie Sie teure Nachprüfungen vermeiden.",
    date: "2026-04-10",
    author: "AutoDiag EU",
    readingTime: 10,
    category: "TUeV-Ratgeber",
    locale: "de",
  },
  {
    slug: "10-haeufigste-fehlercodes-europa",
    title: "Die 10 häufigsten OBD2-Fehlercodes in Europa",
    description:
      "Top 10 OBD2-Fehlercodes auf europäischen Fahrzeugen: P0420, P0171, P0300 und 7 weitere. Ursachen, Reparaturkosten und konkrete Lösungen.",
    date: "2026-04-10",
    author: "AutoDiag EU",
    readingTime: 11,
    category: "Fehlercodes",
    locale: "de",
  },
  {
    slug: "obd2-codes-mit-handy-auslesen",
    title: "OBD2-Codes mit dem Handy auslesen",
    description:
      "Vollständige Anleitung zum Auslesen von OBD2-Fehlercodes mit einem Smartphone und einem ELM327-Bluetooth-Adapter für 25 Euro. Schritt für Schritt.",
    date: "2026-04-10",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Anleitung",
    locale: "de",
  },
  {
    slug: "katalysator-reparatur-kosten-p0420",
    title: "Katalysator-Reparatur P0420: Was kostet es wirklich?",
    description:
      "Echte Preistabelle 2026 für eine P0420-Reparatur in Deutschland: Lambdasonde, Nachruest-Katalysator, Original, Arbeitszeit und Fallen beim Kostenvoranschlag.",
    date: "2026-04-10",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Reparaturkosten",
    locale: "de",
  },
  {
    slug: "obd2-fehlercodes-lesen-anleitung",
    title: "OBD2-Fehlercodes lesen — vollständige Anleitung",
    description:
      "Lernen Sie, OBD2-Fehlercodes Ihres Autos zu lesen und zu verstehen. P, C, B, U: Wir erklären alles einfach und verständlich.",
    date: "2026-03-15",
    author: "AutoDiag EU",
    readingTime: 8,
    category: "Anleitung",
    locale: "de",
  },
  {
    slug: "tuv-vorbereitung-checkliste",
    title: "TUV-Vorbereitung: Die vollständige Checkliste",
    description:
      "Vollständige Checkliste zur Vorbereitung auf die Hauptuntersuchung (HU/TUV). Beleuchtung, Bremsen, Abgase, Reifen und mehr.",
    date: "2026-03-10",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Ratgeber",
    locale: "de",
  },
  {
    slug: "5-motorgerausche-nicht-ignorieren",
    title: "Die 5 Motorgerausche, die Sie nicht ignorieren sollten",
    description:
      "Klappern, Brummen, Pfeifen, Klopfen, Schleifen: Erfahren Sie, was jedes Motorgerausch bedeutet und wann Sie handeln müssen.",
    date: "2026-03-05",
    author: "AutoDiag EU",
    readingTime: 7,
    category: "Diagnose",
    locale: "de",
  },
  {
    slug: "obd2-verstehen-in-5-minuten",
    title: "OBD2: Alles verstehen in 5 Minuten",
    description:
      "OBD2 einfach erklärt: Geschichte, Funktionsweise, Protokolle, ELM327-Dongles und was Sie damit machen können.",
    date: "2026-02-28",
    author: "AutoDiag EU",
    readingTime: 6,
    category: "Anleitung",
    locale: "de",
  },
  {
    slug: "autodiag-vs-werkstatt-ersparnisse",
    title: "AutoDiag EU vs Werkstatt: Wie viel sparen Sie wirklich?",
    description:
      "Detaillierter Kostenvergleich zwischen AutoDiag EU und Werkstattdiagnose in Deutschland, Frankreich und der Schweiz.",
    date: "2026-02-20",
    author: "AutoDiag EU",
    readingTime: 8,
    category: "Ersparnisse",
    locale: "de",
  },
  /* ---- ES articles ---- */
  {
    slug: "testigo-motor-encendido-que-hacer",
    title: "Testigo del motor encendido: \u00bfque hacer?",
    description:
      "Guía paso a paso ante el testigo del motor encendido: colores, códigos de avería, reflejos inmediatos y cuando ir al taller.",
    date: "2026-04-10",
    author: "AutoDiag EU",
    readingTime: 8,
    category: "Guía práctica",
    locale: "es",
  },
  {
    slug: "preparar-itv-2026",
    title: "Preparar la ITV 2026: guía completa",
    description:
      "Checklist 2026 para pasar la ITV a la primera: pre-diagnóstico OBD, emisiones diesel, frenado, iluminación y contra-inspecciones.",
    date: "2026-04-10",
    author: "AutoDiag EU",
    readingTime: 10,
    category: "Guía ITV",
    locale: "es",
  },
  {
    slug: "10-codigos-averia-frecuentes-europa",
    title: "Los 10 códigos de avería OBD2 mas frecuentes en Europa",
    description:
      "Top 10 de códigos de avería OBD2 en coches europeos: P0420, P0171, P0300 y 7 mas. Causas, costes de reparación y soluciones concretas.",
    date: "2026-04-10",
    author: "AutoDiag EU",
    readingTime: 11,
    category: "Códigos avería",
    locale: "es",
  },
  {
    slug: "leer-codigos-obd2-con-movil",
    title: "Como leer códigos OBD2 con tu móvil",
    description:
      "Tutorial completo para leer los códigos de avería OBD2 de tu coche con un smartphone y un adaptador ELM327 de 25 euros. Paso a paso.",
    date: "2026-04-10",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Tutorial",
    locale: "es",
  },
  {
    slug: "coste-reparacion-catalizador-p0420",
    title: "\u00bfCuanto cuesta reparar un catalizador P0420?",
    description:
      "Tabla de precios real 2026 para reparar un código P0420 en España: sonda lambda, catalizador adaptable, original, mano de obra y trampas a evitar.",
    date: "2026-04-10",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Costes reparación",
    locale: "es",
  },
  {
    slug: "como-leer-codigos-fallo-obd2",
    title: "Como leer un código de fallo OBD2 — guía completa",
    description:
      "Aprende a leer y entender los códigos de fallo OBD2 de tu coche. P, C, B, U: te lo explicamos todo de forma sencilla.",
    date: "2026-03-15",
    author: "AutoDiag EU",
    readingTime: 8,
    category: "Tutorial",
    locale: "es",
  },
  {
    slug: "preparar-itv-lista-completa",
    title: "Preparar la ITV: la lista de comprobación completa",
    description:
      "Lista completa para preparar tu ITV. Iluminación, frenado, emisiones, neumáticos y mucho más.",
    date: "2026-03-10",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Guía práctica",
    locale: "es",
  },
  {
    slug: "5-ruidos-motor-no-ignorar",
    title: "Los 5 ruidos del motor que no debes ignorar",
    description:
      "Traqueteo, zumbido, silbido, golpeteo, chirrido: descubre lo que cada ruido del motor significa y cuando actuar.",
    date: "2026-03-05",
    author: "AutoDiag EU",
    readingTime: 7,
    category: "Diagnostico",
    locale: "es",
  },
  {
    slug: "obd2-entender-en-5-minutos",
    title: "OBD2: todo lo que necesitas saber en 5 minutos",
    description:
      "El OBD2 explicado de forma sencilla: historia, funcionamiento, protocolos, dongles ELM327 y lo que puedes hacer con el.",
    date: "2026-02-28",
    author: "AutoDiag EU",
    readingTime: 6,
    category: "Tutorial",
    locale: "es",
  },
  {
    slug: "autodiag-vs-taller-ahorros",
    title: "AutoDiag EU vs taller: ¿cuanto ahorras realmente?",
    description:
      "Comparación detallada de costes de diagnóstico entre AutoDiag EU y talleres en España, Francia y Alemania.",
    date: "2026-02-20",
    author: "AutoDiag EU",
    readingTime: 8,
    category: "Ahorros",
    locale: "es",
  },
  /* ---- PT articles ---- */
  {
    slug: "luz-motor-acesa-o-que-fazer",
    title: "Luz do motor acesa: o que fazer?",
    description:
      "Guia passo a passo para a luz do motor acesa: cores, códigos de erro, reflexos imediatos e quando levar a oficina.",
    date: "2026-04-10",
    author: "AutoDiag EU",
    readingTime: 8,
    category: "Guia pratico",
    locale: "pt",
  },
  {
    slug: "preparar-inspecao-2026",
    title: "Preparar a inspeção 2026: guia completo",
    description:
      "Checklist 2026 para passar a IPO a primeira: pré-diagnóstico OBD, emissões diesel, travagem, iluminação e reinspeccoes.",
    date: "2026-04-10",
    author: "AutoDiag EU",
    readingTime: 10,
    category: "Guia IPO",
    locale: "pt",
  },
  {
    slug: "10-codigos-erro-frequentes-europa",
    title: "Os 10 códigos de erro OBD2 mais frequentes na Europa",
    description:
      "Top 10 códigos de erro OBD2 em carros europeus: P0420, P0171, P0300 e mais 7. Causas, custos de reparação e soluções concretas.",
    date: "2026-04-10",
    author: "AutoDiag EU",
    readingTime: 11,
    category: "Códigos erro",
    locale: "pt",
  },
  {
    slug: "ler-codigos-obd2-com-telemovel",
    title: "Como ler códigos OBD2 com o telemóvel",
    description:
      "Tutorial completo para ler os códigos de erro OBD2 do seu carro com um smartphone e um adaptador ELM327 de 25 euros. Passo a passo.",
    date: "2026-04-10",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Tutorial",
    locale: "pt",
  },
  {
    slug: "custo-reparacao-catalisador-p0420",
    title: "Custo de reparação catalisador P0420",
    description:
      "Tabela de preços real 2026 para reparar um código P0420 em Portugal: sonda lambda, catalisador adaptável, original, mão-de-obra e armadilhas a evitar.",
    date: "2026-04-10",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Custos reparação",
    locale: "pt",
  },
  {
    slug: "como-ler-codigos-erro-obd2",
    title: "Como ler um código de erro OBD2 — guia completo",
    description:
      "Aprenda a ler e compreender os códigos de erro OBD2 do seu carro. P, C, B, U: explicamos tudo de forma simples.",
    date: "2026-03-15",
    author: "AutoDiag EU",
    readingTime: 8,
    category: "Tutorial",
    locale: "pt",
  },
  {
    slug: "preparar-ipo-lista-completa",
    title: "Preparar a IPO: a lista de verificação completa",
    description:
      "Lista completa para preparar a sua IPO. Iluminação, travagem, emissões, pneus e muito mais.",
    date: "2026-03-10",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Guia pratico",
    locale: "pt",
  },
  {
    slug: "5-ruidos-motor-nao-ignorar",
    title: "Os 5 ruídos do motor que não deve ignorar",
    description:
      "Estalido, ronco, assobio, pancada, rangido: descubra o que cada ruído do motor significa e quando agir.",
    date: "2026-03-05",
    author: "AutoDiag EU",
    readingTime: 7,
    category: "Diagnostico",
    locale: "pt",
  },
  {
    slug: "obd2-compreender-em-5-minutos",
    title: "OBD2: tudo o que precisa saber em 5 minutos",
    description:
      "O OBD2 explicado de forma simples: história, funcionamento, protocolos, dongles ELM327 e o que pode fazer com ele.",
    date: "2026-02-28",
    author: "AutoDiag EU",
    readingTime: 6,
    category: "Tutorial",
    locale: "pt",
  },
  {
    slug: "autodiag-vs-oficina-poupancas",
    title: "AutoDiag EU vs oficina: quanto poupa realmente?",
    description:
      "Comparação detalhada de custos de diagnóstico entre AutoDiag EU e oficinas em Portugal, Franca e Alemanha.",
    date: "2026-02-20",
    author: "AutoDiag EU",
    readingTime: 8,
    category: "Poupancas",
    locale: "pt",
  },
];

const publishedPosts: BlogPost[] = blogPosts.filter((post) =>
  isPublished(post.locale, post.slug)
);

export function getBlogPost(slug: string): BlogPost | undefined {
  return publishedPosts.find((post) => post.slug === slug);
}

export function getBlogPostsByLocale(locale: string): BlogPost[] {
  return publishedPosts.filter((post) => post.locale === locale);
}

export function getAllBlogSlugs(): string[] {
  return publishedPosts.map((post) => post.slug);
}

export function getAllBlogParams(): { locale: string; slug: string }[] {
  return publishedPosts.map((post) => ({ locale: post.locale, slug: post.slug }));
}

/**
 * Blog translation groups — each inner array lists slugs that are
 * translations of the same article across locales.
 */
const blogTranslationGroups: Array<Record<string, string>> = [
  {
    fr: "preparer-controle-technique-diesel-2026-guide",
    en: "diesel-mot-preparation-2026-complete-guide",
  },
  {
    fr: "pannes-les-plus-cheres-2026-comment-eviter",
    en: "most-expensive-car-repairs-2026-how-to-avoid",
  },
  {
    fr: "acheter-voiture-occasion-verifications-essentielles",
    en: "buying-used-car-essential-checks",
  },
  {
    fr: "voyant-esp-allume-causes-cout-reparation",
    en: "esp-warning-light-causes-repair-cost",
  },
  {
    fr: "voyant-huile-allume-rouler-ou-arreter",
    en: "oil-warning-light-keep-driving-or-stop",
  },
  {
    fr: "consommation-excessive-carburant-causes-obd2",
    en: "excessive-fuel-consumption-causes-obd2",
  },
  {
    fr: "catalyseur-bouche-symptomes-diagnostic-solutions",
    en: "clogged-catalytic-converter-symptoms-diagnosis",
  },
  {
    fr: "batterie-voiture-signes-faiblesse-avant-panne",
    en: "car-battery-weakness-signs-before-failure",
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
  },
  {
    fr: "vision-ia-detecter-fuites-sous-voiture-telephone",
    en: "vision-ai-detect-leaks-under-car-with-phone",
  },
  {
    fr: "usure-prematuree-pneus-ia-voit-ce-que-vous-ne-remarquez-pas",
    en: "premature-tyre-wear-ai-sees-what-you-dont-notice",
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
  },
  {
    fr: "fuite-huile-liquide-frein-coolant-couleur-revele-panne",
    en: "oil-brake-fluid-coolant-leak-colour-reveals-fault",
  },
  {
    fr: "scanner-vin-decoder-historique-complet-voiture",
    en: "scan-vin-decode-car-complete-history",
  },
  {
    fr: "usure-plaquettes-disques-vision-ia-detecte",
    en: "brake-pad-disc-wear-vision-ai-detects",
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

/**
 * Return the per-locale alternate slugs for a given blog post, or
 * undefined if the post is a standalone article with no translations.
 */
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
