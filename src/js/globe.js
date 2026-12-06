// Globe 3D interactif des hubs Donilab (Three.js).
// Version épurée : terres en points, halo discret, et la molécule Donilab
// comme seul repère sur chaque hub. Rotation à la souris et au doigt.
import * as THREE from 'three';
import MASK_RLE from './land-mask.txt?raw';
import { HUBS } from './data.js';

const DEG = Math.PI / 180;
// Position des étiquettes : Bamako, Ségou, Mopti, Sikasso, Bénin, France
const LABEL_SIDE = ['w', 'e', 'ne', 'sw', 'se', 'ne'];
const R = 1;
const C = { sea: 0x123663, land: 0x9fc0e6, glow: 0x5b8fd1 };

function decodeMask() {
  let out = '';
  for (let i = 0; i < MASK_RLE.length; i += 3) out += MASK_RLE[i].repeat(parseInt(MASK_RLE.slice(i + 1, i + 3), 36));
  return out; // 90 lignes x 180 colonnes, de 89°N vers 89°S
}

export const toVec = (lat, lon, r = R) => new THREE.Vector3(
  r * Math.cos(lat * DEG) * Math.sin(lon * DEG),
  r * Math.sin(lat * DEG),
  r * Math.cos(lat * DEG) * Math.cos(lon * DEG),
);

function dotTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  g.fillStyle = '#fff';
  g.beginPath(); g.arc(32, 32, 28, 0, Math.PI * 2); g.fill();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Repère : la molécule du logo Donilab sur une pastille blanche arrondie
function moleculeTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#fff';
  g.beginPath(); g.roundRect(8, 8, 112, 112, 26); g.fill();
  const cx = 64, cy = 66;
  const sat = [[-34, -30], [32, -32], [-34, 32]];
  g.strokeStyle = '#94b521'; g.lineWidth = 7; g.lineCap = 'round';
  sat.forEach(([x, y]) => { g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + x, cy + y); g.stroke(); });
  g.fillStyle = '#94b521';
  g.beginPath(); g.arc(cx, cy, 21, 0, Math.PI * 2); g.fill();
  sat.forEach(([x, y]) => { g.beginPath(); g.arc(cx + x, cy + y, 10, 0, Math.PI * 2); g.fill(); });
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

// Halo : lueur sur le bord intérieur du globe et léger rayonnement autour
function haloMeshes() {
  const vs = 'varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }';
  const mk = (fs, side, r) => new THREE.Mesh(new THREE.SphereGeometry(R * r, 64, 64), new THREE.ShaderMaterial({
    uniforms: { color: { value: new THREE.Color(C.glow) } }, vertexShader: vs, fragmentShader: fs,
    transparent: true, side, depthWrite: false, blending: THREE.AdditiveBlending,
  }));
  const rim = mk('uniform vec3 color; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(1. - abs(dot(vN, vV)), 3.); gl_FragColor = vec4(color, f * .6); }', THREE.FrontSide, 1.001);
  const aura = mk('uniform vec3 color; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(abs(dot(vN, vV)), 5.); gl_FragColor = vec4(color, f * .45); }', THREE.BackSide, 1.09);
  return [rim, aura];
}

