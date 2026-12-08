import * as THREE from 'three';

/**
 * Generates and animates high-resolution scientific dataset content
 * for WILDER's 15x5 (14,400 x 4,800) tiled display matrix, plus live
 * interactive PQ Labs IR touch ripples.
 */
export class WallContentRenderer {
  constructor() {
    this.qualityMode = 'high';
    this.width = 2400;
    this.height = 800; // Exact 3:1 aspect ratio matching 14400 x 4800
    this.cols = 15;
    this.rows = 5;

    this.canvas = document.createElement('canvas');
    this.canvas.width = this.width;
    this.canvas.height = this.height;
    this.ctx = this.canvas.getContext('2d');

    this.baseCanvas = document.createElement('canvas');
    this.baseCanvas.width = this.width;
    this.baseCanvas.height = this.height;
    this.baseCtx = this.baseCanvas.getContext('2d');

    this.mode = 'euclid';
    this.ripples = [];
    this.simTouches = [
      { u: 0.24, v: 0.52, phase: 0.0, user: 'U1' },
      { u: 0.27, v: 0.44, phase: 1.4, user: 'U1' },
      { u: 0.62, v: 0.56, phase: 2.8, user: 'U2' },
      { u: 0.66, v: 0.48, phase: 4.1, user: 'U2' },
    ];
    this.showSimTouches = false;
    this.lastRenderTime = 0;

    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.texture.anisotropy = 8;
    this.texture.minFilter = THREE.LinearMipmapLinearFilter;
    this.texture.magFilter = THREE.LinearFilter;

    this.setMode('euclid');
  }

  setQualityMode(mode) {
    const next = mode === 'low' ? 'low' : 'high';
    if (next === this.qualityMode) return;
    this.qualityMode = next;
    this.width = next === 'low' ? 1200 : 2400;
    this.height = next === 'low' ? 400 : 800;

    this.canvas.width = this.width;
    this.canvas.height = this.height;
    this.baseCanvas.width = this.width;
    this.baseCanvas.height = this.height;

    this.texture.anisotropy = next === 'low' ? 2 : 8;
    this._renderStaticBase(this.mode);
    this.update(0, true);
  }

  setMode(mode) {
    this.mode = mode;
    this._renderStaticBase(mode);
    this.update(0, true);
  }

  setSimTouches(enabled) {
    this.showSimTouches = enabled;
    this.update(performance.now() * 0.001, true);
  }

  addTouchRipple(u, v) {
    const px = Math.round(u * 14400);
    const py = Math.round((1 - v) * 4800);
    const col = Math.min(15, Math.max(1, Math.floor(u * 15) + 1));
    const row = Math.min(5, Math.max(1, Math.floor((1 - v) * 5) + 1));
    const nodeIdx = Math.min(5, Math.ceil(col / 3));
    const now = performance.now() * 0.001;

    this.ripples.push({
      u,
      v: 1 - v,
      born: now,
      duration: 2.6,
      px,
      py,
      col,
      row,
      nodeIdx,
    });
    if (this.ripples.length > 16) this.ripples.shift();

    // Immediately composite ripple onto canvas texture
    this.update(now, true);

    return { px, py, col, row, nodeIdx };
  }

