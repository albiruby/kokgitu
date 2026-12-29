// Gitu, dibangun dari kode. Satuan: 1 = 100 px pada turnaround model sheet, kaki di y = 0.
import * as THREE from 'three';
import { addSkin, coneD, ellipsoidD, polygonize, profile, ramp, smax, smin } from './sdf.js';

const C = {
  teal: '#20A6AB', dark: '#2D292E', skin: '#FEC79B', orange: '#FC6A01', cream: '#FDF6ED',
  white: '#FFFFFF', sock: '#B4B0B2', ear: '#F2A283', hair: '#231F24',
};
const V = (x, y, z = 0) => new THREE.Vector3(x, y, z);
// skala tengkorak
const A = 1.12, B = 1.25, D = 1.05;

const gradientMap = new THREE.DataTexture(new Uint8Array(
  [175, 175, 175, 255, 228, 228, 228, 255, 255, 255, 255, 255]), 3, 1);
gradientMap.minFilter = gradientMap.magFilter = THREE.NearestFilter;
gradientMap.needsUpdate = true;

const cache = new Map();
export function toon(color, line = 0.006) {
  const key = color + line;
  if (!cache.has(key)) {
    const m = new THREE.MeshToonMaterial({ color, gradientMap });
    m.userData.line = line * 6.5; // tebal outline dalam satuan dunia
    cache.set(key, m);
  }
  return cache.get(key);
}

// outline: salinan sisi belakang yang digembungkan sepanjang normal (inverted hull)
const hulls = new Map();
export function hull(width) {
  if (!hulls.has(width)) {
    hulls.set(width, new THREE.ShaderMaterial({
      side: THREE.BackSide,
      uniforms: { width: { value: width } },
      vertexShader: `uniform float width;
        attribute float thin; // 1 = tanpa garis; bentuk tanpa atribut ini memakai garis penuh
        #include <common>
        #include <skinning_pars_vertex>
        void main() {
          #include <beginnormal_vertex>
          #include <begin_vertex>
          #include <skinbase_vertex>
          #include <skinnormal_vertex>
          #include <skinning_vertex>
          vec4 mv = modelViewMatrix * vec4(transformed, 1.0);
          mv.xyz += normalize(normalMatrix * objectNormal) * width * (1.0 - thin);
          gl_Position = projectionMatrix * mv;
        }`,
      // warna linear dari (0.09, 0.07, 0.08), supaya sama di layar langsung maupun lewat EffectComposer
      fragmentShader: 'void main() { gl_FragColor = vec4(0.00857, 0.00592, 0.00722, 1.0);\n#include <colorspace_fragment>\n}',
    }));
  }
  return hulls.get(width);
}

export function mesh(geo, mat, parent, pos) {
  const m = new THREE.Mesh(geo, mat);
  if (pos) m.position.copy(pos);
  if (mat.userData.line > 0) m.add(new THREE.Mesh(geo, hull(mat.userData.line)));
  parent.add(m);
  return m;
}

export function ellipsoid(parent, mat, pos, rx, ry, rz, floor = -Infinity) {
  const g = new THREE.SphereGeometry(1, 40, 30);
  g.scale(rx, ry, rz);
  if (floor > -Infinity) {
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setY(i, Math.max(p.getY(i), floor));
    g.computeVertexNormals();
  }
  return mesh(g, mat, parent, pos);
}

function orient(obj, from, to) {
  obj.quaternion.setFromUnitVectors(V(0, 1, 0), to.clone().sub(from).normalize());
}

// kapsul meruncing dari p0 ke p1
export function limb(parent, mat, p0, p1, r0, r1) {
  const len = p0.distanceTo(p1), pts = [];
  for (let i = 0; i <= 8; i++) {
    const a = -Math.PI / 2 + (i / 8) * (Math.PI / 2);
    pts.push(new THREE.Vector2(Math.max(0.001, r0 * Math.cos(a)), r0 * Math.sin(a)));
  }
  for (let i = 0; i <= 8; i++) {
    const a = (i / 8) * (Math.PI / 2);
    pts.push(new THREE.Vector2(Math.max(0.001, r1 * Math.cos(a)), len + r1 * Math.sin(a)));
  }
  const m = mesh(new THREE.LatheGeometry(pts, 24), mat, parent, p0);
  orient(m, p0, p1);
  return m;
}

// tabung berujung rata (lengan baju, celana, kaus kaki)
export function tube(parent, mat, p0, p1, r0, r1) {
  const g = new THREE.CylinderGeometry(r1, r0, p0.distanceTo(p1), 28);
  const m = mesh(g, mat, parent, p0.clone().lerp(p1, 0.5));
  orient(m, p0, p1);
  return m;
}

function lathe(parent, mat, profile, depth) {
  const g = new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(r, y)), 40);
  g.scale(1, 1, depth);
  return mesh(g, mat, parent);
}

// ---------- rambut: satu gumpalan menyatu ----------
// [pangkal, kontrol, ujung, tebal] relatif terhadap pusat kepala
// Max: ikal pendek. Jumput melengkung disebar di atas, samping, dan belakang; depan wajah dibiarkan bersih.
const CURLS = (() => {
  const out = [], N = 58;
  for (let i = 0; i < N; i++) {
    const y = 1 - (i + 0.5) / N * 1.4, ring = Math.sqrt(1 - y * y), a = i * 2.39996;
    const n = V(Math.sin(a) * ring, y, Math.cos(a) * ring);
    if (n.z > 0.3 && n.y < 0.6) continue; // wajah
    const at = V(n.x * 1.2, n.y * 1.27 + 0.1, n.z * 1.13 - 0.08);
    const t = new THREE.Vector3().crossVectors(n, V(0, 1, 0.01)).normalize().applyAxisAngle(n, i * 1.3);
    const p = (out_, along) => at.clone().addScaledVector(n, out_).addScaledVector(t, along).toArray();
    out.push([p(-0.1, -0.08), p(0.34, 0.1), p(0.08, 0.36), 0.25]);
  }
  return out;
})();
// helai panjang di poni Nova
const STREAK = [[0.12, 1.2, 0.55], [0.85, 1.05, 1.25], [1.14, -0.12, 0.8], 0.22];

const lockParts = (locks) => locks.map(([a, c, b, r]) => {
  const curve = new THREE.QuadraticBezierCurve3(V(...a), V(...c), V(...b));
  const N = 14, pts = [], rad = [];
  for (let i = 0; i <= N; i++) {
    pts.push(curve.getPoint(i / N).toArray());
    rad.push(r * Math.pow(1 - i / N, 0.75) + 0.012);
  }
  const box = new THREE.Box3().setFromPoints(pts.map((p) => V(...p)));
  const ball = box.getBoundingSphere(new THREE.Sphere());
  return { pts, rad, c: ball.center, r: ball.radius + r };
});

