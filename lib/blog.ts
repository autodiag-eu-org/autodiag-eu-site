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
      "Seuils d'opacimétrie, FAP, AdBlue, fuites d'échappement : checklist complète en 14 jours pour éviter la contre-visite diesel en 2026. Coûts de réparation inclus.",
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
      "Top 10 des pannes à 4 chiffres : turbo, FAP, DSG, EGR, distribution, catalyseur, joint de culasse, batterie HV, ABS, clim. Fourchettes de prix et prévention.",
    date: "2026-04-15",
    author: "AutoDiag EU",
    readingTime: 11,
    category: "Coûts de réparation",
    locale: "fr",
  },
  {
    slug: "acheter-voiture-occasion-verifications-essentielles",
    title: "Acheter une voiture d'occasion : les vérifications essentielles en 2026",
    description:
      "Checklist complète : historique officiel, inspection visuelle, lecture OBD2, écoute du moteur, essai routier. Trente minutes qui évitent beaucoup de mauvaises surprises.",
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
      "Capteurs de vitesse de roue, d'angle du volant et de lacet, contacteur stop, bloc hydraulique : les 5 causes d'un voyant ESP avec fourchettes de prix et codes OBD2.",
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
      "Fuel trims, MAF, lambda, injecteurs, EGR, FAP, style de conduite : checklist complète pour identifier la cause d'une surconsommation en moins d'une heure.",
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
    category: "Stratégie",
    locale: "fr",
  },
  {
    slug: "diagnostic-automobile-futur-dans-votre-poche",
    title: "Le futur du diagnostic automobile est déjà dans votre poche",
    description:
      "Microphone, caméra, accéléromètre, GPS : six capteurs que votre smartphone possède déjà et qui, avec les bons algorithmes, remplacent un outil de diagnostic professionnel.",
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
      "100 points au départ, pénalités pondérées par confiance et gravité, fusion OBD2 plus son plus vision, historisation dans le temps. Transparence totale sur l'algorithme.",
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
      "5 cas réels chiffrés : lambda, distribution, turbo, amortisseurs, injecteurs. Bilan annuel concret : 760 euros dépensés, 3650 euros économisés, soit 2890 euros de gain.",
    date: "2026-04-14",
    author: "AutoDiag EU",
    readingTime: 10,
    category: "Économies",
    locale: "fr",
  },
  {
    slug: "vision-ia-detecter-fuites-sous-voiture-telephone",
    title: "Vision IA : détecter les fuites sous votre voiture avec un téléphone",
    description:
      "Couleur, texture, emplacement de la tache : comment reconnaître une fuite d'huile, de refroidissement ou de frein. L'analyse par photo arrivera plus tard dans l'app.",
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
      "Usure au centre, sur les bords, en vagues : 5 motifs d'usure et leur cause mécanique. L'analyse par photo arrivera plus tard dans l'app.",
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
      "4 niveaux de rouille classés par l'IA : superficielle, active, perforation imminente, structurelle. Anticiper le CT 6 mois avant, économie jusqu'à 1200 euros.",
    date: "2026-04-13",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Prévention",
    locale: "fr",
  },
  {
    slug: "checkup-visuel-ia-5-points-vehicule-sain",
    title: "Checkup visuel IA en cinq points : garder votre véhicule en bonne santé",
    description:
      "Routine mensuelle de 5 minutes : sol, pneus, plaquettes, sous le capot, éclairage. L'analyse par photo arrivera plus tard dans l'app.",
    date: "2026-04-13",
    author: "AutoDiag EU",
    readingTime: 8,
    category: "Prévention",
    locale: "fr",
  },
  {
    slug: "fuite-huile-liquide-frein-coolant-couleur-revele-panne",
    title: "Fuite d'huile, de liquide de frein ou de refroidissement : la couleur révèle la panne",
    description:
      "Catalogue chromatique complet des liquides auto : huile brune, refroidissement vert, rose ou orange, frein transparent, boîte automatique rouge. Chaque couleur, chaque panne.",
    date: "2026-04-13",
    author: "AutoDiag EU",
    readingTime: 10,
    category: "Diagnostic visuel",
    locale: "fr",
  },
  {
    slug: "scanner-vin-decoder-historique-complet-voiture",
    title: "Numéro de châssis (VIN) : ce qu'il dit, et où trouver l'historique",
    description:
      "Lire les 17 caractères : constructeur, année, usine. Et où demander gratuitement l'historique officiel avant d'acheter une voiture d'occasion.",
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
      "Mesure d'épaisseur de plaquette à travers les rayons, détection de disque rayé, bleuissement et vitrification. Anticiper le changement pour 300 à 600 euros économisés.",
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
    category: "Sécurité",
    locale: "fr",
  },
  {
    slug: "bruit-suspension-ia-identifie-amortisseur",
    title: "Bruit de suspension : comment l'IA identifie l'amortisseur fatigué",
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
    category: "Sécurité",
    locale: "fr",
  },
  {
    slug: "bruit-roulement-roue-detecter-usure-avant-ct",
    title: "Bruit de roulement de roue : détecter l'usure avant le CT",
    description:
      "Grondement qui monte avec la vitesse, modulation en virage : les signes d'un roulement fatigué. Protocole de scan et détection préventive deux semaines avant le contrôle technique.",
    date: "2026-04-12",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Prévention",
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
    title: "Usure invisible : quand une pièce fatiguée en endommage une autre",
    description:
      "Effet cascade mécanique explique : support moteur qui fissure le collecteur, amortisseur qui tue la crémaillère. Comment le scan sonore coupe la chaîne à la racine.",
    date: "2026-04-12",
    author: "AutoDiag EU",
    readingTime: 10,
    category: "Prévention",
    locale: "fr",
  },
  {
    slug: "controle-preventif-son-eviter-facture-cascade",
    title: "Contrôle préventif sonore : éviter la facture en cascade avant le CT",
    description:
      "Protocole complet de scan sonore deux semaines avant le CT, le TÜV, le MOT, ITV ou IPO. 5 enregistrements cibles, grille d'interprétation et économie moyenne de 150 euros par cycle.",
    date: "2026-04-12",
    author: "AutoDiag EU",
    readingTime: 10,
    category: "Prévention",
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
      "Liste complète des 11 classes de pannes détectées par scan sonore AutoDiag EU. Signatures, risques, coûts de réparation et retour sur investissement préventif.",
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
    category: "Prévention",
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
    category: "Prévention",
    locale: "fr",
  },
  {
    slug: "roulement-moteur-fatigue-ia-entend",
    title: "Roulement moteur fatigue : ce que l'IA entend avant vous",
    description:
      "Coussinets de bielle, vilebrequin, arbre à cames : signatures spectrales et détection précoce. La différence entre 500 et 5000 euros de réparation.",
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
    title: "Combien coûte la réparation d'un catalyseur (P0420) ?",
    description:
      "Grille de prix réelle 2026 pour la réparation d'un code P0420 : sonde lambda, catalyseur adaptable, constructeur, main-d'œuvre et pièges à éviter.",
    date: "2026-04-10",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Coûts de réparation",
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
      "Top 10 des codes défaut OBD2 rencontrés en Europe : P0420, P0171, P0300 et 7 autres. Causes, coûts de réparation et solutions concrètes.",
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
      "Checklist 2026 pour réussir votre contrôle technique du premier coup : prédiagnostic OBD, émissions diesel, freinage, éclairage et contre-visites.",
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
      "Guide complet pour réagir face à un voyant moteur allumé : couleurs, codes défaut, réflexes immédiats et cas où aller au garage.",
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
    title: "Préparer son contrôle technique : la checklist complète",
    description:
      "Checklist complète pour préparer votre CT, TÜV ou MFK. Éclairage, freinage, émissions, pneus et plus encore.",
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
      "L'OBD2 expliqué simplement : histoire, fonctionnement, protocoles, dongles ELM327 et ce que vous pouvez faire avec.",
    date: "2026-02-28",
    author: "AutoDiag EU",
    readingTime: 6,
    category: "Tutoriel",
    locale: "fr",
  },
  {
    slug: "autodiag-vs-garage-economies",
    title: "AutoDiag EU ou garage : qui fait quoi ?",
    description:
      "Ce que vous pouvez lire vous-même avec un adaptateur OBD2, ce que seul le garage peut faire, et les questions à poser sur le prix.",
    date: "2026-02-20",
    author: "AutoDiag EU",
    readingTime: 4,
    category: "Guide pratique",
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
      "The costliest faults of 2026, their early warning signs, and what helps you avoid them.",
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
      "Red vs amber: the only warning light where colour decides between an 80 GBP service and a 6000 GBP rebuild. The 5-step emergency procedure.",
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
      "Colour, texture, position of the stain: how to recognise an oil, coolant or brake fluid leak. Photo analysis will come later in the app.",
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
      "Centre, shoulder, cupping, camber: 5 wear patterns and their mechanical cause. Photo analysis will come later in the app.",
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
      "A 5-minute monthly routine: ground, tyres, pads, under the bonnet, lights. Photo analysis will come later in the app.",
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
    title: "The VIN: what it tells you, and where to find a car's history",
    description:
      "Reading the 17 characters: maker, year, plant. And where to get the free official history before buying a used car.",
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
      "Complete sound scan protocol two weeks before MOT, CT, TÜV, ITV or IPO. 5 targeted recordings, interpretation grid and average 120-pound savings per cycle.",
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
      "The most common reasons cars fail their MOT in Great Britain, with DVSA figures for 2025 to 2026, rough repair prices and how to prepare.",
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
    title: "OBD2 Apps in the UK (2026): Which One for Which Use?",
    description:
      "Torque Pro, Car Scanner, Carly, OBDeleven and AutoDiag EU: what each publisher offers and who it suits.",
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
    title: "Car Diagnostic App or Garage: Who Does What?",
    description:
      "What you can read yourself with an OBD2 adapter, what only the garage can do, and the questions to ask about the price.",
    date: "2026-03-10",
    author: "AutoDiag EU",
    readingTime: 4,
    category: "Practical guide",
    locale: "en",
  },
  /* ---- DE articles ---- */
  {
    slug: "motorkontrollleuchte-leuchtet-was-tun",
    title: "Motorkontrollleuchte leuchtet — was tun?",
    description:
      "Schritt-für-Schritt-Anleitung bei leuchtender Motorkontrollleuchte: Farben, Fehlercodes, Sofortmaßnahmen und wann Sie in die Werkstatt müssen.",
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
    category: "TÜV-Ratgeber",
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
      "Echte Preistabelle 2026 für eine P0420-Reparatur in Deutschland: Lambdasonde, Nachrüst-Katalysator, Original, Arbeitszeit und Fallen beim Kostenvoranschlag.",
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
    title: "TÜV-Vorbereitung: Die vollständige Checkliste",
    description:
      "Vollständige Checkliste zur Vorbereitung auf die Hauptuntersuchung (HU/TÜV). Beleuchtung, Bremsen, Abgase, Reifen und mehr.",
    date: "2026-03-10",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Ratgeber",
    locale: "de",
  },
  {
    slug: "5-motorgerausche-nicht-ignorieren",
    title: "Die 5 Motorgeräusche, die Sie nicht ignorieren sollten",
    description:
      "Klappern, Brummen, Pfeifen, Klopfen, Schleifen: Erfahren Sie, was jedes Motorgeräusch bedeutet und wann Sie handeln müssen.",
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
    title: "AutoDiag EU oder Werkstatt: Wer macht was?",
    description:
      "Was Sie mit einem OBD2-Adapter selbst auslesen können, was nur die Werkstatt kann und was Sie zum Preis fragen sollten.",
    date: "2026-02-20",
    author: "AutoDiag EU",
    readingTime: 4,
    category: "Ratgeber",
    locale: "de",
  },
  /* ---- ES articles ---- */
  {
    slug: "testigo-motor-encendido-que-hacer",
    title: "Testigo del motor encendido: ¿qué hacer?",
    description:
      "Guía paso a paso ante el testigo del motor encendido: colores, códigos de avería, reflejos inmediatos y cuándo ir al taller.",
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
      "Lista 2026 para pasar la ITV a la primera: prediagnóstico OBD, emisiones diésel, frenos, iluminación y segundas inspecciones.",
    date: "2026-04-10",
    author: "AutoDiag EU",
    readingTime: 10,
    category: "Guía ITV",
    locale: "es",
  },
  {
    slug: "10-codigos-averia-frecuentes-europa",
    title: "Los 10 códigos de avería OBD2 más frecuentes en Europa",
    description:
      "Top 10 de códigos de avería OBD2 en coches europeos: P0420, P0171, P0300 y 7 más. Causas, costes de reparación y soluciones concretas.",
    date: "2026-04-10",
    author: "AutoDiag EU",
    readingTime: 11,
    category: "Códigos de avería",
    locale: "es",
  },
  {
    slug: "leer-codigos-obd2-con-movil",
    title: "Cómo leer códigos OBD2 con tu móvil",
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
    title: "¿Cuánto cuesta reparar un catalizador (P0420)?",
    description:
      "Tabla de precios real 2026 para reparar un código P0420 en España: sonda lambda, catalizador de recambio, original, mano de obra y trampas que evitar.",
    date: "2026-04-10",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Costes de reparación",
    locale: "es",
  },
  {
    slug: "como-leer-codigos-fallo-obd2",
    title: "Cómo leer un código de fallo OBD2 — guía completa",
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
      "Traqueteo, zumbido, silbido, golpeteo, chirrido: descubre lo que cada ruido del motor significa y cuándo actuar.",
    date: "2026-03-05",
    author: "AutoDiag EU",
    readingTime: 7,
    category: "Diagnóstico",
    locale: "es",
  },
  {
    slug: "obd2-entender-en-5-minutos",
    title: "OBD2: todo lo que necesitas saber en 5 minutos",
    description:
      "El OBD2 explicado de forma sencilla: historia, funcionamiento, protocolos, dongles ELM327 y lo que puedes hacer con él.",
    date: "2026-02-28",
    author: "AutoDiag EU",
    readingTime: 6,
    category: "Tutorial",
    locale: "es",
  },
  {
    slug: "autodiag-vs-taller-ahorros",
    title: "AutoDiag EU o taller: ¿quién hace qué?",
    description:
      "Lo que puedes leer tú mismo con un adaptador OBD2, lo que solo puede hacer el taller y las preguntas que conviene hacer sobre el precio.",
    date: "2026-02-20",
    author: "AutoDiag EU",
    readingTime: 4,
    category: "Guía práctica",
    locale: "es",
  },
  /* ---- PT articles ---- */
  {
    slug: "luz-motor-acesa-o-que-fazer",
    title: "Luz do motor acesa: o que fazer?",
    description:
      "Guia passo a passo para a luz do motor acesa: cores, códigos de erro, reflexos imediatos e quando ir à oficina.",
    date: "2026-04-10",
    author: "AutoDiag EU",
    readingTime: 8,
    category: "Guia prático",
    locale: "pt",
  },
  {
    slug: "preparar-inspecao-2026",
    title: "Preparar a inspeção 2026: guia completo",
    description:
      "Checklist 2026 para passar a IPO à primeira: pré-diagnóstico OBD, emissões a gasóleo, travões, iluminação e reinspeções.",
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
    category: "Códigos de erro",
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
    title: "Quanto custa reparar um catalisador (P0420)?",
    description:
      "Tabela de preços real 2026 para reparar um código P0420 em Portugal: sonda lambda, catalisador de substituição, original, mão de obra e armadilhas a evitar.",
    date: "2026-04-10",
    author: "AutoDiag EU",
    readingTime: 9,
    category: "Custos de reparação",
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
    category: "Guia prático",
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
    category: "Diagnóstico",
    locale: "pt",
  },
  {
    slug: "obd2-compreender-em-5-minutos",
    title: "OBD2: tudo o que precisa de saber em 5 minutos",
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
    title: "AutoDiag EU ou oficina: quem faz o quê?",
    description:
      "O que pode ler sozinho com um adaptador OBD2, o que só a oficina pode fazer e as perguntas a fazer sobre o preço.",
    date: "2026-02-20",
    author: "AutoDiag EU",
    readingTime: 4,
    category: "Guia prático",
    locale: "pt",
  },
  /* ---- DE, ES, PT : 45 articles du 29/12/2026 ---- */
  {
    slug: "diesel-hu-au-vorbereiten",
    title: "Diesel zur HU und AU: so bereiten Sie sich vor",
    description:
      "Partikelzählung ab Euro 6, Trübungsmessung bei älteren Dieseln, AdBlue und Warnleuchten: was die AU prüft und was Sie vorher selbst tun können.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 3,
    category: "TÜV-Ratgeber",
    locale: "de",
  },
  {
    slug: "preparar-itv-diesel",
    title: "Preparar la ITV de un coche diésel: qué se mide y qué revisar antes",
    description:
      "Límites de opacidad según la antigüedad del coche, filtro de partículas, AdBlue y testigos: lo que mira la ITV en un diésel y lo que puedes comprobar tú antes.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 4,
    category: "Guía ITV",
    locale: "es",
  },
  {
    slug: "preparar-inspecao-diesel",
    title: "Preparar a inspeção de um carro a gasóleo: o que verificar antes",
    description:
      "Fumo, filtro de partículas, AdBlue e luzes avisadoras: o que a inspeção vê num carro a gasóleo e o que pode confirmar antes de lá ir.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 3,
    category: "Guia IPO",
    locale: "pt",
  },
  {
    slug: "teuerste-autopannen-vermeiden",
    title: "Teure Autopannen: welche es sind und wie Sie sie vermeiden",
    description:
      "Zahnriemen, Turbolader, Automatikgetriebe, Partikelfilter: warum manche Reparaturen so teuer werden, welche Zeichen vorher kommen und was wirklich vorbeugt.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 3,
    category: "Reparaturkosten",
    locale: "de",
  },
  {
    slug: "averias-mas-caras-como-evitarlas",
    title: "Las averías más caras del coche y cómo evitarlas",
    description:
      "Correa de distribución, turbo, cambio automático, filtro de partículas: por qué salen tan caras, qué señales dan antes y qué previene de verdad.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 3,
    category: "Costes de reparación",
    locale: "es",
  },
  {
    slug: "avarias-mais-caras-como-evitar",
    title: "As avarias mais caras do carro e como as evitar",
    description:
      "Correia de distribuição, turbo, caixa automática, filtro de partículas: porque ficam tão caras, que sinais dão antes e o que previne mesmo.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 3,
    category: "Custos de reparação",
    locale: "pt",
  },
  {
    slug: "gebrauchtwagen-kaufen-checkliste",
    title: "Gebrauchtwagen kaufen: die Checkliste für die Besichtigung",
    description:
      "Papiere, Kilometerstand, Karosserie, Kaltstart, Fehlercodes und Probefahrt: was Sie vor dem Kauf prüfen und wann Sie besser gehen.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 3,
    category: "Gebrauchtkauf",
    locale: "de",
  },
  {
    slug: "comprar-coche-segunda-mano-lista",
    title: "Comprar un coche de segunda mano: la lista para la visita",
    description:
      "Documentos, kilómetros, carrocería, arranque en frío, códigos y prueba en carretera: qué comprobar antes de comprar y cuándo es mejor irse.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 3,
    category: "Compra de ocasión",
    locale: "es",
  },
  {
    slug: "comprar-carro-usado-lista",
    title: "Comprar um carro usado: a lista para a visita",
    description:
      "Documentos, quilómetros, carroçaria, arranque a frio, códigos e teste na estrada: o que verificar antes de comprar e quando é melhor ir embora.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 3,
    category: "Compra de usado",
    locale: "pt",
  },
  {
    slug: "esp-leuchte-an-ursachen",
    title: "ESP-Leuchte an: Ursachen und was Sie tun sollten",
    description:
      "Raddrehzahlsensor, Lenkwinkelsensor, Bremslichtschalter oder schwache Batterie: warum die ESP-Leuchte angeht und wie Sie bis zur Werkstatt sicher fahren.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 3,
    category: "Diagnose",
    locale: "de",
  },
  {
    slug: "testigo-esp-encendido-causas",
    title: "Testigo ESP encendido: causas y qué hacer",
    description:
      "Sensor de rueda, sensor del volante, interruptor de freno o batería baja: por qué se enciende el testigo ESP y cómo circular con seguridad hasta el taller.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 3,
    category: "Diagnóstico",
    locale: "es",
  },
  {
    slug: "luz-esp-acesa-causas",
    title: "Luz ESP acesa: causas e o que fazer",
    description:
      "Sensor de roda, sensor do volante, interruptor do travão ou bateria fraca: porque acende a luz ESP e como conduzir em segurança até à oficina.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 3,
    category: "Diagnóstico",
    locale: "pt",
  },
  {
    slug: "oellampe-an-weiterfahren-oder-anhalten",
    title: "Öllampe an: sofort anhalten oder weiterfahren?",
    description:
      "Rot heißt anhalten und Motor aus, Gelb heißt Ölstand prüfen. Was die beiden Leuchten bedeuten und was Sie in den ersten Minuten tun.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 3,
    category: "Diagnose",
    locale: "de",
  },
  {
    slug: "testigo-aceite-encendido-que-hacer",
    title: "Testigo de aceite encendido: ¿parar o seguir?",
    description:
      "Rojo significa parar y apagar el motor; amarillo, comprobar el nivel. Qué indica cada testigo y qué hacer en los primeros minutos.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 3,
    category: "Diagnóstico",
    locale: "es",
  },
  {
    slug: "luz-oleo-acesa-o-que-fazer",
    title: "Luz do óleo acesa: parar ou continuar?",
    description:
      "Vermelho significa parar e desligar o motor; amarelo, verificar o nível. O que indica cada luz e o que fazer nos primeiros minutos.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 3,
    category: "Diagnóstico",
    locale: "pt",
  },
  {
    slug: "hoher-kraftstoffverbrauch-ursachen",
    title: "Hoher Kraftstoffverbrauch: Ursachen finden, Schritt für Schritt",
    description:
      "Erst messen, dann die einfachen Dinge prüfen, dann die OBD2-Werte lesen: so finden Sie heraus, warum Ihr Auto mehr verbraucht als früher.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 3,
    category: "Diagnose",
    locale: "de",
  },
  {
    slug: "consumo-alto-combustible-causas",
    title: "El coche gasta mucho: encuentra la causa paso a paso",
    description:
      "Primero medir, luego descartar lo sencillo y después leer los valores OBD2: así averiguas por qué tu coche consume más que antes.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 3,
    category: "Diagnóstico",
    locale: "es",
  },
  {
    slug: "consumo-alto-combustivel-causas",
    title: "O carro gasta muito: encontre a causa passo a passo",
    description:
      "Primeiro medir, depois excluir o mais simples e só então ler os valores OBD2: assim descobre porque o seu carro consome mais do que antes.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 3,
    category: "Diagnóstico",
    locale: "pt",
  },
  {
    slug: "katalysator-verstopft-symptome",
    title: "Katalysator verstopft: Symptome, Prüfung und Ursachen",
    description:
      "Leistungsverlust, Hitze unter dem Auto, fauliger Geruch: woran Sie einen verstopften Katalysator erkennen und warum zuerst die Ursache repariert werden muss.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 3,
    category: "Diagnose",
    locale: "de",
  },
  {
    slug: "catalizador-obstruido-sintomas",
    title: "Catalizador obstruido: síntomas, comprobación y causas",
    description:
      "Pérdida de fuerza, calor bajo el coche, olor a huevo podrido: cómo reconocer un catalizador obstruido y por qué hay que reparar antes la causa.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 3,
    category: "Diagnóstico",
    locale: "es",
  },
  {
    slug: "catalisador-entupido-sintomas",
    title: "Catalisador entupido: sintomas, verificação e causas",
    description:
      "Perda de força, calor debaixo do carro, cheiro a ovo podre: como reconhecer um catalisador entupido e porque é preciso reparar primeiro a causa.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 3,
    category: "Diagnóstico",
    locale: "pt",
  },
  {
    slug: "autobatterie-schwach-anzeichen",
    title: "Autobatterie schwach: Anzeichen erkennen und richtig messen",
    description:
      "Zäher Start, Start-Stopp ohne Funktion, mehrere Warnleuchten: so erkennen Sie eine schwache Batterie, messen sie selbst und wählen den richtigen Ersatz.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 3,
    category: "Diagnose",
    locale: "de",
  },
  {
    slug: "bateria-coche-debil-senales",
    title: "Batería del coche débil: señales y cómo medirla",
    description:
      "Arranque lento, Start-Stop que no actúa, varios testigos: cómo reconocer una batería débil, medirla tú mismo y elegir la de recambio.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 3,
    category: "Diagnóstico",
    locale: "es",
  },
  {
    slug: "bateria-carro-fraca-sinais",
    title: "Bateria do carro fraca: sinais e como medir",
    description:
      "Arranque lento, Start-Stop que não atua, várias luzes: como reconhecer uma bateria fraca, medi-la em casa e escolher a substituta.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 3,
    category: "Diagnóstico",
    locale: "pt",
  },
  {
    slug: "auto-vorbeugend-pruefen",
    title: "Auto vorbeugend prüfen: kleine Mängel finden, bevor sie teuer werden",
    description:
      "Welche kleinen Defekte große Schäden auslösen, was Sie jeden Monat selbst prüfen können und in welcher Reihenfolge Sie Reparaturen angehen.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 3,
    category: "Vorbeugung",
    locale: "de",
  },
  {
    slug: "revision-preventiva-coche",
    title: "Revisar el coche a tiempo: detecta lo pequeño antes de que salga caro",
    description:
      "Qué pequeños fallos provocan grandes daños, qué puedes mirar tú cada mes y en qué orden conviene reparar.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 3,
    category: "Prevención",
    locale: "es",
  },
  {
    slug: "verificacao-preventiva-carro",
    title: "Verificar o carro a tempo: detete o pequeno antes de ficar caro",
    description:
      "Que pequenas falhas provocam grandes estragos, o que pode ver sozinho todos os meses e por que ordem convém reparar.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 3,
    category: "Prevenção",
    locale: "pt",
  },
  {
    slug: "fluessigkeit-unter-dem-auto",
    title: "Fleck unter dem Auto: was tropft da, und darf ich noch fahren?",
    description:
      "Karton unter das Auto legen, Farbe und Stelle ansehen, Dringlichkeit einschätzen: so gehen Sie mit einem Fleck unter dem Auto richtig um.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 3,
    category: "Sichtprüfung",
    locale: "de",
  },
  {
    slug: "mancha-debajo-del-coche",
    title: "Mancha debajo del coche: ¿qué gotea y puedo seguir conduciendo?",
    description:
      "Pon un cartón, mira el color y el lugar y valora la urgencia: qué hacer cuando aparece una mancha debajo del coche.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 3,
    category: "Revisión visual",
    locale: "es",
  },
  {
    slug: "mancha-debaixo-do-carro",
    title: "Mancha debaixo do carro: o que pinga e posso continuar a conduzir?",
    description:
      "Ponha um cartão, veja a cor e o local e avalie a urgência: o que fazer quando aparece uma mancha debaixo do carro.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 3,
    category: "Verificação visual",
    locale: "pt",
  },
  {
    slug: "reifenverschleiss-ursachen",
    title: "Reifen einseitig abgefahren: was das Verschleißbild verrät",
    description:
      "Mitte, Schultern, Innenseite oder Wellen: jedes Verschleißbild hat eine typische Ursache. So lesen Sie Ihre Reifen und messen das Profil richtig.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 3,
    category: "Sichtprüfung",
    locale: "de",
  },
  {
    slug: "desgaste-neumaticos-causas",
    title: "Neumáticos gastados por un lado: qué indica cada desgaste",
    description:
      "Centro, bordes, cara interior u ondas: cada tipo de desgaste tiene una causa típica. Aprende a leer tus neumáticos y a medir bien el dibujo.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 3,
    category: "Revisión visual",
    locale: "es",
  },
  {
    slug: "desgaste-pneus-causas",
    title: "Pneus gastos de um lado: o que indica cada desgaste",
    description:
      "Centro, bordos, face interior ou ondas: cada tipo de desgaste tem uma causa típica. Aprenda a ler os seus pneus e a medir bem o piso.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 3,
    category: "Verificação visual",
    locale: "pt",
  },
  {
    slug: "sichtpruefung-auto-5-punkte",
    title: "Sichtprüfung in fünf Punkten: zehn Minuten im Monat",
    description:
      "Boden, Reifen, Bremsen, Motorraum, Licht: eine feste Runde um das Auto ohne Werkzeug, mit klaren Grenzen für das, was nicht warten darf.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 3,
    category: "Vorbeugung",
    locale: "de",
  },
  {
    slug: "revision-visual-coche-5-puntos",
    title: "Revisión visual en cinco puntos: diez minutos al mes",
    description:
      "Suelo, neumáticos, frenos, motor y luces: una vuelta fija alrededor del coche, sin herramientas, con límites claros para lo que no puede esperar.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 3,
    category: "Prevención",
    locale: "es",
  },
  {
    slug: "verificacao-visual-carro-5-pontos",
    title: "Verificação visual em cinco pontos: dez minutos por mês",
    description:
      "Chão, pneus, travões, motor e luzes: uma volta fixa ao carro, sem ferramentas, com limites claros para o que não pode esperar.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 3,
    category: "Prevenção",
    locale: "pt",
  },
  {
    slug: "farbe-der-fluessigkeit-leck",
    title: "Auslaufende Flüssigkeit: was Farbe, Geruch und Stelle verraten",
    description:
      "Motoröl, Kühlmittel, Bremsflüssigkeit, Getriebeöl oder Kraftstoff: wie Sie die Flüssigkeiten am Auto unterscheiden und welche gefährlich sind.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 3,
    category: "Sichtprüfung",
    locale: "de",
  },
  {
    slug: "color-fluido-fuga-coche",
    title: "Fuga en el coche: qué dicen el color, el olor y el lugar",
    description:
      "Aceite, refrigerante, líquido de frenos, aceite del cambio o combustible: cómo distinguir los líquidos del coche y cuáles son peligrosos.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 3,
    category: "Revisión visual",
    locale: "es",
  },
  {
    slug: "cor-fluido-fuga-carro",
    title: "Fuga no carro: o que dizem a cor, o cheiro e o local",
    description:
      "Óleo, líquido de refrigeração, líquido dos travões, óleo da caixa ou combustível: como distinguir os líquidos do carro e quais são perigosos.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 3,
    category: "Verificação visual",
    locale: "pt",
  },
  {
    slug: "fahrgestellnummer-vin-lesen",
    title: "Fahrgestellnummer (VIN): wo sie steht und was sie verrät",
    description:
      "17 Zeichen, die Ihr Auto eindeutig bezeichnen: wo Sie die Fahrgestellnummer finden, was sie aussagt und woher Sie die Vorgeschichte bekommen.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 3,
    category: "Gebrauchtkauf",
    locale: "de",
  },
  {
    slug: "numero-bastidor-vin-leer",
    title: "Número de bastidor (VIN): dónde está y qué dice",
    description:
      "17 caracteres que identifican tu coche: dónde encontrar el número de bastidor, qué información contiene y cómo conseguir el historial.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 3,
    category: "Compra de ocasión",
    locale: "es",
  },
  {
    slug: "numero-chassis-vin-ler",
    title: "Número de chassis (VIN): onde está e o que diz",
    description:
      "17 caracteres que identificam o seu carro: onde encontrar o número de chassis, que informação contém e como obter o histórico.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 3,
    category: "Compra de usado",
    locale: "pt",
  },
  {
    slug: "bremsbelaege-bremsscheiben-verschleiss",
    title: "Bremsbeläge und Bremsscheiben: Verschleiß selbst erkennen",
    description:
      "Durch die Felge schauen, Geräusche deuten, Rillen und Hitzespuren erkennen: woran Sie sehen, dass die Bremsen in die Werkstatt müssen.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 3,
    category: "Sichtprüfung",
    locale: "de",
  },
  {
    slug: "desgaste-pastillas-discos-freno",
    title: "Pastillas y discos de freno: reconoce el desgaste",
    description:
      "Mirar a través de la llanta, interpretar los ruidos y ver surcos o marcas de calor: cómo saber que los frenos necesitan taller.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 3,
    category: "Revisión visual",
    locale: "es",
  },
  {
    slug: "desgaste-pastilhas-discos-travao",
    title: "Pastilhas e discos de travão: reconheça o desgaste",
    description:
      "Ver através da jante, interpretar os ruídos e notar sulcos ou marcas de calor: como saber que os travões precisam de oficina.",
    date: "2026-12-29",
    author: "AutoDiag EU",
    readingTime: 3,
    category: "Verificação visual",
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

export { getBlogAlternates } from "./blog-groups";
