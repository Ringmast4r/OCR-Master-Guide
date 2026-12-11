// The README's moving picture: the Ringmast4r top hat turns in the middle of three paper tapes. Each tape carries a piece of a
// line of samples/ground_truth.txt. It comes round as a strip of scanned paper (grey, speckled, the letters not quite straight),
// runs through a reading head, and leaves it as text: sharp letters, each word in its box. Letters rise from the floor.
// The hat is the one from the Ringmast4r profile page (same proportions, measured from the brand photo of the hat). The tapes
// and the reading heads are modelled here, in code.
//
// Everything repeats after exactly one loop, so the last frame meets the first: the hat turns once, and every tape moves on by
// exactly one length of its text.
//
// The canvas is TRANSPARENT; render_hero.py adds the ground, the reflection, the glow and the type.
// window.renderFrame(phase, layer): 'solid' = hat, tapes and reading heads; 'mirror' = the same, upside down under the floor;
// 'fx' = rings on the floor and the rising letters (hidden where something solid is in front of them).

import * as THREE from 'three';

const q = new URLSearchParams(location.search);
const W = +(q.get('w') || 1200), H = +(q.get('h') || 630);
const TAU = Math.PI * 2, DEG = Math.PI / 180, ACCENT = 0x14B8A6;      // the light of 0B7069, the colour of this repository
const FLOOR = -1.22;
const canvas = document.getElementById('hero');
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true, premultipliedAlpha: false });
renderer.setPixelRatio(1);
renderer.setSize(W, H, false);
renderer.setClearColor(0x000000, 0);
renderer.autoClear = false;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(24, W / H, 0.1, 100);
camera.position.set(0, 2.25, 9.3);
camera.lookAt(0, -0.42, 0);
camera.updateMatrixWorld();
const world = new THREE.Group(); scene.add(world);            // everything solid; mirrored for the reflection

// ---------- light: a dark room, a warm box above, teal strips left and right, a cold light from behind ----------
function stageEnv() {
  const env = new THREE.Scene();
  env.add(new THREE.Mesh(new THREE.SphereGeometry(20, 32, 16),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(0.010, 0.015, 0.015), side: THREE.BackSide })));
  const card = (w, h, x, y, z, rgb, k) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(...rgb).multiplyScalar(k), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m);
  };
  card(7, 7, 0, 11, 1, [1, 0.96, 0.90], 3.4);
  card(9, 2.2, 0, 3.2, 12, [1, 0.94, 0.86], 2.0);
  card(3, 6, -8, 2, 7, [0.94, 1, 0.98], 1.9);
  card(1.4, 12, 9, 1, 2, [0.08, 0.85, 0.74], 4.2);
  card(1.4, 12, -9, 1, -2, [0.06, 0.72, 0.64], 3.4);
  card(4, 8, 3, 3, -10, [0.75, 1, 0.94], 2.0);
  card(20, 6, 0, -9, 0, [0.012, 0.07, 0.065], 1);
  const pm = new THREE.PMREMGenerator(renderer);
  const tex = pm.fromScene(env, 0.02).texture;
  pm.dispose();
  return tex;
}
scene.environment = stageEnv();
const key = new THREE.SpotLight(0xfff1dc, 80, 30, 0.5, 0.6, 1.2); key.position.set(0.5, 9, 3.5); key.target.position.set(0, 0, 0);
const rimB = new THREE.DirectionalLight(0x22c9b2, 1.8); rimB.position.set(5, 2, -4);
const rimW = new THREE.DirectionalLight(0xdffff6, 1.4); rimW.position.set(-4, 4, -5);
scene.add(key, key.target, rimB, rimW);

