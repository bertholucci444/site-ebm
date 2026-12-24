"""Monta o vídeo a partir da gravação (gravar.cjs): câmera, cursor, legendas, abertura e fecho, a 30 quadros por segundo.
Se a pasta tiver as telas de explica.cjs, elas abrem o vídeo. A música sai de musica.py.
Uso: python3 scripts/video/montar.py PASTA SAIDA.mp4 [capa.webp SEGUNDO]  (SEGUNDO conta a partir da hora que o sistema aparece)"""
import json, os, subprocess, sys, tempfile
from bisect import bisect_right
from functools import lru_cache
from multiprocessing import Pool
from PIL import Image, ImageDraw, ImageChops

P, OUT = sys.argv[1], sys.argv[2]
D = json.load(open(P + '/tudo.json'))
R, L, vw, vh, FPS = D.get('reels'), D['largo'], D['vp']['width'], D['vp']['height'], 30
W, H = (1600, 900) if L else (1080, 1920) if R else (720, 1578)
X, Y, TW = (40, 36, 1520) if L else (180, 320, 720) if R else (42, 234, 636)
TH, ES = round(TW * vh / vw), TW / vw
FUNDO, RAIO = (11, 11, 13), 20 if L else 46
EXP = json.load(open(P + '/explica.json')) if os.path.exists(P + '/explica.json') else []
# cenas animadas (cenas-*.cjs) entram no lugar das telas paradas
AB, FE = [len(os.listdir(P + d)) if os.path.isdir(P + d) else 0 for d in ('/ab', '/fe')]
ABRE, FECHA, FUSAO = AB / FPS or sum(EXP) or 1.6, FE / FPS or 2.6, .35

# tempo da gravação sem os trechos cortados
ev = D['ev']; cortes = []; ini = None
for e in ev:
    if e['tipo'] == 'corta': ini = e['t']
    if e['tipo'] == 'volta': cortes.append((ini, e['t']))
def limpa(t): return t - ev[0]['t'] - sum(min(t, b) - a for a, b in cortes if t > a)
def bruto(s):
    t = ev[0]['t'] + s
    for a, b in cortes:
        if t >= a: t += b - a
    return t
DUR = limpa(ev[-1]['t'])
suave = lambda k: (lambda k: k * k * (3 - 2 * k))(max(0, min(1, k)))
de = lambda *n: [{**e, 't': limpa(e['t'])} for e in ev if e['tipo'] in n]
QT = [q[1] for q in D['q']]

def trilha(lista, campos, inicio, dur, n):
    """interpola cada mudança a partir de onde estava, sem tranco"""
    r, a, alvo, t0, i, v = [], inicio, inicio, -9, 0, inicio
    for f in range(n):
        s = f / FPS
        while i < len(lista) and lista[i]['t'] <= s: a, alvo, t0, i = v, tuple(lista[i][c] for c in campos), lista[i]['t'], i + 1
        k = suave((s - t0) / dur); v = tuple(x + (y - x) * k for x, y in zip(a, alvo)); r.append(v)
    return r
N = int(DUR * FPS)
CAM = trilha(de('cam'), 'xyz', (vw / 2, vh / 2, 1), .85, N)
CUR = trilha(de('cur'), 'xy', (vw * .55, vh * .6), .45, N)
CLI = [e['t'] for e in de('clique')]; LEG = de('leg')
png = lambda n: Image.open(f'{P}/{n}').convert('RGBA')

@lru_cache(2)
def quadro(i): return Image.open(f"{P}/{D['q'][i][0]}.jpg").convert('RGB')
@lru_cache(None)
def fixo(n): return png(n)
@lru_cache(None)
def moldura():
    m = Image.new('L', (TW * 2, TH * 2), 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, TW * 2 - 1, TH * 2 - 1), RAIO * 2, fill=255)
    return m.resize((TW, TH), Image.LANCZOS)
def cola(b, im, x, y, a=1.0):
    if a <= 0: return
    if a < 1: im = im.copy(); im.putalpha(im.getchannel('A').point(lambda v: int(v * a)))
    b.paste(im, (round(x), round(y)), im)