const faceHole = (x, y, z) => ellipsoidD(x, y + 0.56, z - 1.05, 1.04, 1.3, 1.12);
const earHole = (x, y, z) => ellipsoidD(Math.abs(x) - 1.18, y + 0.62, z - 0.04, 0.42, 0.46, 0.32);
const shellD = (x, y, z) => ellipsoidD(x, y - 0.1, z + 0.08, 1.24, 1.3, 1.17);
// tempurung rambut, dilubangi untuk wajah, telinga, dan leher, lalu ditambah helai
function hairShape(locks, { low = -0.72, volume, ears = true } = {}) {
  const parts = lockParts(locks);
  return (x, y, z) => {
    let d = shellD(x, y, z);
    if (volume) d = smin(d, volume(x, y, z), 0.2);
    d = smax(d, -faceHole(x, y, z), 0.06);
    if (ears) d = smax(d, -earHole(x, y, z), 0.06);
    d = smax(d, low - y - 0.25 * z, 0.1);
    for (const l of parts) {
      const near = Math.hypot(x - l.c.x, y - l.c.y, z - l.c.z) - l.r;
      if (near > Math.max(d, 0) + 0.1) continue;
      let e = Infinity;
      for (let i = 0; i < l.pts.length - 1; i++) e = Math.min(e, coneD(x, y, z, l.pts[i], l.pts[i + 1], l.rad[i], l.rad[i + 1]));
      d = smin(d, e, 0.09);
    }
    return d;
  };
}
// poni rapi dan cambang untuk karakter lain
const BANGS = [
  [[-0.75, 0.8, 0.5], [-0.98, 0.7, 0.85], [-0.92, 0.28, 0.72], 0.26],
  [[-0.4, 0.95, 0.65], [-0.55, 0.85, 1.15], [-0.55, 0.45, 1.02], 0.28],
  [[0, 1.0, 0.7], [-0.02, 0.9, 1.25], [-0.1, 0.5, 1.13], 0.28],
  [[0.4, 0.95, 0.65], [0.5, 0.85, 1.15], [0.38, 0.47, 1.08], 0.28],
  [[0.75, 0.8, 0.5], [0.98, 0.7, 0.85], [0.84, 0.32, 0.82], 0.26],
];
const SIDES = (y) => [-1, 1].map((s) => [[s * 1.0, 0.3, 0.3], [s * 1.28, -0.2, 0.45], [s * 1.08, y, 0.5], 0.2]);
const bun = (cx, cy, cz, r) => (x, y, z) => ellipsoidD(x - cx, y - cy, z - cz, r, r * 0.92, r);
// ekor kuda: menggembung di tengah, menipis ke ujung, ditambah tiga ujung helai
const ponytail = (() => {
  const curve = new THREE.CubicBezierCurve3(V(0, 0.75, -1.12), V(0, 1.55, -2.2), V(0.6, -0.05, -2.45), V(1.35, -1.4, -1.35));
  const N = 18, pts = [], rad = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    pts.push(curve.getPoint(t).toArray());
    rad.push(t < 0.45 ? 0.24 + 0.27 * Math.sin(t / 0.45 * Math.PI / 2) : 0.12 + 0.39 * Math.cos((t - 0.45) / 0.55 * Math.PI / 2));
  }
  const tips = [[[1.0, -0.8, -1.65], [1.75, -1.75, -1.15], 0.24], [[1.0, -0.8, -1.65], [1.0, -1.95, -1.4], 0.2]];
  return (x, y, z) => {
    let d = Infinity;
    for (let i = 0; i < N; i++) d = Math.min(d, coneD(x, y, z, pts[i], pts[i + 1], rad[i], rad[i + 1]));
    for (const [a, b, r] of tips) d = smin(d, coneD(x, y, z, a, b, r, 0.02), 0.06);
    return d;
  };
})();
const HAIR = {
  // Max: jambul tinggi menyapu ke atas, sisi dipangkas pendek
  jambul: { f: hairShape([
    [[-0.55, 0.85, 0.75], [-0.75, 1.9, 1.15], [0.35, 2.05, 0.3], 0.42], [[0.0, 0.95, 0.8], [-0.1, 2.15, 1.25], [0.8, 1.95, 0.2], 0.44],
    [[0.5, 0.85, 0.7], [0.65, 1.8, 1.1], [1.25, 1.5, 0.1], 0.38], [[-0.3, 1.05, 0.0], [-0.2, 1.85, -0.2], [0.55, 1.65, -0.8], 0.4],
    [[-0.85, 0.75, 0.45], [-1.15, 1.35, 0.5], [-0.75, 1.65, -0.35], 0.3]], { low: -0.42 }), h: 0.036 },
  // Nova: ponytail diikat di tengah belakang, ekornya berisi lalu menyapu ke samping leher
  ekor: { f: ((dasar, ekor) => (x, y, z) => smin(dasar(x, y, z), ekor(x, y, z), 0.07))(hairShape([...BANGS, ...SIDES(-0.6)], { low: -1.05 }), ponytail), h: 0.036, ikat: [0, 0.82, -1.22] },
  // Mas: jabrik, jumput pendek tegak di atas
  jabrik: { f: hairShape(Array.from({ length: 22 }, (_, i) => {
    const y = 1 - (i + 0.5) / 22 * 0.75, ring = Math.sqrt(1 - y * y), a = i * 2.39996, n = [Math.sin(a) * ring, y, Math.cos(a) * ring];
    const at = (k, up) => [n[0] * 1.2 * k, n[1] * 1.27 * k + 0.1 + up, n[2] * 1.13 * k - 0.08];
    return [at(0.9, 0), at(1.16, 0.08), at(1.24, 0.34), 0.27];
  }), { low: -0.45 }), h: 0.036 },
  // Ibu: keriting mengembang
  keriting: { f: hairShape(CURLS, { low: -1.0, ears: false, volume: bun(0, -0.25, -0.45, 1.22) }), h: 0.036 },
  // Kakak: lurus panjang sampai bahu
  panjang: { f: hairShape([...BANGS, [[-1.0, 0.3, 0.35], [-1.5, -0.8, 0.45], [-1.18, -2.0, 0.3], 0.34], [[1.0, 0.3, 0.35], [1.5, -0.8, 0.45], [1.18, -2.0, 0.3], 0.34]],
    { low: -2.0, ears: false, volume: (x, y, z) => ellipsoidD(x, y + 0.85, z + 0.55, 1.3, 1.35, 0.72) }), h: 0.044 },
  // Penguji: pendek belah samping
  pixie: { f: hairShape([
    [[-0.55, 1.05, 0.55], [0.3, 1.45, 1.25], [1.15, 0.35, 0.85], 0.34], [[-0.6, 1.0, 0.45], [-1.15, 0.9, 0.85], [-1.1, 0.15, 0.7], 0.27],
    [[0.2, 1.1, 0.1], [1.2, 1.25, 0.2], [1.38, 0.1, 0.0], 0.34], [[-0.3, 1.1, -0.2], [-1.25, 1.1, -0.3], [-1.35, 0.0, -0.3], 0.32]], { low: -0.55 }), h: 0.038 },
  cepak: { f: hairShape([], { low: -0.45 }), h: 0.042 },
};
// topi: mahkota dan lidahnya dua bentuk terpisah, supaya garis di sambungannya bersih
const crownD = (x, y, z) => smax(ellipsoidD(x, y - 0.12, z + 0.05, 1.32, 1.38, 1.26), 0.42 - 0.12 * z - y, 0.05);
// dibuat dari bola yang dipipihkan dan dilengkungkan, karena tepi setipis ini jadi bergerigi lewat polygonize
const visorShape = () => {
  const g = new THREE.SphereGeometry(1, 72, 28), p = g.attributes.position, n = g.attributes.normal, R = [1.04, 0.085, 0.95];
  for (let i = 0; i < p.count; i++) {
    const [ux, uy, uz] = [p.getX(i), p.getY(i), p.getZ(i)], x = ux * R[0], z = uz * R[2];
    p.setXYZ(i, x, uy * R[1] - 0.12 * z - 0.12 * x * x, z);
    // normal permukaan sesudah dilengkungkan
    const ny = uy / R[1], v = V(ux / R[0] + ny * 0.24 * x, ny, uz / R[2] + ny * 0.12).normalize();
    n.setXYZ(i, v.x, v.y, v.z);
  }
  return g;
};

function hair(head, look) {
  const style = HAIR[look.hairStyle];
  mesh(shape('rambut-' + look.hairStyle, () => thinOutline(polygonize(style.f, [-1.95, -2.55, -2.75], [1.95, 2.75, 1.6], style.h),
    (x, y, z) => ramp(0.09, 0.03, Math.min(Math.abs(faceHole(x, y, z)), Math.abs(earHole(x, y, z)))))), toon(look.hair, 0.006), head);
  if (style.ikat) { // karet ponytail, menghadap arah jatuhnya rambut
    const ring = mesh(new THREE.TorusGeometry(0.27, 0.11, 12, 32), toon('#E8533F', 0.004), head, V(...style.ikat));
    ring.quaternion.setFromUnitVectors(V(0, 0, 1), V(0, 0.73, -0.68).normalize());
  }
  if (look.cap) {
    mesh(shape('topi', () => polygonize(crownD, [-1.5, 0.1, -1.5], [1.5, 1.7, 1.4], 0.04)), toon(look.cap), head);
    mesh(shape('lidah-topi', visorShape), toon(look.cap), head, V(0, 0.45, 0.95));
    ellipsoid(head, toon(look.cap, 0.004), V(0, 1.5, -0.05), 0.13, 0.07, 0.13);
  }
}

// kacamata pelindung Max, didorong ke dahi: dua lensa dan tali yang melingkari kepala
function goggles(head, color) {
  const frame = toon(color, 0.004), lens = toon('#8FE3E0', 0);
  for (const s of [-1, 1]) {
    const g = new THREE.Group(); g.position.set(s * 0.36, 0.98, 1.22); g.rotation.set(-0.45, s * 0.25, 0); head.add(g);
    mesh(new THREE.TorusGeometry(0.25, 0.075, 14, 40), frame, g);
    ellipsoid(g, lens, V(0, 0, 0), 0.23, 0.23, 0.06);
  }
  limb(head, frame, V(-0.13, 0.98, 1.29), V(0.13, 0.98, 1.29), 0.05, 0.05);
  const pts = [[0.6, 0.98, 1.12], [1.18, 0.82, 0.62], [1.34, 0.66, -0.3], [0.98, 0.6, -1.14], [0, 0.56, -1.44], [-0.98, 0.6, -1.14], [-1.34, 0.66, -0.3], [-1.18, 0.82, 0.62], [-0.6, 0.98, 1.12]].map((p) => V(...p));
  mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 80, 0.075, 10), frame, head);
}

