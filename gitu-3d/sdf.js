// Membuat mesh halus dari fungsi jarak (SDF): bentuk-bentuk dilebur jadi satu permukaan.
import * as THREE from 'three';

export const clamp01 = (x) => Math.min(1, Math.max(0, x));
export const ramp = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };

// gabungan dan irisan dengan sudut membulat selebar k
export const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k / 4; };
export const smax = (a, b, k) => -smin(-a, -b, k);

export function ellipsoidD(x, y, z, rx, ry, rz) {
  const a = Math.hypot(x / rx, y / ry, z / rz), b = Math.hypot(x / rx / rx, y / ry / ry, z / rz / rz);
  return b < 1e-9 ? -Math.min(rx, ry, rz) : a * (a - 1) / b;
}

// kerucut berujung bulat dari a ke b
export function coneD(x, y, z, a, b, ra, rb) {
  const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2];
  const px = x - a[0], py = y - a[1], pz = z - a[2];
  const t = clamp01((px * dx + py * dy + pz * dz) / (dx * dx + dy * dy + dz * dz));
  return Math.hypot(px - dx * t, py - dy * t, pz - dz * t) - (ra + (rb - ra) * t);
}

// interpolasi halus tabel [[y, r], ...]
export function profile(table, y) {
  if (y <= table[0][0]) return table[0][1];
  for (let i = 1; i < table.length; i++) {
    if (y <= table[i][0]) {
      const [y0, r0] = table[i - 1], [y1, r1] = table[i];
      const slope = (j) => {
        const p = table[Math.max(0, j - 1)], q = table[Math.min(table.length - 1, j + 1)];
        return (q[1] - p[1]) / (q[0] - p[0]);
      };
      const d = y1 - y0, t = (y - y0) / d, u = 1 - t;
      return r0 * (1 + 2 * t) * u * u + slope(i - 1) * d * t * u * u + r1 * t * t * (3 - 2 * t) - slope(i) * d * t * t * u;
    }
  }
  return table[table.length - 1][1];
}

/** Surface nets: f(x,y,z) < 0 berarti di dalam. h = ukuran sel. */
export function polygonize(f, min, max, h) {
  const n = [0, 1, 2].map((i) => Math.ceil((max[i] - min[i]) / h) + 1);
  const at = (i, j, k) => i + n[0] * (j + n[1] * k);
  const val = new Float32Array(n[0] * n[1] * n[2]);
  const S = 6, far = h * S * 0.87 * 1.8; // blok yang jauh dari permukaan cukup diisi satu nilai
  for (let k = 0; k < n[2]; k += S) for (let j = 0; j < n[1]; j += S) for (let i = 0; i < n[0]; i += S) {
    const c = f(min[0] + (i + S / 2) * h, min[1] + (j + S / 2) * h, min[2] + (k + S / 2) * h);
    const skip = Math.abs(c) > far;
    for (let c2 = k; c2 < Math.min(k + S, n[2]); c2++) for (let b = j; b < Math.min(j + S, n[1]); b++) {
      for (let a = i; a < Math.min(i + S, n[0]); a++) {
        val[at(a, b, c2)] = skip ? c : f(min[0] + a * h, min[1] + b * h, min[2] + c2 * h);
      }
    }
  }

  const pos = [], index = [], cell = new Int32Array(val.length).fill(-1);
  const corners = [0, 1, 2, 3, 4, 5, 6, 7].map((q) => [q & 1, (q >> 1) & 1, q >> 2]);
  const edges = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  for (let k = 0; k < n[2] - 1; k++) for (let j = 0; j < n[1] - 1; j++) for (let i = 0; i < n[0] - 1; i++) {
    const v = corners.map(([a, b, c]) => val[at(i + a, j + b, k + c)]);
    let count = 0, x = 0, y = 0, z = 0;
    for (const [p, q] of edges) {
      if ((v[p] < 0) === (v[q] < 0)) continue;
      const t = v[p] / (v[p] - v[q]), P = corners[p], Q = corners[q];
      x += P[0] + (Q[0] - P[0]) * t; y += P[1] + (Q[1] - P[1]) * t; z += P[2] + (Q[2] - P[2]) * t;
      count++;
    }
    if (!count) continue;
    cell[at(i, j, k)] = pos.length / 3;
    pos.push(min[0] + (i + x / count) * h, min[1] + (j + y / count) * h, min[2] + (k + z / count) * h);
  }
  for (let k = 1; k < n[2] - 1; k++) for (let j = 1; j < n[1] - 1; j++) for (let i = 1; i < n[0] - 1; i++) {
    const inside = val[at(i, j, k)] < 0;
    const quad = (other, a, b, c, d) => {
      if (inside === (val[other] < 0)) return;
      const q = inside ? [a, b, c, d] : [d, c, b, a];
      const [p0, p1, p2, p3] = q.map((id) => cell[id]);
      index.push(p0, p1, p2, p0, p2, p3);
    };
    quad(at(i + 1, j, k), at(i, j - 1, k - 1), at(i, j, k - 1), at(i, j, k), at(i, j - 1, k));
    quad(at(i, j + 1, k), at(i - 1, j, k - 1), at(i - 1, j, k), at(i, j, k), at(i, j, k - 1));
    quad(at(i, j, k + 1), at(i - 1, j - 1, k), at(i, j - 1, k), at(i, j, k), at(i - 1, j, k));
  }

  // tarik titik tepat ke permukaan, ambil normal dari gradien
  const nor = new Float32Array(pos.length), e = h * 0.4;
  for (let i = 0; i < pos.length; i += 3) {
    let x = pos[i], y = pos[i + 1], z = pos[i + 2], gx = 0, gy = 1, gz = 0;
    for (let pass = 0; pass < 4; pass++) {
      gx = (f(x + e, y, z) - f(x - e, y, z)) / (2 * e);
      gy = (f(x, y + e, z) - f(x, y - e, z)) / (2 * e);
      gz = (f(x, y, z + e) - f(x, y, z - e)) / (2 * e);
      const len = Math.hypot(gx, gy, gz) || 1;
      gx /= len; gy /= len; gz /= len;
      if (pass === 3) break;
      const step = THREE.MathUtils.clamp(f(x, y, z) / Math.max(len, 0.3), -h * 0.5, h * 0.5);
      x -= gx * step; y -= gy * step; z -= gz * step;
    }
    pos[i] = x; pos[i + 1] = y; pos[i + 2] = z;
    nor[i] = gx; nor[i + 1] = gy; nor[i + 2] = gz;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  geo.setIndex(index);
  return geo;
}

/** weights(x,y,z) mengembalikan [[nomor tulang, bobot], ...] (maksimal 4). */
export function addSkin(geo, weights) {
  const p = geo.attributes.position, ids = new Uint16Array(p.count * 4), w = new Float32Array(p.count * 4);
  for (let i = 0; i < p.count; i++) {
    weights(p.getX(i), p.getY(i), p.getZ(i)).forEach(([bone, value], j) => { ids[i * 4 + j] = bone; w[i * 4 + j] = value; });
  }
  geo.setAttribute('skinIndex', new THREE.BufferAttribute(ids, 4));
  geo.setAttribute('skinWeight', new THREE.BufferAttribute(w, 4));
  return geo;
}
