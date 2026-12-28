// Gerbang sebelum render.
//   node gitu-3d/cek.mjs              cek aturan semua episode (tanpa browser)
//   node gitu-3d/cek.mjs hotel        cek aturan + lembar cuplikan satu episode: preview/cuplikan-hotel.jpg
// Cuplikan memakai Playwright. Tanpa internet, isi THREE_LIB dengan folder node_modules yang berisi three.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url)), salah = [];
const { PROP_REGISTRY, spek } = await import('./properti.js'); // melempar error kalau ada data properti yang keliru
const MESIN = new Set(['properti.js', 'pegang.js', 'gitu.js', 'ikon.js', 'episode.js']), files = fs.readdirSync(ROOT).filter((f) => f.endsWith('.js'));
const terpakai = new Set();

for (const [id, p] of Object.entries(PROP_REGISTRY)) if (!fs.existsSync(path.join(ROOT, p.assetSrc.split('#')[0]))) salah.push(`properti.js: aset "${id}" tidak ada (${p.assetSrc})`);
for (const f of files) {
  const isi = fs.readFileSync(path.join(ROOT, f), 'utf8'), baris = (i) => isi.slice(0, i).split('\n').length, lapor = (i, s) => salah.push(`${f}:${baris(i)} ${s}`);
  if (MESIN.has(f)) continue;
  for (const m of isi.matchAll(/\b(?:grab|pegangProp)\(([^,()]+), '([LR])', (\w+)([^;]{0,60})/g)) {
    const q = m[4].match(/^, '(\w+)', '(\w+)'/);
    if (!q) { lapor(m.index, 'benda dipegang tanpa nama properti dan grip'); continue; }
    terpakai.add(q[1]); try { spek(q[1], q[2], m[2]); } catch (e) { lapor(m.index, e.message); }
  }
  for (const m of isi.matchAll(/bentuk: '(genggam|sangga|jepit)/g)) lapor(m.index, `bentuk "${m[1]}" ditulis langsung; daftarkan bendanya di properti.js`);
  for (const m of isi.matchAll(/import \{[^}]*\bhold\b[^}]*\} from '\.\/pegang\.js'/g)) lapor(m.index, 'pakai pegangProp, bukan hold');
}
for (const id of Object.keys(PROP_REGISTRY)) if (!terpakai.has(id)) salah.push(`properti.js: "${id}" terdaftar tapi tidak dipakai`);
if (salah.length) { console.error(`GAGAL, ${salah.length} pelanggaran:\n- ${salah.join('\n- ')}`); process.exit(1); }
console.log(`Aturan aman: ${files.length} berkas, ${terpakai.size} properti.`);

const ep = process.argv[2];
if (ep) {
  const { chromium } = createRequire(import.meta.url)('playwright'), LIB = process.env.THREE_LIB;
  const T = { '.js': 'text/javascript', '.wav': 'audio/wav', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage();
  const galat = new Promise((_, tolak) => p.on('pageerror', tolak)); galat.catch(() => {});
  const peta = fs.readFileSync(path.join(ROOT, 'video.html'), 'utf8').match(/<script type="importmap">[\s\S]*?<\/script>/)[0];
  await p.route('**/*', (r) => {
    const u = new URL(r.request().url()), n = decodeURIComponent(u.pathname);
    if (n === '/cek.html') return r.fulfill({ contentType: 'text/html', body: `${peta}<script type="module">import * as M from './${ep}.js'; window.M = M; window.siap = true;</script>` });
    const f = u.host === 'localhost:8765' ? path.join(ROOT, n) : LIB && u.host === 'cdn.jsdelivr.net' ? path.join(LIB, n.replace(/^\/npm\//, '').replace(/^(@?[^@]+)@[^/]+/, '$1')) : null;
    if (!f) return r.continue();
    return fs.existsSync(f) && fs.statSync(f).isFile() ? r.fulfill({ contentType: T[path.extname(f)] || 'text/plain', headers: { 'access-control-allow-origin': '*' }, body: fs.readFileSync(f) }) : r.fulfill({ status: 404, body: '' });
  });
  try {
    await p.goto('http://localhost:8765/cek.html'); await Promise.race([p.waitForFunction('window.siap', null, { timeout: 120000 }), galat]);
    const url = await Promise.race([galat, p.evaluate(() => { // satu gambar di tengah tiap kalimat
      const { S, E } = M.CUES, ts = [0.4, ...Object.keys(S).map((k) => (S[k] + E[k]) / 2)].sort((x, y) => x - y), N = 6, c = document.createElement('canvas'); c.width = N * 324; c.height = Math.ceil(ts.length / N) * 576; const g = c.getContext('2d');
      ts.forEach((t, i) => { M.renderAt(t); const x = i % N * 324, y = Math.floor(i / N) * 576; g.drawImage(M.canvas, x, y, 324, 576); g.fillStyle = '#000'; g.fillRect(x, y, 70, 24); g.fillStyle = '#fff'; g.font = '16px sans-serif'; g.fillText(t.toFixed(2), x + 8, y + 17); }); return c.toDataURL('image/jpeg', 0.9);
    })]);
    fs.mkdirSync(path.join(ROOT, 'preview'), { recursive: true }); const out = path.join(ROOT, 'preview', `cuplikan-${ep}.jpg`); fs.writeFileSync(out, Buffer.from(url.split(',')[1], 'base64'));
    console.log(`${out}\nLihat sendiri: benda melayang? grip salah jenis? ikon mepet tepi? garis luar belang?`);
  } catch (e) { console.error('GAGAL membuka episode:', e.message); process.exitCode = 1; }
  await b.close();
}
