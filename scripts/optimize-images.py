"""Gera as versões otimizadas das imagens em public/img a partir de assets/.
Rode de novo sempre que trocar ou adicionar uma imagem:  python3 scripts/optimize-images.py
"""
from pathlib import Path
from PIL import Image
import shutil
import sys

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets"
OUT = ROOT / "public" / "img"
if "--portfolio" in sys.argv:
    (OUT / "portfolio").mkdir(parents=True, exist_ok=True)

# Portfólio: 320, 480 e 960 px de largura (grade) + 1600 px (lightbox)
# o portfólio está fora do site: pra voltar, rode com --portfolio
for f in sorted((SRC / "portfolio").glob("*.webp")) if "--portfolio" in sys.argv else []:
    im = Image.open(f).convert("RGB")
    for label, w in (("320", 320), ("480", 480), ("960", 960), ("full", min(1600, im.width))):
        h = round(im.height * w / im.width)
        im.resize((w, h), Image.LANCZOS).save(OUT / "portfolio" / f"{f.stem}-{label}.webp", quality=80, method=6)
    print("ok", f.name, im.size)

# Logo assinatura recortada (sem a borda preta enorme) para menu e rodapé
sig = Image.open(SRC / "logo" / "ebm-logo-assinatura.png").convert("RGBA")
px = sig.load()
bg = px[5, 5]
mask = Image.new("L", sig.size, 0)
mp = mask.load()
for y in range(sig.height):
    for x in range(sig.width):
        r, g, b, a = px[x, y]
        if abs(r - bg[0]) + abs(g - bg[1]) + abs(b - bg[2]) > 30:
            mp[x, y] = 255
box = mask.getbbox()
pad = 24
box = (max(box[0] - pad, 0), max(box[1] - pad, 0), min(box[2] + pad, sig.width), min(box[3] + pad, sig.height))
crop = sig.crop(box)
# torna o fundo transparente (o fundo do site já é preto)
data = []
for r, g, b, a in list(crop.getdata()):
    d = max(r - bg[0], g - bg[1], b - bg[2], 0)
    alpha = min(255, d * 4)
    data.append((r, g, b, alpha))
crop.putdata(data)
for w in (220, 440):
    h = round(crop.height * w / crop.width)
    crop.resize((w, h), Image.LANCZOS).save(OUT / f"ebm-assinatura-{w}.webp", quality=90, method=6)
print("assinatura", crop.size)

# Fallback do 3D
fb = Image.open(SRC / "logo" / "ebm-logo-transparente.png").convert("RGBA")
for w in (600, 1000):
    h = round(fb.height * w / fb.width)
    fb.resize((w, h), Image.LANCZOS).save(OUT / f"ebm-logo-{w}.webp", quality=85, method=6)

# Ícones e Open Graph
shutil.copy(SRC / "logo" / "favicon.svg", ROOT / "public" / "favicon.svg")
Image.open(SRC / "logo" / "ebm-logo-fundo-preto.png").convert("RGB").resize((180, 180), Image.LANCZOS).save(ROOT / "public" / "apple-touch-icon.png")
print("pronto")