  _seededRand(seed) {
    let s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return () => {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
  }

  _renderStaticBase(mode) {
    const ctx = this.baseCtx;
    const W = this.width;
    const H = this.height;
    const VW = 2400;
    const VH = 800;

    ctx.save();
    ctx.clearRect(0, 0, W, H);
    ctx.scale(W / VW, H / VH);

    if (mode === 'euclid') {
      this._drawEuclidAstronomy(ctx, VW, VH);
    } else if (mode === 'mapmuxing') {
      this._drawSaclayMapMuxing(ctx, VW, VH);
    } else if (mode === 'neurospin') {
      this._drawNeuroSpinBrainTwister(ctx, VW, VH);
    } else if (mode === 'scale') {
      this._drawScaleCalibrationGrid(ctx, VW, VH);
    } else if (mode === 'cluster') {
      this._drawClusterTopology(ctx, VW, VH);
    }

    // Subtle physical tile seam hint in texture so even close-up looks crisp
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.35)';
    ctx.lineWidth = 1.5;
    for (let c = 1; c < this.cols; c++) {
      const x = (c / this.cols) * VW;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, VH);
      ctx.stroke();
    }
    for (let r = 1; r < this.rows; r++) {
      const y = (r / this.rows) * VH;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(VW, y);
      ctx.stroke();
    }
    ctx.restore();
  }

  _drawEuclidAstronomy(ctx, W, H) {
    const rand = this._seededRand(4207);
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#040812');
    bg.addColorStop(0.5, '#07111f');
    bg.addColorStop(1, '#040914');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Subtle cosmic dust nebulae (warm amber & deep teal-blue)
    const nebulae = [
      { x: 0.28, y: 0.48, r: 420, c1: 'rgba(42, 118, 168, 0.22)', c2: 'rgba(10, 30, 52, 0)' },
      { x: 0.56, y: 0.42, r: 500, c1: 'rgba(218, 146, 68, 0.16)', c2: 'rgba(30, 18, 8, 0)' },
      { x: 0.76, y: 0.58, r: 380, c1: 'rgba(65, 160, 185, 0.18)', c2: 'rgba(8, 20, 32, 0)' },
      { x: 0.14, y: 0.65, r: 300, c1: 'rgba(180, 120, 56, 0.13)', c2: 'rgba(10, 12, 20, 0)' },
    ];
    for (const n of nebulae) {
      const g = ctx.createRadialGradient(n.x * W, n.y * H, 10, n.x * W, n.y * H, n.r);
      g.addColorStop(0, n.c1);
      g.addColorStop(1, n.c2);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    }

    // Starfield (~2200 crisp stars)
    for (let i = 0; i < 2200; i++) {
      const x = rand() * W;
      const y = rand() * H;
      const mag = rand();
      const radius = mag > 0.985 ? 2.4 : mag > 0.92 ? 1.5 : 0.75;
      const tint = rand();
      ctx.fillStyle =
        tint > 0.78
          ? `rgba(255, 214, 165, ${0.45 + mag * 0.55})`
          : tint < 0.28
          ? `rgba(165, 224, 255, ${0.45 + mag * 0.55})`
          : `rgba(240, 246, 255, ${0.35 + mag * 0.65})`;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    // Spiral / elliptical galaxies
    const galaxies = [
      { x: 740, y: 375, rx: 120, ry: 44, rot: -0.38, hue: '215, 165, 105' },
      { x: 1410, y: 340, rx: 92, ry: 34, rot: 0.45, hue: '130, 198, 232' },
      { x: 1860, y: 465, rx: 74, ry: 28, rot: -0.22, hue: '235, 188, 128' },
      { x: 420, y: 530, rx: 56, ry: 22, rot: 0.62, hue: '155, 208, 240' },
    ];
    for (const gal of galaxies) {
      ctx.save();
      ctx.translate(gal.x, gal.y);
      ctx.rotate(gal.rot);
      for (let arm = 0; arm < 2; arm++) {
        ctx.beginPath();
        for (let t = 0; t < 50; t++) {
          const a = t * 0.16 + arm * Math.PI;
          const r = t * (gal.rx / 52);
          const gx = Math.cos(a) * r;
          const gy = Math.sin(a) * r * (gal.ry / gal.rx);
          if (t === 0) ctx.moveTo(gx, gy);
          else ctx.lineTo(gx, gy);
        }
        ctx.strokeStyle = `rgba(${gal.hue}, 0.42)`;
        ctx.lineWidth = 4;
        ctx.stroke();
      }
      const core = ctx.createRadialGradient(0, 0, 1, 0, 0, gal.rx * 0.65);
      core.addColorStop(0, 'rgba(255, 250, 238, 0.95)');
      core.addColorStop(0.25, `rgba(${gal.hue}, 0.55)`);
      core.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = core;
      ctx.beginPath();
      ctx.ellipse(0, 0, gal.rx, gal.ry * 1.4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Equatorial RA/Dec sky coordinate curves
    ctx.strokeStyle = 'rgba(96, 178, 212, 0.16)';
    ctx.lineWidth = 1;
    for (let x = 160; x < W; x += 240) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 120; y < H; y += 160) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    // Scientific HUD cards on the wall (hypatia-vis style)
    this._drawWallPanel(ctx, 48, 42, 430, 155, 'HYPATIA-VIS // EUCLID DEEP FIELD', [
      'SURVEY: VIS + NISP WIDE FIELD MOSAIC',
      'OBJECTS INDEXED: 1,482,910 GALAXIES',
      'REDSHIFT WINDOW: z = 0.25 — 2.40',
      'CANVAS: 14,400 × 4,800 px (69.12 Mpx)',
    ]);

    // Spectral histogram inset bottom-right
    this._drawWallPanel(ctx, W - 490, H - 220, 442, 175, 'SPECTRAL REDSHIFT DISTRIBUTION', []);
    ctx.save();
    for (let i = 0; i < 36; i++) {
      const val = Math.sin(i * 0.16) * 0.45 + 0.5 + (rand() - 0.5) * 0.18;
      const bh = Math.max(10, val * 85);
      const bx = W - 465 + i * 11;
      const by = H - 72 - bh;
      ctx.fillStyle = i > 20 && i < 28 ? '#e59a42' : '#56b4d3';
      ctx.fillRect(bx, by, 7, bh);
    }
    ctx.restore();

    // Target reticles around galaxies
    const targets = [
      { x: 740, y: 375, label: 'NGC-EUC 4421  z=0.68' },
      { x: 1410, y: 340, label: 'CL-J1410  LENSING ARC' },
      { x: 1860, y: 465, label: 'ABELL-2390  CLUSTER' },
    ];
    for (const t of targets) {
      ctx.strokeStyle = 'rgba(229, 154, 66, 0.85)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(t.x, t.y, 68, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(t.x - 86, t.y);
      ctx.lineTo(t.x - 54, t.y);
      ctx.moveTo(t.x + 54, t.y);
      ctx.lineTo(t.x + 86, t.y);
      ctx.stroke();

      ctx.fillStyle = 'rgba(8, 14, 24, 0.82)';
      ctx.fillRect(t.x + 76, t.y - 16, 210, 28);
      ctx.strokeStyle = 'rgba(229, 154, 66, 0.55)';
      ctx.strokeRect(t.x + 76, t.y - 16, 210, 28);
      ctx.fillStyle = '#f2f4f7';
      ctx.font = '600 14px monospace';
      ctx.fillText(t.label, t.x + 86, t.y + 3);
    }
  }

  _drawSaclayMapMuxing(ctx, W, H) {
    const rand = this._seededRand(91400); // Gif-sur-Yvette / Orsay postal code!
    ctx.fillStyle = '#0d151d';
    ctx.fillRect(0, 0, W, H);

    // Topographic elevation contour lines across Plateau de Saclay
    for (let ring = 0; ring < 26; ring++) {
      ctx.beginPath();
      const baseY = 90 + ring * 28;
      for (let x = 0; x <= W; x += 24) {
        const wave =
          Math.sin(x * 0.0028 + ring * 0.35) * 42 +
          Math.cos(x * 0.007 - ring * 0.2) * 18;
        const y = baseY + wave;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = ring % 5 === 0 ? 'rgba(86, 180, 211, 0.24)' : 'rgba(86, 180, 211, 0.09)';
      ctx.lineWidth = ring % 5 === 0 ? 1.8 : 1;
      ctx.stroke();
    }

    // Yvette river valley band
    ctx.beginPath();
    ctx.moveTo(0, 620);
    ctx.bezierCurveTo(600, 560, 1200, 700, 1800, 585);
    ctx.bezierCurveTo(2100, 535, 2260, 570, W, 550);
    ctx.strokeStyle = 'rgba(56, 146, 198, 0.55)';
    ctx.lineWidth = 14;
    ctx.stroke();

    // Campus parcels & building footprints
    ctx.fillStyle = 'rgba(30, 48, 66, 0.72)';
    ctx.strokeStyle = 'rgba(130, 170, 200, 0.28)';
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 180; i++) {
      const bx = 80 + rand() * (W - 160);
      const by = 90 + rand() * (H - 180);
      const bw = 20 + rand() * 72;
      const bh = 14 + rand() * 44;
      ctx.fillRect(bx, by, bw, bh);
      ctx.strokeRect(bx, by, bw, bh);
    }

    // Arterial routes (N118, D128, RER B corridor)
    const roads = [
      { pts: [[0, 230], [720, 260], [1500, 310], [2400, 250]], color: '#e59a42', w: 5 },
      { pts: [[380, 0], [520, 340], [690, 800]], color: '#56b4d3', w: 4 },
      { pts: [[1180, 0], [1190, 390], [1290, 800]], color: 'rgba(235, 240, 245, 0.45)', w: 3.5 },
      { pts: [[0, 475], [960, 440], [1760, 420], [2400, 465]], color: 'rgba(235, 240, 245, 0.35)', w: 3 },
    ];
    for (const r of roads) {
      ctx.beginPath();
      r.pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
      ctx.strokeStyle = r.color;
      ctx.lineWidth = r.w;
      ctx.stroke();
    }

    // MapMuxing multi-scale focus lenses (signature ILDA + IGN technique!)
    const lenses = [
      { x: 1185, y: 385, r: 165, title: 'BÂTIMENT 660 — LISN / ILDA', sub: 'WILDER ULTRA-WALL · 48.712°N 2.164°E' },
      { x: 645, y: 295, r: 118, title: 'NEUROSPIN / CEA SACLAY', sub: '11.7T MRI · DIGISCOPE PARTNER' },
      { x: 1795, y: 410, r: 122, title: 'BÂT. ALAN TURING · INRIA', sub: 'PLATEAU DE SACLAY · PALAISEAU' },
    ];
    for (const l of lenses) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(l.x, l.y, l.r, 0, Math.PI * 2);
      ctx.clip();
      ctx.fillStyle = '#142432';
      ctx.fillRect(l.x - l.r, l.y - l.r, l.r * 2, l.r * 2);
      // High-detail cadastral grid inside lens
      ctx.strokeStyle = 'rgba(229, 154, 66, 0.32)';
      ctx.lineWidth = 1.2;
      for (let gx = l.x - l.r; gx < l.x + l.r; gx += 18) {
        ctx.beginPath();
        ctx.moveTo(gx, l.y - l.r);
        ctx.lineTo(gx, l.y + l.r);
        ctx.stroke();
      }
      for (let gy = l.y - l.r; gy < l.y + l.r; gy += 18) {
        ctx.beginPath();
        ctx.moveTo(l.x - l.r, gy);
        ctx.lineTo(l.x + l.r, gy);
        ctx.stroke();
      }
      // Highlight building footprint
      ctx.fillStyle = 'rgba(229, 154, 66, 0.72)';
      ctx.fillRect(l.x - 28, l.y - 16, 56, 32);
      ctx.restore();

      ctx.strokeStyle = '#e59a42';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(l.x, l.y, l.r, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = 'rgba(10, 16, 24, 0.88)';
      ctx.fillRect(l.x - 155, l.y + l.r + 12, 310, 44);
      ctx.strokeStyle = 'rgba(229, 154, 66, 0.55)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(l.x - 155, l.y + l.r + 12, 310, 44);
      ctx.fillStyle = '#f4f6f8';
      ctx.font = '700 14px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(l.title, l.x, l.y + l.r + 31);
      ctx.fillStyle = '#8ec7dc';
      ctx.font = '500 12px monospace';
      ctx.fillText(l.sub, l.x, l.y + l.r + 48);
      ctx.textAlign = 'left';
    }

    this._drawWallPanel(ctx, 48, 42, 445, 138, 'MAPMUXING // IGN × ILDA SACLAY', [
      'MULTISCALE VECTOR CARTOGRAPHY (1:2500 — 1:50000)',
      'REGION: PLATEAU DE SACLAY · ESSONNE (91)',
      'INTERACTIVE LENSES: 3 ACTIVE FOCUS LAYERS',
    ]);
  }

  _drawNeuroSpinBrainTwister(ctx, W, H) {
    const rand = this._seededRand(7781);
    ctx.fillStyle = '#090d12';
    ctx.fillRect(0, 0, W, H);

    // 10 x 4 small-multiples grid of cortical hemispheres (BrainTwister on WildOS)
    const cols = 10;
    const rows = 4;
    const padX = 48;
    const padY = 82;
    const cellW = (W - padX * 2) / cols;
    const cellH = (H - padY - 38) / rows;

    // Header strip
    ctx.fillStyle = 'rgba(18, 25, 34, 0.95)';
    ctx.fillRect(0, 0, W, 62);
    ctx.fillStyle = '#f2f4f7';
    ctx.font = '700 20px monospace';
    ctx.fillText('BRAINTWISTER // WILDOS × NEUROSPIN ANATOMIST', 48, 39);
    ctx.fillStyle = '#8aa2b8';
    ctx.font = '500 15px monospace';
    ctx.fillText('40 SYNCHRONIZED CORTICAL SULCI SPECIMENS · COHORT CLUSTERING VIEW', W - 660, 39);

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = padX + c * cellW + 6;
        const y = padY + r * cellH + 6;
        const cw = cellW - 12;
        const ch = cellH - 12;
        const isClusterA = c < 4;
        const isClusterB = c >= 4 && c < 7;
        const accent = isClusterA ? '#56b4d3' : isClusterB ? '#e59a42' : '#73c29c';

        ctx.fillStyle = '#111720';
        ctx.fillRect(x, y, cw, ch);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.lineWidth = 1;
        ctx.strokeRect(x, y, cw, ch);

        // Draw stylized dual hemisphere silhouette + sulcal folds
        const cx = x + cw * 0.5;
        const cy = y + ch * 0.52;
        const rx = cw * 0.34;
        const ry = ch * 0.31;

        ctx.save();
        ctx.fillStyle = 'rgba(215, 224, 234, 0.14)';
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(220, 232, 245, 0.45)';
        ctx.lineWidth = 1.6;
        ctx.stroke();

        // Sulcal fold curves
        for (let f = 0; f < 7; f++) {
          ctx.beginPath();
          const fy = cy - ry * 0.65 + (f / 6) * ry * 1.3;
          const fx1 = cx - rx * (0.45 + rand() * 0.35);
          const fx2 = cx + rx * (0.45 + rand() * 0.35);
          ctx.moveTo(fx1, fy);
          ctx.bezierCurveTo(
            cx - rx * 0.2,
            fy + (rand() - 0.5) * 26,
            cx + rx * 0.2,
            fy + (rand() - 0.5) * 26,
            fx2,
            fy + (rand() - 0.5) * 14
          );
          ctx.strokeStyle = f === 3 ? accent : 'rgba(180, 198, 216, 0.32)';
          ctx.lineWidth = f === 3 ? 2.6 : 1.1;
          ctx.stroke();
        }
        ctx.restore();

        // Specimen ID
        ctx.fillStyle = accent;
        ctx.font = '600 12px monospace';
        const idx = r * cols + c + 1;
        ctx.fillText(`SUB-${String(idx).padStart(3, '0')}`, x + 10, y + 20);
        ctx.fillStyle = 'rgba(210, 220, 230, 0.55)';
        ctx.font = '500 11px monospace';
        ctx.fillText(`S=${(1.2 + rand() * 1.6).toFixed(2)}`, x + cw - 54, y + 20);
      }
    }
  }

  _drawScaleCalibrationGrid(ctx, W, H) {
    ctx.fillStyle = '#0b1016';
    ctx.fillRect(0, 0, W, H);

    const tileW = W / this.cols;
    const tileH = H / this.rows;

    // 75 Planar tile grid with exact coordinates
    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        const x = c * tileW;
        const y = r * tileH;
        const alt = (r + c) % 2 === 0;
        ctx.fillStyle = alt ? '#101720' : '#141d28';
        ctx.fillRect(x, y, tileW, tileH);

        ctx.strokeStyle = 'rgba(120, 165, 200, 0.24)';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(x + 2, y + 2, tileW - 4, tileH - 4);

        // Tile label
        ctx.fillStyle = 'rgba(215, 228, 240, 0.55)';
        ctx.font = '600 15px monospace';
        ctx.fillText(`C${String(c + 1).padStart(2, '0')}·R${r + 1}`, x + 12, y + 26);

        ctx.fillStyle = 'rgba(130, 165, 195, 0.42)';
        ctx.font = '500 11px monospace';
        ctx.fillText('960×960 px', x + 12, y + tileH - 12);
      }
    }

    // TRUE PIXEL-SCALE COMPARISONS inside 14,400 x 4,800 (5.90 m x 2.00 m @ 62 DPI = 24.4 px/cm)!
    // 1 px on WILDER = W / 14400 canvas px = 1/6 canvas px
    const scaleX = W / 14400;
    const scaleY = H / 4800;

    // 4K UHD (3840 x 2160) -> 640 x 360 canvas px
    const uhdW = 3840 * scaleX;
    const uhdH = 2160 * scaleY;
    const uhdX = 240;
    const uhdY = 230;
    ctx.fillStyle = 'rgba(86, 180, 211, 0.2)';
    ctx.fillRect(uhdX, uhdY, uhdW, uhdH);
    ctx.strokeStyle = '#56b4d3';
    ctx.lineWidth = 4;
    ctx.strokeRect(uhdX, uhdY, uhdW, uhdH);
    ctx.fillStyle = '#f2f4f7';
    ctx.font = '700 24px monospace';
    ctx.fillText('4K UHD DISPLAY', uhdX + 20, uhdY + 42);
    ctx.fillStyle = '#8ad4eb';
    ctx.font = '600 17px monospace';
    ctx.fillText('3,840 × 2,160 (8.3 Mpx) — 1/8.3 of WILDER', uhdX + 20, uhdY + 72);

    // Full HD (1920 x 1080) -> 320 x 180 canvas px
    const fhdW = 1920 * scaleX;
    const fhdH = 1080 * scaleY;
    const fhdX = 980;
    const fhdY = 300;
    ctx.fillStyle = 'rgba(229, 154, 66, 0.24)';
    ctx.fillRect(fhdX, fhdY, fhdW, fhdH);
    ctx.strokeStyle = '#e59a42';
    ctx.lineWidth = 4;
    ctx.strokeRect(fhdX, fhdY, fhdW, fhdH);
    ctx.fillStyle = '#f2f4f7';
    ctx.font = '700 21px monospace';
    ctx.fillText('FULL HD 1080p', fhdX + 16, fhdY + 38);
    ctx.fillStyle = '#f3bf7f';
    ctx.font = '600 15px monospace';
    ctx.fillText('1,920 × 1,080 (2.1 Mpx)', fhdX + 16, fhdY + 64);
    ctx.fillText('33.3× fit inside WILDER', fhdX + 16, fhdY + 88);

    // Phone Logical Screen (390 x 844 px) -> 65 x 140.7 canvas px, external callout
    const phLogW = 390 * scaleX;
    const phLogH = 844 * scaleY;
    const phLogX = 1410;
    const phLogY = 300;
    ctx.fillStyle = 'rgba(115, 194, 156, 0.28)';
    ctx.fillRect(phLogX, phLogY, phLogW, phLogH);
    ctx.strokeStyle = '#73c29c';
    ctx.lineWidth = 3;
    ctx.strokeRect(phLogX, phLogY, phLogW, phLogH);

    // External callout for Phone Logical
    const logBoxX = phLogX + phLogW + 24;
    const logBoxY = phLogY + 6;
    ctx.strokeStyle = 'rgba(115, 194, 156, 0.85)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(phLogX + phLogW, phLogY + phLogH * 0.35);
    ctx.lineTo(logBoxX, logBoxY + 32);
    ctx.stroke();
    ctx.fillStyle = 'rgba(9, 14, 20, 0.9)';
    ctx.fillRect(logBoxX, logBoxY, 276, 84);
    ctx.strokeStyle = '#73c29c';
    ctx.strokeRect(logBoxX, logBoxY, 276, 84);
    ctx.fillStyle = '#f2f4f7';
    ctx.font = '700 15px monospace';
    ctx.fillText('PHONE LOGICAL SCREEN', logBoxX + 12, logBoxY + 24);
    ctx.fillStyle = '#9fe2c0';
    ctx.font = '600 13px monospace';
    ctx.fillText('390 × 844 px (0.33 Mpx)', logBoxX + 12, logBoxY + 48);
    ctx.fillText('210× fit inside WILDER', logBoxX + 12, logBoxY + 68);

    // Smartphone Physical Size (7.5 x 15.5 cm @ 24.4 px/cm = ~184 x 380 WILDER px) -> 30.7 x 63.3 canvas px
    const phPhysW = 184 * scaleX;
    const phPhysH = 380 * scaleY;
    const phPhysX = 1845;
    const phPhysY = 335;
    ctx.fillStyle = 'rgba(216, 112, 112, 0.34)';
    ctx.fillRect(phPhysX, phPhysY, phPhysW, phPhysH);
    ctx.strokeStyle = '#e07c7c';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(phPhysX, phPhysY, phPhysW, phPhysH);

    // External callout for Smartphone Physical Size
    const physBoxX = phPhysX + phPhysW + 22;
    const physBoxY = phPhysY - 14;
    ctx.strokeStyle = 'rgba(224, 124, 124, 0.88)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(phPhysX + phPhysW, phPhysY + phPhysH * 0.5);
    ctx.lineTo(physBoxX, physBoxY + 38);
    ctx.stroke();
    ctx.fillStyle = 'rgba(9, 14, 20, 0.9)';
    ctx.fillRect(physBoxX, physBoxY, 315, 88);
    ctx.strokeStyle = '#e07c7c';
    ctx.strokeRect(physBoxX, physBoxY, 315, 88);
    ctx.fillStyle = '#f2f4f7';
    ctx.font = '700 15px monospace';
    ctx.fillText('SMARTPHONE (1:1 PHYSICAL)', physBoxX + 12, physBoxY + 24);
    ctx.fillStyle = '#f2a8a8';
    ctx.font = '600 13px monospace';
    ctx.fillText('7.5 × 15.5 cm (~184 × 380 px)', physBoxX + 12, physBoxY + 48);
    ctx.fillText('1,015× area of WILDER 11.8 m²', physBoxX + 12, physBoxY + 68);

    // Master banner top-center
    ctx.fillStyle = 'rgba(9, 13, 19, 0.9)';
    ctx.fillRect(620, 36, 1160, 106);
    ctx.strokeStyle = 'rgba(242, 244, 247, 0.28)';
    ctx.lineWidth = 2;
    ctx.strokeRect(620, 36, 1160, 106);
    ctx.fillStyle = '#f2f4f7';
    ctx.font = '700 32px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('WILDER TOTAL CANVAS: 14,400 × 4,800 = 69,120,000 PIXELS', W / 2, 82);
    ctx.fillStyle = '#9bb2c8';
    ctx.font = '500 18px monospace';
    ctx.fillText('75 PLANAR 20″ TILES (15 × 5)  ·  5.90 m × 2.00 m (11.8 m²)  ·  62 DPI  ·  < 7 mm BEZELS', W / 2, 118);
    ctx.textAlign = 'left';
  }

  _drawClusterTopology(ctx, W, H) {
    ctx.fillStyle = '#0b1016';
    ctx.fillRect(0, 0, W, H);

    const tileW = W / this.cols;
    const tileH = H / this.rows;
    const nodeColors = [
      { fill: 'rgba(86, 180, 211, 0.22)', border: '#56b4d3', name: 'NODE 01', cols: 'C01–C03' },
      { fill: 'rgba(229, 154, 66, 0.22)', border: '#e59a42', name: 'NODE 02', cols: 'C04–C06' },
      { fill: 'rgba(115, 194, 156, 0.22)', border: '#73c29c', name: 'NODE 03', cols: 'C07–C09' },
      { fill: 'rgba(216, 112, 112, 0.22)', border: '#d87070', name: 'NODE 04', cols: 'C10–C12' },
      { fill: 'rgba(164, 182, 214, 0.22)', border: '#a4b6d6', name: 'NODE 05', cols: 'C13–C15' },
    ];

    for (let n = 0; n < 5; n++) {
      const nc = nodeColors[n];
      const startX = n * 3 * tileW;
      const blockW = 3 * tileW;

      ctx.fillStyle = nc.fill;
      ctx.fillRect(startX + 4, 4, blockW - 8, H - 8);
      ctx.strokeStyle = nc.border;
      ctx.lineWidth = 4;
      ctx.strokeRect(startX + 6, 6, blockW - 12, H - 12);

      // Sub-tiles
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 3; c++) {
          const tx = startX + c * tileW;
          const ty = r * tileH;
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
          ctx.lineWidth = 1;
          ctx.strokeRect(tx, ty, tileW, tileH);
          ctx.fillStyle = 'rgba(235, 242, 248, 0.42)';
          ctx.font = '500 12px monospace';
          ctx.fillText(`DP-${n + 1}.${r * 3 + c + 1}`, tx + 10, ty + 22);
        }
      }

      // Node header card
      ctx.fillStyle = 'rgba(10, 15, 22, 0.9)';
      ctx.fillRect(startX + 26, H * 0.34, blockW - 52, 240);
      ctx.strokeStyle = nc.border;
      ctx.lineWidth = 2;
      ctx.strokeRect(startX + 26, H * 0.34, blockW - 52, 240);

      ctx.fillStyle = nc.border;
      ctx.font = '700 26px monospace';
      ctx.fillText(`CONTINUUM ${nc.name}`, startX + 44, H * 0.34 + 44);

      ctx.fillStyle = '#f2f4f7';
      ctx.font = '600 16px monospace';
      ctx.fillText('NVIDIA RTX 6000 Ada (48 GB)', startX + 44, H * 0.34 + 84);
      ctx.fillStyle = '#a8bacd';
      ctx.font = '500 15px monospace';
      ctx.fillText('Intel Xeon w5-3435X · 256 GB', startX + 44, H * 0.34 + 114);
      ctx.fillText(`Drives 15 tiles (${nc.cols})`, startX + 44, H * 0.34 + 144);
      ctx.fillText('2,880 × 4,800 px · 13.8 Mpx', startX + 44, H * 0.34 + 174);
      ctx.fillStyle = '#73c29c';
      ctx.fillText('● GENLOCK SYNC: 60.0 Hz OK', startX + 44, H * 0.34 + 210);
    }
  }

  _drawWallPanel(ctx, x, y, w, h, title, lines) {
    ctx.save();
    ctx.fillStyle = 'rgba(10, 16, 24, 0.84)';
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = 'rgba(130, 180, 210, 0.42)';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, w, h);

    ctx.fillStyle = '#56b4d3';
    ctx.font = '700 16px monospace';
    ctx.fillText(title, x + 18, y + 32);

    ctx.fillStyle = '#dce6f0';
    ctx.font = '500 14px monospace';
    lines.forEach((line, idx) => {
      ctx.fillText(line, x + 18, y + 62 + idx * 24);
    });
    ctx.restore();
  }

  update(_unusedTimeSec, force = false) {
    const now = performance.now() * 0.001;
    const hasActiveRipples = this.ripples.length > 0;
    if (!force && !hasActiveRipples && !this.showSimTouches) return;
    const minInterval = this.qualityMode === 'low' ? 0.066 : 0.032;
    if (!force && now - this.lastRenderTime < minInterval) return;
    this.lastRenderTime = now;

    const ctx = this.ctx;
    const W = this.width;
    const H = this.height;
    const VW = 2400;
    const VH = 800;

    ctx.drawImage(this.baseCanvas, 0, 0);

    ctx.save();
    ctx.scale(W / VW, H / VH);

    // Draw simulated multi-touch contacts when Touch chapter / IR mode is active
    if (this.showSimTouches) {
      for (const st of this.simTouches) {
        const sx = (st.u + Math.sin(now * 0.7 + st.phase) * 0.035) * VW;
        const sy = (st.v + Math.cos(now * 0.9 + st.phase) * 0.06) * VH;
        const pulse = (Math.sin(now * 3.5 + st.phase) + 1) * 0.5;

        // Crosshair IR beams
        ctx.strokeStyle = 'rgba(229, 154, 66, 0.34)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(sx, 0);
        ctx.lineTo(sx, VH);
        ctx.moveTo(0, sy);
        ctx.lineTo(VW, sy);
        ctx.stroke();

        // Touch ring
        ctx.strokeStyle = `rgba(229, 154, 66, ${0.55 + pulse * 0.45})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(sx, sy, 22 + pulse * 14, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#e59a42';
        ctx.beginPath();
        ctx.arc(sx, sy, 7, 0, Math.PI * 2);
        ctx.fill();

        const px = Math.round((sx / VW) * 14400);
        const py = Math.round((sy / VH) * 4800);
        ctx.fillStyle = 'rgba(10, 14, 20, 0.85)';
        ctx.fillRect(sx + 20, sy - 22, 162, 26);
        ctx.fillStyle = '#f5cfa0';
        ctx.font = '600 13px monospace';
        ctx.fillText(`${st.user} (${px}, ${py})`, sx + 28, sy - 4);
      }
    }

    // Draw user-clicked/tapped live touch ripples
    this.ripples = this.ripples.filter((r) => now - r.born < r.duration);

    for (const r of this.ripples) {
      const t = (now - r.born) / r.duration;
      const alpha = Math.max(0, 1 - t);
      const rx = r.u * VW;
      const ry = r.v * VH;

      // IR beam lock lines
      ctx.strokeStyle = `rgba(86, 180, 211, ${alpha * 0.7})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(rx, 0);
      ctx.lineTo(rx, VH);
      ctx.moveTo(0, ry);
      ctx.lineTo(VW, ry);
      ctx.stroke();

      // Expanding rings
      ctx.strokeStyle = `rgba(229, 154, 66, ${alpha})`;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(rx, ry, 14 + t * 95, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.85})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(rx, ry, 10 + t * 48, 0, Math.PI * 2);
      ctx.stroke();

      // Coordinate callout
      const label = `TOUCH (${r.px}, ${r.py}) · C${String(r.col).padStart(2, '0')}R${r.row}`;
      const lx = Math.min(VW - 260, Math.max(16, rx + 24));
      const ly = Math.max(40, ry - 20);
      ctx.fillStyle = `rgba(8, 13, 20, ${0.88 * alpha})`;
      ctx.fillRect(lx, ly - 22, 245, 30);
      ctx.strokeStyle = `rgba(229, 154, 66, ${alpha})`;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(lx, ly - 22, 245, 30);
      ctx.fillStyle = `rgba(248, 250, 252, ${alpha})`;
      ctx.font = '700 13px monospace';
      ctx.fillText(label, lx + 10, ly - 2);
    }

    ctx.restore();
    this.texture.needsUpdate = true;
  }
}
