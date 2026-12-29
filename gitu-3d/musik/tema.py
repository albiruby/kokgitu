"""Lagu tema KOK GITU? Melodi dan aransemen asli; bunyi alat musiknya FluidR3 GM (lisensi MIT).

Pakai: python3 tema.py <folder keluaran> [nama ...]
Butuh: fluidsynth, fluid-soundfont-gm, ffmpeg, dan paket python `mido`.

Motif pertanyaan "kok gi-tu?" = tiga nada naik (G A D). Jawaban Tara = tiga nada rendah yang sama persis.
"""
import random, subprocess, sys, os
import mido

SF2 = '/usr/share/sounds/sf2/FluidR3_GM.sf2'
N = {'C': 0, 'C#': 1, 'Db': 1, 'D': 2, 'Eb': 3, 'E': 4, 'F': 5, 'F#': 6, 'Gb': 6, 'G': 7, 'G#': 8, 'Ab': 8, 'A': 9, 'Bb': 10, 'B': 11}

# melodi: tiap bar berisi (nada, posisi dalam ketukan 1/8, panjang dalam 1/8)
A = [
    [('G4', 0, 1), ('A4', 1, 1), ('D5', 2, 2), ('C5', 5, 1), ('A4', 6, 1), ('G4', 7, 1)],
    [('A4', 6, 1), ('B4', 7, 1)],
    [('A4', 0, 1), ('C5', 1, 1), ('E5', 2, 2), ('D5', 5, 1), ('C5', 6, 1), ('A4', 7, 1)],
    [('G4', 6, 1), ('B4', 7, 1)],
    [('G4', 0, 1), ('A4', 1, 1), ('C5', 2, 1), ('E5', 3, 1), ('G5', 4, 2), ('F#5', 7, 1)],
    [('E5', 0, 1), ('D5', 1, 1), ('B4', 2, 1), ('G#4', 3, 1), ('E4', 4, 2), ('G#4', 6, 1), ('B4', 7, 1)],
    [('C5', 0, 1), ('E5', 1, 1), ('A5', 2, 2), ('F#5', 4, 1), ('D5', 5, 1), ('C5', 6, 1), ('A4', 7, 1)],
    [('B4', 0, 1), ('D5', 1, 1), ('G5', 2, 1), ('G4', 5, 1), ('A4', 6, 1), ('D5', 7, 1)],
]
B = [
    [('A5', 0, 3), ('G5', 3, 1), ('F5', 4, 2), ('C5', 6, 2)],
    [('Ab5', 0, 3), ('G5', 3, 1), ('F5', 4, 2), ('D5', 6, 2)],
    [('G5', 0, 3), ('E5', 3, 1), ('C5', 4, 1), ('D5', 5, 1), ('E5', 6, 2)],
    [('E5', 0, 1), ('C#5', 1, 1), ('A4', 2, 1), ('G4', 3, 1)],
    [('F4', 0, 1), ('A4', 1, 1), ('C5', 2, 1), ('E5', 3, 1), ('D5', 4, 2), ('C5', 6, 1), ('A4', 7, 1)],
    [('B4', 0, 1), ('D5', 1, 1), ('F5', 2, 1), ('A5', 3, 1), ('G5', 4, 2), ('F5', 6, 1), ('D5', 7, 1)],
    [('E5', 0, 1), ('C5', 1, 1), ('E5', 2, 1), ('G5', 3, 1), ('C6', 4, 3)],
    [('B5', 0, 1), ('G4', 3, 1), ('A4', 4, 1), ('D5', 5, 2)],
]
# jawaban datar: bar -> posisi
JAWAB = {1: (2, 3, 4), 3: (2, 3, 4), 11: (5, 6, 7), 15: ()}
STOP = {7: 3, 15: 1}  # semua berhenti sesudah posisi ini, sisanya melodi sendirian

# akor: (bas, nada akor); dua akor berarti ganti di tengah bar
CERIA = ['C:E G A', 'A:G C# E', 'D:F A C', 'G:F A B', 'C:E G A', 'E:D G# B', 'A:G C E|D:F# A C', 'G:F A B',
         'F:A C E', 'F:Ab C D', 'E:G C E', 'A:G C# E', 'D:F A C', 'G:F A B', 'C:E G A', 'G:F A B']
