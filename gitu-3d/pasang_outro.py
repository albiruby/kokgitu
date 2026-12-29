"""Tempel outro di akhir video jadi: python gitu-3d/pasang_outro.py episode/Keripik/keripik.mp4 [video lain ...]

Hasilnya berkas baru <nama>-outro.mp4 di sebelah aslinya; video asli tidak diubah.
"""
import glob
import os
import pathlib
import shutil
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent
OUTRO = ROOT.parent / 'outro' / 'outro.mp4'


def cari_ffmpeg():
    ada = shutil.which('ffmpeg') or next(iter(glob.glob(os.path.expandvars(
        r'%LOCALAPPDATA%\Microsoft\WinGet\Packages\Gyan.FFmpeg*\ffmpeg*\bin\ffmpeg.exe'))), None)
    if not ada:
        sys.exit('ffmpeg tidak ketemu.')
    return ada


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    ffmpeg = cari_ffmpeg()
    rapikan = ''.join(f'[{i}:v]scale=1080:1920,fps=30,setsar=1,format=yuv420p[v{i}];'
                      f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo[a{i}];' for i in range(2))
    for nama in sys.argv[1:]:
        video = pathlib.Path(nama)
        hasil = video.with_name(f'{video.stem}-outro.mp4')
        subprocess.run([ffmpeg, '-v', 'error', '-y', '-i', str(video), '-i', str(OUTRO),
                        '-filter_complex', rapikan + '[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a]',
                        '-map', '[v]', '-map', '[a]', '-c:v', 'libx264', '-crf', '18', '-preset', 'medium',
                        '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', str(hasil)], check=True)
        print(hasil)


if __name__ == '__main__':
    main()
