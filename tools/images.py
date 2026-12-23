"""uv run --no-project --with pillow --with numpy python tools/images.py
من photos/*.webp (1400×1000) بيطلع: h/ للواجهة، t/ للكروت، r/ مصغّرة بتظهر فورًا، og/ للمشاركة. وبيشيل خط الأرضية المدمج تحت العجل."""
from pathlib import Path
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from PIL import Image, ImageFilter
P = Path('photos')

def clean(f):
    a = np.asarray(Image.open(f).convert('RGBA')).astype(np.float32)
    al = np.clip((a[..., 3] - 24) * 255 / 215, 0, 255)            # حافة أنضف من غير هالة
    solid = al > 40; h = al.shape[0]; cols = np.where(solid.any(0))[0]; rows = np.where(solid.any(1))[0]
    # أرضية مدمجة = صف في آخر 4% عرضه مليان تقريبًا زي عرض السكوتر كله (العجل لوحده عمره ما يعمل كده)
    wide = [y for y in range(rows[-1] - int(h * .04), rows[-1] + 1) if solid[y].sum() > .7 * (cols[-1] - cols[0])]
    if wide:
        cut = wide[0]; al[cut:] = 0; d = rows[-1] - cut + 1
        al = np.roll(al, d, 0); a = np.roll(a, d, 0); al[:d] = 0
    rgb = a[..., :3]; m = al > 200; lum = rgb[m].mean() if m.any() else 128
    if lum < 75: rgb = 255 * (rgb / 255) ** .86                     # الأسود يبان تفاصيله في النور
    a = np.dstack([rgb, al]).clip(0, 255).astype(np.uint8); return Image.fromarray(a), len(wide)

def one(f):
    i, n = clean(f)
    for d, size, q in (('h', (1000, 714), 72), ('t', (560, 400), 78), ('r', (252, 180), 62)):
        (P / d).mkdir(exist_ok=True); i.resize(size, Image.LANCZOS).filter(ImageFilter.UnsharpMask(1, 40, 2)).save(P / d / f.name, quality=q, alpha_quality=80, method=6)
    og = Image.new('RGB', (1200, 630), '#eceae4'); s = i.resize((868, 620), Image.LANCZOS); og.paste(s, (166, 5), s)
    (P / 'og').mkdir(exist_ok=True); og.save(P / 'og' / f'{f.stem}.jpg', quality=84)
    return f.stem if n else None

if __name__ == '__main__':
    with ProcessPoolExecutor(6) as e: r = list(e.map(one, sorted(P.glob('*.webp')), chunksize=6))
    print(len(r), 'photos; floor removed:', *[x for x in r if x])