const path = (parent, mat, pts, r, closed = false) => mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => V(...p)), closed), 80, r, 10, closed), mat, parent);
function kumis(head, color) {
  const mat = toon(color, 0.003);
  for (const s of [-1, 1]) limb(head, mat, V(s * 0.03, -0.6, 1.0), V(s * 0.42, -0.72, 0.9), 0.1, 0.035);
}
function anting(head, color) {
  for (const s of [-1, 1]) mesh(new THREE.TorusGeometry(0.15, 0.04, 8, 24), toon(color, 0.0025), head, V(s * 1.27, -0.83, 0.16)).rotation.y = s * 0.5;
}
// peci: tabung pendek beratap datar
function peci(head, color) {
  const pts = [[0.001, 0], [1.17, 0], [1.15, 0.12], [1.05, 0.72], [0.98, 0.8], [0.001, 0.8]].map(([x, y]) => new THREE.Vector2(x, y));
  const m = mesh(new THREE.LatheGeometry(pts, 48), toon(color), head, V(0, 0.82, -0.08));
  m.scale.z = 0.94; m.rotation.x = -0.08;
}
// pita di sisi kepala
function pita(head, color) {
  const g = new THREE.Group(); g.position.set(-1.02, 1.02, 0.62); g.rotation.set(-0.35, -0.6, 0.5); head.add(g);
  const mat = toon(color, 0.004);
  for (const s of [-1, 1]) limb(g, mat, V(0, 0, 0), V(s * 0.44, 0.04, 0), 0.07, 0.24);
  ellipsoid(g, mat, V(0, 0, 0.05), 0.13, 0.14, 0.12);
}
// handuk kecil di leher
function handuk(body, color) {
  const mat = toon(color, 0.004);
  neckRing(body, mat, 4.5, 0.42, 0.1, 0.5);
  for (const s of [-1, 1]) path(body, mat, [[s * 0.3, 4.48, 0.26], [s * 0.34, 4.1, 0.52], [s * 0.36, 3.66, 0.56]], 0.11);
}
// tas selempang Max: tali menyilang badan, kantong di pinggang
function selempang(body, color) {
  path(body, toon(color, 0.003), [[0.55, 4.36, 0.28], [0.22, 3.92, 0.55], [-0.25, 3.45, 0.57], [-0.74, 2.98, 0.4], [-0.82, 2.9, 0], [-0.7, 3.0, -0.45], [-0.1, 3.6, -0.57], [0.5, 4.3, -0.34], [0.62, 4.46, 0]], 0.05, true);
  ellipsoid(body, toon(color, 0.005), V(-0.74, 2.82, 0.42), 0.34, 0.3, 0.2);
  ellipsoid(body, toon('#E8533F', 0.003), V(-0.74, 2.94, 0.58), 0.22, 0.07, 0.05);
}
// tali kartu nama Penguji
function lanyard(body, color) {
  path(body, toon(color, 0.0025), [[-0.3, 4.5, 0.22], [-0.2, 4.1, 0.46], [0, 3.62, 0.55], [0.2, 4.1, 0.46], [0.3, 4.5, 0.22]], 0.032);
  ellipsoid(body, toon('#FFF6E8', 0.004), V(0, 3.36, 0.55), 0.19, 0.25, 0.04);
  ellipsoid(body, toon('#4DA3D9', 0.002), V(0, 3.42, 0.59), 0.09, 0.09, 0.02);
}

// pita melingkari leher dengan celah di depan
function neckRing(body, mat, y, radius, thick, gap) {
  const g = new THREE.Group(); g.position.set(0, y, -0.02); g.rotation.x = Math.PI / 2; g.scale.set(1, 0.88, 1); body.add(g);
  const ring = mesh(new THREE.TorusGeometry(radius, thick, 12, 48, Math.PI * (2 - gap)), mat, g);
  ring.rotation.z = Math.PI / 2 + Math.PI * gap / 2;
}
// headphone Nova, menggantung di leher
function headphone(body, color) {
  neckRing(body, toon(color, 0.004), 4.53, 0.47, 0.065, 0.6);
  for (const s of [-1, 1]) {
    const g = new THREE.Group(); g.position.set(s * 0.4, 4.34, 0.36); g.rotation.set(-0.15, s * 0.35, s * -0.25); body.add(g);
    ellipsoid(g, toon(color, 0.004), V(0, 0, 0), 0.16, 0.21, 0.12);
    ellipsoid(g, toon(C.dark, 0.002), V(0, 0, 0.09), 0.09, 0.13, 0.06);
  }
}


// ---------- wajah (tekstur datar yang diganti per ekspresi) ----------
export const EXPRESSIONS = {
  happy: { mouth: 'open' },
  curious: { mouth: 'small', look: [0.06, 0.05], brow: [[0.02, 0], [0.13, 0.04]] },
  confused: { mouth: 'flat', lid: 0.42, look: [-0.03, 0], brow: [[-0.1, -0.12], [0.08, 0.08]] },
  surprised: { mouth: 'o', pupil: 0.72, brow: [[0.16, 0], [0.16, 0]] },
  laughing: { mouth: 'laugh', closed: true, brow: [[0.1, 0.02], [0.1, 0.02]] },
  panic: { mouth: 'panic', pupil: 0.45, brow: [[0.1, 0.14], [0.1, 0.14]] },
  eureka: { mouth: 'open', look: [0.07, 0.07], brow: [[0.13, 0.04], [0.13, 0.04]] },
  blink: { mouth: 'open', closed: true },
  nguap: { mouth: 'nguap', closed: true, brow: [[0.14, 0.05], [0.14, 0.05]] },
  sruput: { mouth: 'sruput', lid: 0.3, brow: [[0.1, 0.02], [0.1, 0.02]] },
};

const FX = 1.02, FY0 = -1.2, FY1 = 0.75;

// jarak garis senyum dari tengah, mengikuti lebar tiap bentuk mulut
const SENYUM = { laugh: 0.53, panic: 0.46, open: 0.42, nguap: 0.4, half: 0.36, smile: 0.35 };

