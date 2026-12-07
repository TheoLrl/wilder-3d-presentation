import './style.css';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { CHAPTERS, HOTSPOTS, WALL_DATASETS } from './data/wilderData.js';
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
// 3. SMOOTH CAMERA FLY-TO (Yields instantly when user grabs the scene!)
// =========================================================================
let flyState = null;

function flyTo(posArr, targetArr, durationSec = 1.05) {
  // Slightly step camera back on narrow portrait phones so the 5.9 m wall stays well-framed
  const aspect = window.innerWidth / Math.max(1, window.innerHeight);
  const portraitScale = aspect < 0.75 ? 1.38 : aspect < 1.0 ? 1.18 : 1.0;

  const endTarget = new THREE.Vector3(...targetArr);
  const rawPos = new THREE.Vector3(...posArr);
  const offset = rawPos.clone().sub(endTarget).multiplyScalar(portraitScale);
  const endPos = endTarget.clone().add(offset);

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
// 4. UI REFERENCES & STATE
// =========================================================================
const ui = {
  hotspotsLayer: document.getElementById('hotspots-layer'),
  storyPanel: document.getElementById('story-panel'),
  sheetHandle: document.getElementById('sheet-handle'),
  sheetHandleLabel: document.getElementById('sheet-handle-label'),
  chapterNum: document.getElementById('chapter-num'),
  chapterKicker: document.getElementById('chapter-kicker'),
  chapterTitle: document.getElementById('chapter-title'),
  chapterMetrics: document.getElementById('chapter-metrics'),
  chapterSummary: document.getElementById('chapter-summary'),
  chapterDetails: document.getElementById('chapter-details'),
  chapterDots: document.getElementById('chapter-dots'),
  btnPrev: document.getElementById('btn-prev'),
  btnNext: document.getElementById('btn-next'),
  btnModeTour: document.getElementById('btn-mode-tour'),
  btnModeFree: document.getElementById('btn-mode-free'),
  btnControls: document.getElementById('btn-controls'),
  btnCloseControls: document.getElementById('btn-close-controls'),
  btnResetView: document.getElementById('btn-reset-view'),
  controlsDrawer: document.getElementById('controls-drawer'),
  freeChip: document.getElementById('free-browse-chip'),
  freeChipHint: document.getElementById('free-chip-hint'),
  datasetButtons: document.getElementById('dataset-buttons'),
  activeSoftwareTag: document.getElementById('active-software-tag'),
  sliderExplode: document.getElementById('slider-explode'),
  explodeReadout: document.getElementById('explode-readout'),
  toggleIr: document.getElementById('toggle-ir'),
  toggleVicon: document.getElementById('toggle-vicon'),
  toggleProxemics: document.getElementById('toggle-proxemics'),
  toggleAudio: document.getElementById('toggle-audio'),
  toggleHotspots: document.getElementById('toggle-hotspots'),
  toggleLights: document.getElementById('toggle-lights'),
  touchToast: document.getElementById('touch-toast'),
  touchToastText: document.getElementById('touch-toast-text'),
  navHelpText: document.getElementById('nav-help-text'),
};

if (isTouchDevice) {
  ui.freeChipHint.textContent = '1-finger orbit · Pinch zoom · Tap wall';
  ui.navHelpText.innerHTML =
    '1-finger drag to orbit · 2-finger pinch to zoom · 2-finger drag to pan · Tap directly on the 75-tile wall to test PQ Labs IR touch coordinates · Swipe the chapter card left/right.';
}

const appState = {
  mode: 'tour', // 'tour' | 'free'
  chapterIndex: 0,
  showHotspots: true,
  activeDataset: 'euclid',
  toastTimer: null,
};

// =========================================================================
// 5. BUILD DYNAMIC UI CONTROLS (Datasets, Dots, 3D Hotspot Pins)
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

WALL_DATASETS.forEach((ds) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'dataset-btn';
  btn.dataset.id = ds.id;
  btn.textContent = ds.shortLabel;
  btn.title = `${ds.label} — ${ds.subtitle}`;
  btn.addEventListener('click', () => setDataset(ds.id));
  ui.datasetButtons.appendChild(btn);
});

CHAPTERS.forEach((ch, idx) => {
  const dot = document.createElement('button');
  dot.type = 'button';
  dot.className = 'dot-btn';
  dot.setAttribute('role', 'tab');
  dot.setAttribute('aria-label', `Chapter ${ch.number}: ${ch.title}`);
  dot.addEventListener('click', () => goToChapter(idx));
  ui.chapterDots.appendChild(dot);
});

