"""Deriva mídia web de VideosLP; originais permanecem intactos.
Requer: imageio-ffmpeg, av e Pillow. --transcrever requer faster-whisper.
"""
import sys
import argparse
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / '.tools/media'))
import json
import subprocess
import av
import imageio_ffmpeg
from PIL import Image, ImageOps, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser(description='Prepara os registros a partir de uma pasta externa VideosLP.')
parser.add_argument('entrada', type=Path)
parser.add_argument('--transcrever', action='store_true')
args = parser.parse_args()
SOURCE = args.entrada.resolve()
if not SOURCE.is_dir():
    parser.error('A pasta de entrada não existe.')
OUT = ROOT / 'public/bastidores'
DOC = ROOT / 'docs/bastidores'
OUT.mkdir(parents=True, exist_ok=True)
DOC.mkdir(parents=True, exist_ok=True)
days = {'Sábado_28_11': '2026-11-28', 'Segunda': '2026-11-30', 'Terça': '2026-12-01', 'Quarta': '2026-12-02', 'Quinta': '2026-12-03', 'Sexta': '2026-12-04', 'Sábado_05_12': '2026-12-05'}
files = sorted((p for p in SOURCE.rglob('*.*') if p.suffix.lower() in ['.mp4', '.jpeg', '.jpg', '.png']), key=lambda p: (days[p.parent.name], p.name))

if args.transcrever:
    from faster_whisper import WhisperModel
    import numpy as np
    model = WhisperModel('small', device='cpu', compute_type='int8', download_root=str(ROOT / '.tools/models'), cpu_threads=6)
    for p in files:
        if p.suffix != '.mp4': continue
        target = DOC / (p.stem + '.json')
        if target.exists(): continue
        raw = subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(), '-v', 'error', '-i', str(p), '-f', 'f32le', '-ac', '1', '-ar', '16000', '-'], capture_output=True, check=True).stdout
        segments, info = model.transcribe(np.frombuffer(raw, dtype=np.float32), language='pt', vad_filter=True, beam_size=3)
        result = [{'start': s.start, 'end': s.end, 'text': s.text.strip()} for s in segments]
        target.write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding='utf-8')
        print(p.name, ' '.join(s['text'] for s in result), flush=True)
    sys.exit()

metadata = []
for p in files:
    video = p.suffix == '.mp4'
    stem = p.stem
    poster = OUT / (stem + '.webp')
    duration = 0
    if video:
        with av.open(str(p)) as c:
            duration = c.duration / av.time_base
        if not poster.exists():
            subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(), '-v', 'error', '-ss', str(min(2, duration / 3)), '-i', str(p), '-frames:v', '1', '-vf', 'scale=720:1280:force_original_aspect_ratio=decrease', '-y', str(poster)], check=True)
        dest = OUT / (stem + '.mp4')
        if not dest.exists():
            subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(), '-v', 'error', '-i', str(p), '-map', '0:v:0', '-map', '0:a:0?', '-vf', 'scale=720:1280:force_original_aspect_ratio=decrease:force_divisible_by=2', '-c:v', 'libx264', '-preset', 'fast', '-crf', '25', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '96k', '-movflags', '+faststart', '-y', str(dest)], check=True)
    else:
        img = ImageOps.exif_transpose(Image.open(p)).convert('RGB')
        img.thumbnail((1440, 1440))
        img.save(poster, quality=85)
    with Image.open(poster) as img:
        width, height = img.size
    metadata.append({'id': stem, 'date': days[p.parent.name], 'kind': 'video' if video else 'image', 'journey': 'part' in stem, 'src': '/bastidores/' + stem + ('.mp4' if video else '.webp'), 'poster': '/bastidores/' + stem + '.webp', 'duration': round(duration), 'width': width, 'height': height, 'original': 'VideosLP/' + p.relative_to(SOURCE).as_posix()})
    print(p.name, round(duration), flush=True)

(ROOT / 'src/bastidores/midia.json').write_text(json.dumps(metadata, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
# Prancha de contato para revisar TODOS os registros.
sheet = Image.new('RGB', (1000, ((len(metadata) + 4) // 5) * 290), '#f6f5fa')
draw = ImageDraw.Draw(sheet)
for i, item in enumerate(metadata):
    img = Image.open(OUT / (item['id'] + '.webp'))
    img.thumbnail((184, 250))
    x, y = (i % 5) * 200, (i // 5) * 290
    sheet.paste(img, (x + (200-img.width)//2, y))
    draw.text((x+8, y+254), item['id'], fill='#221f33')
    draw.text((x+8, y+270), item['date'], fill='#635e73')
(ROOT / '.tools').mkdir(exist_ok=True)
sheet.save(ROOT / '.tools/contato.jpg')