function faceTexture(name, mouth, { lash, kerut }) {
  const e = mouth ? { ...EXPRESSIONS[name], mouth } : EXPRESSIONS[name];
  const cv = document.createElement('canvas');
  cv.width = 1024; cv.height = 980;
  const k = cv.width / (FX * 2);
  const g = cv.getContext('2d');
  // gambar dalam satuan kepala, sumbu y ke atas
  g.translate(cv.width / 2, FY1 * k);
  g.scale(k, -k);
  g.lineCap = g.lineJoin = 'round';
  const ink = '#1A1519';
  const oval = (x, y, rx, ry, fill, stroke) => {
    g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) { g.fillStyle = fill; g.fill(); }
    if (stroke) { g.strokeStyle = ink; g.lineWidth = stroke; g.stroke(); }
  };
  for (const s of [-1, 1]) oval(s * 0.78, -0.55, 0.17, 0.1, 'rgba(240,110,90,0.30)');

  [-1, 1].forEach((s, i) => {
    const x = s * 0.47, y = -0.15;
    if (e.closed) {
      g.beginPath(); g.moveTo(x - 0.23, y - 0.06);
      g.quadraticCurveTo(x, y + 0.24, x + 0.23, y - 0.06);
      g.strokeStyle = ink; g.lineWidth = 0.085; g.stroke();
    } else {
      const edge = y + 0.34 - (e.lid || 0) * 0.68; // batas kelopak mata
      g.save();
      if (e.lid) { g.beginPath(); g.rect(x - 0.4, y - 0.5, 0.8, edge - (y - 0.5)); g.clip(); }
      oval(x, y, 0.27, 0.34, '#FFFFFF', 0.045);
      const [lx, ly] = e.look || [0, 0], p = e.pupil || 1;
      const px = x - s * 0.035 + lx, py = y - 0.02 + ly;
      oval(px, py, 0.165 * p, 0.215 * p, ink);
      oval(px + 0.055 * p, py + 0.085 * p, 0.06 * p, 0.065 * p, '#FFFFFF');
      g.restore();
      if (e.lid) {
        g.beginPath(); g.moveTo(x - 0.27, edge); g.lineTo(x + 0.27, edge);
        g.strokeStyle = ink; g.lineWidth = 0.055; g.stroke();
      }
    }
    if (lash) { // bulu mata di sudut luar
      g.strokeStyle = ink; g.lineWidth = 0.05;
      const top = e.closed ? y - 0.04 : Math.min(y + 0.2, y + 0.3 - (e.lid || 0) * 0.68);
      for (const [dx, dy] of [[0.13, 0.09], [0.15, -0.01]]) {
        g.beginPath(); g.moveTo(x + s * 0.21, top); g.lineTo(x + s * (0.21 + dx), top + dy); g.stroke();
      }
    }
    // alis: [naik, kemiringan ujung dalam]
    const [up, tilt] = (e.brow || [[0, 0], [0, 0]])[i];
    const by = 0.3 + up;
    g.beginPath();
    g.moveTo(x - s * 0.19, by + tilt);
    g.quadraticCurveTo(x, by + 0.09 + tilt * 0.3, x + s * 0.2, by - 0.02);
    g.strokeStyle = ink; g.lineWidth = 0.11; g.stroke();
  });

  const open = (path) => {
    g.beginPath(); path(); g.closePath(); g.fillStyle = '#8E2420'; g.fill();
    g.save(); g.clip();
    oval(0, -1.08, 0.24, 0.17, '#EE6A5E');
    g.fillStyle = '#FFFFFF'; g.fillRect(-0.5, -0.75, 1, 0.3);
    g.restore();
    g.beginPath(); path(); g.closePath(); g.strokeStyle = ink; g.lineWidth = 0.045; g.stroke();
  };
  if (e.mouth === 'open') open(() => {
    g.moveTo(-0.33, -0.7); g.quadraticCurveTo(0, -0.77, 0.33, -0.7);
    g.bezierCurveTo(0.27, -1.14, -0.27, -1.14, -0.33, -0.7);
  });
  if (e.mouth === 'laugh') open(() => {
    g.moveTo(-0.45, -0.68); g.quadraticCurveTo(0, -0.78, 0.45, -0.68);
    g.bezierCurveTo(0.38, -1.28, -0.38, -1.28, -0.45, -0.68);
  });
  if (e.mouth === 'panic') open(() => {
    g.moveTo(-0.38, -0.98); g.bezierCurveTo(-0.3, -0.62, 0.3, -0.62, 0.38, -0.98);
    g.quadraticCurveTo(0.19, -1.12, 0, -1.03); g.quadraticCurveTo(-0.19, -0.94, -0.38, -0.98);
  });
  if (e.mouth === 'half') open(() => { // mulut setengah terbuka saat bicara
    g.moveTo(-0.24, -0.76); g.quadraticCurveTo(0, -0.8, 0.24, -0.76);
    g.bezierCurveTo(0.2, -0.99, -0.2, -0.99, -0.24, -0.76);
  });
  if (e.mouth === 'smile') {
    g.beginPath(); g.moveTo(-0.24, -0.78); g.quadraticCurveTo(0, -0.93, 0.24, -0.78);
    g.strokeStyle = ink; g.lineWidth = 0.065; g.stroke();
  }
  if (e.mouth === 'nguap') { // mulut terbuka lebar ke bawah, lidah rebah di dasar
    const path = () => { g.beginPath(); g.ellipse(0, -0.86, 0.29, 0.31, 0, 0, Math.PI * 2); };
    path(); g.fillStyle = '#7A1D1B'; g.fill(); g.save(); g.clip(); oval(0, -1.13, 0.23, 0.15, '#EE6A5E'); oval(0, -0.52, 0.2, 0.085, '#FFFFFF'); g.restore(); path(); g.strokeStyle = ink; g.lineWidth = 0.045; g.stroke();
  }
  if (e.mouth === 'uap') oval(0, -0.86, 0.2, 0.2, '#7A1D1B', 0.045);
  if (e.mouth === 'sruput') oval(0, -0.85, 0.085, 0.075, '#8E2420', 0.05);
  if (e.mouth === 'o') oval(0, -0.87, 0.17, 0.21, '#8E2420', 0.045);
  if (e.mouth === 'small') oval(0.06, -0.82, 0.09, 0.11, '#8E2420', 0.045);
  if (e.mouth === 'flat') {
    g.beginPath(); g.moveTo(-0.2, -0.88); g.quadraticCurveTo(0, -0.79, 0.22, -0.8);
    g.strokeStyle = ink; g.lineWidth = 0.065; g.stroke();
  }
  if (kerut) for (const s of [-1, 1]) { // garis senyum untuk pemeran yang lebih tua
    const x = SENYUM[e.mouth] || 0.34;
    g.beginPath(); g.moveTo(s * (x - 0.03), -0.58); g.quadraticCurveTo(s * (x + 0.08), -0.66, s * (x + 0.08), -0.8);
    g.strokeStyle = kerut; g.lineWidth = 0.04; g.stroke();
  }
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function face(head, name, look) {
  const N = 72;
  const g = new THREE.PlaneGeometry(1, 1, N, N);
  const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    let x = (uv.getX(i) * 2 - 1) * FX;
    let y = FY0 + uv.getY(i) * (FY1 - FY0);
    const s = (x / A) ** 2 + (y / B) ** 2;
    if (s > 0.97) { const f = Math.sqrt(0.97 / s); x *= f; y *= f; }
    const z = D * Math.sqrt(Math.max(0, 1 - (x / A) ** 2 - (y / B) ** 2));
    p.setXYZ(i, x * 1.006, y * 1.006, z * 1.006 + 0.004);
    uv.setXY(i, (x + FX) / (FX * 2), (y - FY0) / (FY1 - FY0));
  }
  const textures = {};
  const texture = (n, mouth) => (textures[`${n}/${mouth || ''}`] ||= faceTexture(n, mouth, look));
  const m = new THREE.MeshBasicMaterial({ map: texture(name), transparent: true, depthWrite: false });
  mesh(g, m, head);
  return (n, mouth) => { m.map = texture(n, mouth); };
}

// kacamata bulat: bingkai mengikuti lengkung wajah, gagang masuk ke balik rambut
function kacamata(head, color) {
  const mat = toon(color, 0.0015), R = 0.385, cx = 0.475, cy = -0.15, cz = 0.99, turn = 0.42;
  const rim = (s, a) => V(s * (cx + R * Math.cos(a) * Math.cos(turn)), cy + R * Math.sin(a), cz - R * Math.cos(a) * Math.sin(turn));
  for (const s of [-1, 1]) {
    const o = mesh(new THREE.TorusGeometry(R, 0.036, 12, 56), mat, head, V(s * cx, cy, cz));
    o.rotation.y = s * turn;
    limb(head, mat, rim(s, 0.25), V(s * 1.2, 0, 0.35), 0.036, 0.036);
  }
  const curve = new THREE.QuadraticBezierCurve3(rim(-1, Math.PI - 0.2), V(0, cy + 0.14, cz + 0.2), rim(1, Math.PI - 0.2));
  mesh(new THREE.TubeGeometry(curve, 16, 0.036, 10), mat, head);
}

// ---------- badan ----------
const SHOULDER = (s) => V(s * 0.62, 4.12);
const ELBOW = (s) => V(s * 0.945, 3.105);
const HAND = (s) => V(s * 1.05, 2.38, 0.02);
const TWIST = (s) => V(s * 0.985, 2.85, 0.005), WRIST = (s) => V(s * 1.03, 2.56, 0.01);
const HIP = (s) => V(s * 0.38, 2.5);
const KNEE = (s) => V(s * 0.49, 1.35);
const ANKLE = (s) => V(s * 0.585, 0.38, -0.02);

// Mesh dibentuk dengan lengan dan kaki sedikit terbuka supaya ketiak dan selangkangan tidak lengket.
const ARM_OPEN = 0.75, LEG_OPEN = 0.16;
const BONES = { body: 0, neck: 1, shoulderL: 2, shoulderR: 3, elbowL: 4, elbowR: 5, hipL: 6, hipR: 7, kneeL: 8, kneeR: 9, ankleL: 10, ankleR: 11, twistL: 12, twistR: 13, wristL: 14, wristR: 15 };

// ubah titik dari pose terbuka ke pose diam (untuk sisi x positif)
function closed(x, y, pivot, angle) {
  const c = Math.cos(angle), s = Math.sin(angle), dx = x - pivot.x, dy = y - pivot.y;
  return [pivot.x + dx * c + dy * s, pivot.y - dx * s + dy * c];
}
const armSpace = (x, y) => closed(x, y, SHOULDER(1), ARM_OPEN);
const legSpace = (x, y) => closed(x, y, HIP(1), LEG_OPEN);

const TORSO = [[2.7, 0.78], [2.98, 0.745], [3.45, 0.685], [3.9, 0.69], [4.2, 0.62], [4.42, 0.44], [4.56, 0.24]];
function torsoD(x, y, z) {
  const d = (Math.hypot(x, z / 0.7) - profile(TORSO, y)) * 0.75;
  return smax(smax(d, 2.74 - y, 0.05), y - 4.5, 0.05);
}
const hemD = (x, y) => (x - 0.95) * 0.474 + (y - 3.47) * -0.88;
function sleeveD(x, y, z) { // x positif, pose diam
  const along = hemD(x, y);
  return smax(coneD(x, y, z, [0.6, 4.1, 0], [0.98, 3.4, 0], 0.27, 0.285), along, 0.04);
}
function shirtD(x, y, z) {
  const [ax, ay] = armSpace(Math.abs(x), y);
  return smin(torsoD(x, y, z), sleeveD(ax, ay, z), 0.16);
}

// jaket terbuka: badan sedikit lebih besar dari kaus, lengan tiga perempat, belahan depan menampakkan kaus
function jacketSleeveD(x, y, z) { // x positif, pose diam
  const arm = smin(coneD(x, y, z, [0.6, 4.1, 0], [0.945, 3.105, 0], 0.29, 0.235), coneD(x, y, z, [0.945, 3.105, 0], [1.0, 2.75, 0.006], 0.235, 0.215), 0.04);
  return smax(arm, 2.84 - y, 0.025);
}
function jacketD(x, y, z) {
  const [ax, ay] = armSpace(Math.abs(x), y);
  const d = smin(smax(torsoD(x, y, z) - 0.035, 2.66 - y, 0.03), jacketSleeveD(ax, ay, z), 0.14);
  return smax(d, -Math.max(Math.abs(x) - (0.13 + (y - 2.7) * 0.09), -z), 0.015);
}

