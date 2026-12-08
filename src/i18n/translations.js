export const SUPPORTED_LANGS = ['fr', 'en'];
export const DEFAULT_LANG = 'fr';

export const TRANSLATIONS = {
  fr: {
    pageTitle: 'WILDER — Présentation 3D Interactive | Laboratoire ILDA, Paris-Saclay',
    canvasAria: 'Modèle 3D interactif du mur d’affichage WILDER au laboratoire ILDA Saclay',
    hotspotsAria: 'Repères interactifs des composants 3D',
    header: {
      brandTitle: 'WILDER',
      brandSub: 'ILDA · LISN · Inria Paris-Saclay',
      navAria: 'Contrôles de vue',
      modeGroupAria: 'Mode d’exploration',
      modeTour: 'Visite',
      modeFree: '3D Libre',
      labControls: 'Contrôles Labo',
      settings: 'Paramètres',
      settingsAria: 'Ouvrir les paramètres et l’accessibilité',
      resetViewTitle: 'Réinitialiser la vue caméra (R)',
      resetViewAria: 'Réinitialiser la vue caméra',
    },
    toast: {
      prefix: 'TACTILE IR',
      tile: 'Dalle',
      node: 'Nœud',
    },
    story: {
      panelAria: 'Informations du chapitre',
      sheetHandleAria: 'Afficher ou masquer les détails techniques du chapitre',
      details: 'Détails',
      hide: 'Masquer',
      prevAria: 'Chapitre précédent',
      nextAria: 'Chapitre suivant',
      tablistAria: 'Chapitres',
      chapterDotAria: 'Chapitre {num} : {title}',
      photosHeading: 'Photos du laboratoire',
      photoOpenAria: 'Agrandir la photo : {caption}',
    },
    freeChip: {
      hintDesktop: 'Glisser pour orbiter · Cliquer sur le mur pour le tactile IR',
      hintTouch: '1 doigt : orbiter · Pincer : zoomer · Toucher le mur',
      action: 'Ouvrir la visite',
    },
    controls: {
      drawerAria: 'Contrôles interactifs WILDER',
      title: 'Contrôles Labo',
      subtitle: 'Configurer l’affichage et les couches matérielles',
      closeAria: 'Fermer les contrôles labo',
      datasetTitle: 'Jeu de données mur (69,12 Mpx)',
      explodeTitle: 'Vue éclatée matérielle',
      explodeAria: 'Pourcentage de séparation de la vue éclatée',
      explodeAssembled: 'Assemblé',
      explodeSplit: '4 couches séparées',
      subsystemsTitle: 'Sous-systèmes et calques',
      toggles: {
        ir: {
          title: 'Grille IR PQ Labs',
          desc: 'Rideau optique 32 points',
        },
        vicon: {
          title: 'Cônes VICON 12 caméras',
          desc: 'Volumes et rayons de suivi 6-DoF',
        },
        proxemics: {
          title: 'Chercheurs et proxémique',
          desc: 'Échelle 1,75 m et zones d’interaction',
        },
        audio: {
          title: 'Système audio spatial',
          desc: 'Ondes acoustiques 3D sur 8 enceintes',
        },
        hotspots: {
          title: 'Repères 3D cliquables',
          desc: 'Annotations matérielles interactives',
        },
        lights: {
          title: 'Éclairage studio labo',
          desc: 'Éclairer la salle pour inspecter l’arrière',
        },
      },
      navTitle: 'Navigation',
      navHelpDesktop:
        'Glisser pour orbiter · Clic droit pour déplacer · Molette pour zoomer · Cliquer directement sur le mur de 75 dalles pour tester les coordonnées tactiles IR PQ Labs · Touches <code>1–8</code> pour changer de chapitre.',
      navHelpTouch:
        '1 doigt pour orbiter · Pincer à 2 doigts pour zoomer · Glisser à 2 doigts pour déplacer · Toucher le mur de 75 dalles pour tester les coordonnées tactiles IR · Balayer la fiche chapitre gauche/droite.',
    },
    settings: {
      title: 'Paramètres & Accessibilité',
      subtitle: 'Langue, apparence et confort de lecture',
      closeAria: 'Fermer les paramètres',
      languageLabel: 'Langue',
      langFr: 'Français',
      langEn: 'English',
      themeLabel: 'Apparence',
      themeDark: 'Sombre',
      themeLight: 'Clair',
      textSizeLabel: 'Taille du texte',
      textSizeNormal: 'Normal',
      textSizeLarge: 'Grand',
      textSizeXl: 'Très grand',
      qualityLabel: 'Qualité 3D',
      qualityHigh: 'Élevée',
      qualityLow: 'Légère (Fluide)',
      qualityDesc:
        'Le mode Légère réduit la résolution et désactive les ombres pour une fluidité optimale sur téléphone et petit PC.',
      a11yLabel: 'Accessibilité',
      highContrastTitle: 'Contraste élevé',
      highContrastDesc: 'Renforce les bordures et la lisibilité du texte',
      reducedMotionTitle: 'Mouvement réduit',
      reducedMotionDesc: 'Désactive les transitions caméra et animations',
      keyboardGuideTitle: 'Guide clavier & tactile',
      keyboardHints: [
        { keys: '← / →', desc: 'Chapitre précédent / suivant' },
        { keys: '1 – 8', desc: 'Aller directement au chapitre' },
        { keys: 'R', desc: 'Réinitialiser la vue caméra' },
        { keys: 'H', desc: 'Basculer Visite / 3D Libre' },
        { keys: 'E', desc: 'Basculer la vue éclatée' },
        { keys: 'Échap', desc: 'Fermer les panneaux ou la visionneuse' },
      ],
      screenReaderNote:
        'Navigation complète au clavier, annonces ARIA en direct pour les coordonnées tactiles et prise en charge du contraste élevé et du mouvement réduit.',
      resetPreferences: 'Réinitialiser les préférences',
    },
    lightbox: {
      dialogAria: 'Visionneuse photo',
      closeAria: 'Fermer la visionneuse',
      prevAria: 'Photo précédente',
      nextAria: 'Photo suivante',
      creditPrefix: 'Crédit :',
    },
  },

  en: {
    pageTitle: 'WILDER — Interactive 3D Presentation | ILDA Laboratory, Paris-Saclay',
    canvasAria: 'Interactive 3D model of the WILDER wall-sized display at ILDA Saclay',
    hotspotsAria: 'Interactive 3D component markers',
    header: {
      brandTitle: 'WILDER',
      brandSub: 'ILDA · LISN · Inria Paris-Saclay',
      navAria: 'View controls',
      modeGroupAria: 'Exploration mode',
      modeTour: 'Tour',
      modeFree: 'Free 3D',
      labControls: 'Lab Controls',
      settings: 'Settings',
      settingsAria: 'Open settings and accessibility',
      resetViewTitle: 'Reset camera view (R)',
      resetViewAria: 'Reset camera view',
    },
    toast: {
      prefix: 'IR TOUCH',
      tile: 'Tile',
      node: 'Node',
    },
    story: {
      panelAria: 'Chapter information',
      sheetHandleAria: 'Toggle chapter technical details',
      details: 'Details',
      hide: 'Hide',
      prevAria: 'Previous chapter',
      nextAria: 'Next chapter',
      tablistAria: 'Chapters',
      chapterDotAria: 'Chapter {num}: {title}',
      photosHeading: 'Laboratory Photos',
      photoOpenAria: 'Enlarge photo: {caption}',
    },
    freeChip: {
      hintDesktop: 'Drag to orbit · Tap wall for IR touch',
      hintTouch: '1-finger orbit · Pinch zoom · Tap wall',
      action: 'Open Tour',
    },
    controls: {
      drawerAria: 'WILDER Interactive Controls',
      title: 'Lab Controls',
      subtitle: 'Configure display & hardware layers',
      closeAria: 'Close lab controls',
      datasetTitle: 'Wall Dataset (69.12 Mpx)',
      explodeTitle: 'Exploded Hardware View',
      explodeAria: 'Exploded view separation percentage',
      explodeAssembled: 'Assembled',
      explodeSplit: '4 Layers Split',
      subsystemsTitle: 'Subsystems & Overlays',
      toggles: {
        ir: {
          title: 'PQ Labs IR Grid',
          desc: '32-point optical light curtain',
        },
        vicon: {
          title: 'VICON 12-Cam Frustums',
          desc: '6-DoF tracking cones & rays',
        },
        proxemics: {
          title: 'Researchers & Proxemics',
          desc: '1.75 m scale & interaction zones',
        },
        audio: {
          title: 'Spatial Audio Array',
          desc: '8-speaker 3D acoustic waves',
        },
        hotspots: {
          title: '3D Component Pins',
          desc: 'Clickable hardware annotations',
        },
        lights: {
          title: 'Lab Studio Lighting',
          desc: 'Brighten room for rear inspection',
        },
      },
      navTitle: 'Navigation',
      navHelpDesktop:
        'Drag to orbit · Right-drag to pan · Scroll to zoom · Click directly on the 75-tile wall to test PQ Labs IR touch coordinates · Keys <code>1–8</code> jump chapters.',
      navHelpTouch:
        '1-finger drag to orbit · 2-finger pinch to zoom · 2-finger drag to pan · Tap directly on the 75-tile wall to test PQ Labs IR touch coordinates · Swipe the chapter card left/right.',
    },
    settings: {
      title: 'Settings & Accessibility',
      subtitle: 'Language, appearance & reading comfort',
      closeAria: 'Close settings',
      languageLabel: 'Language',
      langFr: 'Français',
      langEn: 'English',
      themeLabel: 'Appearance',
      themeDark: 'Dark',
      themeLight: 'Light',
      textSizeLabel: 'Text Size',
      textSizeNormal: 'Normal',
      textSizeLarge: 'Large',
      textSizeXl: 'Extra Large',
      qualityLabel: '3D Quality',
      qualityHigh: 'High',
      qualityLow: 'Lite (Fast)',
      qualityDesc:
        'Lite mode lowers resolution and disables shadows for smooth performance on phones and low-end PCs.',
      a11yLabel: 'Accessibility',
      highContrastTitle: 'High Contrast',
      highContrastDesc: 'Boosts borders and text legibility',
      reducedMotionTitle: 'Reduced Motion',
      reducedMotionDesc: 'Disables smooth camera fly-to & animations',
      keyboardGuideTitle: 'Keyboard & Touch Guide',
      keyboardHints: [
        { keys: '← / →', desc: 'Previous / next chapter' },
        { keys: '1 – 8', desc: 'Jump directly to chapter' },
        { keys: 'R', desc: 'Reset camera view' },
        { keys: 'H', desc: 'Toggle Tour / Free 3D mode' },
        { keys: 'E', desc: 'Toggle exploded hardware view' },
        { keys: 'Esc', desc: 'Close drawers, modals, or lightbox' },
      ],
      screenReaderNote:
        'Full keyboard navigation, live ARIA announcements for touch coordinates, and high-contrast / reduced-motion support.',
      resetPreferences: 'Reset Preferences',
    },
    lightbox: {
      dialogAria: 'Photo lightbox',
      closeAria: 'Close lightbox',
      prevAria: 'Previous photo',
      nextAria: 'Next photo',
      creditPrefix: 'Credit:',
    },
  },
};

