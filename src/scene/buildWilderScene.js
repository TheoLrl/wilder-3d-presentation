import * as THREE from 'three';

function createFloorTextures(isLight = false) {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = isLight ? '#dce2ea' : '#14181e';
  ctx.fillRect(0, 0, size, size);

  // Subtle architectural concrete micro-grain
  for (let i = 0; i < 6500; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const v = isLight ? 205 + Math.floor(Math.random() * 18) : 18 + Math.floor(Math.random() * 14);
    ctx.fillStyle = `rgb(${v}, ${v + 3}, ${v + 7})`;
    ctx.fillRect(x, y, 2, 2);
  }

  // Architectural floor tile expansion joints
  ctx.strokeStyle = isLight ? 'rgba(130, 145, 165, 0.45)' : 'rgba(6, 8, 12, 0.55)';
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, size - 2, size - 2);
  ctx.beginPath();
  ctx.moveTo(size / 2, 0);
  ctx.lineTo(size / 2, size);
  ctx.moveTo(0, size / 2);
  ctx.lineTo(size, size / 2);
  ctx.stroke();

  const map = new THREE.CanvasTexture(canvas);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(10, 10);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

function createProxemicFloorTexture() {
  const w = 1024;
  const h = 768;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, w, h);

  const cx = w / 2;
  const topY = 26;

  const zones = [
    { rx: 470, ry: 660, color: 'rgba(86, 180, 211, 0.24)', fill: 'rgba(86, 180, 211, 0.04)', label: 'OVERVIEW ZONE · 2.4–4.2 m (PHYSICAL NAVIGATION)' },
    { rx: 375, ry: 410, color: 'rgba(229, 154, 66, 0.34)', fill: 'rgba(229, 154, 66, 0.05)', label: 'MID-AIR & TABLET ZONE · 1.0–2.4 m (VICON 6-DoF)' },
    { rx: 315, ry: 175, color: 'rgba(115, 194, 156, 0.45)', fill: 'rgba(115, 194, 156, 0.07)', label: 'DIRECT TOUCH ZONE · < 1.0 m (32-PT IR)' },
  ];

  for (const z of zones) {
    ctx.beginPath();
    ctx.ellipse(cx, topY, z.rx, z.ry, 0, 0, Math.PI);
    ctx.fillStyle = z.fill;
    ctx.fill();
    ctx.setLineDash([10, 8]);
    ctx.strokeStyle = z.color;
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = z.color.replace(/0\.\d+\)/, '0.88)');
    ctx.font = '600 18px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(z.label, cx, topY + z.ry - 16);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createRackFrontTexture() {
  const w = 256;
  const h = 768;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#0c0f14';
  ctx.fillRect(0, 0, w, h);

  // Top label
  ctx.fillStyle = '#18202a';
  ctx.fillRect(10, 12, w - 20, 46);
  ctx.fillStyle = '#e59a42';
  ctx.font = '700 14px monospace';
  ctx.fillText('CONTINUUM CLUSTER', 22, 34);
  ctx.fillStyle = '#8aa2b8';
  ctx.font = '500 11px monospace';
  ctx.fillText('ILDA · LISN · SACLAY', 22, 50);

  // Switch & Optical DP Matrix (2U)
  ctx.fillStyle = '#141a22';
  ctx.fillRect(12, 72, w - 24, 58);
  ctx.strokeStyle = 'rgba(86, 180, 211, 0.45)';
  ctx.strokeRect(12, 72, w - 24, 58);
  ctx.fillStyle = '#56b4d3';
  ctx.font = '600 11px monospace';
  ctx.fillText('OPTICAL DP MATRIX + 100GbE', 20, 92);
  for (let i = 0; i < 16; i++) {
    ctx.fillStyle = i % 3 === 0 ? '#73c29c' : '#56b4d3';
    ctx.fillRect(20 + i * 13, 106, 8, 8);
  }

  // Master Sync Server (1U)
  ctx.fillStyle = '#141a22';
  ctx.fillRect(12, 142, w - 24, 38);
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.strokeRect(12, 142, w - 24, 38);
  ctx.fillStyle = '#dce4ec';
  ctx.font = '600 11px monospace';
  ctx.fillText('WILDOS MASTER + VICON SYNC', 20, 165);

  // 5x RTX 6000 Ada Workstation Nodes
  const nodeColors = ['#56b4d3', '#e59a42', '#73c29c', '#d87070', '#a4b6d6'];
  for (let i = 0; i < 5; i++) {
    const y = 196 + i * 102;
    ctx.fillStyle = '#12171f';
    ctx.fillRect(12, y, w - 24, 90);
    ctx.strokeStyle = 'rgba(255,255,255,0.14)';
    ctx.strokeRect(12, y, w - 24, 90);

    // Accent indicator bar
    ctx.fillStyle = nodeColors[i];
    ctx.fillRect(12, y, 5, 90);

    // Mesh intake slats
    ctx.fillStyle = '#090c10';
    for (let s = 0; s < 5; s++) {
      ctx.fillRect(24, y + 48 + s * 7, 132, 4);
    }

    ctx.fillStyle = '#f2f4f7';
    ctx.font = '700 13px monospace';
    ctx.fillText(`NODE 0${i + 1} · RTX 6000 ADA`, 24, y + 22);
    ctx.fillStyle = '#8fa4b8';
    ctx.font = '500 10px monospace';
    ctx.fillText('Xeon w5-3435X · 48GB VRAM', 24, y + 38);

    // LEDs
    ctx.fillStyle = '#73c29c';
    ctx.beginPath();
    ctx.arc(w - 28, y + 20, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = nodeColors[i];
    ctx.fillRect(w - 68, y + 54, 44, 24);
    ctx.fillStyle = '#090c10';
    ctx.font = '700 11px monospace';
    ctx.fillText(`15×DP`, w - 63, y + 70);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createResearcherFigure({ height = 1.75, pose = 'standing', accentColor = 0x56b4d3 }) {
  const group = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0x262d37,
    roughness: 0.62,
    metalness: 0.18,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: accentColor,
    emissive: accentColor,
    emissiveIntensity: 0.45,
    roughness: 0.35,
  });
  const markerMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xe8f4ff,
    emissiveIntensity: 0.9,
    roughness: 0.2,
  });

  const s = height / 1.75;

  // Base pedestal subtle shadow ring
  const footRing = new THREE.Mesh(
    new THREE.RingGeometry(0.18, 0.21, 32),
    new THREE.MeshBasicMaterial({
      color: accentColor,
      transparent: true,
      opacity: 0.45,
      side: THREE.DoubleSide,
    })
  );
  footRing.rotation.x = -Math.PI / 2;
  footRing.position.y = 0.008;
  group.add(footRing);

  // Legs
  const legGeo = new THREE.CapsuleGeometry(0.068 * s, 0.68 * s, 8, 12);
  const leftLeg = new THREE.Mesh(legGeo, bodyMat);
  leftLeg.position.set(-0.1 * s, 0.44 * s, 0);
  const rightLeg = new THREE.Mesh(legGeo, bodyMat);
  rightLeg.position.set(0.1 * s, 0.44 * s, 0);
  group.add(leftLeg, rightLeg);

  // Torso
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.155 * s, 0.42 * s, 10, 16), bodyMat);
  torso.scale.set(1.18, 1, 0.72);
  torso.position.set(0, 1.12 * s, 0);
  group.add(torso);

  // Subtle collar accent
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.09 * s, 0.012, 8, 20), accentMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.set(0, 1.44 * s, 0);
  group.add(collar);

  // Head
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.112 * s, 18, 16), bodyMat);
  head.scale.set(0.92, 1.08, 0.96);
  head.position.set(0, 1.61 * s, 0);
  group.add(head);

  // Arms
  const armGeo = new THREE.CapsuleGeometry(0.048 * s, 0.44 * s, 6, 10);
  const leftArm = new THREE.Mesh(armGeo, bodyMat);
  const rightArm = new THREE.Mesh(armGeo, bodyMat);

  let trackedTargetLocal = null;

  if (pose === 'touch') {
    leftArm.position.set(-0.23 * s, 1.12 * s, -0.02);
    leftArm.rotation.z = 0.14;
    // Right arm reaching forward toward wall (-Z)
    rightArm.position.set(0.2 * s, 1.32 * s, -0.26 * s);
    rightArm.rotation.x = Math.PI * 0.42;
    rightArm.rotation.z = -0.1;
  } else if (pose === 'tablet') {
    // Left arm holding WildOS tracked tablet
    leftArm.position.set(-0.21 * s, 1.14 * s, -0.2 * s);
    leftArm.rotation.x = Math.PI * 0.34;
    leftArm.rotation.z = 0.25;

    // Tablet with VICON retro-reflective markers
    const tabletGroup = new THREE.Group();
    const tabBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.015, 0.2),
      new THREE.MeshStandardMaterial({ color: 0x161b22, metalness: 0.6, roughness: 0.3 })
    );
    const tabScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.25, 0.17),
      new THREE.MeshBasicMaterial({ color: 0x56b4d3 })
    );
    tabScreen.rotation.x = -Math.PI / 2;
    tabScreen.position.y = 0.009;
    tabletGroup.add(tabBody, tabScreen);

    // 4 tiny white VICON optical markers on tablet corners
    const mGeo = new THREE.SphereGeometry(0.012, 8, 8);
    [
      [-0.13, 0.016, -0.09],
      [0.13, 0.016, -0.09],
      [-0.13, 0.016, 0.09],
      [0.13, 0.016, 0.09],
    ].forEach(([mx, my, mz]) => {
      const m = new THREE.Mesh(mGeo, markerMat);
      m.position.set(mx, my, mz);
      tabletGroup.add(m);
    });

    tabletGroup.position.set(-0.08 * s, 1.15 * s, -0.4 * s);
    tabletGroup.rotation.x = 0.42;
    group.add(tabletGroup);
    trackedTargetLocal = new THREE.Vector3(-0.08 * s, 1.18 * s, -0.4 * s);

    // Right arm mid-air pointing toward wall
    rightArm.position.set(0.23 * s, 1.3 * s, -0.22 * s);
    rightArm.rotation.x = Math.PI * 0.36;
    rightArm.rotation.z = -0.14;

    // Wrist VICON marker
    const wristMarker = new THREE.Mesh(new THREE.SphereGeometry(0.015, 8, 8), markerMat);
    wristMarker.position.set(0.26 * s, 1.38 * s, -0.44 * s);
    group.add(wristMarker);
  } else {
    // Overview observer pose
    leftArm.position.set(-0.23 * s, 1.08 * s, 0);
    leftArm.rotation.z = 0.1;
    rightArm.position.set(0.23 * s, 1.08 * s, 0);
    rightArm.rotation.z = -0.1;
  }

  group.add(leftArm, rightArm);

  group.traverse((obj) => {
    if (obj.isMesh && obj !== footRing) {
      obj.castShadow = true;
      obj.receiveShadow = true;
    }
  });

  return { group, trackedTargetLocal };
}