MINOR = ['C:Eb G A', 'Ab:Gb C Eb', 'F:Ab C Eb', 'G:F Ab B', 'C:Eb G Bb', 'G:F B Eb', 'Ab:C Eb Ab|D:F# Ab C', 'G:F Ab B',
         'F:Ab C Eb', 'F:Ab C D', 'C:Eb G C', 'Ab:G C Eb', 'D:F Ab C', 'G:F Ab B', 'C:Eb G C', 'G:F Ab B']
MIMPI = ['C:E G B', 'A:G C E', 'F:A C E', 'G:D A B', 'C:E G B', 'E:G B D', 'A:G C E|D:F# A C', 'G:D A C',
         'F:A C E', 'F:Ab C G', 'E:G C E', 'A:G C E', 'D:F A C', 'G:F A B', 'C:E G B', 'G:F A B']
KE_MINOR = {'E': 'Eb', 'A': 'Ab', 'C#': 'C', 'G#': 'G'}
KE_MIMPI = {'C#': 'C', 'G#': 'G'}

# alat musik GM (0-127), geser oktaf, keras, pan
VERSI = {
    'tema-utama': dict(bpm=104, swing=.58, akor=CERIA, mel=[(12, 0, 92, 64), (45, 0, 78, 50)], mel2=[(71, 0, 80, 72), (9, 1, 42, 40)],
                       jawab=(70, 0, 96), bas=(32, 0, 88), iring=(45, 0, 58, 84), gaya='oom', drum='sikat'),
    'hidden-systems': dict(bpm=98, swing=.5, akor=MINOR, ganti=KE_MINOR, mel=[(45, 0, 98, 58), (11, 0, 62, 74)], mel2=[(71, -1, 90, 70), (11, 0, 50, 46)],
                           jawab=(70, -1, 100), bas=(32, 0, 94), iring=(12, 0, 48, 88), gaya='detik', drum='jam'),
    'human-behavior': dict(bpm=100, swing=.6, akor=CERIA, mel=[(78, 1, 66, 60), (24, 0, 82, 74)], mel2=[(73, 0, 74, 58), (24, 0, 70, 78)],
                           jawab=(58, 0, 74), bas=(32, 0, 86), iring=(24, 0, 60, 44), gaya='petik', drum='jentik'),
    'what-if': dict(bpm=84, swing=.5, akor=MIMPI, ganti=KE_MIMPI, mel=[(8, 0, 98, 60), (46, 0, 72, 76)], mel2=[(73, 0, 78, 60), (8, 1, 52, 80)],
                    jawab=(71, 0, 70), bas=(32, 0, 74), iring=(46, 0, 54, 44), gaya='arus', drum='bintang', alas=(89, 46)),
    'consumerism': dict(bpm=112, swing=.5, akor=CERIA, mel=[(11, 0, 92, 58), (4, 0, 58, 74)], mel2=[(73, 0, 80, 58), (11, 0, 60, 74)],
                        jawab=(66, 0, 78), bas=(33, 0, 86), iring=(4, 0, 56, 80), gaya='bosa', drum='bosa'),
    'invisible-jobs': dict(bpm=92, swing=.64, akor=CERIA, mel=[(71, -1, 90, 58), (45, 0, 80, 74)], mel2=[(70, 0, 92, 58), (12, 0, 66, 76)],
                           jawab=(57, 0, 78), bas=(58, 0, 84), iring=(45, 0, 62, 86), gaya='oom', drum='langkah'),
}
E8 = 240  # satu ketukan 1/8


def midi(name, base=None):
    k, o = (name[:-1], int(name[-1])) if base is None else (name, base)
    return N[k] + 12 * (o + 1)


def dekat(name, low):
    """nada terdekat di atas `low`"""
    m = N[name] + 12
    while m < low: m += 12
    return m


