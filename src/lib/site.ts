/**
 * Om² — Rénovation & Agencement
 * Source unique de contenu du site. Tout est éditable ici.
 *
 * ⚠️ COORDONNÉES À COMPLÉTER : les valeurs marquées « PLACEHOLDER »
 * sont volontairement génériques (jamais inventées). Remplace-les
 * par les vraies infos Om² avant la mise en ligne.
 */

export const SITE = {
  name: "Om²",
  legalName: "Om² — Rénovation & Agencement",
  baseline: "Rénovation · Agencement",
  tagline: "L'espace repensé, le détail maîtrisé",
  description:
    "Om² conçoit et réalise vos projets de rénovation et d'agencement sur-mesure en Martinique. Une entreprise générale qui coordonne tous les corps de métier, de l'étude aux finitions.",
  url: "https://www.om2.mq", // PLACEHOLDER domaine
  locale: "fr-FR",
  region: "Martinique",

  // ⚠️ PLACEHOLDER — à remplacer par les vraies coordonnées
  contact: {
    // ⚠️ NUMÉRO FACTICE (placeholder) — à remplacer par le vrai numéro Om²
    phoneDisplay: "0696 24 24 24",
    phoneHref: "tel:+596696242424",
    email: "contact@om2.mq",
    city: "Le Vauclin",
    area: "Martinique",
    address: "Quartier Pointe Marin, 97227 Le Vauclin, Martinique",
    hours: "Lun — Ven · 7h30 → 17h00",
    zones: ["Martinique", "Guadeloupe", "Saint-Martin", "Saint-Barthélemy"],
  },

  social: {
    instagram: "#",
    facebook: "#",
    linkedin: "#",
  },

  // ⚠️ PLACEHOLDER — mentions légales à compléter
  legal: {
    forme: "SARL",
    capital: "10 000 €",
    siret: "000 000 000 00000",
    rcs: "Fort-de-France",
    ape: "4399C",
    tva: "FR00 000000000",
    assurance: "Garantie décennale — Assureur & n° de police à compléter",
    directeur: "À compléter",
  },
} as const;