function shortsD(x, y, z) {
  const waist = smax(smax((Math.hypot(x, z / 0.68) - 0.71) * 0.75, y - 2.85, 0.05), 2.2 - y, 0.1);
  const [lx, ly] = legSpace(Math.abs(x), y);
  const leg = smax(coneD(lx, ly, z, [0.37, 2.5, 0], [0.47, 1.4, 0], 0.37, 0.365), 1.6 - ly, 0.05);
  return smin(waist, leg, 0.14);
}

// jari: telunjuk di depan sampai kelingking di belakang
export const SANGGA = 0.75; // miringnya jari terhadap sisi tegak benda pada pegangan `sangga`
const FINGER_Z = [0.155, 0.052, -0.05, -0.148], FINGER_R = [0.064, 0.068, 0.065, 0.057];
const THUMB = [[1.0, 2.45, 0.12], [0.93, 2.31, 0.21], [0.915, 2.18, 0.215]];
/**
 * Pustaka bentuk tangan, ditulis untuk sisi x positif dalam pose diam (telapak menghadap -x, jari ke -y, jempol di +z).
 * kepal, tunjuk: bentuk dasar. buka: telapak rata untuk menopang.
 * genggam:tebal:lebar  jari melingkari benda dari belakang ke depan, jempol menutup dari sisi lain; sumbu benda searah z.
 * sangga:tebal:lebar  benda pipih (HP, papan jepit, batang cokelat) bersandar di telapak: jari di belakang dengan panjang tetap, jempol di depan.
 *   Titik pegangnya tepi benda di pangkal jempol; ujung jari melipat di tepi seberang hanya kalau memang sampai.
 * jepit:tebal  benda tipis dijepit: jari lurus di belakang, jempol di depan; benda menjulur melewati ujung jari.
 * cekung: telapak menangkup benda bulat. socket = titik pegang, tempat benda menempel ke tulang pergelangan.
 */
function handShape(kind) {
  const [name, d = 0.2, w = d] = kind.split(':').map((v, i) => (i ? +v : v)), all = (f) => FINGER_Z.map((z, i) => f(i).map(([x, y]) => [x, y, z]));
  if (name === 'genggam') {
    const x = 0.9 - d / 2, y = 2.4 - w / 2, end = y - w / 2, front = x - d / 2;
    return {
      fingers: all((i) => { const q = i === 3 ? 0.03 : 0; return [[1.06, 2.3], [0.985, end + 0.03 + q], [x + d * 0.2, end - 0.068 + q], [front - 0.055, end + 0.0 + q], [front - 0.066, end + 0.13 + q * 0.5]]; }),
      thumb: [[1.0, 2.47, 0.1], [x + d * 0.1, y + w / 2 + 0.075, 0.13], [front - 0.062, y + w / 2 - 0.02, 0.12], [front - 0.07, y + w / 2 - 0.13, 0.1]], socket: [x, y, 0], gap: 0.012,
    };
  }
  if (name === 'sangga') {
    const c = Math.cos(SANGGA), s = Math.sin(SANGGA), back = 0.9, front = back - d, web = [2.32, 0.2];
    return {
      fingers: all((i) => {
        const z = FINGER_Z[i], r = FINGER_R[i], tepi = web[0] - (w + (z - web[1]) * c) / s, ujung = 1.8 + [0.02, 0, 0.02, 0.08][i], x = back + r;
        if (tepi - r < ujung) return [[1.06, 2.3], [x + 0.035, 2.12], [x, 1.98], [x, ujung]];
        return [[1.06, 2.3], [x + 0.02, Math.max(2.12, tepi)], [x, tepi - r * 0.6], [back - d / 2, tepi - r - 0.012], [front - r * 0.75, tepi - 0.012]];
      }),
      thumb: [[1.0, 2.47, 0.1], [0.985, 2.39, 0.235], [back - d / 2, 2.315, 0.292], [front - 0.055, 2.2, 0.262], [front - 0.058, 2.06, 0.235]], socket: [back - d / 2, web[0], web[1]], gap: 0.012,
    };
  }
  if (name === 'jepit') return {
    fingers: all((i) => [[1.06, 2.3], [1.03, 2.12], [0.985, 1.95 + 0.02 * (i === 3)], [0.968, 1.82 + [0.01, 0, 0.015, 0.06][i]]]),
    thumb: [[1.0, 2.47, 0.12], [0.86 - d, 2.32, 0.18], [0.838 - d, 2.14, 0.1], [0.838 - d, 2.0, 0.03]], socket: [0.9 - d / 2, 2.0, 0], gap: 0.012,
  };
  if (name === 'buka') return {
    fingers: all((i) => [[1.06, 2.3], [1.055, 2.1], [1.035, 1.94], [1.005, 1.81 + [0.02, 0, 0.02, 0.08][i]]]),
    thumb: [[1.0, 2.45, 0.13], [0.985, 2.29, 0.25], [0.97, 2.15, 0.29]], socket: [0.9, 2.2, 0],
  };
  if (name === 'cekung') return {
    fingers: all((i) => [[1.06, 2.3], [1.055, 2.1], [0.98, 1.92], [0.85, 1.8 + [0.02, 0, 0.02, 0.07][i]]]),
    thumb: [[1.0, 2.45, 0.13], [0.94, 2.32, 0.27], [0.82, 2.24, 0.32]], socket: [0.88, 2.2, 0],
  };
  const point = name === 'tunjuk', low = [2.065, 2.06, 2.075, 2.11];
  return {
    fingers: all((i) => (point && i === 0 ? [[1.06, 2.3], [1.075, 2.02], [1.09, 1.74]] : point ? [[1.1, 2.28], [1.09, 2.15], [0.95, 2.17]] : [[1.09, 2.3], [1.1, low[i] + 0.08], [1.0, low[i]]])),
    thumb: THUMB, socket: [1.05, 2.3, 0.05],
  };
}
function armD(x, y, z, hand) { // x positif, pose diam
  let d = coneD(x, y, z, [0.8, 3.78, 0], [0.945, 3.105, 0], 0.17, 0.155);
  d = Math.min(d, coneD(x, y, z, [0.945, 3.105, 0], [1.03, 2.56, 0.01], 0.155, 0.125));
  if (y > 3) return d;
  d = smin(d, ellipsoidD(x - 1.05, y - 2.37, z - 0.005, 0.15, 0.21, 0.21), 0.12);
  const chain = (pts, r, tip) => { let q = 9; for (let i = 1; i < pts.length; i++) q = Math.min(q, coneD(x, y, z, pts[i - 1], pts[i], r, i === pts.length - 1 ? tip : r)); return q; };
  hand.fingers.forEach((path, i) => { d = smin(d, chain(path, FINGER_R[i], FINGER_R[i] * 0.92), hand.gap || 0.035); });
  const [a, b, ...rest] = hand.thumb;
  const thumb = Math.min(coneD(x, y, z, a, b, 0.075, 0.07), chain([b, ...rest], 0.07, 0.06));
  return smin(d, thumb, hand.gap ? 0.03 : 0.05);
}
// telapak kaki; x negatif = sisi jempol, z = arah jari, alas di y 0.1 (sebelum skala)
const FOOT = 1.12, FOOT_AT = [0.6, 0.02], FOOT_TURN = 0.55;
const TOES = [[-0.12, 0.2, 0.69, 0.092], [0.016, 0.19, 0.7, 0.07], [0.1, 0.185, 0.66, 0.062], [0.174, 0.18, 0.6, 0.055], [0.232, 0.175, 0.53, 0.05]];
const soleOfFoot = (x, y, z) => smin(ellipsoidD(x, y - 0.27, z + 0.1, 0.2, 0.2, 0.23), ellipsoidD(x - 0.01, y - 0.2, z - 0.27, 0.235, 0.14, 0.37), 0.14);
function footShape(x, y, z) {
  let d = soleOfFoot(x, y, z);
  for (const [tx, ty, tz, r] of TOES) d = smin(d, coneD(x, y, z, [tx * 0.9, ty, tz - 0.2], [tx, ty, tz], r, r), 0.02);
  return smax(d, 0.1 - y, 0.03);
}
const footD = (x, y, z) => footShape(x / FOOT, y / FOOT, z / FOOT) * FOOT;
function legD(x, y, z) {
  let d = Math.min(coneD(x, y, z, [0.44, 1.95, 0], [0.49, 1.35, 0], 0.2, 0.18), coneD(x, y, z, [0.49, 1.35, 0], [0.54, 0.75, 0], 0.18, 0.155));
  d = Math.min(d, coneD(x, y, z, [0.54, 0.75, 0], [0.59, 0.38, -0.03], 0.155, 0.165));
  const dx = x - FOOT_AT[0], dz = z - FOOT_AT[1], c = Math.cos(FOOT_TURN), n = Math.sin(FOOT_TURN);
  return smin(d, footD(dx * c - dz * n, y, dx * n + dz * c), 0.14);
}

function headD(x, y, z) {
  const skull = ellipsoidD(x, y, z, A, B, D), ax = Math.abs(x);
  let ear = ellipsoidD(ax - 1.15, y + 0.5, z + 0.04, 0.22, 0.31, 0.14);
  ear = smax(ear, -ellipsoidD(ax - 1.22, y + 0.5, z - 0.12, 0.12, 0.19, 0.1), 0.04); // cekungan telinga
  return smin(smin(skull, ear, 0.07), ellipsoidD(x, y + 0.5, z - 0.96, 0.075, 0.065, 0.075), 0.06);
}