def susun(v):
    rnd = random.Random(7)
    ev = []  # (tick, urutan, pesan)
    ch = iter([0, 1, 2, 3, 4, 5, 6, 7, 8, 10, 11])
    waktu = lambda bar, p: bar * 8 * E8 + (int(p) // 2) * 2 * E8 + (int(2 * E8 * v['swing']) if int(p) % 2 else 0) + int((p % 1) * E8)

    def alat(prog, pan, gema=40):
        c = next(ch)
        ev.append((0, 0, mido.Message('program_change', channel=c, program=prog)))
        for cc, x in ((10, pan), (91, gema), (93, 0)): ev.append((0, 0, mido.Message('control_change', channel=c, control=cc, value=x)))
        return c

    def nada(c, m, bar, p, lama, keras, goyang=8):
        t = max(0, waktu(bar, p) + rnd.randint(-goyang // 2, goyang))
        k = max(1, min(127, keras + rnd.randint(-5, 5)))
        ev.append((t, 2, mido.Message('note_on', channel=c, note=m, velocity=k)))
        ev.append((t + int(lama * E8), 1, mido.Message('note_off', channel=c, note=m)))

    ganti = v.get('ganti', {})
    ubah = lambda n: ganti.get(n[:-1], n[:-1]) + n[-1]
    lagu = A + B
    for bagian, mulai in (('mel', 0), ('mel2', 8)):
        for prog, okt, keras, pan in v[bagian]:
            c = alat(prog, pan, 55)
            tiup = 64 <= prog <= 79
            for b in range(mulai, mulai + 8):
                for n, p, l in lagu[b]:
                    aksen = 8 if p % 4 == 0 else 0
                    nada(c, midi(ubah(n)) + 12 * okt, b, p, l * (.92 if tiup else 1.1), keras + aksen)
    # jawaban datar Tara: satu nada yang sama tiga kali, tanpa naik turun
    prog, okt, keras = v['jawab']; c = alat(prog, 64, 45)
    for b, ps in JAWAB.items():
        for i, p in enumerate(ps):
            q = midi(ubah({1: 'E3', 3: 'D3', 11: 'E3'}[b])) + 12 * okt
            nada(c, q, b, p, .55 if i < len(ps) - 1 else .8, keras, 4)

    cb, ci = alat(v['bas'][0], 64, 18), alat(v['iring'][0], v['iring'][3], 45)
    ca = alat(v['alas'][0], 64, 70) if v.get('alas') else None
    for b, teks in enumerate(v['akor']):
        bagian = teks.split('|'); batas = STOP.get(b, 8)
        for i, a in enumerate(bagian):
            bas, isi = a.split(':'); isi = isi.split(); dari, sampai = (0, 8) if len(bagian) == 1 else (4 * i, 4 * i + 4)
            r = dekat(bas, 28 if v['bas'][0] != 58 else 33); lima = r + 7 if r + 7 < 48 else r - 5
            voc = sorted(dekat(n, 55 if v['iring'][1] == 0 else 60) for n in isi)
            if ca is not None:
                for m in voc: nada(ca, m, b, dari, sampai - dari, v['alas'][1])
            for p in range(dari, sampai):
                if p >= batas: break
                kuat = v['bas'][2]
                g = v['gaya']
                if g in ('oom', 'petik'):
                    if p == dari: nada(cb, r, b, p, 1.3, kuat)
                    elif p == 4: nada(cb, lima, b, p, 1.3, kuat - 6)
                    elif p == 7 and b % 4 == 3: nada(cb, r + 2, b, p, .8, kuat - 14)
                if g == 'detik':
                    if p in (0, 3, 6) and p < sampai: nada(cb, r if p != 3 else r + 12, b, p, 1.0, kuat - (0 if p == 0 else 10))
                    if p % 2 == 1: nada(ci, voc[(p // 2) % 3] + 12, b, p, .8, v['iring'][2] - (6 if p % 4 == 1 else 0))
                if g == 'arus':
                    if p == dari: nada(cb, r, b, p, 3.6 if sampai - dari > 4 else 2.6, kuat)
                    pola = [voc[0], voc[1], voc[2], voc[0] + 12, voc[2], voc[1], voc[2], voc[0] + 12]
                    nada(ci, pola[p], b, p, 2, v['iring'][2] - (0 if p % 4 == 0 else 8))
                if g == 'bosa':
                    if p in (0, 3, 4, 7): nada(cb, r if p in (0, 7) else lima, b, p, .9, kuat - (10 if p in (3, 7) else 0))
                    if p in ((0, 3, 6) if b % 2 == 0 else (2, 5)):
                        for m in voc: nada(ci, m, b, p, .9, v['iring'][2])
                if g == 'oom' and p in (2, 6):
                    for m in voc: nada(ci, m, b, p, .7, v['iring'][2])
                if g == 'petik' and p in (2, 3, 6):
                    for j, m in enumerate(voc): nada(ci, m, b, p + j * .05, 1.1, v['iring'][2] - (12 if p == 3 else 0), 4)

    # drum
    kit = {'sikat': 40, 'jentik': 40, 'langkah': 0, 'jam': 0, 'bosa': 0, 'bintang': 48}[v['drum']]
    ev.append((0, 0, mido.Message('program_change', channel=9, program=kit)))
    ev.append((0, 0, mido.Message('control_change', channel=9, control=91, value=30)))
    for b in range(16):
        batas = STOP.get(b, 8)
        for p in range(8):
            if p >= batas: break
            d = lambda n, k: nada(9, n, b, p, .5, k, 6)
            g = v['drum']
            if g in ('sikat', 'jentik'):
                if p % 4 == 0: d(36, 58)
                if p in (2, 6): d(39 if g == 'sikat' else 37, 46)
                d(70 if g == 'sikat' else 69, 30 if p % 2 else 40)
                if b % 8 == 6 and p in (5, 7): d(76, 48)
            if g == 'jam':
                d(76 if p % 2 == 0 else 77, 46 if p % 4 == 0 else 30)
                if p == 0: d(36, 60)
                if p == 4 and b >= 8: d(37, 44)
            if g == 'bintang':
                if p == 0 and b % 2 == 0: d(81, 44)
                if p == 0: d(36, 40)
                if b >= 8: d(70, 24 if p % 2 else 32)
            if g == 'bosa':
                d(70, 28 if p % 2 else 40)
                if p in ((0, 3, 6) if b % 2 == 0 else (2, 4)): d(75, 46)
                if p in (0, 4): d(36, 56)
            if g == 'langkah':
                if p % 4 == 0: d(76, 58)
                if p % 4 == 2: d(77, 50)
                if p == 0: d(36, 62)
                if p in (3, 7): d(70, 34)
        if b in (0, 8): nada(9, 81, b, 0, .5, 40)
    return ev


def buat(nama, out):
    v = VERSI[nama]; ev = sorted(susun(v), key=lambda e: (e[0], e[1]))
    f = mido.MidiFile(ticks_per_beat=2 * E8); tr = mido.MidiTrack(); f.tracks.append(tr)
    tr.append(mido.MetaMessage('set_tempo', tempo=mido.bpm2tempo(v['bpm'])))
    last = 0
    for t, _, m in ev: tr.append(m.copy(time=t - last)); last = t
    mid, wav, mp3 = (os.path.join(out, nama + x) for x in ('.mid', '.wav', '.mp3')); f.save(mid)
    subprocess.run(['fluidsynth', '-ni', '-g', '0.7', '-r', '48000', '-o', 'synth.reverb.room-size=0.45', '-o', 'synth.reverb.level=0.5', '-o', 'synth.chorus.active=0',
                    '-F', wav, SF2, mid], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, stdin=subprocess.DEVNULL)
    lama = 16 * 4 * 60 / v['bpm']
    # rapikan: buang dengung rendah, beri ruang, samakan keras
    olah = f'highpass=f=45,acompressor=threshold=-20dB:ratio=2:attack=15:release=160,loudnorm=I=-16:TP=-1.5:LRA=9,atrim=0:{lama + 2.2:.3f},afade=t=out:st={lama + .6:.3f}:d=1.6'
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', wav, '-af', olah, '-ar', '48000', '-b:a', '192k', mp3], check=True, stdin=subprocess.DEVNULL)
    os.remove(wav); os.remove(mid)
    print(f'{nama}: {lama:.2f} dtk per putaran')


if __name__ == '__main__':
    out = sys.argv[1]; os.makedirs(out, exist_ok=True)
    for n in sys.argv[2:] or VERSI: buat(n, out)
