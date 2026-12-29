"""Cari frame rusak (hitam atau loncat) di video hasil render: python3 gitu-3d/kedip.py <video.mp4> ...
Keluaran: nama, jumlah frame, jumlah yang rusak, contoh nomor frame. Butuh ffmpeg."""
import os, subprocess, sys


def cek(video):
    cmd = ['ffmpeg', '-v', 'error', '-i', video, '-vf', 'scale=18:32,format=gray', '-f', 'rawvideo', '-']
    data = subprocess.run(cmd, capture_output=True, stdin=subprocess.DEVNULL, check=True).stdout
    n = len(data) // 576
    f = [data[i * 576:(i + 1) * 576] for i in range(n)]
    beda = lambda a, b: sum(abs(x - y) for x, y in zip(a, b)) / 576
    return n, [i for i in range(1, n - 1) if beda(f[i], f[i - 1]) > 25 and beda(f[i], f[i + 1]) > 25 and beda(f[i - 1], f[i + 1]) < 12]


for v in sys.argv[1:]:
    n, rusak = cek(v)
    print(os.path.basename(v), n, len(rusak), rusak[:6], flush=True)