def cena(f):
    s = f / FPS; im = quadro(max(0, bisect_right(QT, bruto(s)) - 1)); ex = im.width / vw
    cx, cy, z = CAM[f]; w, h = vw / z, vh / z
    x0, y0 = max(0, min(vw - w, cx - w / 2)), max(0, min(vh - h, cy - h / 2))
    t = im.resize((TW, TH), Image.BICUBIC, box=(x0 * ex, y0 * ex, min(im.width, (x0 + w) * ex), min(im.height, (y0 + h) * ex)), reducing_gap=2)
    k = ES * z; px, py = (CUR[f][0] - x0) * k, (CUR[f][1] - y0) * k
    c = next((s - q for q in CLI if -.05 <= s - q < .45), None)
    if c is not None:
        o = Image.new('RGBA', (240, 240)); r = 30 + 76 * suave((c + .05) / .5); a = int(190 * (1 - suave((c + .05) / .5)))
        ImageDraw.Draw(o).ellipse((120 - r, 120 - r, 120 + r, 120 + r), fill=(150, 150, 158, a // 2), outline=(255, 255, 255, a), width=5)
        o = o.resize((120, 120), Image.LANCZOS); t.paste(o, (round(px - 60), round(py - 60)), o)
    if L: t.paste(fixo('seta.png'), (round(px - 11), round(py - 9)), fixo('seta.png'))
    b = Image.new('RGB', (W, H), FUNDO); b.paste(t, (X, Y), moldura())
    ImageDraw.Draw(b).rounded_rectangle((X - 2, Y - 2, X + TW + 1, Y + TH + 1), RAIO + 2, outline=(52, 53, 60), width=2)
    for i, e in enumerate(LEG):
        fim = LEG[i + 1]['t'] if i + 1 < len(LEG) else 9e9
        if e['t'] <= s < fim + .01:
            en = suave((s - e['t'] - (.12 if i else 0)) / .3); sa = suave((fim - s) / .15); cola(b, fixo(f"leg{e['i']}.png"), 0, (748 if L else 104 if R else 4) + 14 * (1 - en), en * sa)
    if L: cola(b, fixo('logo.png'), 1420, 776)
    return b
A, Z_ = round(ABRE * FPS), round(FECHA * FPS); X_ = int(FUSAO * FPS)
def abertura(s):
    if AB: return Image.open(f'{P}/ab/{min(AB - 1, round(s * FPS)):04d}.jpg').convert('RGB')
    if not EXP: return png('abre.png').convert('RGB')
    n = 0
    while n < len(EXP) - 1 and s >= EXP[n]: s -= EXP[n]; n += 1
    en = suave(s / .4) if n else 1; sa = suave((EXP[n] - s) / .2) if n < len(EXP) - 1 else 1
    b = Image.new('RGB', (W, H), FUNDO); cola(b, fixo(f'ex{n}.png'), 0, 26 * (1 - en), en * sa); return b
def total(i):
    if i < A: b = abertura(i / FPS)
    elif i < A + N: b = cena(i - A)
    elif FE: b = Image.open(f'{P}/fe/{min(FE - 1, i - A - N):04d}.jpg').convert('RGB')
    else: b = png('fecha.png').convert('RGB')
    if A - X_ < i < A: b = Image.blend(b, cena(0), suave((i - A + X_) / X_))
    if A + N <= i < A + N + X_: b = Image.blend(cena(N - 1), b, suave((i - A - N + 1) / X_))
    return b
def bytes_(i): return total(i).tobytes()

if __name__ == '__main__':
    T = A + N + Z_
    if len(sys.argv) > 4: total(A + int(float(sys.argv[4]) * FPS)).save(sys.argv[3], quality=82, method=6)
    som = tempfile.mktemp('.wav'); subprocess.run([sys.executable, os.path.dirname(os.path.abspath(__file__)) + '/musica.py', str(T / FPS), som, *(['100'] if R else [])], check=True)
    ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-i', som, '-c:v', 'libx264', '-preset', 'medium', '-crf', '24', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '112k', '-shortest', '-movflags', '+faststart', OUT], stdin=subprocess.PIPE)
    with Pool(4) as pool:
        for d in pool.imap(bytes_, range(T), 8): ff.stdin.write(d)
    ff.stdin.close(); ff.wait(); os.remove(som); print(OUT, f'{T / FPS:.1f} s')
