import './style.css';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { CHAPTERS, HOTSPOTS, WALL_DATASETS } from './data/wilderData.js';
import { DEFAULT_LANG, SUPPORTED_LANGS, t, localize } from './i18n/translations.js';
import { WallContentRenderer } from './scene/wallContent.js';
import { buildWilderScene } from './scene/buildWilderScene.js';

// =========================================================================
// 1. RENDERER, SCENE, CAMERA & ADAPTIVE MOBILE/PC CONTROLS
// =========================================================================
const canvas = document.getElementById('wilder-canvas');
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  powerPreference: 'high-performance',
});

const isTouchDevice = window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isTouchDevice ? 1.75 : 2));
renderer.setSize(window.innerWidth, window.innerHeight, false);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0c1015);
scene.fog = new THREE.FogExp2(0x0c1015, 0.036);

function getAdaptiveFov() {
  const aspect = window.innerWidth / Math.max(1, window.innerHeight);
  // Wider vertical FOV on narrow portrait phones so the 5.90 m wide wall fits comfortably!
  if (aspect < 0.72) return 60;
  if (aspect < 1.0) return 52;
  return 44;
}

const camera = new THREE.PerspectiveCamera(
  getAdaptiveFov(),
  window.innerWidth / Math.max(1, window.innerHeight),
  0.08,
  60
);
camera.position.set(3.6, 2.25, 5.75);

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.065;
controls.enablePan = true;
controls.screenSpacePanning = true;
controls.minDistance = 1.15;
controls.maxDistance = 14.5;
controls.maxPolarAngle = Math.PI * 0.495; // Keep camera above the lab floor
controls.minPolarAngle = 0.08;
controls.rotateSpeed = isTouchDevice ? 0.75 : 0.65;
controls.zoomSpeed = 0.9;
controls.panSpeed = 0.75;
controls.target.set(0, 1.48, 0);

// =========================================================================
// 2. BUILD WILDER SCENE & LIVE WALL CONTENT
// =========================================================================
const wallContent = new WallContentRenderer();
const wilder = buildWilderScene(scene, wallContent);

// =========================================================================
// 3. USER PREFERENCES (Language, Theme, Accessibility) + LOCALSTORAGE
// =========================================================================
const PREFS_STORAGE_KEY = 'wilder-3d-prefs-v1';
const osReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function getDefaultQuality() {
  const cores = typeof navigator.hardwareConcurrency === 'number' ? navigator.hardwareConcurrency : 8;
  const deviceMem = typeof navigator.deviceMemory === 'number' ? navigator.deviceMemory : 8;
  const isNarrowTouch = isTouchDevice && Math.min(window.innerWidth, window.innerHeight) <= 480;
  if (cores <= 4 || deviceMem <= 4 || isNarrowTouch) {
    return 'low';
  }
  return 'high';
}

const DEFAULT_PREFS = {
  lang: DEFAULT_LANG,
  theme: 'dark',
  textSize: 'normal',
  quality: getDefaultQuality(),
  highContrast: false,
  reducedMotion: osReducedMotion,
};

function loadPrefs() {
  try {
    const raw = localStorage.getItem(PREFS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PREFS };
    const parsed = JSON.parse(raw);
    return {
      lang: SUPPORTED_LANGS.includes(parsed.lang) ? parsed.lang : DEFAULT_LANG,
      theme: parsed.theme === 'light' ? 'light' : 'dark',
      textSize: ['normal', 'large', 'xl'].includes(parsed.textSize) ? parsed.textSize : 'normal',
      quality: ['high', 'low'].includes(parsed.quality) ? parsed.quality : getDefaultQuality(),
      highContrast: Boolean(parsed.highContrast),
      reducedMotion: typeof parsed.reducedMotion === 'boolean' ? parsed.reducedMotion : osReducedMotion,
    };
  } catch {
    return { ...DEFAULT_PREFS };
  }
}