const M = o => new THREE.MeshPhysicalMaterial(o);
const gold = M({ color: 0xd9a64e, metalness: 1, roughness: 0.28, envMapIntensity: 1.25 });
const glow = (c, k = 1) => { const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k) }); m.toneMapped = false; return m; };
function mulberry32(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

// ---------- the hat (from the Ringmast4r profile page; crown base radius 1, brim at y = 0) ----------
const HAT_SCALE = 0.66, HAT_Y = -0.58;
const CH = 1.62, TOP = 1.245, BRIM = 1.5;
const rc = y => 1 + (TOP - 1) * Math.pow(Math.max(0, y) / CH, 1.35);
const spin = new THREE.Group(); world.add(spin);
const hat = new THREE.Group(); hat.scale.setScalar(HAT_SCALE); spin.add(hat);
const feltTop = M({ color: 0x070709, roughness: 0.85, sheen: 0.5, sheenColor: 0x24222a, sheenRoughness: 0.6, envMapIntensity: 0.6, side: THREE.DoubleSide });
const felt = M({ color: 0x0b0b0e, roughness: 0.78, sheen: 1, sheenColor: 0x4a4650, sheenRoughness: 0.45, envMapIntensity: 0.9, side: THREE.DoubleSide });
const satin = M({ color: 0xa00c14, roughness: 0.32, sheen: 0.5, sheenColor: 0xd83a3a, sheenRoughness: 0.35, clearcoat: 0.2, clearcoatRoughness: 0.3,
  anisotropy: 0.75, anisotropyRotation: Math.PI / 2, envMapIntensity: 0.75 });
const goldCord = M({ color: 0xc89a4c, metalness: 0.85, roughness: 0.45, envMapIntensity: 1.1 });
const socket = M({ color: 0x050403, roughness: 0.6 });

function crown() {
  const pts = [];
  for (let i = 0; i <= 60; i++) { const y = -0.02 + (CH - 0.05 + 0.02) * i / 60; pts.push(new THREE.Vector2(rc(y), y)); }
  const f = 0.05, cx = rc(CH) - f, cy = CH - f;
  for (let i = 1; i <= 10; i++) { const a = i / 10 * Math.PI / 2; pts.push(new THREE.Vector2(cx + f * Math.cos(a), cy + f * Math.sin(a))); }
  const lid = [new THREE.Vector2(cx, CH)];
  for (let i = 1; i <= 12; i++) { const r = cx * (1 - i / 12); lid.push(new THREE.Vector2(r, CH + 0.012 * Math.sin(i / 12 * Math.PI / 2))); }
  const g = new THREE.Group();
  g.add(new THREE.Mesh(new THREE.LatheGeometry(pts, 192), felt), new THREE.Mesh(new THREE.LatheGeometry(lid, 192), feltTop));
  return g;
}
const brimTop = r => 0.16 * Math.pow((r - 0.96) / (BRIM - 0.96), 2.6);
function brim() {
  const pts = [];
  for (let i = 0; i <= 40; i++) { const r = 0.96 + (BRIM - 0.96) * i / 40; pts.push(new THREE.Vector2(r, brimTop(r))); }
  const lip = 0.024, ly = brimTop(BRIM) - lip;
  for (let i = 1; i < 12; i++) { const a = Math.PI / 2 - i / 12 * Math.PI; pts.push(new THREE.Vector2(BRIM + lip * Math.cos(a), ly + lip * Math.sin(a))); }
  for (let i = 0; i <= 40; i++) { const r = BRIM - (BRIM - 0.96) * i / 40; pts.push(new THREE.Vector2(r, brimTop(r) - 2 * lip)); }
  pts.push(pts[0].clone());
  return new THREE.Mesh(new THREE.LatheGeometry(pts, 192), felt);
}
const PHI = 60 * Math.PI / 180;
function bandShape(y0, y1) {
  const rr = rc((y0 + y1) / 2), Sx = PHI * rr, rcorner = Math.min(0.11, (y1 - y0) / 2);
  const clip = s => {
    const e = Math.abs(s) - (Sx - rcorner);
    if (e <= 0) return [y0, y1];
    const dy = rcorner - Math.sqrt(Math.max(0, rcorner * rcorner - e * e));
    return [y0 + dy, y1 - dy];
  };
  return { rr, Sx, rcorner, clip };
}
function band(y0, y1) {
  const { rr, Sx, clip } = bandShape(y0, y1);
  const NU = 160, NV = 20, P = [], UV = [], I = [];
  for (let i = 0; i <= NU; i++) {
    const s = -Sx + 2 * Sx * i / NU, phi = s / rr;
    const [a, b] = clip(s * 0.999);
    const end = Math.min(1, (Sx - Math.abs(s)) / 0.12);
    for (let j = 0; j <= NV; j++) {
      const v = j / NV, y = a + (b - a) * v;
      const r = rc(y) + 0.008 + 0.022 * Math.sin(Math.PI * v) * Math.sqrt(end);
      P.push(r * Math.sin(phi), y, r * Math.cos(phi)); UV.push(i / NU, v);
    }
  }
  for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) { const a = i * (NV + 1) + j, b = a + NV + 1; I.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2));
  g.setIndex(I); g.computeVertexNormals();
  return new THREE.Mesh(g, satin);
}
function rope(y0, y1) {
  const { rr, Sx, rcorner } = bandShape(y0, y1);
  const pad = 0.02, outline = [];
  const X = Sx + pad, Y0 = y0 - pad, Y1 = y1 + pad, R = rcorner + pad;
  const seg = (ax, ay, bx, by, n) => { for (let i = 0; i < n; i++) outline.push([ax + (bx - ax) * i / n, ay + (by - ay) * i / n]); };
  const arc = (cx, cy, a0, n) => { for (let i = 0; i < n; i++) { const a = a0 + i / n * Math.PI / 2; outline.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]); } };
  seg(-X + R, Y0, X - R, Y0, 300); arc(X - R, Y0 + R, -Math.PI / 2, 30);
  seg(X, Y0 + R, X, Y1 - R, 30); arc(X - R, Y1 - R, 0, 30);
  seg(X - R, Y1, -X + R, Y1, 300); arc(-X + R, Y1 - R, Math.PI / 2, 30);
  seg(-X, Y1 - R, -X, Y0 + R, 30); arc(-X + R, Y0 + R, Math.PI, 30);
  const rho = 0.013, lift = 0.02;
  const pos = outline.map(([s, y]) => { const phi = s / rr, r = rc(y) + lift; return V(r * Math.sin(phi), y, r * Math.cos(phi)); });
  const n = pos.length, group = new THREE.Group();
  let len = 0; for (let i = 0; i < n; i++) len += pos[i].distanceTo(pos[(i + 1) % n]);
  const twists = Math.round(len / 0.055);
  for (let k = 0; k < 3; k++) {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const p = pos[i], t = pos[(i + 1) % n].clone().sub(pos[(i - 1 + n) % n]).normalize();
      const out = V(p.x, 0, p.z).normalize();
      const nrm = out.clone().sub(t.clone().multiplyScalar(out.dot(t))).normalize();
      const bin = V().crossVectors(t, nrm);
      const th = i / n * twists * TAU + k * TAU / 3;
      pts.push(p.clone().addScaledVector(nrm, rho * Math.cos(th)).addScaledVector(bin, rho * Math.sin(th)));
    }
    group.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), Math.round(n * 1.6), rho * 0.95, 6, true), gold));
  }
  return group;
}
function skull() {
  const g = new THREE.Group();
  const add = (geo, mat, x, y, z, sx = 1, sy = 1, sz = 1) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.scale.set(sx, sy, sz); g.add(m); };
  const ball = new THREE.SphereGeometry(1, 24, 16), box = new THREE.BoxGeometry(1, 1, 1);
  add(ball, gold, 0, 0.012, 0, 0.05, 0.054, 0.028);
  add(ball, gold, -0.024, -0.012, 0.01, 0.02, 0.018, 0.018); add(ball, gold, 0.024, -0.012, 0.01, 0.02, 0.018, 0.018);
  add(box, gold, 0, -0.034, 0.006, 0.034, 0.02, 0.022);
  add(ball, socket, -0.019, 0.002, 0.024, 0.017, 0.019, 0.01); add(ball, socket, 0.019, 0.002, 0.024, 0.017, 0.019, 0.01);
  add(ball, socket, 0, -0.018, 0.026, 0.007, 0.01, 0.006);
  add(box, socket, 0, -0.033, 0.0175, 0.03, 0.0028, 0.002);
  for (let i = -2; i <= 2; i++) add(box, socket, i * 0.0066, -0.033, 0.0175, 0.0016, 0.015, 0.002);
  return g;
}
function fringe() {
  const rng = mulberry32(5), P = [], N = [], I = [];
  for (let k = 0; k < 300; k++) {
    const phi = rng() * TAU, r = 0.99 + rng() * 0.02, L = 0.2 + rng() * 0.34, dphi = (rng() - 0.5) * 0.6, pts = [];
    for (let i = 0; i <= 6; i++) {
      const t = i / 6, rr = r + L * t, ph = phi + dphi * t * t + (rng() - 0.5) * 0.03;
      pts.push(V(rr * Math.sin(ph), brimTop(Math.min(rr, BRIM)) + 0.012 + 0.03 * Math.sin(t * Math.PI) * rng() + (i === 0 ? 0.03 : 0), rr * Math.cos(ph)));
    }
    const geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, 0.0055 + rng() * 0.003, 5, false);
    const base = P.length / 3;
    P.push(...geo.attributes.position.array); N.push(...geo.attributes.normal.array);
    for (const x of geo.index.array) I.push(base + x);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
  g.setIndex(I);
  return new THREE.Mesh(g, goldCord);
}
function buildHat() {
  hat.add(crown(), brim());
  for (const [y0, y1] of [[1.14, 1.4], [0.7, 0.96], [0.26, 0.52]]) {
    hat.add(band(y0, y1), rope(y0, y1));
    const { rr, Sx } = bandShape(y0, y1), ym = (y0 + y1) / 2;
    for (const side of [-1, 1]) {
      const phi = side * (Sx - 0.15) / rr, r = rc(ym) + 0.055;
      const s = skull(); s.position.set(r * Math.sin(phi), ym, r * Math.cos(phi)); s.rotation.y = phi * 0.35; s.scale.setScalar(2.0);
      hat.add(s);
    }
  }
  hat.add(fringe());
}