// Create DOM pins for 3D Hotspots
const hotspotEls = HOTSPOTS.map((hs) => {
  const el = document.createElement('button');
  el.type = 'button';
  el.className = 'hotspot-pin';
  el.innerHTML = `
    <span class="hotspot-badge">${hs.label}</span>
    <span class="hotspot-text">
      <span class="hotspot-title">${hs.title}</span>
      <span class="hotspot-spec">${hs.spec}</span>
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
    worldPos: new THREE.Vector3(...hs.position),
  };
});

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

function goToChapter(index, { openTourIfFree = false, instant = false } = {}) {
  const safeIdx = ((index % CHAPTERS.length) + CHAPTERS.length) % CHAPTERS.length;
  appState.chapterIndex = safeIdx;
  const ch = CHAPTERS[safeIdx];

  if (openTourIfFree && appState.mode === 'free') {
    setMode('tour');
  }

  // Update Story Panel content
  ui.chapterNum.textContent = `${ch.number} / 0${CHAPTERS.length}`;
  ui.chapterKicker.textContent = ch.kicker;
  ui.chapterTitle.textContent = ch.title;
  ui.chapterSummary.textContent = ch.summary;

  ui.chapterMetrics.innerHTML = ch.metrics
    .map(
      (m) => `
      <div class="metric-cell">
        <span class="metric-label">${m.label}</span>
        <span class="metric-val">${m.value}</span>
      </div>
    `
    )
    .join('');

  ui.chapterDetails.innerHTML = ch.details.map((line) => `<li>${line}</li>`).join('');

  ui.chapterDots.querySelectorAll('.dot-btn').forEach((dot, i) => {
    dot.classList.toggle('is-active', i === safeIdx);
    dot.setAttribute('aria-selected', String(i === safeIdx));
  });

  // Highlight matching hotspot
  hotspotEls.forEach((h) => {
    h.el.classList.toggle('is-active', h.data.chapterIndex === safeIdx);
  });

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
  if (instant) {
    const aspect = window.innerWidth / Math.max(1, window.innerHeight);
    const scale = aspect < 0.75 ? 1.38 : aspect < 1.0 ? 1.18 : 1.0;
    const t = new THREE.Vector3(...ch.camera.target);
    const pos = t.clone().add(new THREE.Vector3(...ch.camera.pos).sub(t).multiplyScalar(scale));
    camera.position.copy(pos);
    controls.target.copy(t);
    controls.update();
  } else {
    flyTo(ch.camera.pos, ch.camera.target, 1.05);
  }
}

// =========================================================================
// 6. EVENT WIRING (Buttons, Sliders, Mobile Sheet Swipe, Keyboard, Wall Tap)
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

ui.btnResetView.addEventListener('click', () => {
  const ch = CHAPTERS[appState.chapterIndex];
  flyTo(ch.camera.pos, ch.camera.target, 0.85);
});

// Mobile bottom sheet expand / collapse toggle
function setSheetExpanded(expanded) {
  ui.storyPanel.classList.toggle('is-expanded', expanded);
  ui.sheetHandle.setAttribute('aria-expanded', String(expanded));
  ui.sheetHandleLabel.textContent = expanded ? 'Hide Details' : 'Details';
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
      showTouchToast(
        `IR TOUCH · (${info.px.toLocaleString()}, ${info.py.toLocaleString()}) px · Tile C${String(info.col).padStart(2, '0')}·R${info.row} · Node 0${info.nodeIdx}`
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
// 7. RESPONSIVE RESIZE & ORIENTATION HANDLER
// =========================================================================
function onResize() {
  const w = window.innerWidth;
  const h = Math.max(1, window.innerHeight);
  camera.fov = getAdaptiveFov();
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isTouchDevice ? 1.75 : 2));
  renderer.setSize(w, h, false);
}

window.addEventListener('resize', onResize);
window.addEventListener('orientationchange', () => setTimeout(onResize, 120));

// =========================================================================
// 8. 3D HOTSPOT PROJECTION & MAIN ANIMATION LOOP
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
      hs.el.style.opacity = '0';
      hs.el.style.pointerEvents = 'none';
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

    hs.el.style.opacity = '';
    hs.el.style.pointerEvents = 'auto';
    hs.el.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
  }
}

// Initialize Chapter 1 immediately without fly-lag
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