function savePrefs(prefs) {
  try {
    localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

let prefs = loadPrefs();

// =========================================================================
// 4. SMOOTH CAMERA FLY-TO (Respects Reduced Motion & User Grab)
// =========================================================================
let flyState = null;

function flyTo(posArr, targetArr, durationSec = 1.05, forceInstant = false) {
  const aspect = window.innerWidth / Math.max(1, window.innerHeight);
  const portraitScale = aspect < 0.75 ? 1.38 : aspect < 1.0 ? 1.18 : 1.0;

  const endTarget = new THREE.Vector3(...targetArr);
  const rawPos = new THREE.Vector3(...posArr);
  const offset = rawPos.clone().sub(endTarget).multiplyScalar(portraitScale);
  const endPos = endTarget.clone().add(offset);

  if (forceInstant || prefs.reducedMotion) {
    flyState = null;
    camera.position.copy(endPos);
    controls.target.copy(endTarget);
    controls.update();
    return;
  }

  flyState = {
    startPos: camera.position.clone(),
    endPos,
    startTarget: controls.target.clone(),
    endTarget,
    elapsed: 0,
    duration: durationSec,
  };
}

// Instantly cancel automatic fly-to if the user interacts manually (true free browsing!)
controls.addEventListener('start', () => {
  flyState = null;
});

// =========================================================================
// 5. UI REFERENCES & STATE
// =========================================================================
const ui = {
  hotspotsLayer: document.getElementById('hotspots-layer'),
  topNav: document.getElementById('top-nav'),
  modeSwitch: document.getElementById('mode-switch'),
  brandTitle: document.getElementById('brand-title'),
  brandSub: document.getElementById('brand-sub'),
  storyPanel: document.getElementById('story-panel'),
  sheetHandle: document.getElementById('sheet-handle'),
  sheetHandleLabel: document.getElementById('sheet-handle-label'),
  chapterNum: document.getElementById('chapter-num'),
  chapterKicker: document.getElementById('chapter-kicker'),
  chapterTitle: document.getElementById('chapter-title'),
  chapterMetrics: document.getElementById('chapter-metrics'),
  chapterSummary: document.getElementById('chapter-summary'),
  chapterPhotos: document.getElementById('chapter-photos'),
  photosHeading: document.getElementById('photos-heading'),
  photosStrip: document.getElementById('photos-strip'),
  chapterDetails: document.getElementById('chapter-details'),
  chapterDots: document.getElementById('chapter-dots'),
  btnPrev: document.getElementById('btn-prev'),
  btnNext: document.getElementById('btn-next'),
  btnModeTour: document.getElementById('btn-mode-tour'),
  btnModeFree: document.getElementById('btn-mode-free'),
  btnControls: document.getElementById('btn-controls'),
  labelControlsBtn: document.getElementById('label-controls-btn'),
  btnCloseControls: document.getElementById('btn-close-controls'),
  btnSettings: document.getElementById('btn-settings'),
  labelSettingsBtn: document.getElementById('label-settings-btn'),
  btnResetView: document.getElementById('btn-reset-view'),
  controlsDrawer: document.getElementById('controls-drawer'),
  controlsTitle: document.getElementById('controls-title'),
  controlsSub: document.getElementById('controls-sub'),
  datasetSectionTitle: document.getElementById('dataset-section-title'),
  explodeSectionTitle: document.getElementById('explode-section-title'),
  explodeLabelAssembled: document.getElementById('explode-label-assembled'),
  explodeLabelSplit: document.getElementById('explode-label-split'),
  subsystemsSectionTitle: document.getElementById('subsystems-section-title'),
  navHelpTitle: document.getElementById('nav-help-title'),
  navHelpText: document.getElementById('nav-help-text'),
  freeChip: document.getElementById('free-browse-chip'),
  freeChipHint: document.getElementById('free-chip-hint'),
  freeChipAction: document.getElementById('free-chip-action'),
  datasetButtons: document.getElementById('dataset-buttons'),
  activeSoftwareTag: document.getElementById('active-software-tag'),
  sliderExplode: document.getElementById('slider-explode'),
  explodeReadout: document.getElementById('explode-readout'),
  toggleIr: document.getElementById('toggle-ir'),
  toggleIrTitle: document.getElementById('toggle-ir-title'),
  toggleIrDesc: document.getElementById('toggle-ir-desc'),
  toggleVicon: document.getElementById('toggle-vicon'),
  toggleViconTitle: document.getElementById('toggle-vicon-title'),
  toggleViconDesc: document.getElementById('toggle-vicon-desc'),
  toggleProxemics: document.getElementById('toggle-proxemics'),
  toggleProxemicsTitle: document.getElementById('toggle-proxemics-title'),
  toggleProxemicsDesc: document.getElementById('toggle-proxemics-desc'),
  toggleAudio: document.getElementById('toggle-audio'),
  toggleAudioTitle: document.getElementById('toggle-audio-title'),
  toggleAudioDesc: document.getElementById('toggle-audio-desc'),
  toggleHotspots: document.getElementById('toggle-hotspots'),
  toggleHotspotsTitle: document.getElementById('toggle-hotspots-title'),
  toggleHotspotsDesc: document.getElementById('toggle-hotspots-desc'),
  toggleLights: document.getElementById('toggle-lights'),
  toggleLightsTitle: document.getElementById('toggle-lights-title'),
  toggleLightsDesc: document.getElementById('toggle-lights-desc'),
  touchToast: document.getElementById('touch-toast'),
  touchToastText: document.getElementById('touch-toast-text'),
  // Settings modal
  settingsBackdrop: document.getElementById('settings-backdrop'),
  settingsModal: document.getElementById('settings-modal'),
  settingsTitle: document.getElementById('settings-title'),
  settingsSubtitle: document.getElementById('settings-subtitle'),
  btnCloseSettings: document.getElementById('btn-close-settings'),
  settingsLangLabel: document.getElementById('settings-lang-label'),
  btnLangFr: document.getElementById('btn-lang-fr'),
  btnLangEn: document.getElementById('btn-lang-en'),
  settingsThemeLabel: document.getElementById('settings-theme-label'),
  btnThemeDark: document.getElementById('btn-theme-dark'),
  btnThemeLight: document.getElementById('btn-theme-light'),
  settingsTextSizeLabel: document.getElementById('settings-textsize-label'),
  btnSizeNormal: document.getElementById('btn-size-normal'),
  btnSizeLarge: document.getElementById('btn-size-large'),
  btnSizeXl: document.getElementById('btn-size-xl'),
  settingsQualityLabel: document.getElementById('settings-quality-label'),
  btnQualityHigh: document.getElementById('btn-quality-high'),
  btnQualityLow: document.getElementById('btn-quality-low'),
  settingsQualityDesc: document.getElementById('settings-quality-desc'),
  settingsA11yLabel: document.getElementById('settings-a11y-label'),
  toggleHcTitle: document.getElementById('toggle-hc-title'),
  toggleHcDesc: document.getElementById('toggle-hc-desc'),
  toggleHighContrast: document.getElementById('toggle-high-contrast'),
  toggleRmTitle: document.getElementById('toggle-rm-title'),
  toggleRmDesc: document.getElementById('toggle-rm-desc'),
  toggleReducedMotion: document.getElementById('toggle-reduced-motion'),
  settingsKbdLabel: document.getElementById('settings-kbd-label'),
  kbdGuideList: document.getElementById('kbd-guide-list'),
  settingsSrNote: document.getElementById('settings-sr-note'),
  btnResetPrefs: document.getElementById('btn-reset-prefs'),
  // Photo Lightbox
  photoLightbox: document.getElementById('photo-lightbox'),
  lightboxDialog: document.getElementById('lightbox-dialog'),
  btnCloseLightbox: document.getElementById('btn-close-lightbox'),
  btnLightboxPrev: document.getElementById('btn-lightbox-prev'),
  btnLightboxNext: document.getElementById('btn-lightbox-next'),
  lightboxImg: document.getElementById('lightbox-img'),
  lightboxCaption: document.getElementById('lightbox-caption'),
  lightboxCredit: document.getElementById('lightbox-credit'),
};

const appState = {
  mode: 'tour', // 'tour' | 'free'
  chapterIndex: 0,
  showHotspots: true,
  activeDataset: 'euclid',
  toastTimer: null,
  lightboxPhotos: [],
  lightboxIndex: 0,
  lastFocusedBeforeModal: null,
};

function resolveAssetUrl(relPath) {
  const base = import.meta.env.BASE_URL || './';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${relPath.replace(/^\//, '')}`;
}

// =========================================================================
// 6. DYNAMIC UI CONTROLS (Datasets, Dots, 3D Hotspot Pins, Photos)
// =========================================================================
function setDataset(datasetId) {
  appState.activeDataset = datasetId;
  wallContent.setMode(datasetId);
  const info = WALL_DATASETS.find((d) => d.id === datasetId);
  if (info) ui.activeSoftwareTag.textContent = info.software;

  ui.datasetButtons.querySelectorAll('.dataset-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.id === datasetId);
  });
}

function buildDatasetButtons() {
  const lang = prefs.lang;
  ui.datasetButtons.innerHTML = '';
  WALL_DATASETS.forEach((ds) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'dataset-btn';
    btn.classList.toggle('is-active', ds.id === appState.activeDataset);
    btn.dataset.id = ds.id;
    btn.textContent = localize(ds.shortLabel, lang);
    btn.title = `${localize(ds.label, lang)} — ${localize(ds.subtitle, lang)}`;
    btn.addEventListener('click', () => setDataset(ds.id));
    ui.datasetButtons.appendChild(btn);
  });
}

function buildChapterDots() {
  const lang = prefs.lang;
  ui.chapterDots.innerHTML = '';
  CHAPTERS.forEach((ch, idx) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'dot-btn';
    dot.classList.toggle('is-active', idx === appState.chapterIndex);
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-selected', String(idx === appState.chapterIndex));
    dot.setAttribute(
      'aria-label',
      t(lang, 'story.chapterDotAria', { num: ch.number, title: localize(ch.title, lang) })
    );
    dot.addEventListener('click', () => goToChapter(idx));
    ui.chapterDots.appendChild(dot);
  });
}

// Create DOM pins for 3D Hotspots
const hotspotEls = HOTSPOTS.map((hs) => {
  const el = document.createElement('button');
  el.type = 'button';
  el.className = 'hotspot-pin';
  el.innerHTML = `
    <span class="hotspot-badge">${hs.label}</span>
    <span class="hotspot-text">
      <span class="hotspot-title"></span>
      <span class="hotspot-spec"></span>
    </span>
  `;
  el.addEventListener('click', (e) => {
    e.stopPropagation();
    goToChapter(hs.chapterIndex, { openTourIfFree: true });
  });
  ui.hotspotsLayer.appendChild(el);
  return {
    data: hs,
    el,
    titleEl: el.querySelector('.hotspot-title'),
    specEl: el.querySelector('.hotspot-spec'),
    worldPos: new THREE.Vector3(...hs.position),
  };
});

function updateHotspotLabels() {
  const lang = prefs.lang;
  hotspotEls.forEach((h) => {
    const title = localize(h.data.title, lang);
    const spec = localize(h.data.spec, lang);
    h.titleEl.textContent = title;
    h.specEl.textContent = spec;
    h.el.setAttribute('aria-label', `${h.data.label}: ${title} (${spec})`);
  });
}

function setMode(mode) {
  appState.mode = mode;
  const isTour = mode === 'tour';
  ui.btnModeTour.classList.toggle('is-active', isTour);
  ui.btnModeFree.classList.toggle('is-active', !isTour);
  ui.storyPanel.classList.toggle('is-hidden', !isTour);
  ui.freeChip.hidden = isTour;
}

function setControlsOpen(open) {
  ui.controlsDrawer.hidden = !open;
  ui.btnControls.classList.toggle('is-open', open);
  ui.btnControls.setAttribute('aria-expanded', String(open));
}

function renderChapterPhotos(ch) {
  const lang = prefs.lang;
  const photos = Array.isArray(ch.photos) ? ch.photos : [];
  ui.photosStrip.innerHTML = '';

  if (photos.length === 0) {
    ui.chapterPhotos.hidden = true;
    return;
  }

  ui.chapterPhotos.hidden = false;
  photos.forEach((photo, idx) => {
    const caption = localize(photo.caption, lang);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'photo-thumb';
    btn.setAttribute('aria-label', t(lang, 'story.photoOpenAria', { caption }));
    btn.title = caption;

    const img = document.createElement('img');
    img.src = resolveAssetUrl(photo.src);
    img.alt = caption;
    img.loading = 'lazy';
    img.decoding = 'async';

    const badge = document.createElement('span');
    badge.className = 'photo-thumb-badge';
    badge.setAttribute('aria-hidden', 'true');
    badge.innerHTML = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>`;

    btn.append(img, badge);
    btn.addEventListener('click', () => openLightbox(photos, idx, btn));
    ui.photosStrip.appendChild(btn);
  });
}

function renderChapterContent(safeIdx) {
  const lang = prefs.lang;
  const ch = CHAPTERS[safeIdx];

  ui.chapterNum.textContent = `${ch.number} / 0${CHAPTERS.length}`;
  ui.chapterKicker.textContent = localize(ch.kicker, lang);
  ui.chapterTitle.textContent = localize(ch.title, lang);
  ui.chapterSummary.textContent = localize(ch.summary, lang);

  ui.chapterMetrics.innerHTML = ch.metrics
    .map(
      (m) => `
      <div class="metric-cell">
        <span class="metric-label">${localize(m.label, lang)}</span>
        <span class="metric-val">${localize(m.value, lang)}</span>
      </div>
    `
    )
    .join('');

  renderChapterPhotos(ch);

  ui.chapterDetails.innerHTML = ch.details
    .map((line) => `<li>${localize(line, lang)}</li>`)
    .join('');

  ui.chapterDots.querySelectorAll('.dot-btn').forEach((dot, i) => {
    dot.classList.toggle('is-active', i === safeIdx);
    dot.setAttribute('aria-selected', String(i === safeIdx));
  });

  hotspotEls.forEach((h) => {
    h.el.classList.toggle('is-active', h.data.chapterIndex === safeIdx);
  });
}

function goToChapter(index, { openTourIfFree = false, instant = false, skipPreset = false } = {}) {
  const safeIdx = ((index % CHAPTERS.length) + CHAPTERS.length) % CHAPTERS.length;
  appState.chapterIndex = safeIdx;
  const ch = CHAPTERS[safeIdx];

  if (openTourIfFree && appState.mode === 'free') {
    setMode('tour');
  }

  renderChapterContent(safeIdx);

  if (skipPreset) return;

  // Apply chapter hardware & visualization presets
  const p = ch.preset;
  setDataset(p.dataset);
  const expPct = Math.round(p.explode * 100);
  ui.sliderExplode.value = String(expPct);
  ui.explodeReadout.textContent = `${expPct}%`;
  wilder.setExplodeTarget(p.explode);

  ui.toggleIr.checked = p.irGrid;
  ui.toggleVicon.checked = p.viconFrustums;
  ui.toggleProxemics.checked = p.proxemics;
  ui.toggleAudio.checked = p.audioWaves;
  ui.toggleLights.checked = p.labLights;
  wilder.setLayerState({
    irGrid: p.irGrid,
    viconFrustums: p.viconFrustums,
    proxemics: p.proxemics,
    audioWaves: p.audioWaves,
    labLights: p.labLights,
  });

  // Smoothly fly camera to chapter framing
  flyTo(ch.camera.pos, ch.camera.target, 1.05, instant);
}

// =========================================================================
// 7. LANGUAGE, THEME & ACCESSIBILITY APPLICATION
// =========================================================================
function applyLanguage(lang) {
  document.documentElement.lang = lang;
  document.title = t(lang, 'pageTitle');

  canvas.setAttribute('aria-label', t(lang, 'canvasAria'));
  ui.hotspotsLayer.setAttribute('aria-label', t(lang, 'hotspotsAria'));
  ui.topNav.setAttribute('aria-label', t(lang, 'header.navAria'));
  ui.modeSwitch.setAttribute('aria-label', t(lang, 'header.modeGroupAria'));

  ui.brandTitle.textContent = t(lang, 'header.brandTitle');
  ui.brandSub.textContent = t(lang, 'header.brandSub');
  ui.btnModeTour.textContent = t(lang, 'header.modeTour');
  ui.btnModeFree.textContent = t(lang, 'header.modeFree');
  ui.labelControlsBtn.textContent = t(lang, 'header.labControls');
  ui.labelSettingsBtn.textContent = t(lang, 'header.settings');
  ui.btnSettings.setAttribute('aria-label', t(lang, 'header.settingsAria'));
  ui.btnResetView.title = t(lang, 'header.resetViewTitle');
  ui.btnResetView.setAttribute('aria-label', t(lang, 'header.resetViewAria'));

  // Story panel
  ui.storyPanel.setAttribute('aria-label', t(lang, 'story.panelAria'));
  ui.sheetHandle.setAttribute('aria-label', t(lang, 'story.sheetHandleAria'));
  const isExpanded = ui.storyPanel.classList.contains('is-expanded');
  ui.sheetHandleLabel.textContent = isExpanded ? t(lang, 'story.hide') : t(lang, 'story.details');
  ui.btnPrev.setAttribute('aria-label', t(lang, 'story.prevAria'));
  ui.btnNext.setAttribute('aria-label', t(lang, 'story.nextAria'));
  ui.chapterDots.setAttribute('aria-label', t(lang, 'story.tablistAria'));
  ui.photosHeading.textContent = t(lang, 'story.photosHeading');

  // Free chip
  ui.freeChipHint.textContent = isTouchDevice
    ? t(lang, 'freeChip.hintTouch')
    : t(lang, 'freeChip.hintDesktop');
  ui.freeChipAction.textContent = t(lang, 'freeChip.action');

  // Controls drawer
  ui.controlsDrawer.setAttribute('aria-label', t(lang, 'controls.drawerAria'));
  ui.controlsTitle.textContent = t(lang, 'controls.title');
  ui.controlsSub.textContent = t(lang, 'controls.subtitle');
  ui.btnCloseControls.setAttribute('aria-label', t(lang, 'controls.closeAria'));
  ui.datasetSectionTitle.textContent = t(lang, 'controls.datasetTitle');
  ui.explodeSectionTitle.textContent = t(lang, 'controls.explodeTitle');
  ui.sliderExplode.setAttribute('aria-label', t(lang, 'controls.explodeAria'));
  ui.explodeLabelAssembled.textContent = t(lang, 'controls.explodeAssembled');
  ui.explodeLabelSplit.textContent = t(lang, 'controls.explodeSplit');
  ui.subsystemsSectionTitle.textContent = t(lang, 'controls.subsystemsTitle');

  ui.toggleIrTitle.textContent = t(lang, 'controls.toggles.ir.title');
  ui.toggleIrDesc.textContent = t(lang, 'controls.toggles.ir.desc');
  ui.toggleViconTitle.textContent = t(lang, 'controls.toggles.vicon.title');
  ui.toggleViconDesc.textContent = t(lang, 'controls.toggles.vicon.desc');
  ui.toggleProxemicsTitle.textContent = t(lang, 'controls.toggles.proxemics.title');
  ui.toggleProxemicsDesc.textContent = t(lang, 'controls.toggles.proxemics.desc');
  ui.toggleAudioTitle.textContent = t(lang, 'controls.toggles.audio.title');
  ui.toggleAudioDesc.textContent = t(lang, 'controls.toggles.audio.desc');
  ui.toggleHotspotsTitle.textContent = t(lang, 'controls.toggles.hotspots.title');
  ui.toggleHotspotsDesc.textContent = t(lang, 'controls.toggles.hotspots.desc');
  ui.toggleLightsTitle.textContent = t(lang, 'controls.toggles.lights.title');
  ui.toggleLightsDesc.textContent = t(lang, 'controls.toggles.lights.desc');

  ui.navHelpTitle.textContent = t(lang, 'controls.navTitle');
  ui.navHelpText.innerHTML = isTouchDevice
    ? t(lang, 'controls.navHelpTouch')
    : t(lang, 'controls.navHelpDesktop');

  // Settings modal
  ui.settingsTitle.textContent = t(lang, 'settings.title');
  ui.settingsSubtitle.textContent = t(lang, 'settings.subtitle');
  ui.btnCloseSettings.setAttribute('aria-label', t(lang, 'settings.closeAria'));
  ui.settingsLangLabel.textContent = t(lang, 'settings.languageLabel');
  ui.btnLangFr.textContent = t(lang, 'settings.langFr');
  ui.btnLangEn.textContent = t(lang, 'settings.langEn');
  ui.settingsThemeLabel.textContent = t(lang, 'settings.themeLabel');
  ui.btnThemeDark.textContent = t(lang, 'settings.themeDark');
  ui.btnThemeLight.textContent = t(lang, 'settings.themeLight');
  ui.settingsTextSizeLabel.textContent = t(lang, 'settings.textSizeLabel');
  ui.btnSizeNormal.textContent = t(lang, 'settings.textSizeNormal');
  ui.btnSizeLarge.textContent = t(lang, 'settings.textSizeLarge');
  ui.btnSizeXl.textContent = t(lang, 'settings.textSizeXl');
  ui.settingsQualityLabel.textContent = t(lang, 'settings.qualityLabel');
  ui.btnQualityHigh.textContent = t(lang, 'settings.qualityHigh');
  ui.btnQualityLow.textContent = t(lang, 'settings.qualityLow');
  ui.settingsQualityDesc.textContent = t(lang, 'settings.qualityDesc');
  ui.settingsA11yLabel.textContent = t(lang, 'settings.a11yLabel');
  ui.toggleHcTitle.textContent = t(lang, 'settings.highContrastTitle');
  ui.toggleHcDesc.textContent = t(lang, 'settings.highContrastDesc');
  ui.toggleRmTitle.textContent = t(lang, 'settings.reducedMotionTitle');
  ui.toggleRmDesc.textContent = t(lang, 'settings.reducedMotionDesc');
  ui.settingsKbdLabel.textContent = t(lang, 'settings.keyboardGuideTitle');
  ui.settingsSrNote.textContent = t(lang, 'settings.screenReaderNote');
  ui.btnResetPrefs.textContent = t(lang, 'settings.resetPreferences');

  const hints = t(lang, 'settings.keyboardHints');
  if (Array.isArray(hints)) {
    ui.kbdGuideList.innerHTML = hints
      .map(
        (h) => `
        <div class="kbd-row">
          <span>${h.desc}</span>
          <kbd>${h.keys}</kbd>
        </div>
      `
      )
      .join('');
  }

  // Lightbox
  ui.lightboxDialog.setAttribute('aria-label', t(lang, 'lightbox.dialogAria'));
  ui.btnCloseLightbox.setAttribute('aria-label', t(lang, 'lightbox.closeAria'));
  ui.btnLightboxPrev.setAttribute('aria-label', t(lang, 'lightbox.prevAria'));
  ui.btnLightboxNext.setAttribute('aria-label', t(lang, 'lightbox.nextAria'));

  buildDatasetButtons();
  buildChapterDots();
  updateHotspotLabels();
  renderChapterContent(appState.chapterIndex);

  if (!ui.photoLightbox.hidden) {
    renderLightboxSlide();
  }
}

function applyQualityMode(mode) {
  const safeMode = mode === 'low' ? 'low' : 'high';
  renderer.setPixelRatio(
    safeMode === 'low' ? 1 : Math.min(window.devicePixelRatio || 1, isTouchDevice ? 1.75 : 2)
  );
  renderer.shadowMap.enabled = safeMode === 'high';
  wallContent.setQualityMode(safeMode);
  wilder.setQualityMode(safeMode);
}

function applyPreferences(nextPrefs) {
  prefs = { ...nextPrefs };
  savePrefs(prefs);

  const root = document.documentElement;
  root.dataset.theme = prefs.theme;
  root.dataset.textSize = prefs.textSize;
  root.dataset.quality = prefs.quality;
  root.dataset.highContrast = String(prefs.highContrast);
  root.dataset.reducedMotion = String(prefs.reducedMotion);

  wilder.setTheme(prefs.theme);
  wilder.setReducedMotion(prefs.reducedMotion);
  applyQualityMode(prefs.quality);

  // Sync Settings UI controls
  ui.btnLangFr.classList.toggle('is-active', prefs.lang === 'fr');
  ui.btnLangEn.classList.toggle('is-active', prefs.lang === 'en');
  ui.btnThemeDark.classList.toggle('is-active', prefs.theme === 'dark');
  ui.btnThemeLight.classList.toggle('is-active', prefs.theme === 'light');
  ui.btnSizeNormal.classList.toggle('is-active', prefs.textSize === 'normal');
  ui.btnSizeLarge.classList.toggle('is-active', prefs.textSize === 'large');
  ui.btnSizeXl.classList.toggle('is-active', prefs.textSize === 'xl');
  ui.btnQualityHigh.classList.toggle('is-active', prefs.quality === 'high');
  ui.btnQualityLow.classList.toggle('is-active', prefs.quality === 'low');
  ui.toggleHighContrast.checked = prefs.highContrast;
  ui.toggleReducedMotion.checked = prefs.reducedMotion;

  applyLanguage(prefs.lang);
}

// =========================================================================
// 8. SETTINGS MODAL & PHOTO LIGHTBOX CONTROLLERS
// =========================================================================
function setSettingsOpen(open) {
  if (open) {
    appState.lastFocusedBeforeModal = document.activeElement;
    setControlsOpen(false);
    ui.settingsBackdrop.hidden = false;
    ui.btnSettings.classList.add('is-open');
    ui.btnSettings.setAttribute('aria-expanded', 'true');
    ui.btnCloseSettings.focus();
  } else {
    ui.settingsBackdrop.hidden = true;
    ui.btnSettings.classList.remove('is-open');
    ui.btnSettings.setAttribute('aria-expanded', 'false');
    if (appState.lastFocusedBeforeModal && typeof appState.lastFocusedBeforeModal.focus === 'function') {
      appState.lastFocusedBeforeModal.focus();
      appState.lastFocusedBeforeModal = null;
    }
  }
}

function renderLightboxSlide() {
  const photos = appState.lightboxPhotos;
  if (!photos.length) return;
  const photo = photos[appState.lightboxIndex];
  const lang = prefs.lang;
  const caption = localize(photo.caption, lang);

  ui.lightboxImg.src = resolveAssetUrl(photo.src);
  ui.lightboxImg.alt = caption;
  ui.lightboxCaption.textContent = caption;
  ui.lightboxCredit.textContent = `${t(lang, 'lightbox.creditPrefix')} ${photo.credit}`;

  const hasMultiple = photos.length > 1;
  ui.btnLightboxPrev.hidden = !hasMultiple;
  ui.btnLightboxNext.hidden = !hasMultiple;
}

function openLightbox(photos, index, triggerEl) {
  appState.lightboxPhotos = photos;
  appState.lightboxIndex = index;
  appState.lastFocusedBeforeModal = triggerEl || document.activeElement;
  renderLightboxSlide();
  ui.photoLightbox.hidden = false;
  ui.btnCloseLightbox.focus();
}

function closeLightbox() {
  if (ui.photoLightbox.hidden) return;
  ui.photoLightbox.hidden = true;
  ui.lightboxImg.src = '';
  if (appState.lastFocusedBeforeModal && typeof appState.lastFocusedBeforeModal.focus === 'function') {
    appState.lastFocusedBeforeModal.focus();
    appState.lastFocusedBeforeModal = null;
  }
}

function stepLightbox(delta) {
  const len = appState.lightboxPhotos.length;
  if (len <= 1) return;
  appState.lightboxIndex = (appState.lightboxIndex + delta + len) % len;
  renderLightboxSlide();
}

// =========================================================================
// 9. EVENT WIRING (Buttons, Sliders, Modals, Swipe, Keyboard, Wall Tap)
// =========================================================================
ui.btnPrev.addEventListener('click', () => goToChapter(appState.chapterIndex - 1));
ui.btnNext.addEventListener('click', () => goToChapter(appState.chapterIndex + 1));

ui.btnModeTour.addEventListener('click', () => setMode('tour'));
ui.btnModeFree.addEventListener('click', () => {
  setMode('free');
  setControlsOpen(false);
});
ui.freeChip.addEventListener('click', () => setMode('tour'));

ui.btnControls.addEventListener('click', () => {
  setControlsOpen(ui.controlsDrawer.hidden);
});
ui.btnCloseControls.addEventListener('click', () => setControlsOpen(false));

ui.btnSettings.addEventListener('click', () => {
  setSettingsOpen(ui.settingsBackdrop.hidden);
});
ui.btnCloseSettings.addEventListener('click', () => setSettingsOpen(false));
ui.settingsBackdrop.addEventListener('click', (e) => {
  if (e.target === ui.settingsBackdrop) setSettingsOpen(false);
});

// Settings controls
ui.btnLangFr.addEventListener('click', () => applyPreferences({ ...prefs, lang: 'fr' }));
ui.btnLangEn.addEventListener('click', () => applyPreferences({ ...prefs, lang: 'en' }));
ui.btnThemeDark.addEventListener('click', () => applyPreferences({ ...prefs, theme: 'dark' }));
ui.btnThemeLight.addEventListener('click', () => applyPreferences({ ...prefs, theme: 'light' }));
ui.btnSizeNormal.addEventListener('click', () => applyPreferences({ ...prefs, textSize: 'normal' }));
ui.btnSizeLarge.addEventListener('click', () => applyPreferences({ ...prefs, textSize: 'large' }));
ui.btnSizeXl.addEventListener('click', () => applyPreferences({ ...prefs, textSize: 'xl' }));
ui.btnQualityHigh.addEventListener('click', () => applyPreferences({ ...prefs, quality: 'high' }));
ui.btnQualityLow.addEventListener('click', () => applyPreferences({ ...prefs, quality: 'low' }));
ui.toggleHighContrast.addEventListener('change', () =>
  applyPreferences({ ...prefs, highContrast: ui.toggleHighContrast.checked })
);
ui.toggleReducedMotion.addEventListener('change', () =>
  applyPreferences({ ...prefs, reducedMotion: ui.toggleReducedMotion.checked })
);
ui.btnResetPrefs.addEventListener('click', () => applyPreferences({ ...DEFAULT_PREFS }));

// Lightbox controls
ui.btnCloseLightbox.addEventListener('click', closeLightbox);
ui.btnLightboxPrev.addEventListener('click', () => stepLightbox(-1));
ui.btnLightboxNext.addEventListener('click', () => stepLightbox(1));
ui.photoLightbox.addEventListener('click', (e) => {
  if (e.target === ui.photoLightbox) closeLightbox();
});

ui.btnResetView.addEventListener('click', () => {
  const ch = CHAPTERS[appState.chapterIndex];
  flyTo(ch.camera.pos, ch.camera.target, 0.85);
});

// Mobile bottom sheet expand / collapse toggle
function setSheetExpanded(expanded) {
  ui.storyPanel.classList.toggle('is-expanded', expanded);
  ui.sheetHandle.setAttribute('aria-expanded', String(expanded));
  ui.sheetHandleLabel.textContent = expanded
    ? t(prefs.lang, 'story.hide')
    : t(prefs.lang, 'story.details');
}

ui.sheetHandle.addEventListener('click', () => {
  setSheetExpanded(!ui.storyPanel.classList.contains('is-expanded'));
});

// Swipe gestures on mobile story sheet (horizontal = prev/next chapter, vertical = expand/collapse)
let sheetTouchStart = null;
ui.storyPanel.addEventListener(
  'touchstart',
  (e) => {
    if (e.touches.length !== 1) return;
    sheetTouchStart = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  },
  { passive: true }
);
ui.storyPanel.addEventListener(
  'touchend',
  (e) => {
    if (!sheetTouchStart || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - sheetTouchStart.x;
    const dy = e.changedTouches[0].clientY - sheetTouchStart.y;
    sheetTouchStart = null;
    if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      goToChapter(appState.chapterIndex + (dx < 0 ? 1 : -1));
    } else if (dy < -44 && Math.abs(dy) > Math.abs(dx) * 1.4) {
      setSheetExpanded(true);
    } else if (dy > 48 && Math.abs(dy) > Math.abs(dx) * 1.4) {
      setSheetExpanded(false);
    }
  },
  { passive: true }
);

// Lab Controls Drawer bindings
ui.sliderExplode.addEventListener('input', () => {
  const pct = Number(ui.sliderExplode.value);
  ui.explodeReadout.textContent = `${pct}%`;
  wilder.setExplodeTarget(pct / 100);
});

ui.toggleIr.addEventListener('change', () => {
  wilder.setLayerState({ irGrid: ui.toggleIr.checked });
});
ui.toggleVicon.addEventListener('change', () => {
  wilder.setLayerState({ viconFrustums: ui.toggleVicon.checked });
});
ui.toggleProxemics.addEventListener('change', () => {
  wilder.setLayerState({ proxemics: ui.toggleProxemics.checked });
});
ui.toggleAudio.addEventListener('change', () => {
  wilder.setLayerState({ audioWaves: ui.toggleAudio.checked });
});
ui.toggleHotspots.addEventListener('change', () => {
  appState.showHotspots = ui.toggleHotspots.checked;
  ui.hotspotsLayer.style.display = appState.showHotspots ? '' : 'none';
});
ui.toggleLights.addEventListener('change', () => {
  wilder.setLayerState({ labLights: ui.toggleLights.checked });
});

// Direct Interactive PQ Labs IR Touch Testing on the 3D WILDER wall!
const raycaster = new THREE.Raycaster();
const pointerNdc = new THREE.Vector2();
const wallPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -0.02);
const wallHitPoint = new THREE.Vector3();
let pointerDownInfo = null;
let lastWallHitTime = 0;
let lastDragTime = 0;

function tryWallTouchAt(clientX, clientY) {
  const now = performance.now();
  if (now - lastWallHitTime < 120) return false;

  const rect = canvas.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return false;
  pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
  pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;

  camera.updateMatrixWorld();
  raycaster.setFromCamera(pointerNdc, camera);
  const hit = raycaster.ray.intersectPlane(wallPlane, wallHitPoint);

  if (hit) {
    const u = (hit.x + 2.95) / 5.9;
    const v = (hit.y - 0.48) / 2.0;

    if (u >= 0 && u <= 1 && v >= 0 && v <= 1) {
      lastWallHitTime = now;
      const info = wallContent.addTouchRipple(u, v);
      wilder.triggerTouchMarker(hit);
      const lang = prefs.lang;
      const prefix = t(lang, 'toast.prefix');
      const tileLbl = t(lang, 'toast.tile');
      const nodeLbl = t(lang, 'toast.node');
      showTouchToast(
        `${prefix} · (${info.px.toLocaleString()}, ${info.py.toLocaleString()}) px · ${tileLbl} C${String(info.col).padStart(2, '0')}·R${info.row} · ${nodeLbl} 0${info.nodeIdx}`
      );
      return true;
    }
  }
  return false;
}

canvas.addEventListener('pointerdown', (e) => {
  if (e.button !== undefined && e.button !== 0) return;
  pointerDownInfo = { x: e.clientX, y: e.clientY };
});

window.addEventListener('pointerup', (e) => {
  if (!pointerDownInfo) return;
  const dist = Math.hypot(e.clientX - pointerDownInfo.x, e.clientY - pointerDownInfo.y);
  pointerDownInfo = null;

  // Distinguish clean tap/click from camera orbit drag purely by movement distance
  if (dist > 12) {
    lastDragTime = performance.now();
    return;
  }
  tryWallTouchAt(e.clientX, e.clientY);
});

canvas.addEventListener('click', (e) => {
  if (performance.now() - lastDragTime < 250) return;
  tryWallTouchAt(e.clientX, e.clientY);
});

function showTouchToast(msg) {
  ui.touchToastText.textContent = msg;
  ui.touchToast.classList.add('is-visible');
  clearTimeout(appState.toastTimer);
  appState.toastTimer = setTimeout(() => {
    ui.touchToast.classList.remove('is-visible');
  }, 5500);
}

// Desktop keyboard navigation
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (!ui.photoLightbox.hidden) {
      closeLightbox();
      return;
    }
    if (!ui.settingsBackdrop.hidden) {
      setSettingsOpen(false);
      return;
    }
    if (!ui.controlsDrawer.hidden) {
      setControlsOpen(false);
      return;
    }
  }

  if (!ui.photoLightbox.hidden) {
    if (e.key === 'ArrowRight') stepLightbox(1);
    else if (e.key === 'ArrowLeft') stepLightbox(-1);
    return;
  }

  if (!ui.settingsBackdrop.hidden) return;
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

  if (e.key === 'ArrowRight') goToChapter(appState.chapterIndex + 1);
  else if (e.key === 'ArrowLeft') goToChapter(appState.chapterIndex - 1);
  else if (e.key >= '1' && e.key <= '8') goToChapter(Number(e.key) - 1);
  else if (e.key.toLowerCase() === 'r') {
    const ch = CHAPTERS[appState.chapterIndex];
    flyTo(ch.camera.pos, ch.camera.target, 0.85);
  } else if (e.key.toLowerCase() === 'h') {
    setMode(appState.mode === 'tour' ? 'free' : 'tour');
  } else if (e.key.toLowerCase() === 'e') {
    const nextVal = Number(ui.sliderExplode.value) > 40 ? 0 : 85;
    ui.sliderExplode.value = String(nextVal);
    ui.explodeReadout.textContent = `${nextVal}%`;
    wilder.setExplodeTarget(nextVal / 100);
  }
});

// =========================================================================
// 10. RESPONSIVE RESIZE & ORIENTATION HANDLER
// =========================================================================
function onResize() {
  const w = window.innerWidth;
  const h = Math.max(1, window.innerHeight);
  camera.fov = getAdaptiveFov();
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(
    prefs.quality === 'low' ? 1 : Math.min(window.devicePixelRatio || 1, isTouchDevice ? 1.75 : 2)
  );
  renderer.setSize(w, h, false);
}

window.addEventListener('resize', onResize);
window.addEventListener('orientationchange', () => setTimeout(onResize, 120));

// =========================================================================
// 11. 3D HOTSPOT PROJECTION & MAIN ANIMATION LOOP
// =========================================================================
const projVec = new THREE.Vector3();

function updateHotspots() {
  if (!appState.showHotspots) return;
  const w = window.innerWidth;
  const h = window.innerHeight;
  const isCompact = w <= 680;
  const placed = [];

  for (const hs of hotspotEls) {
    projVec.copy(hs.worldPos).project(camera);
    const inFront = projVec.z < 1.0 && projVec.z > -1.0;
    let x = (projVec.x * 0.5 + 0.5) * w;
    let y = (-projVec.y * 0.5 + 0.5) * h;

    // Keep clear of top navigation bar & bottom chrome
    const safeTop = isCompact ? 70 : 84;
    const safeBottom = h - (isCompact ? 105 : 92);
    const onScreen = inFront && x > 28 && x < w - 28 && y > safeTop && y < safeBottom;

    if (!onScreen) {
      if (hs.lastVisible !== false) {
        hs.el.style.opacity = '0';
        hs.el.style.pointerEvents = 'none';
        hs.lastVisible = false;
      }
      continue;
    }

    // Light screen-space collision avoidance so pins never stack directly over each other
    const minDx = isCompact ? 34 : 155;
    const minDy = isCompact ? 34 : 42;
    for (const prev of placed) {
      if (Math.abs(x - prev.x) < minDx && Math.abs(y - prev.y) < minDy) {
        y = prev.y + (y >= prev.y ? minDy : -minDy);
        y = Math.max(safeTop + 6, Math.min(safeBottom - 6, y));
      }
    }
    placed.push({ x, y });

    if (hs.lastVisible !== true) {
      hs.el.style.opacity = '';
      hs.el.style.pointerEvents = 'auto';
      hs.lastVisible = true;
    }

    const tx = x.toFixed(1);
    const ty = y.toFixed(1);
    if (hs.lastTx !== tx || hs.lastTy !== ty) {
      hs.el.style.transform = `translate(-50%, -50%) translate3d(${tx}px, ${ty}px, 0)`;
      hs.lastTx = tx;
      hs.lastTy = ty;
    }
  }
}

// Apply saved/default preferences (French first!) and initialize Chapter 1 immediately
applyPreferences(prefs);
goToChapter(0, { instant: true });

const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.elapsedTime;

  // Smooth cubic ease-in-out camera flight
  if (flyState) {
    flyState.elapsed += dt;
    const t = Math.min(1, flyState.elapsed / flyState.duration);
    const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    camera.position.lerpVectors(flyState.startPos, flyState.endPos, ease);
    controls.target.lerpVectors(flyState.startTarget, flyState.endTarget, ease);
    if (t >= 1) flyState = null;
  }

  controls.update();
  wilder.update(dt, elapsed);
  wallContent.update(elapsed);
  renderer.render(scene, camera);
  updateHotspots();
}

animate();