// ---------- the three tapes: paper in, text out ----------
// Three tapes lie around the hat and never cross in front of it: one rises over the crown like a halo, one runs round the
// brim, one lower and wider leans to the right. A place on a tape is an angle: 0 is to the right of the hat, 90 degrees is in
// front of it, towards the camera. Seen from outside, text reads towards smaller angles; the paper is printed on both sides. The pieces of a tape stand still and its picture moves through them, so paper always ends at the reading
// head and text always begins there. PX is how many pixels of the picture make one unit of the scene.
const TAPE_H = 0.26, PX = 256 / TAPE_H, FONT = 118, STEP = FONT * 0.6, GAP = 4;
const TAPES = [
  // radius, height, tilt (front up or down), lean (right up or down), which way it runs, where its reading head stands,
  // how far the paper and the text reach, what it carries
  { R: 1.90, y: 0, tilt: -0.55, lean: 0, dir: 1, gate: 18 * DEG, paper: 150 * DEG, text: 150 * DEG, says: 'INV-2026-0907 total: $1,234.56' },
  { R: 1.55, y: -0.30, tilt: 0, lean: 0, dir: -1, gate: 152 * DEG, paper: 150 * DEG, text: 140 * DEG, says: 'The quick brown fox jumps' },
  { R: 2.30, y: -0.44, tilt: 0, lean: 0.22, dir: 1, gate: 46 * DEG, paper: 150 * DEG, text: 140 * DEG, says: 'A7F3-9K2Q-X0LM checksum 0x1F2E3D4C' },
];
const tapes = [], clear = [];                                  // clear: what hides nothing (text, light)

