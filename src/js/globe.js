// Globe 3D interactif des hubs Donilab (Three.js).
// Terres en points (masque 2° issu de Natural Earth), pays des hubs en points verts plus fins
// (le pays du hub choisi ressort en vert clair),
// arcs animés depuis Bamako, marqueurs pulsants, rotation à la souris et au doigt.
import * as THREE from 'three';
import MASK_RLE from './land-mask.txt?raw';
import { HUBS, PRESENCE } from './data.js';
import { HUB_COUNTRIES, DROP } from './hub-countries.js';

const DEG = Math.PI / 180;
// Vitesses volontairement lentes (rotation, comètes, pulsations, centrage sur un hub) : demande d’Idi, 7 déc.
// Position des étiquettes : Bamako, Ségou, Mopti, Sikasso, Bénin, Côte d’Ivoire, France
const LABEL_SIDE = ['w', 'e', 'ne', 'sw', 'se', 'w', 'ne'];
const R = 1;
const C = { sea: 0x183f72, land: 0xc9daee, hub: 0x94b521, hubOn: 0xc6e85a, arc: 0xc9daee, arcOn: 0x94b521, white: 0xffffff };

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

  // Terres en points
  const mask = decodeMask();
  const pos = [], col = [];
  const land = new THREE.Color(C.land), hub = new THREE.Color(C.hub);
  for (let r = 0; r < 90; r++) {
    const lat = 89 - r * 2;
    const skip = Math.max(1, Math.round(1 / Math.max(.15, Math.cos(lat * DEG))));
    for (let c = 0; c < 180; c++) {
      const v = mask[r * 180 + c];
      if (v === '0' || c % skip || DROP.has(r * 180 + c)) continue;
      const p = toVec(lat, -179 + c * 2, R * 1.002);
      pos.push(p.x, p.y, p.z);
      col.push(land.r, land.g, land.b);
    }
  }
  const dotsGeo = new THREE.BufferGeometry();
  dotsGeo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  dotsGeo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  const dots = new THREE.Points(dotsGeo, new THREE.PointsMaterial({ size: .034, map: dotTexture(), vertexColors: true, transparent: true, alphaTest: .5, sizeAttenuation: true }));
  globe.add(dots);

  // Pays des hubs : grille plus fine de points verts, un calque par pays
  const tex = dots.material.map;
  const countries = {};
  Object.entries(HUB_COUNTRIES).forEach(([code, pts]) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pts.flatMap(([la, lo]) => toVec(la, lo, R * 1.003).toArray()), 3));
    const mat = new THREE.PointsMaterial({ size: .028, map: tex, color: C.hub, transparent: true, alphaTest: .5, sizeAttenuation: true });
    globe.add(new THREE.Points(g, mat));
    countries[code] = mat;
  });
  const countryOf = (i) => HUBS[i]?.country;
  const hubCol = new THREE.Color(C.hub), hubOnCol = new THREE.Color(C.hubOn);

  // Zones d'intervention secondaires
  PRESENCE.forEach((p) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(.009, 12, 12), new THREE.MeshBasicMaterial({ color: C.white }));
    m.position.copy(toVec(p.lat, p.lon, R * 1.006));
    globe.add(m);
  });

  // Marqueurs des hubs
  const markers = HUBS.map((h, i) => {
    const g = new THREE.Group();
    const n = toVec(h.lat, h.lon).normalize();
    g.position.copy(n.clone().multiplyScalar(R * 1.004));
    g.lookAt(n.clone().multiplyScalar(2));
    const core = new THREE.Mesh(new THREE.CircleGeometry(.022, 32), new THREE.MeshBasicMaterial({ color: C.white }));
    const center = new THREE.Mesh(new THREE.CircleGeometry(.009, 24), new THREE.MeshBasicMaterial({ color: 0x0e2c52 }));
    center.position.z = .001;
    const ring = new THREE.Mesh(new THREE.RingGeometry(.026, .033, 48), new THREE.MeshBasicMaterial({ color: C.hub, transparent: true }));
    const hit = new THREE.Mesh(new THREE.CircleGeometry(.07, 16), new THREE.MeshBasicMaterial({ visible: false }));
    hit.userData.index = i;
    g.add(core, center, ring, hit);
    globe.add(g);
    return { group: g, core, ring, hit, phase: i * .37 };
  });

  // Arcs depuis Bamako
  const origin = toVec(HUBS[0].lat, HUBS[0].lon);
  const arcs = HUBS.slice(1).map((h, k) => {
    const end = toVec(h.lat, h.lon);
    const dist = origin.distanceTo(end);
    const mid = origin.clone().add(end).multiplyScalar(.5).normalize().multiplyScalar(R + .06 + dist * .35);
    const curve = new THREE.QuadraticBezierCurve3(origin.clone().multiplyScalar(1.004), mid, end.clone().multiplyScalar(1.004));
    const pts = curve.getPoints(80);
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    geo.setDrawRange(0, 0);
    const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: C.arc, transparent: true, opacity: .7 }));
    const comet = new THREE.Mesh(new THREE.SphereGeometry(.012, 12, 12), new THREE.MeshBasicMaterial({ color: C.white }));
    globe.add(line, comet);
    return { index: k + 1, curve, line, geo, comet, drawn: 0, delay: k * .18 };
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
    const hits = ray.intersectObjects(markers.map((m) => m.hit));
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
      state.lon += (state.target.lon - state.lon) * .035;
      state.lat += (state.target.lat - state.lat) * .035;
      if (Math.abs(state.target.lon - state.lon) < .0005 && Math.abs(state.target.lat - state.lat) < .0005) state.target = null;
    } else if (!state.dragging) {
      state.lon += state.vel;
      state.vel *= .96;
      if (!reduced && Math.abs(state.vel) < .0005) state.lon += mode === 'teaser' ? .0006 : .0003;
    }
    globe.rotation.set(state.lat, state.lon, 0);

    // Arcs qui se dessinent puis comètes qui voyagent
    arcs.forEach((a) => {
      const on = a.index === state.selected;
      const p = reduced ? 1 : Math.min(1, Math.max(0, (t - .8 - a.delay) / 2.8));
      a.geo.setDrawRange(0, Math.floor(p * 81));
      a.line.material.color.setHex(on ? C.arcOn : C.arc);
      a.line.material.opacity = on ? 1 : .55;
      const k = reduced ? 1 : ((t * .12 + a.delay) % 1);
      a.comet.visible = p >= 1 && !reduced;
      a.comet.position.copy(a.curve.getPoint(k));
    });

    // Pays du hub choisi (ou survolé) : points plus clairs et plus gros
    const active = countryOf(state.hover >= 0 ? state.hover : state.selected);
    Object.entries(countries).forEach(([code, mat]) => {
      const on = code === active;
      mat.color.lerp(on ? hubOnCol : hubCol, .12);
      mat.size += ((on ? .036 : .028) - mat.size) * .12;
    });

    // Marqueurs pulsants
    markers.forEach((m, i) => {
      const on = i === state.selected || i === state.hover;
      const pr = reduced ? 0 : ((t * .35 + m.phase) % 1);
      m.ring.scale.setScalar(1 + pr * (on ? 2.6 : 1.6));
      m.ring.material.opacity = 1 - pr;
      m.core.material.color.setHex(on ? C.hub : C.white);
      m.core.scale.setScalar(on ? 1.35 : 1);
    });

    renderer.render(scene, camera);

    // Étiquettes : position projetée, masquées derrière le globe
    const w = container.clientWidth, h = container.clientHeight;
    labels.forEach((el, i) => {
      markers[i].group.getWorldPosition(tmp);
      const front = tmp.z > .15;
      tmp.project(camera);
      const x = (tmp.x * .5 + .5) * w, y = (-tmp.y * .5 + .5) * h;
      // Côté de l'étiquette pour éviter les chevauchements entre hubs proches (Mali)
      const side = LABEL_SIDE[i] || 'ne';
      const lx = side.includes('w') ? x - el.offsetWidth - 12 : x + 12;
      const ly = side.includes('s') ? y + 6 : side === 'e' || side === 'w' ? y - 12 : y - 32;
      el.style.transform = `translate(${lx}px, ${ly}px)`;
      const keyLabel = mode !== 'teaser' || HUBS[i].isNew || i === 0 || HUBS[i].lat > 30;
      const shown = front && (keyLabel || i === state.selected || i === state.hover);
      el.style.opacity = shown ? 1 : 0;
      el.style.pointerEvents = shown ? 'auto' : 'none';
      el.classList.toggle('is-on', i === state.selected || i === state.hover);
    });
  }
  requestAnimationFrame(frame);

  return { select, get selected() { return state.selected; } };
}
