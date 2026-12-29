// Musik latar: tiap kategori punya satu versi lagu tema. Aturannya ada di dokumen/bunyi.md.
import { RATE, CAP } from './alat.js';

// tempo tiap versi; satu putaran = 16 bar. Harus sama dengan VERSI di musik/tema.py
const BPM = { 'tema-utama': 104, 'hidden-systems': 98, 'human-behavior': 100, 'what-if': 84, consumerism: 112, 'invisible-jobs': 92 };
const ISI = {
  'tema-utama': ['teaser', 'outro'],
  'hidden-systems': ['atm', 'toilet', 'barcode', 'lampu', 'lift', 'paket', 'qris'],
  'human-behavior': ['getar', 'video', 'lagu', 'pintu', 'menguap', 'waktu'],
  'what-if': ['bulan', 'bumi', 'gravitasi', 'internet', 'penyerbuk', 'tidur'],
  consumerism: ['gratis', 'keripik', 'supermarket', 'ukuran'],
  'invisible-jobs': ['foley', 'kopi', 'bersih', 'ketiak', 'perosotan', 'hotel'],
};
export const VERSI = Object.fromEntries(Object.entries(ISI).flatMap(([v, eps]) => eps.map((ep) => [ep, v])));

const DASAR = 0.32, TURUN = 0.55; // keras musik saat hening, dan pengalinya saat ada yang bicara

/** Campur suara episode (satu kanal) dengan musik kategorinya. Hasil: dua kanal berselang-seling, siap dikodekan. */
export async function denganMusik(ep, voice, { S, E }, duration) {
  const nama = VERSI[ep];
  if (!nama) throw new Error(`Episode ${ep} belum punya kategori musik di musik.js`);
  const ctx = new OfflineAudioContext(2, voice.length, RATE);
  const lagu = await ctx.decodeAudioData(await (await fetch(`musik/${nama}.mp3`)).arrayBuffer());
  const bar = 240 / BPM[nama], putaran = 16 * bar;
  const main = (at, dari, sampai, tutup) => {
    const g = ctx.createGain(); g.gain.setValueAtTime(DASAR, at); g.gain.setValueAtTime(DASAR, Math.max(at, sampai - tutup)); g.gain.linearRampToValueAtTime(0, sampai);
    const n = ctx.createBufferSource(); n.buffer = lagu; n.connect(g); g.connect(ctx.destination); n.start(at, dari); n.stop(sampai);
  };
  if (S.hal === undefined) return lepas(ctx, lagu, voice, putaran, duration); // outro: tidak ada ucapan
  // pembuka: dari awal lagu, berhenti sebelum tarikan napas "Bentar, bongkar dulu!"
  const henti = S.kaget ?? S.kokgitu;
  main(0, 0, henti - 0.02, 0.18);
  // sesudahnya: bar terakhir jatuh tepat di cap logo, jadi motif tiga nada selalu menutup video
  const akhir = S.hal + CAP + bar, setengah = bar / 2;
  let mulai = akhir - Math.round((akhir - (E.kokgitu + 0.45)) / setengah) * setengah;
  if (mulai < E.kokgitu + 0.1) mulai += setengah;
  for (let selesai = akhir; selesai > mulai + 1e-6; selesai -= putaran) {
    const at = Math.max(mulai, selesai - putaran), ujung = selesai === akhir ? duration : selesai;
    main(at, at - (selesai - putaran), ujung, selesai === akhir ? 0.5 : 0.01);
  }
  const musik = await ctx.startRendering(), kiri = musik.getChannelData(0), kanan = musik.getChannelData(1);
  // musik mengecil halus selama ada suara, lalu kembali
  const LANGKAH = 480, keras = new Float32Array(Math.ceil(voice.length / LANGKAH) + 1).fill(1);
  let g = 1;
  for (let k = 0; k < keras.length; k++) {
    let sum = 0;
    for (let i = k * LANGKAH; i < Math.min(voice.length, (k + 1) * LANGKAH); i++) sum += voice[i] ** 2;
    const tuju = Math.sqrt(sum / LANGKAH) > 0.02 ? TURUN : 1;
    g += (tuju - g) * (tuju < g ? 0.25 : 0.025);
    keras[k] = g;
  }
  const out = new Float32Array(voice.length * 2), batas = (x) => (Math.abs(x) < 0.85 ? x : Math.sign(x) * (0.85 + 0.13 * Math.tanh((Math.abs(x) - 0.85) / 0.13)));
  for (let i = 0; i < voice.length; i++) {
    const k = Math.floor(i / LANGKAH), f = i / LANGKAH - k, a = keras[k] + (keras[k + 1] - keras[k]) * f;
    out[2 * i] = batas(voice[i] + kiri[i] * a); out[2 * i + 1] = batas(voice[i] + kanan[i] * a);
  }
  return out;
}

/** Klip tanpa ucapan: ujung putaran lagu, jadi motif tiga nada menutupnya. */
async function lepas(ctx, lagu, voice, putaran, duration) {
  const g = ctx.createGain(); g.gain.setValueAtTime(0, 0); g.gain.linearRampToValueAtTime(0.6, 0.15); g.gain.setValueAtTime(0.6, duration - 0.3); g.gain.linearRampToValueAtTime(0, duration);
  const n = ctx.createBufferSource(); n.buffer = lagu; n.connect(g); g.connect(ctx.destination); n.start(0, putaran - duration); n.stop(duration);
  const musik = await ctx.startRendering(), kiri = musik.getChannelData(0), kanan = musik.getChannelData(1), out = new Float32Array(voice.length * 2);
  for (let i = 0; i < voice.length; i++) { out[2 * i] = Math.max(-0.98, Math.min(0.98, kiri[i] + voice[i])); out[2 * i + 1] = Math.max(-0.98, Math.min(0.98, kanan[i] + voice[i])); }
  return out;
}
