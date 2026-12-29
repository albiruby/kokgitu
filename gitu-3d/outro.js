// Outro ajakan follow, like, share: klip lepas yang netral platform, ditempel di akhir video dengan pasang_outro.py.
import * as THREE from 'three';
import { buildGitu, CAST } from './gitu.js';
import { Actor, pop, smooth } from './gerak.js';
import { W, H, FPS, RATE, buildStage, shadowed, mixVoice, frameCamera, canvas, g, merek, wipe } from './alat.js';
import { buildPanggung, P } from './episode.js';
import { barisKartu } from './ikon.js';
import { touch } from './pegang.js';
export { canvas, W, H, FPS };
export const sampleRate = RATE, DURATION = 4.6;

const KARTU = [{ ikon: 'ikuti', nama: 'Follow', at: 0.55 }, { ikon: 'suka', nama: 'Like', at: 0.9 }, { ikon: 'bagikan', nama: 'Share', at: 1.25 }];
export const CUES = { S: { buka: 0.1, kartu: 0.9, lengkap: 1.6, lambai: 2.6, tutup: 3.8 }, E: { buka: 0.5, kartu: 1.1, lengkap: 2.0, lambai: 3.0, tutup: 4.4 }, DURATION };
export const voice = await mixVoice(null, [], CUES, new Set(), [...KARTU.map((k, i) => [k.at, 880 + 220 * i, 0.1]), [2.1, 1760, 0.12]]);

const { scene, camera, renderer, draw } = buildStage(), panggung = shadowed(buildPanggung('#F79A4B'));
scene.add(panggung); scene.background = new THREE.Color('#FFC184');
const pemeran = (name) => { const m = shadowed(buildGitu(name === 'gitu' ? {} : { look: CAST[name] }), false); scene.add(m); return m; };
const models = { gitu: pemeran('gitu'), tara: pemeran('tara') };
// tangan yang melambai terangkat; yang lain turun santai. Lambaian Tara lebih rendah dan malas.
const HALO = { hands: { left: [1.75, 4.75, 0.7], right: [-1.05, 2.45, 0.1] }, poles: { left: [0.8, -1, 0], right: [-1, 0, -0.6] }, head: [-0.06, 0, -0.08] };
const DADAH = { hands: { left: [1.05, 2.45, 0.1], right: [-1.65, 4.1, 0.85] }, poles: { left: [1, 0, -0.6], right: [-0.8, -1, 0] }, head: [0, 0, 0.04] };
const actors = {
  gitu: new Actor(models.gitu, { at: [-1.85, 0, 0.1], scale: 0.92, moves: [[0.45, P.atas, 12, 0.7], [2.2, HALO, 13, 0.66]], exprs: [[0, 'happy'], [2.2, 'eureka'], [3.4, 'happy']], blinks: [1.6, 3.7] }),
  tara: new Actor(models.tara, { at: [1.85, 0, -0.1], scale: 0.92, phase: 0.8, moves: [[2.7, DADAH, 11, 0.75]], blinks: [1.1, 3.1] }),
};
/** Melambai dengan telapak terbuka menghadap kamera dari `a` sampai akhir. */
const lambai = (n, side, a, t, lebar) => { const k = smooth(a, a + 0.3, t), s = side === 'L' ? 1 : -1; if (k > 0.5) touch(models[n], side, undefined, { bentuk: 'buka', telapak: [0, -0.1, 1], jari: [0.2 * s + lebar * Math.sin((t - a) * 10), 1, 0.05], k }); };

export function renderAt(t) {
  for (const [name, a] of Object.entries(actors)) { models[name].rotation.x = models[name].rotation.z = 0; a.update(t, { mouth: name === 'tara' ? 'flat' : 'smile' }); }
  frameCamera(camera, [[0, 0, 5.9, 17], [DURATION, 0, 5.9, 16.4]], t);
  scene.updateMatrixWorld();
  lambai('gitu', 'L', 2.2, t, 0.38); lambai('tara', 'R', 2.7, t, 0.2);
  scene.updateMatrixWorld();
  draw();
  g.drawImage(renderer.domElement, 0, 0);
  barisKartu(KARTU.map((k) => ({ ikon: k.ikon, nama: k.nama, muncul: t < k.at ? 0 : pop(k.at, t) })), { y: 700 });
  merek(W / 2, 400, 780, pop(0.3, t, 0.32));
  wipe(0, t);
}