const shapes = new Map();
function shape(key, make) {
  if (!shapes.has(key)) shapes.set(key, make());
  return shapes.get(key);
}

function thinOutline(geo, amount) {
  const p = geo.attributes.position, thin = new Float32Array(p.count);
  for (let i = 0; i < p.count; i++) thin[i] = amount(p.getX(i), p.getY(i), p.getZ(i));
  geo.setAttribute('thin', new THREE.BufferAttribute(thin, 1));
  return geo;
}

const between = (a, b, w) => [[a, 1 - w], [b, w]];
const GEO = {
  shirt: () => thinOutline(addSkin(polygonize(shirtD, [-1.75, 2.62, -0.65], [1.75, 4.65, 0.65], 0.032), (x, y, z) => {
    const [ax, ay] = armSpace(Math.abs(x), y);
    return between(BONES.body, x > 0 ? BONES.shoulderL : BONES.shoulderR, ramp(-0.08, 0.22, torsoD(x, y, z) - sleeveD(ax, ay, z)));
  }), (x, y) => ramp(-0.05, -0.012, hemD(...armSpace(Math.abs(x), y)))),
  // kaus tanpa lengan di bawah jaket, supaya lengan kaus tidak menembus lengan jaket
  tee: () => addSkin(polygonize(torsoD, [-1.0, 2.62, -0.65], [1.0, 4.65, 0.65], 0.032), () => [[BONES.body, 1]]),
  jacket: () => addSkin(polygonize(jacketD, [-1.75, 2.58, -0.68], [1.75, 4.68, 0.68], 0.028), (x, y, z) => {
    const [ax, ay] = armSpace(Math.abs(x), y), side = x > 0 ? 'L' : 'R';
    const a = ramp(-0.08, 0.22, torsoD(x, y, z) - jacketSleeveD(ax, ay, z)), e = ramp(3.265, 2.945, ay), t = ramp(3.0, 2.78, ay);
    return [[BONES.body, 1 - a], [BONES['shoulder' + side], a * (1 - e)], [BONES['elbow' + side], a * e * (1 - t)], [BONES['twist' + side], a * e * t]];
  }),
  shorts: () => addSkin(polygonize(shortsD, [-1.15, 1.45, -0.6], [1.15, 2.95, 0.6], 0.034), (x, y) => {
    const leg = ramp(2.62, 2.2, y), left = ramp(-0.05, 0.05, x);
    return [[BONES.body, 1 - leg], [BONES.hipL, leg * left], [BONES.hipR, leg * (1 - left)]];
  }),
  arm: (s, hand) => {
    const lo = s > 0 ? 0.55 : -2.85, hi = s > 0 ? 2.85 : -0.55;
    const geo = polygonize((x, y, z) => { const [ax, ay] = armSpace(x * s, y); return armD(ax, ay, z, hand); },
      [lo, hand.gap ? 2.0 : 2.4, -0.34], [hi, 4.2, 0.4], 0.021);
    const [shoulder, elbow, twist, wrist] = ['shoulder', 'elbow', 'twist', 'wrist'].map((k) => BONES[k + (s > 0 ? 'L' : 'R')]);
    return addSkin(geo, (x, y) => { // puntiran pergelangan dibagi dua supaya lengan tidak mengecil
      const ly = armSpace(x * s, y)[1], e = ramp(3.265, 2.945, ly), t = ramp(3.0, 2.78, ly), w = ramp(2.74, 2.5, ly);
      return [[shoulder, 1 - e], [elbow, e * (1 - t)], [twist, e * t * (1 - w)], [wrist, e * t * w]];
    });
  },
  // celana panjang: kaki yang sama, lebih lebar, dengan ujung rata di atas sepatu
  trousers: (s) => addSkin(polygonize((x, y, z) => {
    const [lx, ly] = legSpace(x * s, y);
    const d = Math.min(coneD(lx, ly, z, [0.4, 2.35, 0], [0.49, 1.35, 0], 0.34, 0.285), coneD(lx, ly, z, [0.49, 1.35, 0], [0.57, 0.4, -0.02], 0.285, 0.27));
    return smax(d, 0.62 - ly, 0.05);
  }, s > 0 ? [0.0, 0.3, -0.45] : [-1.6, 0.3, -0.45], s > 0 ? [1.6, 2.8, 0.45] : [0.0, 2.8, 0.45], 0.03), (x, y) => {
    const ly = legSpace(x * s, y)[1], side = s > 0 ? 'L' : 'R';
    return ly > 0.95 ? between(BONES['hip' + side], BONES['knee' + side], ramp(1.55, 1.15, ly)) : [[BONES['knee' + side], 1]];
  }),
  leg: (s) => {
    const lo = s > 0 ? 0.1 : -1.95, hi = s > 0 ? 1.95 : -0.1;
    const geo = polygonize((x, y, z) => { const [lx, ly] = legSpace(x * s, y); return legD(lx, ly, z); },
      [lo, -0.2, -0.6], [hi, 2.25, 1.15], 0.028);
    const [hip, knee, ankle] = s > 0 ? [BONES.hipL, BONES.kneeL, BONES.ankleL] : [BONES.hipR, BONES.kneeR, BONES.ankleR];
    return addSkin(geo, (x, y) => {
      const ly = legSpace(x * s, y)[1], foot = ramp(0.6, 0.34, ly);
      return ly > 0.9 ? between(hip, knee, ramp(1.5, 1.2, ly)) : between(knee, ankle, foot);
    });
  },
};

function buildHead(name, look) {
  const head = new THREE.Group();
  head.position.set(0, 5.75, 0);
  mesh(shape('kepala', () => polygonize(headD, [-1.45, -1.35, -1.15], [1.45, 1.35, 1.15], 0.045)), toon(look.skin), head);
  for (const s of [-1, 1]) ellipsoid(head, toon(C.ear, 0), V(s * 1.2, -0.5, 0.035), 0.1, 0.17, 0.045);
  head.userData.setExpression = face(head, name, look);
  hair(head, look);
  if (look.kacamata) kacamata(head, look.kacamata);
  if (look.goggles) goggles(head, look.goggles);
  if (look.kumis) kumis(head, look.kumis);
  if (look.anting) anting(head, look.anting);
  if (look.peci) peci(head, look.peci);
  if (look.pita) pita(head, look.pita);
  return head;
}

// ---------- sandal jepit ----------
const soleD = (x, y, z) => {
  const flat = smin(ellipsoidD(x - 0.02, 0, z - 0.42, 0.29, 1, 0.42), ellipsoidD(x, 0, z + 0.08, 0.24, 1, 0.3), 0.2);
  return smax(smax(flat, y - 0.115, 0.03), 0.033 - y, 0.03); // disisakan ruang untuk garis luar di atas lantai
};
// tali menempel mengikuti punggung kaki, dari sela jempol ke dua sisi
const SLOT = [-0.055, 0, 0.6];
const bandD = (x, z) => Math.min(coneD(x, 0, z, SLOT, [0.27, 0, 0.12], 0.03, 0.045), coneD(x, 0, z, SLOT, [-0.25, 0, 0.16], 0.03, 0.045));
function strapD(x, y, z) {
  const strap = smax(smax(soleOfFoot(x, y, z) - 0.035, bandD(x, z), 0.03), 0.09 - y, 0.02);
  return smin(strap, coneD(x, y, z, [SLOT[0], 0.1, 0.61], [SLOT[0], 0.225, 0.54], 0.022, 0.028), 0.04);
}

function boot(parent, s, color) {
  const g = new THREE.Group(); g.position.set(s * FOOT_AT[0], 0, FOOT_AT[1]); g.rotation.y = s * FOOT_TURN; parent.add(g);
  const upper = (x, y, z) => smax(smin(coneD(x, y, z, [0, 0.95, -0.06], [0, 0.4, -0.06], 0.235, 0.235), smin(ellipsoidD(x, y - 0.32, z + 0.08, 0.27, 0.3, 0.31), ellipsoidD(x, y - 0.27, z - 0.36, 0.29, 0.25, 0.44), 0.2), 0.12), 0.1 - y, 0.04);
  const sole = (x, y, z) => smax(smax(smin(ellipsoidD(x, 0, z - 0.36, 0.33, 1, 0.48), ellipsoidD(x, 0, z + 0.1, 0.3, 1, 0.33), 0.2), y - 0.16, 0.03), 0.01 - y, 0.03);
  mesh(shape('bot', () => polygonize(upper, [-0.45, 0, -0.5], [0.45, 1.35, 1.0], 0.028)), toon(color), g);
  mesh(shape('solbot', () => polygonize(sole, [-0.45, -0.1, -0.6], [0.45, 0.3, 1.0], 0.028)), toon('#F1E2C4', 0.0055), g);
}
function sandal(parent, s, strap) {
  const g = new THREE.Group();
  g.position.set(s * FOOT_AT[0], 0, FOOT_AT[1]);
  g.rotation.y = s * FOOT_TURN;
  const part = (key, f, color, line, h, thin = () => 0) => mesh(shape(`${key}${s}`, () => thinOutline(polygonize(
    (x, y, z) => f(x * s / FOOT, y / FOOT, z / FOOT) * FOOT, [-0.5, -0.08, -0.6], [0.5, 0.6, 1.15], h), (x, y, z) => thin(x * s / FOOT, z / FOOT))), toon(color, line), g);
  part('alas', soleD, C.white, 0.0055, 0.024);
  part('tali', strapD, strap, 0.004, 0.015, (x, z) => ramp(-0.02, -0.005, bandD(x, z)));
  for (let i = 0; i < 4; i++) { // garis pemisah jari kaki
    const [a, b] = [TOES[i], TOES[i + 1]], m = [0, 1, 2].map((n) => (a[n] + b[n]) / 2 * FOOT), r = Math.min(a[3], b[3]) * FOOT;
    ellipsoid(g, toon('#8A4B34', 0), V(s * m[0], m[1], m[2] - 0.03), 0.01, r * 1.0, r * 1.15);
  }
  parent.add(g);
}