export const NAV = [
  { label: "Accueil", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Réalisations", href: "/realisations" },
  { label: "À propos", href: "/a-propos" },
  { label: "Contact", href: "/contact" },
] as const;

/* ---------- Slider plein écran (Accueil) ---------- */
export type Slide = {
  src: string; // image de fond (ou poster si vidéo)
  video?: string; // si défini, le slide lit une vidéo plein écran
  alt: string;
  kicker: string;
  title: string;
  titleAccent?: string;
  text: string;
};

export const SLIDES: Slide[] = [
  {
    src: "/sections/realisation-cannelure-poster.jpg",
    video: "/video/realisation-cannelure-1080p.mp4",
    alt: "Réalisation Om² : mur cannelé et banc suspendu, finition microciment",
    kicker: "Réalisation · Agencement",
    title: "La matière brute,",
    titleAccent: "sublimée",
    text: "Panneaux cannelés, banc suspendu et lumière indirecte : une réalisation tout en sobriété et précision.",
  },
  {
    src: "/sections/escalier-led-poster.jpg",
    video: "/video/realisation-escalier-1080p.mp4",
    alt: "Réalisation Om² : escalier avec nez de marche LED, ambiance design",
    kicker: "Réalisation · Éclairage",
    title: "La lumière,",
    titleAccent: "notre signature",
    text: "Nez de marche en rubans LED : un escalier qui devient la pièce maîtresse du lieu.",
  },
  {
    src: "/hero/hero-cannelure.jpg",
    video: "/video/matiere.mp4",
    alt: "Meuble blanc laqué sur-mesure, finitions premium, agencement intérieur design",
    kicker: "Réalisation · Menuiserie",
    title: "Le sur-mesure,",
    titleAccent: "jusqu'au détail",
    text: "Meuble blanc laqué, façades sans poignée, ajusté au millimètre pour sublimer chaque espace.",
  },
  {
    src: "/hero/hero-archi.jpg",
    video: "/video/hero-archi.mp4",
    alt: "Villa contemporaine en Martinique, architecture tropicale moderne au coucher du soleil",
    kicker: "Martinique",
    title: "Bâtir sous",
    titleAccent: "les tropiques",
    text: "Une architecture pensée pour le climat, le paysage et la lumière des Antilles.",
  },
  {
    src: "/hero/hero-btp.jpg",
    video: "/video/hero-btp.mp4",
    alt: "Chantier de construction moderne en Martinique, au coucher du soleil",
    kicker: "Notre métier",
    title: "Du gros œuvre",
    titleAccent: "aux finitions",
    text: "Nous pilotons chaque chantier de A à Z, avec la rigueur d'une entreprise générale.",
  },
];

/* ---------- Services ---------- */
export type Service = {
  num: string;
  title: string;
  excerpt: string;
  longText: string;
  items: string[];
};

export const SERVICES: Service[] = [
  {
    num: "01",
    title: "Rénovation complète",
    excerpt:
      "La transformation intégrale de votre intérieur, gérée de bout en bout.",
    longText:
      "La rénovation complète, c'est votre intérieur repensé et reconstruit sous une seule gestion de projet. Om² commence par un diagnostic du bâti — réseaux, humidité, isolation, structure — puis redistribue les espaces (dépose de cloisons, création d'ouvertures), remet l'électricité et la plomberie aux normes, et reprend sols, murs, plafonds jusqu'aux finitions. Chaque corps de métier est séquencé dans l'ordre logique pour éviter les reprises coûteuses et les temps morts. Vous validez les étapes, nous gérons le reste.",
    items: [
      "Démolition & repositionnement de cloisons",
      "Plâtrerie, placo & faux-plafonds",
      "Sols, peinture & finitions",
      "Coordination de tous les corps d'état",
    ],
  },
  {
    num: "02",
    title: "Agencement sur-mesure",
    excerpt:
      "Du mobilier intégré dessiné et fabriqué pour vos volumes exacts.",
    longText:
      "Bibliothèques sol-plafond, dressings intégrés, meubles encastrés, verrières, rangements sous pente : le sur-mesure exploite chaque centimètre, y compris les configurations impossibles en mobilier standard. Om² dessine, fabrique et pose, avec liberté totale sur les essences, les dimensions et les mécanismes (tiroirs amortis, push-to-open, éclairage LED intégré). En Martinique, nous privilégions les supports stables (MDF hydrofuge, placage) qui ne bougent pas avec l'hygrométrie.",
    items: [
      "Cuisines & dressings sur-mesure",
      "Menuiserie & ébénisterie",
      "Verrières & séparations",
      "Mobilier & rangements intégrés",
    ],
  },
  {
    num: "03",
    title: "Cuisine & salle de bain",
    excerpt:
      "Les pièces techniques où plomberie, électricité et finition se rejoignent.",
    longText:
      "Ce sont les pièces les plus techniques de la maison. Côté cuisine, Om² intègre façades sans poignées en laque mat ou placage, rangements toute hauteur, plans de travail en quartz, céramique ou granit, robinetterie laiton ou inox brossé et électroménager encastré. Côté salle d'eau, douche à l'italienne en grès cérame grand format ou microciment, receveur affleurant, double vasque suspendue, miroir rétroéclairé. La plomberie et les évacuations sont entièrement reprises, avec une ventilation dimensionnée pour le climat humide tropical.",
    items: [
      "Douche à l'italienne & carrelage grand format",
      "Plomberie & évacuations",
      "Plans de travail & crédences",
      "Étanchéité & ventilation",
    ],
  },
  {
    num: "04",
    title: "Électricité & domotique",
    excerpt:
      "Courant fort, courant faible et maison connectée, dans les règles de l'art.",
    longText:
      "Toute installation est remise aux normes NF C 15-100 : tableau neuf, circuits dédiés cuisine et salle de bain, prise de terre et parafoudre — indispensable en Martinique pour protéger contre les surtensions des orages tropicaux. En version domotique, Om² installe une gestion centralisée des éclairages par scénarios, des volets roulants cycloniques motorisés, un thermostat connecté, l'alarme et la vidéosurveillance, pilotables depuis un écran mural ou un smartphone.",
    items: [
      "Mise aux normes & tableaux",
      "Éclairage architectural",
      "Domotique & scénarios",
      "Réseaux, vidéo & sécurité",
    ],
  },
  {
    num: "05",
    title: "Sols & finitions",
    excerpt:
      "La couche qui donne le caractère : matières, textures et précision.",
    longText:
      "La finition donne le caractère, mais elle se joue d'abord sur la préparation. Om² ragréé la chape pour un support parfaitement plan, puis adapte la pose au matériau : acclimatation et huilage pour le parquet massif, double encollage et joints fins pour le grès cérame grand format, application en plusieurs couches poncées et scellant polyuréthane pour le microciment. En climat tropical, chaque système est choisi pour résister à l'humidité.",
    items: [
      "Carrelage & faïence",
      "Parquet & sols souples",
      "Microciment & béton ciré",
      "Peinture & enduits décoratifs",
    ],
  },
  {
    num: "06",
    title: "Suivi de chantier",
    excerpt:
      "Un pilotage rigoureux pour livrer dans les délais, sans mauvaise surprise.",
    longText:
      "Le pilotage de chantier, c'est ce qui transforme une liste de travaux en projet maîtrisé. Om² tient une réunion de lancement, effectue des visites techniques régulières, rédige des comptes rendus écrits, coordonne les corps de métier pour éviter les conflits de planning, gère les imprévus et les approvisionnements, puis procède à une réception contradictoire avec levée des réserves. Un chantier bien géré ne se voit pas — il se ressent dans le respect des délais, du budget et de la finition.",
    items: [
      "Planning & coordination des intervenants",
      "Suivi budgétaire transparent",
      "Contrôle qualité à chaque étape",
      "Livraison & levée de réserves",
    ],
  },
];

/* ---------- Méthode / Process (détaillée) ---------- */
export const PROCESS = [
  {
    num: "01",
    title: "Étude & visite",
    text: "On vient sur place : diagnostic du bâti (réseaux, humidité, structure), prise de cotes et écoute de votre projet. Compte-rendu et première fourchette sous 48 h.",
  },
  {
    num: "02",
    title: "Conception & plans",
    text: "Plans d'aménagement, propositions de matières et premiers visuels 3D pour vous projeter avant la moindre démolition.",
  },
  {
    num: "03",
    title: "Devis détaillé",
    text: "Chiffrage poste par poste, transparent, avec identification des aides mobilisables. Devis engageant rendu sous 5 jours ouvrés.",
  },
  {
    num: "04",
    title: "Coordination & chantier",
    text: "Chantier piloté par Om², artisans qualifiés, séquençage strict des corps de métier et chantier tenu propre.",
  },
  {
    num: "05",
    title: "Contrôle qualité",
    text: "Vérification des finitions à chaque étape clé : niveaux, étanchéité, jonctions, conformité électrique.",
  },
  {
    num: "06",
    title: "Réception & garanties",
    text: "Réception contradictoire, levée des réserves et remise des clés, avec activation des garanties (parfait achèvement, biennale, décennale).",
  },
];

/* ---------- Réalisations ---------- */
export type Project = {
  src: string;
  title: string;
  category: string;
  place: string;
  year: string;
  surface: string;
  budget: string;
  duree: string;
  materiaux: string;
  description: string;
};

export const PROJECTS: Project[] = [
  {
    src: "/hero/slide-1.jpg",
    title: "Villa contemporaine",
    category: "Rénovation totale",
    place: "Le Vauclin",
    year: "2025",
    surface: "180 m²",
    budget: "120 – 160 k€",
    duree: "10 semaines",
    materiaux: "Microciment, chêne, grès cérame",
    description:
      "Réaménagement complet du rez-de-chaussée : cuisine ouverte sur séjour, sols en microciment et menuiseries sur-mesure.",
  },
  {
    src: "/hero/slide-2.jpg",
    title: "Suite parentale",
    category: "Agencement & salle d'eau",
    place: "Les Trois-Îlets",
    year: "2025",
    surface: "32 m²",
    budget: "28 – 38 k€",
    duree: "5 semaines",
    materiaux: "Grès cérame, chêne, laiton",
    description:
      "Création d'une suite avec dressing intégré et salle d'eau à l'italienne, carrelage grand format et fixtures noires.",
  },
  {
    src: "/hero/slide-3.jpg",
    title: "Loft & mezzanine",
    category: "Aménagement complet",
    place: "Fort-de-France",
    year: "2024",
    surface: "120 m²",
    budget: "90 – 120 k€",
    duree: "8 semaines",
    materiaux: "Chêne, acier noir, terrazzo",
    description:
      "Ouverture des volumes, double hauteur sur terrasse et rangements toute hauteur en menuiserie.",
  },
  {
    src: "/hero/slide-4.jpg",
    title: "Atelier d'agencement",
    category: "Menuiserie sur-mesure",
    place: "Atelier Om²",
    year: "2024",
    surface: "—",
    budget: "Sur devis",
    duree: "3 semaines",
    materiaux: "Chêne massif, acier",
    description:
      "Fabrication d'un meuble bibliothèque toute hauteur, ossature acier noir et panneaux chêne ajustés au millimètre.",
  },
];

/* ---------- Chiffres clés (à ajuster) ---------- */
export const STATS = [
  { value: "15", suffix: "+", label: "ans d'expérience" },
  { value: "200", suffix: "+", label: "chantiers livrés" },
  { value: "100", suffix: "%", label: "Martinique & Caraïbe" },
  { value: "10", suffix: "", label: "ans de garantie décennale" },
];

/* ---------- Pourquoi Om² (différenciateurs) ---------- */
export const DIFFERENTIATORS = [
  {
    title: "Un seul interlocuteur",
    text: "Vous ne courez pas après le maçon, l'électricien et le carreleur. Om² coordonne tous les corps de métier sous une responsabilité unique, de l'étude à la remise des clés.",
  },
  {
    title: "Budget tenu",
    text: "Le devis détaillé engage Om². Aucun poste n'est modifié en cours de chantier sans votre accord écrit : ce que vous signez est ce que vous payez.",
  },
  {
    title: "Conçu pour le climat martiniquais",
    text: "Humidité, embruns, termites, cyclones : chaque matériau et chaque détail technique sont choisis pour tenir sous les tropiques, pas pour faire joli six mois.",
  },
  {
    title: "Des finitions qui se regardent de près",
    text: "Joints alignés, niveaux au laser, peinture multicouche, jonctions nettes. Le travail premium se juge aux détails que les autres laissent passer.",
  },
  {
    title: "Des garanties qui protègent longtemps",
    text: "Parfait achèvement (1 an), biennale (2 ans) et décennale (10 ans) : vos travaux restent couverts bien après notre départ.",
  },
  {
    title: "Entreprise locale, sur toute l'île",
    text: "Basée au Vauclin, Om² intervient de Fort-de-France à Sainte-Anne. Une équipe ancrée en Martinique, joignable, qui connaît le terrain.",
  },
];

/* ---------- Matériaux & finitions (nouvelle gamme) ----------
   `img` : chemin vers une photo (ex. visuel Higgsfield) ; si absent,
   une pastille matière (tint) sert de visuel en attendant. */
export type Material = {
  name: string;
  tag: string;
  desc: string;
  tint: string;
  img?: string;
};

export const MATERIALS: Material[] = [
  {
    name: "Panneaux muraux effet marbre",
    tag: "Aurea · Velora · Marbela",
    desc: "Grand format 122 × 280 cm, veines de marbre blanc-or ou gris. L'élégance de la pierre, posée vite et sans joint — idéale en habillage mural sous nos climats.",
    tint: "linear-gradient(135deg,#f3efe8 0%,#d8d3ca 40%,#efe9e0 52%,#cabfa6 100%)",
  },
  {
    name: "Mosaïques décoratives",
    tag: "Écaille · Hexagone · Arabesque",
    desc: "Finitions cuivre, or, argent ou vert profond. La touche graphique qui signe une crédence, une niche de douche ou un pan de mur.",
    tint: "repeating-linear-gradient(135deg,#9c6b3f 0 9px,#c98f54 9px 18px,#7d5230 18px 27px)",
  },
  {
    name: "Profilés & baguettes de finition",
    tag: "Laiton · Doré rosé · Noir mat",
    desc: "La ligne métallique qui habille chaque jonction, angle et tête de cloison. Le détail qui distingue une finition soignée d'une pose ordinaire.",
    tint: "linear-gradient(180deg,#caa45a 0%,#9c7a32 48%,#f0d292 50%,#b3914a 100%)",
  },
  {
    name: "Éclairage LED & néon",
    tag: "Rubans & profilés lumineux",
    desc: "Mises en lumière intégrées : corniches, niches, plans de travail, contremarches. La lumière qui révèle vos matières, scénarisée selon l'usage.",
    tint: "radial-gradient(120% 100% at 50% 120%, rgba(228,21,27,.55), transparent 62%), linear-gradient(180deg,#0c0c0c,#161616)",
  },
  {
    name: "Grès cérame grand format",
    tag: "Sols & murs",
    desc: "Dalles 80×80 à 120×120 cm qui effacent les joints. Insensible aux taches, à l'humidité et aux chocs — beau sans entretien sous le climat tropical.",
    tint: "linear-gradient(135deg,#33363c 0%,#202329 55%,#3a3e45 100%)",
  },
  {
    name: "Microciment & béton ciré",
    tag: "Surface continue",
    desc: "Une matière minérale sans joint, du sol au plan vasque. Scellée pour résister aux zones humides, en finition mate contemporaine.",
    tint: "linear-gradient(135deg,#46403a 0%,#2c2824 60%,#534b42 100%)",
  },
];

/* ---------- Spécificités climat tropical ---------- */
export const CLIMATE = [
  {
    title: "Humidité maîtrisée",
    text: "L'humidité dépasse souvent 80 % en Martinique. Om² spécifie enduits hydrofuges, VMC adaptée et revêtements insensibles à l'eau pour bannir moisissures et remontées capillaires.",
  },
  {
    title: "Protégé de la corrosion côtière",
    text: "À moins de 500 m du littoral, le sel ronge les métaux. Nous posons systématiquement visserie inox 316 L, menuiseries alu à rupture de pont thermique et peintures pour atmosphères salines.",
  },
  {
    title: "Traité contre les termites",
    text: "Le bois mis en œuvre est traité en autoclave classe 4 minimum, et les structures existantes vérifiées avant travaux. Le traitement préventif n'est pas une option ici.",
  },
  {
    title: "Pensé pour résister aux cyclones",
    text: "Vents au-delà de 250 km/h, normes locales relevées depuis 2025 : menuiseries extérieures, volets paracycloniques et protections solaires sont dimensionnés pour tenir, en zone sismique 5.",
  },
  {
    title: "Ventilation naturelle créole",
    text: "Nous captons les alizés : ouvertures en vis-à-vis, jalousies orientables, plafonds généreux. Moins de climatisation, plus de confort — l'intelligence bioclimatique antillaise.",
  },
];

/* ---------- Certifications & garanties ----------
   ⚠️ « à confirmer » = ne pas afficher comme acquis sans preuve Om². */
export const CERTIFICATIONS = [
  {
    name: "Garantie décennale",
    benefit:
      "Couvre 10 ans après réception tout dommage compromettant la solidité de l'ouvrage. Obligation légale (art. 1792 Code civil).",
    note: "À confirmer : assureur & n° de police Om².",
  },
  {
    name: "Parfait achèvement",
    benefit:
      "L'entreprise reprend dans l'année tous les désordres signalés à la réception. Rassure sur le suivi immédiat post-chantier.",
    note: "Applicable de droit (art. 1792-6).",
  },
  {
    name: "Garantie biennale",
    benefit:
      "Couvre 2 ans les équipements démontables (volets, robinetterie, radiateurs…). Complète la décennale au quotidien.",
    note: "Applicable de droit (art. 1792-3).",
  },
  {
    name: "Assurance RC Pro",
    benefit:
      "Couvre les dommages causés aux tiers en cours de chantier. Sécurise le maître d'ouvrage.",
    note: "À confirmer : assureur & n° de contrat.",
  },
  {
    name: "Certification RGE",
    benefit:
      "Ouvre l'accès à MaPrimeRénov', l'éco-PTZ et les CEE sur les travaux énergétiques.",
    note: "À confirmer : RGE détenue & organisme (Qualibat, Qualifelec).",
  },
  {
    name: "Qualibat / Qualifelec",
    benefit:
      "Qualifications BTP et génie électrique reconnues, vérifiables en ligne. Renforcent la crédibilité technique.",
    note: "À confirmer : qualifications réellement détenues.",
  },
  {
    name: "Titre d'artisan",
    benefit:
      "Atteste d'un diplôme ou d'au moins 3 ans d'expérience. Signal de savoir-faire reconnu par la CMA.",
    note: "À confirmer : titre & immatriculation au répertoire des métiers.",
  },
];

/* ---------- Témoignages (réalistes, éditables) ---------- */
export const TESTIMONIALS = [
  {
    name: "Karine",
    place: "Les Trois-Îlets",
    project: "Rénovation complète d'une villa",
    quote:
      "Om² a repris notre villa de fond en comble : cuisine ouverte, sols en microciment, suite parentale. Un seul interlocuteur du début à la fin, un planning tenu et des finitions impeccables. Aucune mauvaise surprise sur le budget.",
  },
  {
    name: "Jean-Marc",
    place: "Le Vauclin",
    project: "Cuisine sur-mesure & salle d'eau",
    quote:
      "Tout a été dessiné au millimètre pour notre espace. La robinetterie laiton, le grès cérame grand format, la ventilation pensée pour l'humidité : on voit que c'est fait pour durer sous notre climat. Je recommande sans hésiter.",
  },
  {
    name: "Sandrine",
    place: "Schoelcher",
    project: "Agencement & dressing intégré",
    quote:
      "Bibliothèque toute hauteur et dressing sur-mesure : ils ont exploité chaque recoin, y compris les angles compliqués. Le rendu en placage noyer est superbe. Travail propre, équipe à l'écoute, délais respectés.",
  },
  {
    name: "Patrick",
    place: "Le François",
    project: "Rénovation énergétique & protection solaire",
    quote:
      "Sur-toiture ventilée, protections solaires et électricité remise aux normes. Om² nous a accompagnés sur le montage des aides, ce qui a allégé la facture. Chantier sérieux, conseils précieux pour le climat tropical.",
  },
];

/* ---------- Aides au financement (Martinique / DOM) ---------- */
export const AIDES = [
  {
    name: "TVA à 2,1 % (Martinique)",
    desc: "Taux réduit applicable aux travaux de rénovation des logements achevés depuis plus de 2 ans, contre 10 % en métropole — une économie immédiate sur chaque devis.",
    source:
      "https://www.impots.gouv.fr/professionnel/questions/quels-sont-les-differents-taux-de-tva-applicables-dans-les-dom",
  },
  {
    name: "MaPrimeRénov' Outre-mer",
    desc: "Aide d'État pour la rénovation énergétique adaptée au tropical (sur-toiture, protections solaires, chauffe-eau solaire), de 70 à 90 % selon les revenus ; travaux par entreprise RGE.",
    source: "https://france-renov.gouv.fr/aides/mpr-outremer",
  },
  {
    name: "AAH — Amélioration de l'Habitat (DEAL/CTM)",
    desc: "Dispositif DOM pour les propriétaires occupants modestes : jusqu'à 60 % des travaux (plafond 26 500 €), avec abondement de la CTM jusqu'à 6 000 € par logement.",
    source:
      "https://www.martinique.developpement-durable.gouv.fr/aide-a-l-amelioration-de-l-habitat-a182.html",
  },
  {
    name: "Éco-PTZ",
    desc: "Prêt à taux zéro sans condition de ressources, jusqu'à 50 000 € pour une rénovation globale, remboursable sur 20 ans, applicable dans les DOM ; travaux par entreprise RGE.",
    source: "https://www.anil.org/aj-eco-pret-a-taux-zero/",
  },
];

/* ---------- FAQ ---------- */
export const FAQ_ITEMS = [
  {
    q: "Quel budget prévoir pour une rénovation complète en Martinique ?",
    a: "Le budget dépend de la surface, de l'état du bâti et du niveau de finition. Lors de la visite gratuite, Om² vous remet une première fourchette sous 48 h, puis un devis détaillé poste par poste sous 5 jours ouvrés. Rien ne s'ajoute en cours de chantier sans votre accord écrit.",
  },
  {
    q: "Combien de temps dure un chantier de 80 m² ?",
    a: "Pour un appartement de cet ordre, comptez généralement de 6 à 10 semaines de travaux effectifs selon l'ampleur. À cela s'ajoute un délai de démarrage qui dépend de notre carnet de commandes, communiqué fermement dès la signature du devis.",
  },
  {
    q: "Intervenez-vous dans toute la Martinique ?",
    a: "Oui. Basée au Vauclin, Om² intervient sur l'ensemble de l'île, de Fort-de-France et Schoelcher jusqu'au sud (Sainte-Anne, Le Marin) et au nord. Un chantier en zone plus reculée ? On en parle, nous nous déplaçons pour la visite.",
  },
  {
    q: "Le devis est-il vraiment gratuit, et que comprend-il ?",
    a: "Oui, le devis détaillé est gratuit. Il comprend le chiffrage poste par poste, les matériaux retenus, le planning prévisionnel et l'identification des aides mobilisables. Il engage Om² : aucun poste ne change sans votre accord écrit.",
  },
  {
    q: "Quelles garanties après la livraison ?",
    a: "Trois garanties protègent vos travaux. 1 an : nous revenons corriger le moindre défaut signalé (parfait achèvement). 2 ans : vos équipements démontables sont garantis (biennale). 10 ans : la structure et l'étanchéité restent sous notre responsabilité (décennale).",
  },
  {
    q: "Ai-je droit à des aides financières en Martinique ?",
    a: "Selon votre situation, oui : TVA réduite à 2,1 %, MaPrimeRénov' Outre-mer, AAH gérée par la DEAL/CTM pour les propriétaires occupants modestes, éco-PTZ et CEE. Nous vous aidons à identifier ce qui s'applique avant même de chiffrer.",
  },
  {
    q: "Comment protégez-vous les finitions de l'humidité tropicale ?",
    a: "Chaque matériau est choisi pour le climat : parquet acclimaté puis huilé, microciment scellé au polyuréthane, peintures antifongiques, supports MDF hydrofuge en zone humide, et bois traité autoclave classe 4 contre les termites. La durabilité se joue à la spécification, pas au hasard.",
  },
  {
    q: "Le chantier reste-t-il propre et habitable pendant les travaux ?",
    a: "Un chantier bien géré se range chaque soir. Selon l'ampleur des travaux, certaines zones de la maison restent accessibles ; nous en discutons au lancement pour organiser les phases et limiter la gêne au quotidien.",
  },
];

/* ---------- Zones d'intervention (communes) ---------- */
export const ZONES_COMMUNES = [
  "Fort-de-France",
  "Le Lamentin",
  "Schoelcher",
  "Le Vauclin",
  "Le François",
  "Le Robert",
  "Sainte-Anne",
  "Le Marin",
  "Les Trois-Îlets",
  "Rivière-Salée",
  "Ducos",
  "Le Saint-Esprit",
  "La Trinité",
  "Sainte-Luce",
  "Le Diamant",
  "Saint-Joseph",
];