export function createGlobe(container, { mode = 'full', onSelect, reduced = false } = {}) {
  const canvas = container.querySelector('canvas');
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch {
    container.classList.add('no-webgl');
    return null;
  }
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, .1, 50);
  camera.position.set(0, 0, mode === 'teaser' ? 4.1 : 3.9);

  const globe = new THREE.Group();
  scene.add(globe);

  // Océan : aplat bleu nuit
  globe.add(new THREE.Mesh(new THREE.SphereGeometry(R * .995, 64, 64), new THREE.MeshBasicMaterial({ color: C.sea })));
  scene.add(...haloMeshes());

  // Terres en points
  const mask = decodeMask();
  const pos = [], col = [];
  const land = new THREE.Color(C.land);
  for (let r = 0; r < 90; r++) {
    const lat = 89 - r * 2;
    const skip = Math.max(1, Math.round(1 / Math.max(.15, Math.cos(lat * DEG))));
    for (let c = 0; c < 180; c++) {
      const v = mask[r * 180 + c];
      if (v === '0' || c % skip) continue;
      const p = toVec(lat, -179 + c * 2, R * 1.002);
      pos.push(p.x, p.y, p.z);
      col.push(land.r, land.g, land.b);
    }
  }
  const dotsGeo = new THREE.BufferGeometry();
  dotsGeo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  dotsGeo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  const dots = new THREE.Points(dotsGeo, new THREE.PointsMaterial({ size: .03, map: dotTexture(), vertexColors: true, transparent: true, alphaTest: .5, sizeAttenuation: true }));
  globe.add(dots);

  // Repères des hubs : la molécule Donilab, toujours face à l'écran
  const tex = moleculeTexture();
  const markers = HUBS.map((h, i) => {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: true }));
    sp.position.copy(toVec(h.lat, h.lon, R * 1.03));
    sp.scale.setScalar(.065);
    sp.userData.index = i;
    sp.renderOrder = 2;
    globe.add(sp);
    return { sprite: sp, size: .065, phase: i * .5 };
  });

  // Étiquettes HTML
  const labels = HUBS.map((h, i) => {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'globe-label';
    el.textContent = h.name.replace('Donilab ', '').replace('AgriHub ', '');
    el.addEventListener('click', () => select(i));
    container.appendChild(el);
    return el;
  });

  // ---- État de rotation
  const state = { lon: -HUBS[0].lon * DEG + .35, lat: 22 * DEG, vel: 0, target: null, selected: 0, hover: -1, dragging: null, visible: true };
  const t0 = performance.now();

  function resize() {
    const w = container.clientWidth, h = container.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(container);
  resize();

  // ---- Interaction
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const pick = (e) => {
    const b = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hits = ray.intersectObjects(markers.map((m) => m.sprite));
    for (const h of hits) {
      const wp = h.object.getWorldPosition(new THREE.Vector3());
      if (wp.z > 0) return h.object.userData.index;
    }
    return -1;
  };

  canvas.addEventListener('pointerdown', (e) => {
    state.dragging = { x: e.clientX, y: e.clientY, lon: state.lon, lat: state.lat, lastX: e.clientX, moved: 0 };
    state.target = null;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    const d = state.dragging;
    if (d) {
      const k = 2.6 / container.clientWidth;
      const dx = e.clientX - d.x, dy = e.clientY - d.y;
      d.moved = Math.max(d.moved, Math.abs(dx) + Math.abs(dy));
      state.lon = d.lon + dx * k;
      state.lat = Math.max(-1.1, Math.min(1.1, d.lat + dy * k));
      state.vel = (e.clientX - d.lastX) * k;
      d.lastX = e.clientX;
    } else {
      state.hover = pick(e);
      canvas.style.cursor = state.hover >= 0 ? 'pointer' : '';
    }
  });
  const end = (e) => {
    const d = state.dragging;
    state.dragging = null;
    if (d && d.moved < 6) {
      const i = pick(e);
      if (i >= 0) select(i);
    }
  };
  canvas.addEventListener('pointerup', end);
  canvas.addEventListener('pointercancel', () => { state.dragging = null; });
  canvas.addEventListener('pointerleave', () => { state.hover = -1; });

  function select(i, silent = false) {
    state.selected = i;
    const h = HUBS[i];
    let lon = -h.lon * DEG;
    // Chemin le plus court
    const diff = ((lon - state.lon + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
    lon = state.lon + diff;
    state.target = { lon, lat: Math.max(-.5, Math.min(.85, h.lat * DEG)) };
    state.vel = 0;
    if (!silent) onSelect?.(i);
  }

  // Pause hors écran
  new IntersectionObserver(([e]) => { state.visible = e.isIntersecting; }).observe(container);

  // ---- Rendu
  const tmp = new THREE.Vector3();
  function frame(now) {
    requestAnimationFrame(frame);
    if (!state.visible) return;
    const t = (now - t0) / 1000;

    if (state.target) {
      state.lon += (state.target.lon - state.lon) * .07;
      state.lat += (state.target.lat - state.lat) * .07;
      if (Math.abs(state.target.lon - state.lon) < .0005 && Math.abs(state.target.lat - state.lat) < .0005) state.target = null;
    } else if (!state.dragging) {
      state.lon += state.vel;
      state.vel *= .94;
      if (!reduced && Math.abs(state.vel) < .0005) state.lon += mode === 'teaser' ? .0016 : .0007;
    }
    globe.rotation.set(state.lat, state.lon, 0);

    // Repères : apparition douce, le hub choisi ou survolé grossit
    markers.forEach((m, i) => {
      const on = i === state.selected || i === state.hover;
      const intro = reduced ? 1 : Math.min(1, Math.max(0, (t - .4 - i * .12) / .8));
      const target = m.size * (on ? 1.35 : 1) * (1 - Math.pow(1 - intro, 3));
      m.cur = m.cur == null ? target : m.cur + (target - m.cur) * .15;
      m.sprite.scale.setScalar(Math.max(.0001, m.cur));
    });

    renderer.render(scene, camera);

    // Étiquettes : position projetée, masquées derrière le globe
    const w = container.clientWidth, h = container.clientHeight;
    labels.forEach((el, i) => {
      markers[i].sprite.getWorldPosition(tmp);
      const front = tmp.z > .15;
      tmp.project(camera);
      const x = (tmp.x * .5 + .5) * w, y = (-tmp.y * .5 + .5) * h;
      // Côté de l'étiquette pour éviter les chevauchements entre hubs proches (Mali)
      const side = LABEL_SIDE[i] || 'ne';
      const lx = side.includes('w') ? x - el.offsetWidth - 20 : x + 20;
      const ly = side.includes('s') ? y + 6 : side === 'e' || side === 'w' ? y - 12 : y - 32;
      el.style.transform = `translate(${lx}px, ${ly}px)`;
      // Étiquette seulement pour le hub choisi ou survolé (plus de texte partout)
      const shown = front && (i === state.hover || (mode !== 'teaser' && i === state.selected));
      el.style.opacity = shown ? 1 : 0;
      el.style.pointerEvents = shown ? 'auto' : 'none';
      el.classList.toggle('is-on', i === state.selected || i === state.hover);
    });
  }
  requestAnimationFrame(frame);

  return { select, get selected() { return state.selected; } };
}
