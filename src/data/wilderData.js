export const WILDER_SPECS = {
  name: 'WILDER',
  fullName: {
    fr: 'Wall-sized Interaction with Large Datasets for Exploratory Research (Mur interactif haute résolution pour la recherche exploratoire)',
    en: 'Wall-sized Interaction with Large Datasets for Exploratory Research',
  },
  lab: {
    fr: 'Équipes ILDA & ExSitu — LISN (CNRS, Inria, Université Paris-Saclay)',
    en: 'ILDA & ExSitu Teams — LISN (CNRS, Inria, Université Paris-Saclay)',
  },
  location: {
    fr: 'Bâtiment 660 (Claude Shannon), Plateau de Saclay, France',
    en: 'Bâtiment 660 (Claude Shannon), Plateau de Saclay, France',
  },
  infrastructure: 'EquipEx Digiscope & EquipEx+ CONTINUUM',
  dimensions: {
    widthM: 5.9,
    heightM: 2.0,
    areaM2: 11.8,
    elevationM: 0.48,
  },
  display: {
    cols: 15,
    rows: 5,
    totalTiles: 75,
    tileInches: 20,
    tileRes: 960,
    totalWidthPx: 14400,
    totalHeightPx: 4800,
    totalPixels: 69120000,
    dpi: 62,
    bezelGapMm: 6.5,
  },
  touch: {
    vendor: 'PQ Labs',
    points: 32,
    tech: {
      fr: 'Cadre périmétrique infrarouge optique',
      en: 'Optical Infrared Perimeter Frame',
    },
  },
  tracking: {
    vendor: 'VICON',
    cameras: 12,
    dof: 6,
    tech: {
      fr: 'Capture de mouvement 3D optique infrarouge',
      en: 'Infrared Optical 3D Motion Capture',
    },
  },
  audio: {
    speakers: 8,
    extras: {
      fr: 'Microphones ambiants et cravates, casques binauraux 3D',
      en: 'Ambient & lavalier microphones, 3D binaural headphones',
    },
  },
  cluster: {
    currentNodes: 5,
    legacyNodes: 10,
    cpu: 'Intel Xeon w5-3435X (16c, 4.7 GHz)',
    gpu: 'NVIDIA RTX 6000 Ada (48 GB, 18,176 CUDA)',
    ramPerNode: '256 GB DDR5',
    storagePerNode: '4 TB NVMe + 8 TB HDD',
    totalVramGb: 240,
    totalTflops: 455.5,
  },
};

export const WALL_DATASETS = [
  {
    id: 'euclid',
    label: {
      fr: 'Astronomie Euclid',
      en: 'Euclid Astronomy',
    },
    shortLabel: {
      fr: 'Euclid',
      en: 'Euclid',
    },
    software: 'hypatia-vis',
    subtitle: {
      fr: 'Exploration du relevé cosmologique profond sur 69,1 millions de pixels',
      en: 'Deep-sky cosmological survey exploration across 69.1M pixels',
    },
  },
  {
    id: 'mapmuxing',
    label: {
      fr: 'Carte SIG Saclay',
      en: 'Saclay GIS Map',
    },
    shortLabel: {
      fr: 'SIG Saclay',
      en: 'Saclay GIS',
    },
    software: 'MapMuxing (IGN + ILDA)',
    subtitle: {
      fr: 'Cartographie multi-échelle du Plateau de Saclay et du Bâtiment 660',
      en: 'Multi-scale cartography of Plateau de Saclay & Bâtiment 660',
    },
  },
  {
    id: 'neurospin',
    label: {
      fr: 'Cortex NeuroSpin',
      en: 'NeuroSpin Cortical',
    },
    shortLabel: {
      fr: 'BrainTwister',
      en: 'BrainTwister',
    },
    software: 'WildOS + Anatomist',
    subtitle: {
      fr: 'Regroupement visuel synchronisé de neuroanatomie multi-hémisphères',
      en: 'Synchronized multi-hemisphere neuroanatomy visual clustering',
    },
  },
  {
    id: 'scale',
    label: {
      fr: 'Grille d’échelle 69 Mpx',
      en: '69Mpx Scale Grid',
    },
    shortLabel: {
      fr: 'Grille 69 Mpx',
      en: '69Mpx Grid',
    },
    software: 'Tile Calibration Matrix',
    subtitle: {
      fr: 'Identifiants des 15×5 dalles et comparaison réelle face à 4K, 1080p et mobile',
      en: '15×5 tile IDs with true pixel comparison vs 4K, 1080p & Phone',
    },
  },
  {
    id: 'cluster',
    label: {
      fr: 'Topologie du cluster',
      en: 'Cluster Topology',
    },
    shortLabel: {
      fr: 'Carte Cluster',
      en: 'Cluster Map',
    },
    software: '5× RTX 6000 Ada Sync',
    subtitle: {
      fr: 'Partitionnement GPU temps réel et synchronisation frame-lock sur 75 dalles',
      en: 'Real-time GPU partition & frame-lock mapping across 75 tiles',
    },
  },
];