/**
 * Constructs the complete WILDER (ILDA / LISN Paris-Saclay) 3D architectural scene.
 */
export function buildWilderScene(scene, wallContent) {
  const WALL_W = 5.9;
  const WALL_H = 2.0;
  const WALL_BOTTOM = 0.48;
  const WALL_CENTER_Y = WALL_BOTTOM + WALL_H / 2; // 1.48 m
  const COLS = 15;
  const ROWS = 5;

  // =========================================================================
  // 1. STUDIO ARCHITECTURAL LIGHTING
  // =========================================================================
  const hemiLight = new THREE.HemisphereLight(0xcfe0f2, 0x1c2129, 0.55);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xf6f8fc, 1.1);
  keyLight.position.set(5.5, 7.2, 6.0);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 1;
  keyLight.shadow.camera.far = 20;
  keyLight.shadow.camera.left = -6.5;
  keyLight.shadow.camera.right = 6.5;
  keyLight.shadow.camera.top = 5.5;
  keyLight.shadow.camera.bottom = -5.5;
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x88b4d8, 0.55);
  rimLight.position.set(-6.0, 4.5, -4.0);
  scene.add(rimLight);

  // Soft bounced light emitted by WILDER's 11.8 m2 display onto room & researchers
  const wallGlowLeft = new THREE.PointLight(0x7cb8d8, 2.2, 9.0, 1.6);
  wallGlowLeft.position.set(-1.8, 1.48, 0.85);
  const wallGlowCenter = new THREE.PointLight(0xc2d8e8, 2.6, 10.0, 1.6);
  wallGlowCenter.position.set(0.0, 1.48, 1.0);
  const wallGlowRight = new THREE.PointLight(0xd8a874, 2.0, 9.0, 1.6);
  wallGlowRight.position.set(1.8, 1.48, 0.85);
  scene.add(wallGlowLeft, wallGlowCenter, wallGlowRight);

  // Ceiling overhead architectural lab lights (brightened in Lab Lights mode)
  const labSpot1 = new THREE.PointLight(0xf4f7fa, 0.4, 14, 1.5);
  labSpot1.position.set(-2.5, 3.8, 2.2);
  const labSpot2 = new THREE.PointLight(0xf4f7fa, 0.4, 14, 1.5);
  labSpot2.position.set(2.5, 3.8, 2.2);
  scene.add(labSpot1, labSpot2);

  // =========================================================================
  // 2. BÂTIMENT 660 LAB ROOM ARCHITECTURE
  // =========================================================================
  const roomGroup = new THREE.Group();
  scene.add(roomGroup);

  const darkFloorTex = createFloorTextures(false);
  const lightFloorTex = createFloorTextures(true);
  const floorMat = new THREE.MeshStandardMaterial({
    map: darkFloorTex,
    roughness: 0.72,
    metalness: 0.14,
  });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(24, 22), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, 0, 2.0);
  floor.receiveShadow = true;
  roomGroup.add(floor);

  // Matte acoustic back wall (Bâtiment 660 anti-glare room finish)
  const backWallMat = new THREE.MeshStandardMaterial({
    color: 0x12161c,
    roughness: 0.9,
    metalness: 0.05,
  });
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(15.0, 4.4, 0.16), backWallMat);
  backWall.position.set(0, 2.2, -1.65);
  backWall.receiveShadow = true;
  roomGroup.add(backWall);

  // Vertical acoustic wood/charcoal architectural slats along the rear wall
  const slatGeo = new THREE.BoxGeometry(0.05, 4.1, 0.04);
  const slatMat = new THREE.MeshStandardMaterial({
    color: 0x1a2029,
    roughness: 0.82,
    metalness: 0.08,
  });
  const slatCount = 56;
  const slats = new THREE.InstancedMesh(slatGeo, slatMat, slatCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < slatCount; i++) {
    dummy.position.set(-6.9 + i * 0.25, 2.1, -1.55);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    slats.setMatrixAt(i, dummy.matrix);
  }
  roomGroup.add(slats);

  // Subtle floor metric scale bar in front of wall (5.90 m reference)
  const scaleLineMat = new THREE.MeshBasicMaterial({
    color: 0x56b4d3,
    transparent: true,
    opacity: 0.35,
  });
  const scaleBar = new THREE.Mesh(new THREE.PlaneGeometry(WALL_W, 0.015), scaleLineMat);
  scaleBar.rotation.x = -Math.PI / 2;
  scaleBar.position.set(0, 0.005, 0.36);
  roomGroup.add(scaleBar);

  // =========================================================================
  // 3. WILDER 75-TILE DISPLAY MATRIX (15 x 5 PLANAR 20" SQUARES)
  // =========================================================================
  const wallRoot = new THREE.Group();
  scene.add(wallRoot);

  const tilesLayer = new THREE.Group();
  wallRoot.add(tilesLayer);

  const tilePitchX = WALL_W / COLS; // ~0.3933 m
  const tilePitchY = WALL_H / ROWS; // 0.40 m
  const bezelGap = 0.0065; // < 7 mm real Planar ultra-thin seam!
  const activeW = tilePitchX - bezelGap;
  const activeH = tilePitchY - bezelGap;

  const tileHousingMat = new THREE.MeshStandardMaterial({
    color: 0x14171c,
    roughness: 0.48,
    metalness: 0.55,
  });

  const screenMat = new THREE.MeshStandardMaterial({
    map: wallContent.texture,
    emissiveMap: wallContent.texture,
    emissive: new THREE.Color(0xffffff),
    emissiveIntensity: 0.92,
    roughness: 0.16,
    metalness: 0.06,
  });

  const tileRecords = [];
  const housingGeo = new THREE.BoxGeometry(tilePitchX - 0.002, tilePitchY - 0.002, 0.055);

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const tileGroup = new THREE.Group();
      const baseX = -WALL_W / 2 + (c + 0.5) * tilePitchX;
      const baseY = WALL_BOTTOM + (r + 0.5) * tilePitchY;

      // Matte anodized housing per Planar tile
      const housing = new THREE.Mesh(housingGeo, tileHousingMat);
      housing.position.z = -0.029;
      housing.castShadow = true;
      housing.receiveShadow = true;
      tileGroup.add(housing);

      // Individually UV-sliced active LCD surface
      const planeGeo = new THREE.PlaneGeometry(activeW, activeH);
      const u0 = c / COLS;
      const u1 = (c + 1) / COLS;
      const v0 = r / ROWS;
      const v1 = (r + 1) / ROWS;
      const uvAttr = planeGeo.attributes.uv;
      uvAttr.setXY(0, u0, v1);
      uvAttr.setXY(1, u1, v1);
      uvAttr.setXY(2, u0, v0);
      uvAttr.setXY(3, u1, v0);
      uvAttr.needsUpdate = true;

      const screenQuad = new THREE.Mesh(planeGeo, screenMat);
      screenQuad.position.z = 0.0;
      tileGroup.add(screenQuad);

      tileGroup.position.set(baseX, baseY, 0);
      tilesLayer.add(tileGroup);

      // Subtle per-tile wave stagger for exploded engineering view
      const normX = (c - 7) / 7;
      const normY = (r - 2) / 2;
      tileRecords.push({
        group: tileGroup,
        baseX,
        baseY,
        explodeOffsetX: normX * 0.24,
        explodeOffsetY: normY * 0.12,
        explodeOffsetZ: 0.06 + Math.abs(normX) * 0.04,
      });
    }
  }

  // Invisible unified raycast plane for direct interactive wall touch testing!
  const touchHitPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(WALL_W, WALL_H),
    new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0,
      depthWrite: false,
      colorWrite: false,
      side: THREE.DoubleSide,
    })
  );
  touchHitPlane.position.set(0, WALL_CENTER_Y, 0.02);
  touchHitPlane.name = 'WILDER_TOUCH_SURFACE';
  tilesLayer.add(touchHitPlane);

  // 3D glowing ring that pops directly at the user's clicked/tapped wall coordinate
  const touchMarker3D = new THREE.Mesh(
    new THREE.RingGeometry(0.05, 0.085, 32),
    new THREE.MeshBasicMaterial({
      color: 0xe59a42,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  touchMarker3D.position.set(0, WALL_CENTER_Y, 0.04);
  tilesLayer.add(touchMarker3D);
  let touchMarkerAge = 99;

  // =========================================================================
  // 4. PQ LABS 32-POINT INFRARED MULTI-TOUCH PERIMETER FRAME
  // =========================================================================
  const touchFrameLayer = new THREE.Group();
  wallRoot.add(touchFrameLayer);

  const frameThick = 0.068;
  const frameDepth = 0.052;
  const frameMat = new THREE.MeshStandardMaterial({
    color: 0x1b2028,
    roughness: 0.34,
    metalness: 0.72,
  });
  const irStripMat = new THREE.MeshStandardMaterial({
    color: 0x2a140c,
    emissive: 0xe59a42,
    emissiveIntensity: 0.35,
    roughness: 0.15,
    metalness: 0.2,
  });

  // Top, Bottom, Left, Right frame rails
  const topRail = new THREE.Mesh(new THREE.BoxGeometry(WALL_W + frameThick * 2, frameThick, frameDepth), frameMat);
  topRail.position.set(0, WALL_BOTTOM + WALL_H + frameThick / 2, 0.025);
  const botRail = new THREE.Mesh(new THREE.BoxGeometry(WALL_W + frameThick * 2, frameThick, frameDepth), frameMat);
  botRail.position.set(0, WALL_BOTTOM - frameThick / 2, 0.025);
  const leftRail = new THREE.Mesh(new THREE.BoxGeometry(frameThick, WALL_H, frameDepth), frameMat);
  leftRail.position.set(-WALL_W / 2 - frameThick / 2, WALL_CENTER_Y, 0.025);
  const rightRail = new THREE.Mesh(new THREE.BoxGeometry(frameThick, WALL_H, frameDepth), frameMat);
  rightRail.position.set(WALL_W / 2 + frameThick / 2, WALL_CENTER_Y, 0.025);
  touchFrameLayer.add(topRail, botRail, leftRail, rightRail);

  // Inner optical IR acrylic channel strips
  const irTop = new THREE.Mesh(new THREE.BoxGeometry(WALL_W, 0.012, 0.016), irStripMat);
  irTop.position.set(0, WALL_BOTTOM + WALL_H + 0.004, 0.032);
  const irBot = new THREE.Mesh(new THREE.BoxGeometry(WALL_W, 0.012, 0.016), irStripMat);
  irBot.position.set(0, WALL_BOTTOM - 0.004, 0.032);
  const irLeft = new THREE.Mesh(new THREE.BoxGeometry(0.012, WALL_H, 0.016), irStripMat);
  irLeft.position.set(-WALL_W / 2 - 0.004, WALL_CENTER_Y, 0.032);
  const irRight = new THREE.Mesh(new THREE.BoxGeometry(0.012, WALL_H, 0.016), irStripMat);
  irRight.position.set(WALL_W / 2 + 0.004, WALL_CENTER_Y, 0.032);
  touchFrameLayer.add(irTop, irBot, irLeft, irRight);

  // Tiny status LED on bottom-right corner
  const touchLed = new THREE.Mesh(
    new THREE.SphereGeometry(0.008, 10, 10),
    new THREE.MeshBasicMaterial({ color: 0x73c29c })
  );
  touchLed.position.set(WALL_W / 2 + 0.028, WALL_BOTTOM - 0.028, 0.053);
  touchFrameLayer.add(touchLed);

  // Animated IR Optical Light Curtain Grid (toggled with IR Grid layer)
  const irGridGroup = new THREE.Group();
  const irBeamPoints = [];
  for (let i = 1; i < 30; i++) {
    const x = -WALL_W / 2 + (i / 30) * WALL_W;
    irBeamPoints.push(new THREE.Vector3(x, WALL_BOTTOM, 0.032));
    irBeamPoints.push(new THREE.Vector3(x, WALL_BOTTOM + WALL_H, 0.032));
  }
  for (let j = 1; j < 11; j++) {
    const y = WALL_BOTTOM + (j / 11) * WALL_H;
    irBeamPoints.push(new THREE.Vector3(-WALL_W / 2, y, 0.032));
    irBeamPoints.push(new THREE.Vector3(WALL_W / 2, y, 0.032));
  }
  const irLinesMat = new THREE.LineBasicMaterial({
    color: 0xe59a42,
    transparent: true,
    opacity: 0.32,
  });
  const irLines = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(irBeamPoints), irLinesMat);
  irGridGroup.add(irLines);

  const irSheet = new THREE.Mesh(
    new THREE.PlaneGeometry(WALL_W, WALL_H),
    new THREE.MeshBasicMaterial({
      color: 0xe59a42,
      transparent: true,
      opacity: 0.045,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  irSheet.position.set(0, WALL_CENTER_Y, 0.033);
  irGridGroup.add(irSheet);
  irGridGroup.visible = false;
  touchFrameLayer.add(irGridGroup);

  // =========================================================================
  // 5. STRUCTURAL ALUMINUM GANTRY & REAR VESA / FIBER HARNESS
  // =========================================================================
  const gantryLayer = new THREE.Group();
  wallRoot.add(gantryLayer);

  const aluMat = new THREE.MeshStandardMaterial({
    color: 0x8e99a6,
    roughness: 0.38,
    metalness: 0.82,
  });
  const darkSteelMat = new THREE.MeshStandardMaterial({
    color: 0x1e242c,
    roughness: 0.52,
    metalness: 0.72,
  });

  // 6 Vertical structural columns + steel floor anchor plates
  const colPositions = [-2.75, -1.65, -0.55, 0.55, 1.65, 2.75];
  for (const cx of colPositions) {
    const col = new THREE.Mesh(new THREE.BoxGeometry(0.075, 2.52, 0.075), aluMat);
    col.position.set(cx, 1.26, -0.16);
    col.castShadow = true;
    gantryLayer.add(col);

    // Rear angled floor brace + anchor plate
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.025, 0.62), darkSteelMat);
    foot.position.set(cx, 0.0125, -0.22);
    foot.receiveShadow = true;
    gantryLayer.add(foot);

    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.045, 0.52), aluMat);
    strut.position.set(cx, 0.24, -0.34);
    strut.rotation.x = 0.68;
    gantryLayer.add(strut);
  }

  // 5 Horizontal VESA mounting rails
  for (let r = 0; r < ROWS; r++) {
    const ry = WALL_BOTTOM + (r + 0.5) * tilePitchY;
    const hRail = new THREE.Mesh(new THREE.BoxGeometry(WALL_W - 0.12, 0.042, 0.042), aluMat);
    hRail.position.set(0, ry, -0.105);
    gantryLayer.add(hRail);
  }

  // Rear Hardware / Controller & Cable Layer (separates further in exploded view!)
  const cableLayer = new THREE.Group();
  wallRoot.add(cableLayer);

  // 75 Instanced rear VESA controller boxes
  const ctrlGeo = new THREE.BoxGeometry(0.16, 0.14, 0.036);
  const ctrlMat = new THREE.MeshStandardMaterial({
    color: 0x252d38,
    roughness: 0.45,
    metalness: 0.62,
  });
  const ctrlBoxes = new THREE.InstancedMesh(ctrlGeo, ctrlMat, COLS * ROWS);
  let idx = 0;
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      dummy.position.set(
        -WALL_W / 2 + (c + 0.5) * tilePitchX,
        WALL_BOTTOM + (r + 0.5) * tilePitchY,
        -0.19
      );
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      ctrlBoxes.setMatrixAt(idx++, dummy.matrix);
    }
  }
  cableLayer.add(ctrlBoxes);

  // Color-coded DisplayPort / Fiber harnesses per row (matching 5 cluster nodes)
  const dpColors = [0x56b4d3, 0xe59a42, 0x73c29c, 0xd87070, 0xa4b6d6];
  for (let n = 0; n < 5; n++) {
    const xCenter = -WALL_W / 2 + (n * 3 + 1.5) * tilePitchX;
    const mat = new THREE.MeshStandardMaterial({
      color: dpColors[n],
      emissive: dpColors[n],
      emissiveIntensity: 0.35,
      roughness: 0.4,
    });
    // Vertical trunk cable down to floor conduit
    const vTrunk = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 2.25, 8), mat);
    vTrunk.position.set(xCenter, 1.18, -0.23);
    cableLayer.add(vTrunk);
  }

  // =========================================================================
  // 6. 12-CAMERA 3D VICON MOTION CAPTURE RIG & OVERHEAD TRUSS
  // =========================================================================
  const viconGroup = new THREE.Group();
  scene.add(viconGroup);

  const trussY = 3.45;
  const trussW = 6.8;
  const trussD = 4.6;
  const trussZCenter = 1.85;
  const trussZFront = trussZCenter - trussD / 2; // -0.45 m
  const trussZBack = trussZCenter + trussD / 2;  // +4.15 m

  function addTrussBeam(x1, z1, x2, z2) {
    const dx = x2 - x1;
    const dz = z2 - z1;
    const len = Math.hypot(dx, dz);
    const angle = Math.atan2(dx, dz);
    const beamGroup = new THREE.Group();
    const chordGeo = new THREE.CylinderGeometry(0.016, 0.016, len, 8);
    chordGeo.rotateX(Math.PI / 2);

    [
      [-0.08, -0.08],
      [0.08, -0.08],
      [-0.08, 0.08],
      [0.08, 0.08],
    ].forEach(([ox, oy]) => {
      const chord = new THREE.Mesh(chordGeo, aluMat);
      chord.position.set(ox, oy, 0);
      beamGroup.add(chord);
    });

    // Cross braces every 0.45 m
    const steps = Math.floor(len / 0.45);
    const braceGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.16, 6);
    for (let i = 0; i <= steps; i++) {
      const tz = -len / 2 + (i / steps) * len;
      const b1 = new THREE.Mesh(braceGeo, aluMat);
      b1.position.set(-0.08, 0, tz);
      const b2 = new THREE.Mesh(braceGeo, aluMat);
      b2.position.set(0.08, 0, tz);
      const b3 = new THREE.Mesh(braceGeo, aluMat);
      b3.rotation.z = Math.PI / 2;
      b3.position.set(0, 0.08, tz);
      beamGroup.add(b1, b2, b3);
    }

    beamGroup.position.set((x1 + x2) / 2, trussY, (z1 + z2) / 2);
    beamGroup.rotation.y = angle;
    viconGroup.add(beamGroup);
  }

  addTrussBeam(-trussW / 2, trussZFront, trussW / 2, trussZFront);
  addTrussBeam(-trussW / 2, trussZBack, trussW / 2, trussZBack);
  addTrussBeam(-trussW / 2, trussZFront, -trussW / 2, trussZBack);
  addTrussBeam(trussW / 2, trussZFront, trussW / 2, trussZBack);

  // Vertical ceiling suspension rods
  [
    [-trussW / 2, trussZFront],
    [trussW / 2, trussZFront],
    [-trussW / 2, trussZBack],
    [trussW / 2, trussZBack],
  ].forEach(([rx, rz]) => {
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.4, 8), darkSteelMat);
    rod.position.set(rx, trussY + 0.72, rz);
    viconGroup.add(rod);
  });

  // 12 VICON Optical IR Cameras mounted on perimeter truss
  const viconPositions = [
    // Front bar (4)
    [-2.5, trussY - 0.14, trussZFront + 0.08],
    [-0.85, trussY - 0.14, trussZFront + 0.08],
    [0.85, trussY - 0.14, trussZFront + 0.08],
    [2.5, trussY - 0.14, trussZFront + 0.08],
    // Back bar (4)
    [-2.5, trussY - 0.14, trussZBack - 0.08],
    [-0.85, trussY - 0.14, trussZBack - 0.08],
    [0.85, trussY - 0.14, trussZBack - 0.08],
    [2.5, trussY - 0.14, trussZBack - 0.08],
    // Left bar (2)
    [-trussW / 2 + 0.08, trussY - 0.14, trussZCenter - 0.85],
    [-trussW / 2 + 0.08, trussY - 0.14, trussZCenter + 0.95],
    // Right bar (2)
    [trussW / 2 - 0.08, trussY - 0.14, trussZCenter - 0.85],
    [trussW / 2 - 0.08, trussY - 0.14, trussZCenter + 0.95],
  ];

  const viconFrustumsGroup = new THREE.Group();
  viconFrustumsGroup.visible = false;
  scene.add(viconFrustumsGroup);

  const camBodyMat = new THREE.MeshStandardMaterial({
    color: 0x1a1f26,
    roughness: 0.42,
    metalness: 0.65,
  });
  const irRingMat = new THREE.MeshBasicMaterial({ color: 0xff3b3b });
  const frustumMat = new THREE.MeshBasicMaterial({
    color: 0x56b4d3,
    transparent: true,
    opacity: 0.045,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const frustumEdgeMat = new THREE.LineBasicMaterial({
    color: 0x56b4d3,
    transparent: true,
    opacity: 0.22,
  });

  const captureCenter = new THREE.Vector3(0, 1.25, 1.85);
  const viconCamWorldPositions = [];

  for (const [vx, vy, vz] of viconPositions) {
    const camGroup = new THREE.Group();
    camGroup.position.set(vx, vy, vz);
    camGroup.lookAt(captureCenter);
    viconCamWorldPositions.push(new THREE.Vector3(vx, vy, vz));

    // Body
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.11, 0.16), camBodyMat);
    // Optical lens barrel pointing along +Z (lookAt forward)
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.044, 0.055, 14), darkSteelMat);
    lens.rotation.x = Math.PI / 2;
    lens.position.z = 0.095;

    // Signature VICON glowing red IR LED strobe ring
    const irRing = new THREE.Mesh(new THREE.TorusGeometry(0.044, 0.007, 8, 20), irRingMat);
    irRing.position.z = 0.115;

    camGroup.add(body, lens, irRing);
    viconGroup.add(camGroup);

    // Optical cone frustum
    const frustumHolder = new THREE.Group();
    frustumHolder.position.set(vx, vy, vz);
    frustumHolder.lookAt(captureCenter);

    const coneLen = 3.2;
    const coneGeo = new THREE.ConeGeometry(1.15, coneLen, 4, 1, true);
    coneGeo.rotateX(-Math.PI / 2);
    coneGeo.translate(0, 0, coneLen / 2 + 0.12);

    const coneMesh = new THREE.Mesh(coneGeo, frustumMat);
    const coneEdges = new THREE.LineSegments(new THREE.EdgesGeometry(coneGeo), frustumEdgeMat);
    frustumHolder.add(coneMesh, coneEdges);
    viconFrustumsGroup.add(frustumHolder);
  }

  // Calibrated capture volume bounding box on floor
  const volEdges = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(5.2, 2.4, 3.2)),
    new THREE.LineBasicMaterial({ color: 0xe59a42, transparent: true, opacity: 0.35 })
  );
  volEdges.position.set(0, 1.2, 1.95);
  viconFrustumsGroup.add(volEdges);

  // =========================================================================
  // 7. EQUIPEX+ CONTINUUM COMPUTE CLUSTER RACK + ANIMATED DATA CONDUIT
  // =========================================================================
  const rackGroup = new THREE.Group();
  rackGroup.position.set(-3.85, 0, -0.35);
  rackGroup.rotation.y = 0.36;
  scene.add(rackGroup);

  const rackBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.72, 2.08, 0.92),
    new THREE.MeshStandardMaterial({ color: 0x161a20, roughness: 0.48, metalness: 0.65 })
  );
  rackBody.position.y = 1.04;
  rackBody.castShadow = true;
  rackBody.receiveShadow = true;
  rackGroup.add(rackBody);

  // Illuminated front server bay face
  const rackFrontTex = createRackFrontTexture();
  const rackFace = new THREE.Mesh(
    new THREE.PlaneGeometry(0.62, 1.92),
    new THREE.MeshStandardMaterial({
      map: rackFrontTex,
      emissiveMap: rackFrontTex,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.72,
      roughness: 0.25,
      metalness: 0.2,
    })
  );
  rackFace.position.set(0, 1.04, 0.464);
  rackGroup.add(rackFace);

  // Smoked glass front door border
  const glassDoor = new THREE.Mesh(
    new THREE.BoxGeometry(0.68, 1.98, 0.014),
    new THREE.MeshPhysicalMaterial({
      color: 0x98b4cc,
      transparent: true,
      opacity: 0.12,
      roughness: 0.08,
      metalness: 0.1,
    })
  );
  glassDoor.position.set(0, 1.04, 0.476);
  rackGroup.add(glassDoor);

  // Floor fiber-optic conduit connecting Cluster Rack to WILDER backplane
  const conduitCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-3.55, 0.04, -0.58),
    new THREE.Vector3(-2.6, 0.03, -0.78),
    new THREE.Vector3(-0.8, 0.03, -0.52),
    new THREE.Vector3(1.6, 0.03, -0.35),
  ]);
  const conduitMesh = new THREE.Mesh(
    new THREE.TubeGeometry(conduitCurve, 36, 0.035, 8, false),
    new THREE.MeshStandardMaterial({ color: 0x222a34, roughness: 0.5, metalness: 0.6 })
  );
  scene.add(conduitMesh);

  // Animated luminous data packets traveling from the 5 GPU nodes to WILDER
  const dataPulses = [];
  const pulseGeo = new THREE.SphereGeometry(0.022, 8, 8);
  for (let i = 0; i < 10; i++) {
    const color = dpColors[i % dpColors.length];
    const pMesh = new THREE.Mesh(
      pulseGeo,
      new THREE.MeshBasicMaterial({ color })
    );
    scene.add(pMesh);
    dataPulses.push({ mesh: pMesh, offset: i / 10 });
  }

  // =========================================================================
  // 8. 8-SPEAKER SPATIALIZED AUDIO ARRAY + ACOUSTIC WAVEFRONTS
  // =========================================================================
  const audioGroup = new THREE.Group();
  scene.add(audioGroup);

  const audioWavesGroup = new THREE.Group();
  audioWavesGroup.visible = false;
  scene.add(audioWavesGroup);

  const speakerPositions = [
    // 4 Upper Wall perimeter monitors
    [-2.65, 2.66, 0.12],
    [-0.9, 2.66, 0.12],
    [0.9, 2.66, 0.12],
    [2.65, 2.66, 0.12],
    // 2 Side flank monitors
    [-3.22, 1.48, 0.16],
    [3.22, 1.48, 0.16],
    // 2 Rear surround monitors on ceiling truss
    [-2.4, 3.22, trussZBack - 0.12],
    [2.4, 3.22, trussZBack - 0.12],
  ];

  const spkBodyMat = new THREE.MeshStandardMaterial({
    color: 0x171b21,
    roughness: 0.45,
    metalness: 0.4,
  });
  const wooferMat = new THREE.MeshStandardMaterial({
    color: 0x3a434e,
    roughness: 0.6,
    metalness: 0.3,
  });

  const audioWaveRings = [];
  const listenCenter = new THREE.Vector3(0, 1.45, 1.85);

  for (let i = 0; i < speakerPositions.length; i++) {
    const [sx, sy, sz] = speakerPositions[i];
    const spk = new THREE.Group();
    spk.position.set(sx, sy, sz);
    spk.lookAt(listenCenter);

    const box = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.26, 0.18), spkBodyMat);
    const woofer = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.048, 0.015, 16), wooferMat);
    woofer.rotation.x = Math.PI / 2;
    woofer.position.set(0, -0.04, 0.09);
    const tweeter = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.015, 12), aluMat);
    tweeter.rotation.x = Math.PI / 2;
    tweeter.position.set(0, 0.065, 0.09);

    spk.add(box, woofer, tweeter);
    audioGroup.add(spk);

    // 3 expanding acoustic wavefront arcs per speaker
    for (let w = 0; w < 3; w++) {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.18, 0.21, 24),
        new THREE.MeshBasicMaterial({
          color: 0x56b4d3,
          transparent: true,
          opacity: 0.4,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      const holder = new THREE.Group();
      holder.position.set(sx, sy, sz);
      holder.lookAt(listenCenter);
      holder.add(ring);
      audioWavesGroup.add(holder);
      audioWaveRings.push({ ring, phase: w / 3 + i * 0.11 });
    }
  }

  // =========================================================================
  // 9. COLLABORATIVE ECOSYSTEM (PROXEMIC ZONES, RESEARCHERS & XR STATION)
  // =========================================================================
  const proxemicsGroup = new THREE.Group();
  scene.add(proxemicsGroup);

  const proxemicFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(7.8, 5.2),
    new THREE.MeshBasicMaterial({
      map: createProxemicFloorTexture(),
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
    })
  );
  proxemicFloor.rotation.x = -Math.PI / 2;
  proxemicFloor.position.set(0, 0.008, 2.65);
  proxemicsGroup.add(proxemicFloor);

  // 3 Scale Researchers across the 3 Proxemic Zones
  const r1 = createResearcherFigure({ height: 1.72, pose: 'touch', accentColor: 0x73c29c });
  r1.group.position.set(-1.35, 0, 0.62);
  r1.group.rotation.y = 0.08;

  const r2 = createResearcherFigure({ height: 1.78, pose: 'tablet', accentColor: 0xe59a42 });
  r2.group.position.set(0.92, 0, 1.85);
  r2.group.rotation.y = -0.14;

  const r3 = createResearcherFigure({ height: 1.75, pose: 'standing', accentColor: 0x56b4d3 });
  r3.group.position.set(-0.35, 0, 3.25);
  r3.group.rotation.y = 0.05;

  proxemicsGroup.add(r1.group, r2.group, r3.group);

  // Mid-air ray-casting beam from Researcher 2's pointing hand to WILDER wall!
  const pointerStart = new THREE.Vector3(1.12, 1.38, 1.38);
  const pointerEnd = new THREE.Vector3(1.55, 1.88, 0.03);
  const pointerBeam = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([pointerStart, pointerEnd]),
    new THREE.LineBasicMaterial({ color: 0xe59a42, transparent: true, opacity: 0.72 })
  );
  const pointerDot = new THREE.Mesh(
    new THREE.SphereGeometry(0.032, 12, 12),
    new THREE.MeshBasicMaterial({ color: 0xe59a42 })
  );
  pointerDot.position.copy(pointerEnd);
  proxemicsGroup.add(pointerBeam, pointerDot);

  // Live VICON optical tracking lines from 4 overhead cameras to Researcher 2's tracked tablet
  const tabletWorldPos = new THREE.Vector3(0.84, 1.18, 1.45);
  const trackingRayPoints = [];
  [1, 2, 5, 10].forEach((camIdx) => {
    trackingRayPoints.push(viconCamWorldPositions[camIdx], tabletWorldPos);
  });
  const trackingRays = new THREE.LineSegments(
    new THREE.BufferGeometry().setFromPoints(trackingRayPoints),
    new THREE.LineBasicMaterial({ color: 0xff5a5a, transparent: true, opacity: 0.45 })
  );
  viconFrustumsGroup.add(trackingRays);

  // Companion Lab Pedestal Table with WildOS Tablet & Hybrid VR/AR Headset (ANR Interplay)
  const xrStation = new THREE.Group();
  xrStation.position.set(2.55, 0, 2.35);
  xrStation.rotation.y = -0.45;
  scene.add(xrStation);

  const tableBase = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.04, 24), darkSteelMat);
  tableBase.position.y = 0.02;
  const tableLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.88, 16), aluMat);
  tableLeg.position.y = 0.46;
  const tableTop = new THREE.Mesh(
    new THREE.BoxGeometry(0.88, 0.035, 0.52),
    new THREE.MeshStandardMaterial({ color: 0x1d232b, roughness: 0.38, metalness: 0.3 })
  );
  tableTop.position.y = 0.91;
  tableTop.castShadow = true;
  tableTop.receiveShadow = true;
  xrStation.add(tableBase, tableLeg, tableTop);

  // Companion Tablet on stand
  const deskTablet = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.014, 0.2),
    new THREE.MeshStandardMaterial({ color: 0x151a22, metalness: 0.65, roughness: 0.3 })
  );
  deskTablet.position.set(-0.2, 0.96, 0.02);
  deskTablet.rotation.x = 0.25;
  const deskTabGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(0.25, 0.17),
    new THREE.MeshBasicMaterial({ color: 0x56b4d3 })
  );
  deskTabGlow.rotation.x = -Math.PI / 2;
  deskTabGlow.position.y = 0.008;
  deskTablet.add(deskTabGlow);
  xrStation.add(deskTablet);

  // Stylized VR/AR Headset (HTC Vive Pro / Hybrid XR)
  const hmdGroup = new THREE.Group();
  hmdGroup.position.set(0.18, 0.99, 0.0);
  const hmdVisor = new THREE.Mesh(
    new THREE.BoxGeometry(0.19, 0.1, 0.11),
    new THREE.MeshStandardMaterial({ color: 0x162230, roughness: 0.28, metalness: 0.55 })
  );
  const hmdFront = new THREE.Mesh(
    new THREE.PlaneGeometry(0.16, 0.065),
    new THREE.MeshStandardMaterial({
      color: 0x0b1118,
      emissive: 0x56b4d3,
      emissiveIntensity: 0.3,
      roughness: 0.12,
      metalness: 0.8,
    })
  );
  hmdFront.position.z = 0.056;
  const hmdStrap = new THREE.Mesh(
    new THREE.TorusGeometry(0.095, 0.014, 8, 20, Math.PI * 1.25),
    darkSteelMat
  );
  hmdStrap.rotation.x = Math.PI / 2;
  hmdStrap.rotation.z = -Math.PI * 0.12;
  hmdStrap.position.z = -0.065;
  hmdGroup.add(hmdVisor, hmdFront, hmdStrap);
  xrStation.add(hmdGroup);

  const shadowCastMeshes = [];
  const shadowReceiveMeshes = [];
  scene.traverse((obj) => {
    if (obj.isMesh) {
      if (obj.castShadow) shadowCastMeshes.push(obj);
      if (obj.receiveShadow) shadowReceiveMeshes.push(obj);
    }
  });

  // =========================================================================
  // 10. ANIMATION & STATE CONTROLLER INTERFACE
  // =========================================================================
  let currentExplode = 0;
  let targetExplode = 0;
  let targetLabLights = 0;
  let currentLabLights = 0;
  let isLightTheme = false;
  let isReducedMotion = false;

  return {
    touchHitPlane,
    triggerTouchMarker(worldPoint) {
      touchMarker3D.position.set(worldPoint.x, worldPoint.y, worldPoint.z + 0.025);
      touchMarker3D.scale.set(1, 1, 1);
      touchMarker3D.material.opacity = 0.95;
      touchMarkerAge = 0;
    },
    setExplodeTarget(val) {
      targetExplode = THREE.MathUtils.clamp(val, 0, 1);
    },
    setQualityMode(mode) {
      const isLow = mode === 'low';
      slats.visible = !isLow;
      ctrlBoxes.visible = !isLow;
      const activePulses = isLow ? 3 : dataPulses.length;
      for (let i = 0; i < dataPulses.length; i++) {
        dataPulses[i].mesh.visible = i < activePulses;
      }
      keyLight.castShadow = !isLow;
      for (const m of shadowCastMeshes) m.castShadow = !isLow;
      for (const m of shadowReceiveMeshes) m.receiveShadow = !isLow;
    },
    setTheme(theme) {
      isLightTheme = theme === 'light';
      if (isLightTheme) {
        scene.background.setHex(0xe8edf3);
        if (scene.fog) {
          scene.fog.color.setHex(0xe8edf3);
          scene.fog.density = 0.02;
        }
        floorMat.map = lightFloorTex;
        floorMat.roughness = 0.82;
        floorMat.metalness = 0.06;
        floorMat.needsUpdate = true;
        backWallMat.color.setHex(0xd6dee8);
        slatMat.color.setHex(0xc2ccd8);
        hemiLight.color.setHex(0xffffff);
        hemiLight.groundColor.setHex(0xc4ceda);
        keyLight.color.setHex(0xffffff);
        rimLight.intensity = 0.8;
      } else {
        scene.background.setHex(0x0c1015);
        if (scene.fog) {
          scene.fog.color.setHex(0x0c1015);
          scene.fog.density = 0.036;
        }
        floorMat.map = darkFloorTex;
        floorMat.roughness = 0.72;
        floorMat.metalness = 0.14;
        floorMat.needsUpdate = true;
        backWallMat.color.setHex(0x12161c);
        slatMat.color.setHex(0x1a2029);
        hemiLight.color.setHex(0xcfe0f2);
        hemiLight.groundColor.setHex(0x1c2129);
        keyLight.color.setHex(0xf6f8fc);
        rimLight.intensity = 0.55;
      }
    },
    setReducedMotion(enabled) {
      isReducedMotion = Boolean(enabled);
    },
    setLayerState({ irGrid, viconFrustums, proxemics, audioWaves, labLights }) {
      if (typeof irGrid === 'boolean') {
        irGridGroup.visible = irGrid;
        wallContent.setSimTouches(irGrid);
      }
      if (typeof viconFrustums === 'boolean') {
        viconFrustumsGroup.visible = viconFrustums;
      }
      if (typeof proxemics === 'boolean') {
        proxemicsGroup.visible = proxemics;
      }
      if (typeof audioWaves === 'boolean') {
        audioWavesGroup.visible = audioWaves;
      }
      if (typeof labLights === 'boolean') {
        targetLabLights = labLights ? 1 : 0;
      }
    },
    update(dt, elapsed) {
      // Smoothly interpolate exploded engineering view (instant in reduced motion)
      const expLerp = isReducedMotion ? 1 : 1 - Math.exp(-dt * 6.5);
      currentExplode += (targetExplode - currentExplode) * expLerp;

      touchFrameLayer.position.z = currentExplode * 0.72;
      gantryLayer.position.z = -currentExplode * 0.48;
      cableLayer.position.z = -currentExplode * 0.92;

      for (const tr of tileRecords) {
        tr.group.position.x = tr.baseX + tr.explodeOffsetX * currentExplode;
        tr.group.position.y = tr.baseY + tr.explodeOffsetY * currentExplode;
        tr.group.position.z = tr.explodeOffsetZ * currentExplode;
      }

      // Animate 3D wall touch hit marker ring
      if (touchMarkerAge < 1.8) {
        touchMarkerAge += isReducedMotion ? 0.6 : dt;
        const p = Math.min(1, touchMarkerAge / 1.8);
        const s = isReducedMotion ? 1.8 : 1 + p * 3.4;
        touchMarker3D.scale.set(s, s, 1);
        touchMarker3D.material.opacity = (1 - p) * 0.9;
      } else if (touchMarker3D.material.opacity > 0) {
        touchMarker3D.material.opacity = 0;
      }

      // Smoothly interpolate Demo Room vs Lab Studio Lights (respecting Light/Dark theme)
      currentLabLights += (targetLabLights - currentLabLights) * expLerp;
      const hemiBase = isLightTheme ? 1.25 : 0.45;
      const hemiMax = isLightTheme ? 1.75 : 1.35;
      const keyBase = isLightTheme ? 1.65 : 0.85;
      const keyMax = isLightTheme ? 2.3 : 2.05;
      const spotBase = isLightTheme ? 1.15 : 0.25;
      const spotMax = isLightTheme ? 2.5 : 2.4;

      hemiLight.intensity = THREE.MathUtils.lerp(hemiBase, hemiMax, currentLabLights);
      keyLight.intensity = THREE.MathUtils.lerp(keyBase, keyMax, currentLabLights);
      labSpot1.intensity = THREE.MathUtils.lerp(spotBase, spotMax, currentLabLights);
      labSpot2.intensity = THREE.MathUtils.lerp(spotBase, spotMax, currentLabLights);
      screenMat.emissiveIntensity = THREE.MathUtils.lerp(0.96, 0.82, currentLabLights);

      // Animate fiber-optic cluster data pulses flowing to WILDER
      for (const dp of dataPulses) {
        if (!dp.mesh.visible) continue;
        const t = isReducedMotion ? dp.offset : (elapsed * 0.28 + dp.offset) % 1;
        conduitCurve.getPointAt(t, dp.mesh.position);
      }

      // Animate IR light curtain shimmer
      if (irGridGroup.visible) {
        irLinesMat.opacity = isReducedMotion ? 0.28 : 0.22 + Math.sin(elapsed * 3.2) * 0.1;
      }

      // Animate 8-speaker spatialized acoustic wavefronts
      if (audioWavesGroup.visible) {
        for (const aw of audioWaveRings) {
          const p = isReducedMotion ? (aw.phase % 1) : (elapsed * 0.55 + aw.phase) % 1;
          const sc = 0.5 + p * 4.2;
          aw.ring.scale.set(sc, sc, 1);
          aw.ring.position.z = 0.12 + p * 1.35;
          aw.ring.material.opacity = (1 - p) * 0.45;
        }
      }

      // Subtle living motion on Researcher 2's mid-air pointer beam
      if (proxemicsGroup.visible) {
        const px = isReducedMotion ? 1.55 : 1.55 + Math.sin(elapsed * 0.85) * 0.42;
        const py = isReducedMotion ? 1.82 : 1.82 + Math.cos(elapsed * 1.15) * 0.24;
        pointerDot.position.set(px, py, 0.03);
        const posArr = pointerBeam.geometry.attributes.position.array;
        posArr[3] = px;
        posArr[4] = py;
        posArr[5] = 0.03;
        pointerBeam.geometry.attributes.position.needsUpdate = true;
      }
    },
  };
}