function words(says) {                                         // where each word begins and ends, in letters
  const out = []; let from = 0;
  for (const w of says.split(' ')) { out.push([from, from + w.length]); from += w.length + 1; }
  return out;
}
function paperPicture(says, seed) {
  const n = says.length + GAP, w = Math.round(n * STEP), c = document.createElement('canvas'), x = c.getContext('2d'), r = mulberry32(seed);
  c.width = w; c.height = 256;
  x.fillStyle = '#b4ad9a'; x.fillRect(0, 0, w, 256);
  for (let i = 0; i < 46; i++) {                               // the grey of a scan: bands that the lamp left
    x.fillStyle = `rgba(${r() < 0.5 ? '60,56,48' : '255,250,236'},${0.03 + 0.05 * r()})`;
    x.fillRect(0, r() * 256, w, 2 + r() * 14);
  }
  const edge = x.createLinearGradient(0, 0, 0, 256);
  edge.addColorStop(0, 'rgba(40,34,24,.42)'); edge.addColorStop(0.10, 'rgba(40,34,24,0)'); edge.addColorStop(0.90, 'rgba(40,34,24,0)'); edge.addColorStop(1, 'rgba(40,34,24,.42)');
  x.fillStyle = edge; x.fillRect(0, 0, w, 256);
  x.font = `500 ${FONT}px "DM Mono"`; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.filter = 'blur(1.6px)';
  [...says].forEach((ch, i) => {                               // not quite straight, not quite black
    const cx = (GAP / 2 + i + 0.5) * STEP, wave = 7 * Math.sin(TAU * cx / w * 2);
    x.save(); x.translate(cx + (r() - 0.5) * 3, 170 + wave + (r() - 0.5) * 5); x.rotate((r() - 0.5) * 0.07);
    x.fillStyle = `rgba(22,20,18,${0.74 + 0.22 * r()})`; x.fillText(ch, 0, 0); x.restore();
  });
  x.filter = 'none';
  for (let i = 0; i < w * 0.9; i++) {                          // specks
    const s = 0.6 + 2.6 * r() ** 3;
    x.fillStyle = r() < 0.72 ? `rgba(24,22,20,${0.10 + 0.5 * r()})` : `rgba(255,252,240,${0.2 + 0.5 * r()})`;
    x.fillRect(r() * w, r() * 256, s, s);
  }
  return c;
}
function textPicture(says) {
  const n = says.length + GAP, w = Math.round(n * STEP), c = document.createElement('canvas'), x = c.getContext('2d');
  c.width = w; c.height = 256;
  for (const [a, b] of words(says)) {                          // every word in its box
    const x0 = (GAP / 2 + a) * STEP - 13, x1 = (GAP / 2 + b) * STEP + 13;
    x.beginPath(); x.roundRect(x0, 58, x1 - x0, 150, 12);
    x.fillStyle = 'rgba(20,184,166,.13)'; x.fill();
    x.strokeStyle = 'rgba(45,212,191,.95)'; x.lineWidth = 5; x.stroke();
    x.fillStyle = '#5eead4';
    for (const [cx, cy] of [[x0, 58], [x1, 58], [x0, 208], [x1, 208]]) x.fillRect(cx - 7, cy - 7, 14, 14);
  }
  x.font = `500 ${FONT}px "DM Mono"`; x.textAlign = 'center'; x.textBaseline = 'alphabetic';
  x.shadowColor = 'rgba(45,212,191,.9)'; x.shadowBlur = 16; x.fillStyle = '#f2fffc';
  [...says].forEach((ch, i) => x.fillText(ch, (GAP / 2 + i + 0.5) * STEP, 170));
  return c;
}
function picture(c) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return t;
}
// a piece of a tape between two angles; `seen` says how much of it is there at an angle (0 to 1). `inside` lays the picture
// the other way round, so that it reads from inside the ring
function piece(R, h, a0, a1, L, seen, inside = false) {
  if (a1 < a0) [a0, a1] = [a1, a0];                             // always towards larger angles, so the outside stays the outside
  const n = Math.ceil((a1 - a0) / 0.015), P = [], N = [], UV = [], C = [], I = [];
  for (let i = 0; i <= n; i++) {
    const a = a0 + (a1 - a0) * i / n, c = Math.cos(a), s = Math.sin(a), alpha = seen(a);
    for (const [y, v] of [[-h / 2, 0], [h / 2, 1]]) { P.push(R * c, y, R * s); N.push(c, 0, s); UV.push((inside ? a : -a) * R / L, v); C.push(1, 1, 1, alpha); }
  }
  for (let i = 0; i < n; i++) { const k = i * 2; I.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(C, 4));
  g.setIndex(I);
  return g;
}
const ramp = (x, a, b) => Math.min(1, Math.max(0, (x - a) / (b - a)));
function buildTapes() {
  const steel = M({ color: 0x2c343c, metalness: 0.95, roughness: 0.30, envMapIntensity: 1.7 });
  TAPES.forEach((t, k) => {
    const g = new THREE.Group(); g.position.y = t.y; g.rotation.set(t.tilt, 0, t.lean); world.add(g);
    const L = (t.says.length + GAP) * STEP / PX;               // one length of the text, in units of the scene
    const along = a => (a - t.gate) * t.dir;                    // how far past the reading head, the way the tape runs
    const paper = picture(paperPicture(t.says, 11 + k)), text = picture(textPicture(t.says));
    // paper: from behind the hat up to the reading head, printed on both sides
    const inner = paper.clone(); inner.needsUpdate = true;
    const sheetOf = (map, side) => new THREE.MeshStandardMaterial({ map, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: 0.07,
      roughness: 0.95, metalness: 0, envMapIntensity: 0.30, vertexColors: true, transparent: true, alphaTest: 0.03, side });
    const shows = a => ramp(along(a), -t.paper, -t.paper + 0.5);
    g.add(new THREE.Mesh(piece(t.R, TAPE_H, t.gate - t.dir * t.paper, t.gate, L, shows), sheetOf(paper, THREE.FrontSide)),
      new THREE.Mesh(piece(t.R, TAPE_H, t.gate - t.dir * t.paper, t.gate, L, shows, true), sheetOf(inner, THREE.BackSide)));
    // text: from the reading head on, across the front of the hat, and gone
    const tg = piece(t.R, TAPE_H, t.gate, t.gate + t.dir * t.text, L, a => 1 - ramp(along(a), t.text - 0.75, t.text));
    const tm = new THREE.MeshBasicMaterial({ map: text, vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide });
    tm.toneMapped = false;
    const shown = new THREE.Mesh(tg, tm); shown.renderOrder = 2; g.add(shown); clear.push(shown);
    // the light of the reading head on the tape
    const lg = piece(t.R + 0.004, TAPE_H, t.gate - 0.20, t.gate + 0.20, L, a => 0.85 * (1 - Math.abs(along(a)) / 0.20) ** 2);
    const lm = new THREE.MeshBasicMaterial({ color: ACCENT, vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending });
    lm.toneMapped = false;
    const light = new THREE.Mesh(lg, lm); light.renderOrder = 3; g.add(light); clear.push(light);
    // the reading head: two blocks of steel, a frame of light between them, and the tape running through
    const head = new THREE.Group();
    head.position.set(t.R * Math.cos(t.gate), 0, t.R * Math.sin(t.gate)); head.rotation.y = -t.gate;      // x points outwards, z along the tape
    const block = new THREE.BoxGeometry(0.25, 0.075, 0.15), rod = new THREE.BoxGeometry(0.016, TAPE_H + 0.06, 0.016);
    for (const s of [-1, 1]) {
      const b = new THREE.Mesh(block, steel); b.position.y = s * (TAPE_H / 2 + 0.065); head.add(b);
      const r = new THREE.Mesh(rod, glow(0x5eead4, 1.25)); r.position.x = s * 0.092; head.add(r);
      const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.012, 0.022), glow(0x99f6e4, 1.3)); lamp.position.y = s * (TAPE_H / 2 + 0.024); head.add(lamp);
    }
    const sheet = new THREE.Mesh(new THREE.PlaneGeometry(0.17, TAPE_H + 0.05),
      new THREE.MeshBasicMaterial({ color: ACCENT, transparent: true, opacity: 0.34, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }));
    sheet.material.toneMapped = false; sheet.renderOrder = 3; head.add(sheet); clear.push(sheet);
    g.add(head);
    tapes.push({ dir: t.dir, paper, inner, text });
  });
}
function setTapes(p) { for (const t of tapes) { t.paper.offset.x = t.text.offset.x = t.dir * p; t.inner.offset.x = -t.dir * p; } }