// tabung dengan tepi membulat (tali jam)
function drum(parent, mat, p0, p1, radius, corner = 0.03) {
  const len = p0.distanceTo(p1), pts = [new THREE.Vector2(0.001, 0)];
  for (let i = 0; i <= 5; i++) {
    const a = (i / 5) * Math.PI / 2;
    pts.push(new THREE.Vector2(radius - corner + corner * Math.sin(a), corner - corner * Math.cos(a)));
  }
  for (let i = 0; i <= 5; i++) {
    const a = (i / 5) * Math.PI / 2;
    pts.push(new THREE.Vector2(radius - corner + corner * Math.cos(a), len - corner + corner * Math.sin(a)));
  }
  pts.push(new THREE.Vector2(0.001, len));
  const m = mesh(new THREE.LatheGeometry(pts, 32), mat, parent, p0);
  orient(m, p0, p1);
  return m;
}

// ---------- sendi ----------
// Tulang di `at`; isi ditambahkan ke `inner` dengan koordinat badan yang sama seperti pose diam.
function joint(parent, at) {
  const j = new THREE.Bone(), inner = new THREE.Group();
  j.position.copy(at);
  inner.position.copy(at).negate();
  j.add(inner);
  parent.add(j);
  return { j, inner };
}

// IK dua tulang: arahkan ujung ke `target`, sendi tengah menekuk ke arah `pole`.
function reach(root, middle, S, M, E, target, pole) {
  const upper = M.clone().sub(S), lower = E.clone().sub(M);
  const a = upper.length(), b = lower.length();
  const to = target.clone().sub(S);
  const d = THREE.MathUtils.clamp(to.length(), Math.abs(a - b) + 0.02, a + b - 0.002);
  const u = to.normalize();
  const side = pole.clone().addScaledVector(u, -pole.dot(u)).normalize();
  const cos = THREE.MathUtils.clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1);
  const mid = S.clone().addScaledVector(u, a * cos).addScaledVector(side, a * Math.sqrt(1 - cos * cos));
  const end = S.clone().addScaledVector(u, d);
  root.quaternion.setFromUnitVectors(upper.normalize(), mid.clone().sub(S).normalize());
  const local = end.sub(mid).normalize().applyQuaternion(root.quaternion.clone().invert());
  middle.quaternion.setFromUnitVectors(lower.normalize(), local);
}

