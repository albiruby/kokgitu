"""Buat suara karakter lewat Gemini API dari laporan-vo.md, simpan ke episode/<Folder>/audio/semua.wav.
  python gitu-3d/vo.py --cek          baca semua naskah saja, tanpa memanggil API
  python gitu-3d/vo.py Teaser QRIS    episode tertentu
  python gitu-3d/vo.py                semua yang belum punya rekaman, urut jadwal tayang
Kunci dibaca dari variabel GEMINI_API_KEY; jangan pernah ditulis di berkas ini."""
import base64, json, os, pathlib, re, sys, time, urllib.error, urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
EPISODE = ROOT / 'episode'
MODEL = 'gemini-3.8-flash-tts'
SUARA = {'Gitu': 'Puck', 'Tara': 'Achernar'}


def naskah(folder):
    isi = (EPISODE / folder / 'laporan-vo.md').read_text(encoding='utf-8')
    gaya = dict(re.findall(r'\*\*Style (\w+):\*\*\s*(.+)', isi))
    blok = re.findall(r'^###\s+Blok\s+\d+,\s*(\w+)[^\n]*\n+```text\n(.*?)\n```', isi, re.M | re.S)
    jumlah = len(re.findall(r'^###\s+Blok\s+\d+', isi, re.M))
    if not blok or len(blok) != jumlah:
        raise ValueError(f'{folder}: terbaca {len(blok)} dari {jumlah} blok')
    for siapa, _ in blok:
        if siapa not in SUARA or siapa not in gaya:
            raise ValueError(f'{folder}: pembicara atau Style "{siapa}" tidak dikenal')
    return [(siapa, teks.strip(), gaya[siapa].strip()) for siapa, teks in blok]


def daftar():
    status = (ROOT / 'dokumen' / 'status.md').read_text(encoding='utf-8')
    return [f for f in re.findall(r'^\|\s*\d+\s*\|\s*\[[^\]]*\]\(\.\./episode/([^)/]+)/?\)', status, re.M) if (EPISODE / f / 'laporan-vo.md').exists()]


def kunci():
    k = os.environ.get('GEMINI_API_KEY')
    if not k and sys.platform == 'win32':
        import winreg
        try:
            with winreg.OpenKey(winreg.HKEY_CURRENT_USER, 'Environment') as h:
                k = winreg.QueryValueEx(h, 'GEMINI_API_KEY')[0]
        except OSError:
            pass
    return (k or '').strip()


def cari_audio(x):
    if isinstance(x, dict):
        if isinstance(x.get('data'), str) and (x.get('type') == 'audio' or str(x.get('mime_type', '')).startswith('audio')):
            return x['data']
        x = list(x.values())
    if isinstance(x, list):
        for v in x:
            if found := cari_audio(v):
                return found
    return None


def rekam(blok, key):
    orang = list(dict.fromkeys(s for s, _, _ in blok))
    isi = [{'type': 'text', 'text': teks, 'annotations': [{'type': 'speech_metadata', 'style': gaya, **({'speaker': siapa} if len(orang) > 1 else {})}]} for siapa, teks, gaya in blok]
    suara = {'speakers': [{'speaker': s, 'voice': SUARA[s]} for s in orang]} if len(orang) > 1 else [{'voice': SUARA[orang[0]]}]
    body = {'model': MODEL, 'input': [{'type': 'user_input', 'content': isi}], 'response_format': {'type': 'audio'}, 'generation_config': {'speech_config': suara}}
    req = urllib.request.Request('https://generativelanguage.googleapis.com/v1beta/interactions', json.dumps(body).encode(), {'x-goog-api-key': key, 'Content-Type': 'application/json'})
    with urllib.request.urlopen(req, timeout=180) as r:
        data = cari_audio(json.load(r))
    if not data:
        raise ValueError('balasan tidak berisi audio')
    wav = base64.b64decode(data)
    if wav[:4] != b'RIFF':
        raise ValueError('audio bukan WAV')
    return wav


def main():
    arg = [a for a in sys.argv[1:] if a != '--cek']
    eps = arg or daftar()
    if '--cek' in sys.argv:
        for f in eps:
            b = naskah(f)
            baris = sum(len([p for p in t.split('\n') if p.strip()]) for _, t, _ in b)
            ada = 'sudah ada' if (EPISODE / f / 'audio' / 'semua.wav').exists() else 'belum'
            print(f'{f}: {len(b)} blok, {baris} kalimat, {"+".join(sorted({s for s, _, _ in b}))}, {ada}')
        print(len(eps), 'episode terbaca')
        return
    key = kunci()
    if not key:
        sys.exit('GEMINI_API_KEY belum diisi.')
    for f in eps:
        out = EPISODE / f / 'audio' / 'semua.wav'
        if out.exists():
            print(f, 'dilewati, sudah ada', flush=True)
            continue
        try:
            wav = rekam(naskah(f), key)
        except urllib.error.HTTPError as e:
            sys.exit(f'{f}: HTTP {e.code} {e.read().decode(errors="replace")[:600].replace(key, "***")}')
        out.parent.mkdir(exist_ok=True)
        out.write_bytes(wav)
        print(f, f'jadi, {(len(wav) - 44) / 48000:.1f} detik', flush=True)
        time.sleep(7)


if __name__ == "__main__":
    main()