export const CHAPTERS = [
  {
    id: 'overview',
    number: '01',
    title: {
      fr: 'Ultra-Mur WILDER',
      en: 'WILDER Ultra-Wall',
    },
    kicker: {
      fr: 'ILDA · LISN · Paris-Saclay',
      en: 'ILDA · LISN · Paris-Saclay',
    },
    summary: {
      fr: 'Installé au Bâtiment 660 sur le Plateau de Saclay, WILDER est un mur d’affichage interactif à très haute résolution, conçu à l’échelle de la salle pour la visualisation exploratoire de jeux de données scientifiques massifs et la collaboration co-localisée.',
      en: 'Installed in Bâtiment 660 on the Plateau de Saclay, WILDER is an ultra-high-resolution, room-scale interactive display built for exploratory visualization of massive scientific datasets and co-located collaboration.',
    },
    details: [
      {
        fr: 'Fait partie des infrastructures nationales de recherche françaises EquipEx Digiscope et EquipEx+ CONTINUUM, opérées conjointement par Inria, le CNRS et l’Université Paris-Saclay.',
        en: 'Part of the French EquipEx Digiscope and EquipEx+ CONTINUUM national research infrastructure operated jointly by Inria, CNRS, and Université Paris-Saclay.',
      },
      {
        fr: 'Combine 69,12 millions de pixels avec la détection multi-tactile, le suivi 3D VICON à 12 caméras, l’audio spatialisé et des appareils mobiles ou XR compagnons.',
        en: 'Combines 69.12 million pixels with multi-touch sensing, 12-camera VICON 3D motion tracking, spatialized audio, and companion mobile/XR devices.',
      },
      {
        fr: 'Permet la « navigation physique » : les chercheurs reculent pour saisir la structure globale, puis s’approchent du mur pour inspecter les détails fins à 62 DPI sans perdre le contexte.',
        en: 'Enables "physical navigation": researchers step back to grasp global structure, then walk up to the wall to inspect fine-grained details at 62 DPI without losing context.',
      },
    ],
    metrics: [
      {
        label: { fr: 'Dimensions', en: 'Dimensions' },
        value: { fr: '5,90 × 2,00 m', en: '5.90 × 2.00 m' },
      },
      {
        label: { fr: 'Résolution', en: 'Resolution' },
        value: { fr: '69,12 Mpx', en: '69.12 Mpx' },
      },
      {
        label: { fr: 'Surface', en: 'Surface' },
        value: { fr: '11,8 m²', en: '11.8 m²' },
      },
    ],
    photos: [
      {
        src: 'photos/wilder-wall.jpg',
        caption: {
          fr: 'Le mur d’écrans WILDER (75 dalles Planar, 69,12 Mpx) au bâtiment 660 à Paris-Saclay.',
          en: 'The WILDER ultra-high-resolution wall display (75 Planar tiles, 69.12 Mpx) at Bâtiment 660, Paris-Saclay.',
        },
        credit: 'EquipEx+ CONTINUUM / Inria – CNRS – Université Paris-Saclay',
      },
      {
        src: 'photos/wild-wall.jpg',
        caption: {
          fr: 'La plateforme sœur WILD à l’Université Paris-Saclay, couplée à WILDER pour la téléprésence.',
          en: 'The sister WILD wall display at Université Paris-Saclay, coupled with WILDER for remote collaboration.',
        },
        credit: 'EquipEx+ CONTINUUM / Université Paris-Saclay',
      },
    ],
    camera: { pos: [3.6, 2.25, 5.75], target: [0.0, 1.48, 0.0] },
    preset: {
      dataset: 'euclid',
      explode: 0,
      irGrid: false,
      viconFrustums: false,
      proxemics: true,
      audioWaves: false,
      labLights: false,
    },
  },
  {
    id: 'matrix',
    number: '02',
    title: {
      fr: 'Matrice Planar 75 écrans',
      en: '75-Screen Planar Matrix',
    },
    kicker: {
      fr: 'Architecture LCD en mosaïque 15 × 5',
      en: '15 × 5 Tiled LCD Architecture',
    },
    summary: {
      fr: 'Une mosaïque quasi continue de 75 dalles LCD carrées Planar de 20 pouces (960 × 960 px chacune), disposées en 15 colonnes sur 5 rangées, atteignant 14 400 × 4 800 pixels avec des bords ultra-fins de moins de 7 mm.',
      en: 'A seamless-feel mosaic of 75 square 20-inch Planar LCD tiles (960 × 960 px each) arranged in 15 columns by 5 rows, achieving 14,400 × 4,800 pixels with ultra-narrow bezels under 7 mm.',
    },
    details: [
      {
        fr: 'Offre 33,3× la définition d’un écran Full HD et 8,3× celle d’un moniteur 4K UHD sur une surface murale de 11,8 m².',
        en: 'Delivers 33.3× the pixel count of a Full HD screen and 8.3× a 4K UHD monitor across an 11.8 m² wall.',
      },
      {
        fr: 'Les bords ultra-fins (< 7 mm d’écart inter-image) préservent la continuité visuelle des nuages de points denses, cartes haute résolution et relevés astronomiques tout en évitant les ombres portées au contact du verre.',
        en: 'Ultra-thin bezels (< 7 mm image-to-image gap) preserve visual continuity for dense scatterplots, high-res maps, and deep-sky imagery while avoiding projection shadows when users stand directly at the glass.',
      },
      {
        fr: 'Touchez directement le mur en 3D ou activez la grille d’échelle 69 Mpx pour comparer un smartphone, un écran 1080p et un téléviseur 4K à l’échelle réelle des pixels dans WILDER.',
        en: 'Tap the wall directly in 3D or inspect the 69Mpx Scale Grid to compare a smartphone, 1080p monitor, and 4K TV at actual pixel scale inside WILDER.',
      },
    ],
    metrics: [
      {
        label: { fr: 'Grille', en: 'Grid' },
        value: { fr: '15 × 5 dalles', en: '15 × 5 tiles' },
      },
      {
        label: { fr: 'Par dalle', en: 'Per Tile' },
        value: { fr: '960 × 960 px', en: '960 × 960 px' },
      },
      {
        label: { fr: 'Inter-dalle', en: 'Bezel Gap' },
        value: { fr: '< 7 mm', en: '< 7 mm' },
      },
    ],
    photos: [
      {
        src: 'photos/planar-tiles.jpg',
        caption: {
          fr: 'Mosaïque d’écrans LCD Planar Matrix à bords ultra-fins.',
          en: 'Planar Clarity Matrix ultra-narrow-bezel tiled LCD video wall architecture.',
        },
        credit: 'Planar Systems',
      },
      {
        src: 'photos/wilder-wall.jpg',
        caption: {
          fr: 'Le mur d’écrans WILDER (75 dalles Planar, 69,12 Mpx) au bâtiment 660 à Paris-Saclay.',
          en: 'The WILDER ultra-high-resolution wall display (75 Planar tiles, 69.12 Mpx) at Bâtiment 660, Paris-Saclay.',
        },
        credit: 'EquipEx+ CONTINUUM / Inria – CNRS – Université Paris-Saclay',
      },
    ],
    camera: { pos: [0.65, 1.62, 3.65], target: [0.0, 1.48, 0.0] },
    preset: {
      dataset: 'scale',
      explode: 0,
      irGrid: false,
      viconFrustums: false,
      proxemics: false,
      audioWaves: false,
      labLights: false,
    },
  },
  {
    id: 'touch',
    number: '03',
    title: {
      fr: 'Cadre tactile IR PQ Labs',
      en: 'PQ Labs IR Touch Frame',
    },
    kicker: {
      fr: 'Surface multi-tactile optique 32 points',
      en: '32-Point Optical Multi-Touch Surface',
    },
    summary: {
      fr: 'Un cadre optique infrarouge périmétrique sur mesure entoure les 5,90 m × 2,00 m du mur, transformant les 75 dalles en une unique surface collaborative multi-tactile à 32 points.',
      en: 'A custom perimeter infrared optical frame spans the entire 5.90 m × 2.00 m wall, turning all 75 tiled screens into a single unified 32-point collaborative multi-touch canvas.',
    },
    details: [
      {
        fr: 'Des rangées denses d’émetteurs LED infrarouges et de phototransistors dissimulées dans le profilé en aluminium anodisé projettent un rideau lumineux X/Y invisible à quelques millimètres du verre.',
        en: 'Dense arrays of infrared LED emitters and phototransistors concealed inside the anodized aluminum perimeter project an invisible X/Y light curtain millimeters above the glass.',
      },
      {
        fr: 'Prend en charge jusqu’à 32 contacts simultanés, permettant à plusieurs scientifiques de déplacer, zoomer, annoter et comparer des données côte à côte en temps réel.',
        en: 'Supports up to 32 simultaneous touch contacts, allowing multiple scientists to pan, zoom, annotate, and compare data side-by-side in real time.',
      },
      {
        fr: 'Testez-le en direct : cliquez ou touchez n’importe où sur le mur WILDER en 3D pour déclencher les intersections infrarouges simulées et lire les coordonnées exactes sur 14 400 × 4 800 pixels.',
        en: 'Try it live: click or tap directly anywhere on the 3D WILDER display to trigger simulated infrared beam intersections and read exact 14,400 × 4,800 pixel coordinates.',
      },
    ],
    metrics: [
      {
        label: { fr: 'Points tactiles', en: 'Touch Points' },
        value: { fr: '32 simultanés', en: '32 simultaneous' },
      },
      {
        label: { fr: 'Matériel', en: 'Hardware' },
        value: { fr: 'PQ Labs IR', en: 'PQ Labs IR' },
      },
      {
        label: { fr: 'Zone active', en: 'Active Span' },
        value: { fr: '5,90 × 2,00 m', en: '5.90 × 2.00 m' },
      },
    ],
    photos: [
      {
        src: 'photos/wilder-collab.jpg',
        caption: {
          fr: 'L’équipe Sanctuary inspectant le disque « Life » sur le mur WILDER à Inria Paris-Saclay.',
          en: "The Sanctuary team inspecting the 'Life' disc content on the WILDER wall at Inria Paris-Saclay.",
        },
        credit: '© Benedict Redgrove / CNRS News',
      },
    ],
    camera: { pos: [-1.85, 1.52, 2.55], target: [-0.75, 1.42, 0.05] },
    preset: {
      dataset: 'mapmuxing',
      explode: 0.12,
      irGrid: true,
      viconFrustums: false,
      proxemics: false,
      audioWaves: false,
      labLights: false,
    },
  },
  {
    id: 'vicon',
    number: '04',
    title: {
      fr: 'Capture VICON 12 caméras',
      en: '12-Camera VICON MoCap',
    },
    kicker: {
      fr: 'Suivi 6-DoF en l’air et multi-appareils',
      en: '6-DoF Mid-Air & Multi-Device Tracking',
    },
    summary: {
      fr: 'Douze caméras optiques infrarouges VICON suspendues au pont aluminium au plafond suivent les utilisateurs, les mains, les tablettes et les casques XR à 6 degrés de liberté dans toute la salle.',
      en: 'Twelve infrared VICON optical cameras suspended from the overhead aluminum truss track users, hands, tablets, and XR headsets in 6 degrees of freedom across the room.',
    },
    details: [
      {
        fr: 'Le suivi optique 3D submillimétrique autorise l’interaction à distance : les chercheurs peuvent viser les coins éloignés du mur de 6 mètres par lancer de rayon gestuel sans traverser la pièce.',
        en: 'Sub-millimeter 3D optical tracking enables distant interaction: researchers can point at far corners of the 6-meter wall using ray-casting gestures without walking across the room.',
      },
      {
        fr: 'Suit les tablettes, smartphones et objets tangibles afin d’adapter dynamiquement leur affichage selon leur position et orientation face au mur (« interaction proxémique »).',
        en: 'Tracks handheld tablets, smartphones, and tangible tools so their physical position and orientation relative to the wall dynamically adapt what is displayed ("proxemic interaction").',
      },
      {
        fr: 'Rend possibles les études hybrides Mur + AR/VR (ANR Interplay) où les casques personnels s’alignent avec précision sur le mur physique partagé.',
        en: 'Enables hybrid Wall + AR/VR studies (ANR Interplay) where personal head-mounted displays seamlessly align with the shared physical wall.',
      },
    ],
    metrics: [
      {
        label: { fr: 'Caméras', en: 'Cameras' },
        value: { fr: '12 × VICON IR', en: '12 × VICON IR' },
      },
      {
        label: { fr: 'Précision', en: 'Precision' },
        value: { fr: 'Optique 6-DoF', en: '6-DoF Optical' },
      },
      {
        label: { fr: 'Hauteur pont', en: 'Rig Height' },
        value: { fr: '3,45 m (pont)', en: '3.45 m Truss' },
      },
    ],
    photos: [
      {
        src: 'photos/vicon-mocap.jpg',
        caption: {
          fr: 'Caméras optiques infrarouges montées sur portique au plafond pour le suivi de mouvement 6-DoF.',
          en: 'Ceiling-truss infrared optical motion-capture cameras for 6-DoF spatial tracking.',
        },
        credit: 'Tim Sheerman-Chase, CC BY 2.0 (Wikimedia Commons)',
      },
    ],
    camera: { pos: [4.75, 3.15, 4.65], target: [0.0, 1.9, 1.1] },
    preset: {
      dataset: 'euclid',
      explode: 0,
      irGrid: false,
      viconFrustums: true,
      proxemics: true,
      audioWaves: false,
      labLights: true,
    },
  },
  {
    id: 'cluster',
    number: '05',
    title: {
      fr: 'Cluster de calcul Continuum',
      en: 'Continuum Compute Cluster',
    },
    kicker: {
      fr: '5 nœuds de rendu RTX 6000 Ada',
      en: '5× RTX 6000 Ada Rendering Nodes',
    },
    summary: {
      fr: 'Modernisé dans le cadre d’EquipEx+ CONTINUUM depuis son cluster initial de 10 PC Linux vers 5 stations GPU haute densité qui pilotent les 69,12 millions de pixels en synchronisation frame-lock.',
      en: 'Upgraded under EquipEx+ CONTINUUM from its original 10-PC Linux cluster to 5 high-density GPU workstations that drive all 69.12 million pixels in synchronized frame-lock.',
    },
    details: [
      {
        fr: 'Chaque nœud embarque un Intel Xeon w5-3435X (16 cœurs jusqu’à 4,7 GHz), une NVIDIA RTX 6000 Ada (48 Go VRAM, 18 176 cœurs CUDA, 91,1 TFLOPS), 256 Go de RAM, 4 To NVMe SSD et 8 To HDD.',
        en: 'Each node packs an Intel Xeon w5-3435X (16 cores, up to 4.7 GHz), NVIDIA RTX 6000 Ada (48 GB VRAM, 18,176 CUDA cores, 91.1 TFLOPS), 256 GB RAM, 4 TB NVMe SSD, and 8 TB HDD.',
      },
      {
        fr: 'Ensemble, les 5 nœuds offrent 240 Go de mémoire vidéo et 455,5 TFLOPS en simple précision pour afficher fluidement des scènes 3D interactives et des jeux de données gigapixels sur les 75 dalles.',
        en: 'Together the 5 nodes provide 240 GB of GPU memory and 455.5 TFLOPS of single-precision compute to render interactive 3D scenes and gigapixel datasets smoothly across all 75 tiles.',
      },
      {
        fr: 'Orchestré par WildOS (middleware distribué Node.js/Web), Digiscape (téléprésence) et des moteurs scientifiques spécialisés tels que hypatia-vis.',
        en: 'Orchestrated via WildOS (Node.js/Web distributed middleware), Digiscape (telepresence), and specialized scientific renderers like hypatia-vis.',
      },
    ],
    metrics: [
      {
        label: { fr: 'Stations', en: 'Workstations' },
        value: { fr: '5 × Xeon + Ada', en: '5 × Xeon + Ada' },
      },
      {
        label: { fr: 'VRAM totale', en: 'Total VRAM' },
        value: { fr: '240 Go GPU', en: '240 GB GPU' },
      },
      {
        label: { fr: 'Puissance', en: 'Compute' },
        value: { fr: '455,5 TFLOPS', en: '455.5 TFLOPS' },
      },
    ],
    photos: [
      {
        src: 'photos/cluster-rtx.jpg',
        caption: {
          fr: 'Baie de calcul haute densité alimentant le rendu distribué des murs d’images.',
          en: 'High-density compute server rack powering distributed multi-GPU wall rendering.',
        },
        credit: 'Tony Webster, CC BY 2.0 (Wikimedia Commons)',
      },
    ],
    camera: { pos: [-1.45, 1.55, 2.35], target: [-3.75, 1.18, -0.35] },
    preset: {
      dataset: 'cluster',
      explode: 0,
      irGrid: false,
      viconFrustums: false,
      proxemics: false,
      audioWaves: false,
      labLights: true,
    },
  },
  {
    id: 'anatomy',
    number: '06',
    title: {
      fr: 'Anatomie structurelle et signal',
      en: 'Structural & Signal Anatomy',
    },
    kicker: {
      fr: 'Architecture matérielle en vue éclatée',
      en: 'Exploded Hardware Architecture',
    },
    summary: {
      fr: 'Séparez les quatre couches de précision de WILDER : le cadre tactile optique PQ Labs en façade, les 75 dalles LCD Planar, le châssis porteur en aluminium et le faisceau DisplayPort et alimentation.',
      en: 'Pull apart WILDER’s four precision-engineered layers: the front PQ Labs optical touch frame, 75 Planar LCD tiles, rigid aluminum gantry backplane, and high-bandwidth DisplayPort & power harness.',
    },
    details: [
      {
        fr: 'Un bâti autoportant robuste en profilés d’aluminium ancre les 75 dalles Planar avec un réglage micrométrique garantissant l’uniformité des joints sur 5,90 mètres.',
        en: 'A heavy-duty freestanding aluminum extrusion rig anchors all 75 Planar tiles with micrometer alignment adjustments so vertical and horizontal seams stay uniform across 5.90 meters.',
      },
      {
        fr: 'Derrière chaque dalle se trouvent des supports VESA dédiés, les contrôleurs d’affichage et les liaisons DisplayPort optiques acheminées sous le faux plancher jusqu’à la baie serveur.',
        en: 'Behind each tile sit dedicated VESA brackets, display controllers, and daisy-chained/optical DisplayPort feeds routing cleanly through under-floor raceways into the server rack.',
      },
      {
        fr: 'Utilisez à tout moment le curseur Vue éclatée dans le tiroir Contrôles Labo pour inspecter les couches internes sous n’importe quel angle.',
        en: 'Use the Exploded View slider in the Controls drawer at any time to smoothly inspect the internal layers from any angle.',
      },
    ],
    metrics: [
      {
        label: { fr: 'Couches', en: 'Layers' },
        value: { fr: '4 sous-systèmes', en: '4 Subsystems' },
      },
      {
        label: { fr: 'Alignement', en: 'Alignment' },
        value: { fr: 'VESA sub-mm', en: 'Sub-mm VESA' },
      },
      {
        label: { fr: 'Signal', en: 'Signal' },
        value: { fr: 'DP optique', en: 'Optical DP' },
      },
    ],
    photos: [
      {
        src: 'photos/planar-tiles.jpg',
        caption: {
          fr: 'Mosaïque d’écrans LCD Planar Matrix à bords ultra-fins.',
          en: 'Planar Clarity Matrix ultra-narrow-bezel tiled LCD video wall architecture.',
        },
        credit: 'Planar Systems',
      },
    ],
    camera: { pos: [4.35, 1.95, 3.65], target: [0.1, 1.48, -0.15] },
    preset: {
      dataset: 'cluster',
      explode: 0.85,
      irGrid: true,
      viconFrustums: false,
      proxemics: false,
      audioWaves: false,
      labLights: true,
    },
  },
  {
    id: 'collaboration',
    number: '07',
    title: {
      fr: 'Audio spatial et proxémique',
      en: 'Spatial Audio & Proxemics',
    },
    kicker: {
      fr: 'Interaction incarnée multi-utilisateurs',
      en: 'Multi-User Embodied Interaction',
    },
    summary: {
      fr: 'Un système audio spatialisé à 8 enceintes, des microphones d’ambiance et cravates ainsi que des casques binauraux 3D s’associent aux zones proxémiques pour faciliter l’analyse collective.',
      en: 'An 8-speaker spatialized sound system, ambient/lavalier microphones, and 3D binaural headphones pair with physical proxemic zones to support natural group sensemaking.',
    },
    details: [
      {
        fr: 'Les chercheurs s’organisent naturellement en trois zones : contact direct (< 1,0 m) pour l’édition fine, espace médian (1,0–2,4 m) pour les tablettes et le pointage, et vue d’ensemble (2,4–4,2 m) pour la synthèse.',
        en: 'Researchers naturally organize into three spatial zones: Close Direct-Touch (< 1.0 m) for fine editing, Mid-Space (1.0–2.4 m) for tablet coupling and mid-air pointing, and Far Overview (2.4–4.2 m) for synthesis.',
      },
      {
        fr: 'L’audio spatialisé ancre les repères sonores et les voix des collaborateurs distants (via la téléprésence Digiscape) sur des régions précises du mur de 5,9 mètres.',
        en: 'Spatialized audio anchors acoustic cues and remote collaborators’ voices (via Digiscape telepresence) to specific regions of the 5.9-meter display.',
      },
      {
        fr: 'Des casques AR/VR couplés (Vive Pro, lunettes AR) et des tablettes personnelles offrent des vues détaillées privées en complément du mur partagé.',
        en: 'Coupled AR/VR headsets (Vive Pro, AR eyewear) and personal tablets allow private detail lenses alongside the public shared wall.',
      },
    ],
    metrics: [
      {
        label: { fr: 'Système audio', en: 'Audio Array' },
        value: { fr: '8 enceintes 3D', en: '8 Spatial Speakers' },
      },
      {
        label: { fr: 'Zones', en: 'Zones' },
        value: { fr: '3 niveaux prox.', en: '3 Proxemic Tiers' },
      },
      {
        label: { fr: 'XR hybride', en: 'Hybrid XR' },
        value: { fr: 'Mur + AR/VR', en: 'Wall + AR/VR' },
      },
    ],
    photos: [
      {
        src: 'photos/wilder-collab.jpg',
        caption: {
          fr: 'L’équipe Sanctuary inspectant le disque « Life » sur le mur WILDER à Inria Paris-Saclay.',
          en: "The Sanctuary team inspecting the 'Life' disc content on the WILDER wall at Inria Paris-Saclay.",
        },
        credit: '© Benedict Redgrove / CNRS News',
      },
      {
        src: 'photos/wild-wall.jpg',
        caption: {
          fr: 'La plateforme sœur WILD à l’Université Paris-Saclay, couplée à WILDER pour la téléprésence.',
          en: 'The sister WILD wall display at Université Paris-Saclay, coupled with WILDER for remote collaboration.',
        },
        credit: 'EquipEx+ CONTINUUM / Université Paris-Saclay',
      },
    ],
    camera: { pos: [0.0, 4.15, 6.2], target: [0.0, 1.15, 1.15] },
    preset: {
      dataset: 'neurospin',
      explode: 0,
      irGrid: false,
      viconFrustums: false,
      proxemics: true,
      audioWaves: true,
      labLights: false,
    },
  },
  {
    id: 'science',
    number: '08',
    title: {
      fr: 'Applications scientifiques',
      en: 'Scientific Applications',
    },
    kicker: {
      fr: 'Des galaxies d’Euclid aux disques saphir lunaires',
      en: 'From Euclid Galaxies to Lunar Sapphire Discs',
    },
    summary: {
      fr: 'WILDER soutient à la fois la recherche fondamentale en IHM au sein d’ILDA et des collaborations interdisciplinaires en astrophysique, cartographie, neurosciences et supervision critique.',
      en: 'WILDER serves both fundamental HCI research at ILDA and real-world interdisciplinary collaborations across astrophysics, cartography, neuroscience, and mission-critical operations.',
    },
    details: [
      {
        fr: 'Astrophysique : hypatia-vis explore les images du ciel profond du télescope spatial Euclid ; ACADA-HMI prototype les interfaces de contrôle pour le Cherenkov Telescope Array Observatory.',
        en: 'Astrophysics: hypatia-vis explores Euclid space telescope deep-sky imagery; ACADA-HMI prototypes monitoring interfaces for the Cherenkov Telescope Array Observatory.',
      },
      {
        fr: 'Cartographie & Neurosciences : MapMuxing (avec l’IGN) fusionne des cartes multi-échelles sur le mur ; BrainTwister (avec NeuroSpin) permet de regrouper visuellement des dizaines d’hémisphères corticaux en 3D.',
        en: 'Cartography & Neuroscience: MapMuxing (with IGN) blends multiscale maps across the wall; BrainTwister (with NeuroSpin) lets neuroanatomists visually cluster dozens of 3D cortical hemispheres side-by-side.',
      },
      {
        fr: 'Médiation & Patrimoine : utilisé par le projet Sanctuary (CNRS / CEA) pour vérifier visuellement des disques en saphir micro-gravés de plusieurs gigapixels destinés à la surface lunaire.',
        en: 'Outreach & Heritage: Used by the Sanctuary project (CNRS / CEA) to visually verify gigapixel micro-engraved sapphire discs destined for the lunar surface.',
      },
    ],
    metrics: [
      {
        label: { fr: 'Astronomie', en: 'Astronomy' },
        value: { fr: 'Euclid / CTAO', en: 'Euclid / CTAO' },
      },
      {
        label: { fr: 'Neurosciences', en: 'Neuroscience' },
        value: { fr: 'NeuroSpin', en: 'NeuroSpin' },
      },
      {
        label: { fr: 'Géo / Cartes', en: 'Geo / Maps' },
        value: { fr: 'IGN MapMuxing', en: 'IGN MapMuxing' },
      },
    ],
    photos: [
      {
        src: 'photos/science-euclid.jpg',
        caption: {
          fr: 'Galaxies observées par le télescope spatial Euclid (ESA), explorées sur WILDER avec hypatia-vis.',
          en: "Galaxies observed by ESA's Euclid space telescope, explored on WILDER with hypatia-vis.",
        },
        credit: 'ESA / Euclid / Euclid Consortium / NASA, CC BY-SA 3.0 IGO',
      },
      {
        src: 'photos/sanctuary-disc.jpg',
        caption: {
          fr: 'Benoît Faiveley inspectant les disques en saphir gravés au CEA-Leti et vérifiés sur le mur WILDER.',
          en: 'Benoît Faiveley inspecting the sapphire discs engraved at CEA-Leti and verified on the WILDER wall.',
        },
        credit: '© Vincent Thomas / CNRS News',
      },
    ],
    camera: { pos: [-2.85, 1.75, 4.55], target: [0.15, 1.48, 0.0] },
    preset: {
      dataset: 'euclid',
      explode: 0,
      irGrid: false,
      viconFrustums: false,
      proxemics: true,
      audioWaves: false,
      labLights: false,
    },
  },
];