// dasar semua pemeran; MAX dipakai kalau tidak ada `look` (nama kode 'gitu' dipertahankan)
const LOOK = {
  tinggi: 1, lebar: 1, hairStyle: 'jambul', hair: C.hair, skin: C.skin, shirt: C.teal, collar: '#178C91', shorts: C.dark, strap: C.orange, watch: false, lash: false,
};
const MAX = {
  tinggi: 1.05, lebar: 0.94, selempang: '#2D292E', hair: '#3A2621', shirt: '#FFF0D6', collar: '#DDC7A0', jacket: '#E8533F', goggles: '#2D292E', strap: '#E8533F', watch: true,
};
export function buildGitu({ expr = 'happy', bust = false, look: custom } = {}) {
  const look = { ...LOOK, ...(custom || MAX) };
  const gitu = new THREE.Group(), rig = new THREE.Group();
  gitu.add(rig);
  const body = joint(rig, V(0, 2.5)), B_ = body.inner;
  const neck = joint(B_, V(0, 4.45));
  const head = buildHead(expr, look);
  neck.inner.add(head);
  head.scale.set(1 / look.lebar, 1 / look.tinggi, 1 / look.lebar); // kepala tetap bulat
  limb(B_, toon(look.skin), V(0, 4.2), V(0, 4.6), 0.25, 0.25);
  const collar = mesh(new THREE.TorusGeometry(0.33, 0.05, 12, 40), toon(look.collar, 0.002), B_, V(0, 4.5));
  collar.rotation.x = Math.PI / 2;
  collar.scale.y = 0.72;

  const arms = {}, legs = {}, hands = {}, bones = { body: body.j, neck: neck.j };
  for (const [key, s, side] of [['left', 1, 'L'], ['right', -1, 'R']]) { // kiri/kanan dari sisi Gitu
    const shoulder = joint(B_, SHOULDER(s)), elbow = joint(shoulder.inner, ELBOW(s)), twist = joint(elbow.inner, TWIST(s)), wrist = joint(elbow.inner, WRIST(s));
    const hip = joint(rig, HIP(s)), knee = joint(hip.inner, KNEE(s)), ankle = joint(knee.inner, ANKLE(s));
    arms[key] = { shoulder: shoulder.j, elbow: elbow.j, twist: twist.j, wrist: wrist.j, inner: wrist.inner };
    legs[key] = { hip: hip.j, knee: knee.j, ankle: ankle.j };
    Object.assign(bones, { ['shoulder' + side]: shoulder.j, ['elbow' + side]: elbow.j, ['twist' + side]: twist.j, ['wrist' + side]: wrist.j, ['hip' + side]: hip.j, ['knee' + side]: knee.j, ['ankle' + side]: ankle.j });

    hands[key] = {};

    if (s > 0 && look.watch) { // jam tangan: pergelangan kiri Gitu (+x)
      const a = V(0.945, 3.105), b = V(1.03, 2.56, 0.01);
      drum(twist.inner, toon(C.dark, 0.004), a.clone().lerp(b, 0.62), a.clone().lerp(b, 0.92), 0.17);
      ellipsoid(twist.inner, toon('#5C5860', 0.003), a.clone().lerp(b, 0.77).add(V(0.15, 0, 0.04)), 0.06, 0.11, 0.1);
    }
    if (!bust) {
      if (look.boots) boot(ankle.inner, s, look.boots); else sandal(ankle.inner, s, look.strap);
    }
  }

  // pasang kulit ke tulang dalam pose terbuka
  for (const [key, s] of [['left', 1], ['right', -1]]) {
    arms[key].shoulder.rotation.z = s * ARM_OPEN;
    legs[key].hip.rotation.z = s * LEG_OPEN;
  }
  gitu.updateMatrixWorld(true);
  const skeleton = new THREE.Skeleton(Object.keys(BONES).map((k) => bones[k]));
  const skin = (key, make, mat) => {
    const geo = shape(key, make), all = new THREE.Group();
    for (const m of [mat, hull(mat.userData.line)]) {
      const part = new THREE.SkinnedMesh(geo, m);
      part.frustumCulled = false;
      part.bind(skeleton, new THREE.Matrix4());
      all.add(part);
    }
    rig.add(all);
    return all;
  };
  const makeHand = (key, s, kind) => { // bentuk lain dibuat saat pertama kali dipakai
    const hand = handShape(kind), lines = new THREE.Group(), arm = skin(`lengan${s}${kind}`, () => GEO.arm(s, hand), toon(look.skin, 0.0055));
    for (let i = kind === 'tunjuk' ? 1 : 0; i < 3 && !hand.gap; i++) { // garis pemisah jari
      const mid = hand.fingers[i].map((p, n) => { const q = hand.fingers[i + 1][n]; return V(s * (p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2); });
      for (let n = 1; n < mid.length; n++) limb(lines, toon('#8A4B34', 0), mid[n - 1], mid[n], 0.062, 0.062).geometry.scale(1, 1, 0.13);
    }
    arms[key].inner.add(lines);
    const first = hands[key].kepal?.parts[0];
    if (first) arm.children.forEach((m, i) => { m.castShadow = first.children[i].castShadow; m.receiveShadow = first.children[i].receiveShadow; });
    hands[key][kind] = { parts: [arm, lines], socket: V(s * hand.socket[0], hand.socket[1], hand.socket[2]) };
  };
  const showHand = (key, kind) => { if (!hands[key][kind]) makeHand(key, key === 'left' ? 1 : -1, kind); for (const k in hands[key]) hands[key][k].parts.forEach((o) => { o.visible = k === kind; }); return hands[key][kind]; };
  if (look.jacket) {
    skin('dalaman', GEO.tee, toon(look.shirt));
    skin('jaket', GEO.jacket, toon(look.jacket));
    if (!look.headphone) neckRing(B_, toon(look.jacket, 0.003), 4.47, 0.36, 0.07, 0.45);
  } else skin('kaus', GEO.shirt, toon(look.shirt));
  if (look.headphone) headphone(B_, look.headphone);
  if (look.selempang) selempang(B_, look.selempang);
  if (look.lanyard) lanyard(B_, look.lanyard);
  if (look.handuk) handuk(B_, look.handuk);
  if (look.gelang && !bust) drum(arms.right.inner, toon(look.gelang, 0.003), V(-1.028, 2.64, 0.01), V(-1.037, 2.52, 0.012), 0.165);
  for (const [key, s] of [['left', 1], ['right', -1]]) {
    for (const kind of ['kepal', 'tunjuk']) makeHand(key, s, kind);
    if (!bust) { if (look.long) skin(`panjang${s}`, () => GEO.trousers(s), toon(look.long)); else skin(`kaki${s}`, () => GEO.leg(s), toon(look.skin)); }
  }
  if (!bust) skin('celana', GEO.shorts, toon(look.shorts));

  gitu.userData.head = neck.j;
  gitu.userData.bones = bones;
  gitu.userData.setExpression = head.userData.setExpression;

  /**
   * p.hands: { left: [x,y,z], right: [x,y,z] } posisi tangan di ruang badan (diam = [±1.05, 2.38, 0]).
   * p.poles: arah tekukan siku. p.legs: { left: [pinggul, lutut], right: [...] } dalam radian.
   * p.feet: { left: { at: [x,y,z] pergelangan, yaw, pitch } } menggantikan p.legs, telapak ditempatkan langsung.
   * p.head: [angguk, toleh, miring]. p.twist: putaran badan. p.bob, p.lean. p.point: 'left' | 'right' memunculkan telunjuk.
   */
  gitu.userData.pose = (p = {}) => {
    for (const [key, s] of [['left', 1], ['right', -1]]) {
      const hand = p.hands?.[key], pole = p.poles?.[key];
      reach(arms[key].shoulder, arms[key].elbow, SHOULDER(s), ELBOW(s), HAND(s), hand ? V(...hand) : HAND(s), pole ? V(...pole) : V(s, 0, -0.6));
      const [hipX, kneeX] = p.legs?.[key] || [0, 0];
      const { hip, knee, ankle } = legs[key], foot = p.feet?.[key];
      if (foot) {
        reach(hip, knee, HIP(s), KNEE(s), ANKLE(s), V(...foot.at), V(s * 0.3, 0, 1));
        const splay = s * FOOT_TURN, want = new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), foot.yaw + splay)
          .multiply(new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), foot.pitch))
          .multiply(new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), -splay));
        ankle.quaternion.copy(hip.quaternion).multiply(knee.quaternion).invert().multiply(want);
      } else {
        hip.rotation.set(-hipX, 0, 0);
        knee.rotation.set(kneeX, 0, 0);
        ankle.rotation.set(0, 0, 0);
      }
      arms[key].wrist.quaternion.identity(); arms[key].twist.quaternion.identity();
      if (pole) arms[key].pole = V(...pole);
      showHand(key, p.point === key ? 'tunjuk' : 'kepal');
    }
    neck.j.rotation.set(...(p.head || [0, 0, 0]));
    body.j.position.y = 2.5 + (p.bob || 0);
    body.j.rotation.set(p.lean || 0, p.twist || 0, 0);
  };
  /**
   * Memutar pergelangan supaya tangan menghadap `turn` (quaternion dunia), sebatas sendi manusia.
   * at (titik dunia, opsional): lengan ikut menjangkau sampai titik pegang tepat di situ; k = seberapa jauh menjangkau.
   * Mengembalikan matriks dunia titik pegang.
   */
  gitu.userData.grip = (key, kind, turn, { at, k = 1, bend = 0.95 } = {}) => {
    const s = key === 'left' ? 1 : -1, arm = arms[key], { socket } = showHand(key, kind), W_ = WRIST(s), axis = HAND(s).sub(ELBOW(s)).normalize();
    const inBody = new THREE.Quaternion(); B_.getWorldQuaternion(inBody).invert().multiply(turn);
    if (at) {
      gitu.updateMatrixWorld(true);
      const now = B_.worldToLocal(arm.inner.localToWorld(W_.clone())), goal = B_.worldToLocal(at.clone()).sub(socket.clone().sub(W_).applyQuaternion(inBody));
      reach(arm.shoulder, arm.elbow, SHOULDER(s), ELBOW(s), W_, now.lerp(goal, k), arm.pole || V(s, 0, -0.6));
    }
    const rel = arm.shoulder.quaternion.clone().multiply(arm.elbow.quaternion).invert().multiply(inBody); if (rel.w < 0) rel.set(-rel.x, -rel.y, -rel.z, -rel.w);
    const along = rel.x * axis.x + rel.y * axis.y + rel.z * axis.z, twist = new THREE.Quaternion(axis.x * along, axis.y * along, axis.z * along, rel.w);
    if (twist.lengthSq() < 1e-6) twist.identity(); twist.normalize();
    const swing = rel.multiply(twist.clone().invert()), none = new THREE.Quaternion(), angle = none.angleTo(swing);
    if (angle > bend) swing.copy(none.clone().slerp(swing, bend / angle));
    const hold = swing.multiply(twist); arm.wrist.quaternion.slerp(hold, k); arm.twist.quaternion.slerp(twist, 0.5 * k);
    gitu.updateMatrixWorld(true);
    return arm.inner.matrixWorld.clone().multiply(new THREE.Matrix4().makeTranslation(socket));
  };
  rig.scale.set(look.lebar, look.tinggi, look.lebar); // sesudah kulit terpasang pada tulang
  gitu.userData.pose();
  return gitu;
}

export const POSES = {
  diam: {},
  jalan: {
    hands: { left: [1.15, 2.6, -0.65], right: [-1.15, 2.6, 0.75] },
    legs: { left: [0.5, 0.15], right: [-0.4, 0.7] },
  },
  tunjuk: {
    hands: { left: [1.85, 4.2, 0.9], right: [-1.05, 2.45, 0.1] },
    head: [0.02, 0.2, 0], point: 'left',
  },
  mikir: {
    hands: { left: [-0.15, 3.35, 0.85], right: [-0.22, 4.52, 1.18] },
    poles: { left: [1, -0.5, 0.2], right: [-1, -0.8, 0] },
    head: [0.03, -0.08, -0.07],
  },
  kaget: {
    hands: { left: [1.55, 3.75, 0.8], right: [-1.55, 3.75, 0.8] },
    poles: { left: [0.6, -1, -0.3], right: [-0.6, -1, -0.3] },
    head: [-0.06, 0, 0], lean: -0.04,
  },
  eureka: {
    hands: { left: [0.85, 2.75, 0.45], right: [-1.78, 4.62, 0.8] },
    poles: { left: [1, 0, -0.6], right: [-0.7, -1, 0] },
    head: [-0.05, -0.1, 0.05], point: 'right',
  },
};

// pemeran lain: rangka yang sama dengan Gitu, beda rambut dan pakaian
export const CAST = {
  tara: { tinggi: 0.92, lebar: 0.98, hairStyle: 'ekor', hair: '#231F24', lash: true, shirt: '#2D292E', collar: '#1A1519', jacket: '#F2E1C2', headphone: '#E8533F', gelang: '#E8533F', shorts: '#4A6FA5', strap: '#E8533F' },
  bapak: { tinggi: 0.97, lebar: 1.24, hairStyle: 'cepak', hair: '#4A4750', peci: '#2D292E', kumis: '#4A4750', skin: '#E3A06C', kerut: '#A9683C', shirt: '#FDF6ED', collar: '#DDD0BD', shorts: '#8F5A2E', strap: '#4DA3D9' },
  ibu: { tinggi: 0.93, lebar: 1.13, hairStyle: 'keriting', hair: '#3A2620', anting: '#F7C65B', lash: true, skin: '#F2B686', shirt: '#C96FB5', collar: '#A5508F', shorts: '#5B3A66', strap: '#7CBF5B' },
  kakak: { tinggi: 1.09, lebar: 0.9, hairStyle: 'panjang', hair: '#5A3226', pita: '#F7C65B', lash: true, shirt: '#4DA3D9', collar: '#3A86B8', shorts: '#FDF6ED', strap: '#E8533F' },
  penguji: { tinggi: 1.0, lebar: 0.92, hairStyle: 'pixie', hair: '#231F24', lanyard: '#E8533F', lash: true, kacamata: '#231F24', shirt: '#FFFFFF', collar: '#C9D3D2', shorts: '#4A6FA5', long: '#4A6FA5', strap: '#E8533F' },
  mas: { tinggi: 1.11, lebar: 1.14, hairStyle: 'jabrik', handuk: '#FFF6E8', skin: '#C98A58', shirt: '#7CBF5B', collar: '#5E9C41', shorts: '#4A4750', strap: '#E8533F' },
};