// ---------- fx: rings on the floor, letters rising from it ----------
const fx = new THREE.Group(); scene.add(fx);
const ringMat = (c, o) => { const m = new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false, side: THREE.DoubleSide }); m.toneMapped = false; return m; };
const flat = (r0, r1, mat, y) => { const m = new THREE.Mesh(new THREE.RingGeometry(r0, r1, 200), mat); m.rotation.x = -Math.PI / 2; m.position.y = FLOOR + y; fx.add(m); return m; };
flat(2.96, 3.005, ringMat(ACCENT, 0.85), 0.002); flat(3.12, 3.133, ringMat(0xffffff, 0.22), 0.002);
const rings = [0, 1 / 3, 2 / 3].map(off => ({ m: flat(0.986, 1, ringMat(ACCENT, 0), 0.003), off }));
const LETTERS = 130, letters = [];
const hot = new THREE.Color(0xf2fffc), mid = new THREE.Color(0x2dd4bf), cold = new THREE.Color(0x0b4f4a);
function buildLetters() {
  const all = [...new Set(TAPES.map(t => t.says).join('').replace(/ /g, ''))], face = {};
  for (const ch of all) {
    const c = document.createElement('canvas'); c.width = c.height = 96; const x = c.getContext('2d');
    x.font = '500 70px "DM Mono"'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.shadowColor = '#fff'; x.shadowBlur = 10; x.fillStyle = '#fff'; x.fillText(ch, 48, 52);
    face[ch] = new THREE.CanvasTexture(c); face[ch].colorSpace = THREE.SRGBColorSpace;
  }
  const rnd = mulberry32(41);
  for (let i = 0; i < LETTERS; i++) {
    const m = new THREE.SpriteMaterial({ map: face[all[Math.floor(rnd() * all.length)]], transparent: true, depthWrite: false });
    m.toneMapped = false;
    const s = new THREE.Sprite(m); s.frustumCulled = false; fx.add(s);
    letters.push({ s, seed: [rnd(), rnd(), rnd(), rnd(), rnd(), rnd()] });
  }
}
function setLetters(p) {
  for (const { s, seed } of letters) {                           // born and gone within the loop, once or twice
    const t = (p * (1 + Math.floor(seed[4] * 2)) + seed[0]) % 1, a = seed[1] * TAU, r = 1.15 + 2.4 * seed[2];
    s.position.set(Math.sin(a) * r + 0.10 * Math.sin(TAU * (t * 2 + seed[0])), FLOOR + 0.05 + t * (0.7 + 1.9 * seed[3]), Math.cos(a) * r * 0.8);
    const age = 0.2 + 0.8 * t;
    s.material.color.copy(hot).lerp(mid, Math.min(1, age * 2.2)).lerp(cold, Math.max(0, age * 1.6 - 0.6));
    s.material.opacity = 0.9 * Math.min(1, t * 8) * (1 - t) ** 1.1;
    s.scale.setScalar(0.085 + 0.075 * seed[5]);
  }
}