export const HOTSPOTS = [
  {
    id: 'hs-matrix',
    chapterIndex: 1,
    label: '1',
    title: {
      fr: '75 dalles Planar 20″',
      en: '75 Planar 20″ Tiles',
    },
    spec: {
      fr: '14 400 × 4 800 · 69,12 Mpx',
      en: '14,400 × 4,800 · 69.12 Mpx',
    },
    position: [0.0, 1.55, 0.12],
  },
  {
    id: 'hs-touch',
    chapterIndex: 2,
    label: '2',
    title: {
      fr: 'Cadre tactile IR PQ Labs',
      en: 'PQ Labs IR Touch Frame',
    },
    spec: {
      fr: 'Multi-tactile 32 points',
      en: '32-Point Multi-Touch',
    },
    position: [-1.85, 0.48, 0.24],
  },
  {
    id: 'hs-vicon',
    chapterIndex: 3,
    label: '3',
    title: {
      fr: 'Pont VICON 12 caméras',
      en: '12-Cam VICON Rig',
    },
    spec: {
      fr: 'Capture optique 6-DoF',
      en: '6-DoF Optical MoCap',
    },
    position: [1.9, 3.38, 1.95],
  },
  {
    id: 'hs-cluster',
    chapterIndex: 4,
    label: '4',
    title: {
      fr: 'Cluster Continuum',
      en: 'Continuum Cluster',
    },
    spec: {
      fr: '5× RTX 6000 Ada (240 Go)',
      en: '5× RTX 6000 Ada (240 GB)',
    },
    position: [-3.85, 1.96, -0.15],
  },
  {
    id: 'hs-audio',
    chapterIndex: 6,
    label: '5',
    title: {
      fr: 'Audio spatial 8 enceintes',
      en: '8-Speaker Spatial Audio',
    },
    spec: {
      fr: 'Localisation acoustique 3D',
      en: '3D Acoustic Localization',
    },
    position: [3.22, 1.62, 0.22],
  },
  {
    id: 'hs-xr',
    chapterIndex: 6,
    label: '6',
    title: {
      fr: 'Station multi-appareils & XR',
      en: 'Multi-Device & XR Station',
    },
    spec: {
      fr: 'Tablette suivie + casque',
      en: 'Tracked Tablet + HMD',
    },
    position: [2.55, 1.08, 2.35],
  },
];
