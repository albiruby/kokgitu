// Otak berlipat dari SDF: dua belahan yang menyatu dan batang otak. Dipakai bersama oleh beberapa episode.
import * as THREE from 'three';
import { mesh, toon } from './gitu.js';
import { smin, ellipsoidD, polygonize } from './sdf.js';
import { V, floating } from './episode.js';

export function buildOtak() { const o = new THREE.Group(); mesh(polygonize((x, y, z) => { const q = Math.abs(z) - 0.62; const d = smin(ellipsoidD(x, y, q, 1.75, 1.2, 0.72), ellipsoidD(x + 1.0, y + 0.85, q * 1.3, 0.75, 0.5, 0.6), 0.2); const a = x * 3.1 + 1.4 * Math.sin(y * 2.7 + z), b = y * 3.6 + 1.3 * Math.sin(x * 2.3 - z * 1.6); return (d + 0.15 * Math.sin(a * 1.7) * Math.sin(b * 1.5)) * 0.7; }, [-2.2, -1.7, -1.7], [2.2, 1.6, 1.7], 0.075), toon('#F2A0A8'), o); mesh(new THREE.CapsuleGeometry(0.28, 0.6, 6, 16), toon('#E08A94'), o, V(-0.35, -1.45, 0)); return floating(o); }