function setPhase(p) {
  spin.position.set(0, HAT_Y + 0.022 * Math.sin(p * TAU * 2), 0);
  spin.rotation.set(0, TAU * p - 0.62 * Math.sin(TAU * p), 0);      // one turn, slow while face-on
  setTapes(p);
  for (const r of rings) { const t = (p + r.off) % 1; r.m.scale.setScalar(1.9 + t * 1.6); r.m.material.opacity = Math.pow(1 - t, 1.5) * 0.7 * Math.min(1, t * 8); }
  setLetters(p);
}

const depthOnly = new THREE.MeshBasicMaterial({ colorWrite: false, side: THREE.DoubleSide });
window.renderFrame = (p, layer = 'solid') => {
  setPhase(p); renderer.clear();
  if (layer === 'fx') {
    for (const c of clear) c.visible = false;                    // text and light hide nothing
    fx.visible = false; world.visible = true; scene.overrideMaterial = depthOnly; renderer.render(scene, camera); scene.overrideMaterial = null;
    fx.visible = true; world.visible = false; renderer.render(scene, camera); world.visible = true;
    for (const c of clear) c.visible = true;
  } else {
    const upside = layer === 'mirror'; fx.visible = false;
    world.scale.y = upside ? -1 : 1; world.position.y = upside ? 2 * FLOOR : 0; world.updateMatrixWorld(true);
    renderer.render(scene, camera);
    world.scale.y = 1; world.position.y = 0; world.updateMatrixWorld(true);
  }
  return canvas.toDataURL('image/png');
};
window.floorY = () => { const v = V(0, FLOOR, 0).project(camera); return (1 - v.y) / 2 * H; };
window.glInfo = () => { const gl = renderer.getContext(), e = gl.getExtension('WEBGL_debug_renderer_info'); return e ? gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER); };

try {
  const face = new FontFace('DM Mono', 'url(vendor/fonts/DMMono-Medium.ttf)', { weight: '500' });
  document.fonts.add(await face.load());
  buildHat(); buildTapes(); buildLetters(); setPhase(0); document.body.dataset.ready = '1';
} catch (e) { document.body.dataset.error = String(e && e.stack || e); }