/**
 * Look up a translation string by dot-separated path with optional {var} interpolation.
 */
export function t(lang, keyPath, vars = null) {
  const safeLang = SUPPORTED_LANGS.includes(lang) ? lang : DEFAULT_LANG;
  const parts = keyPath.split('.');

  const resolve = (obj) => {
    let cur = obj;
    for (const part of parts) {
      if (cur == null || typeof cur !== 'object') return undefined;
      cur = cur[part];
    }
    return cur;
  };

  let value = resolve(TRANSLATIONS[safeLang]);
  if (value === undefined) value = resolve(TRANSLATIONS[DEFAULT_LANG]);
  if (value === undefined) value = resolve(TRANSLATIONS.en);
  if (value === undefined) return keyPath;

  if (typeof value === 'string' && vars) {
    return value.replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? String(vars[k]) : `{${k}}`));
  }
  return value;
}

/**
 * Resolve a localized `{ fr, en }` object or plain string into the target language.
 */
export function localize(value, lang = DEFAULT_LANG) {
  if (value == null) return '';
  if (typeof value === 'string') return value;
  const safeLang = SUPPORTED_LANGS.includes(lang) ? lang : DEFAULT_LANG;
  return value[safeLang] ?? value[DEFAULT_LANG] ?? value.en ?? '';
}
