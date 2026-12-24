"""Música de fundo dos vídeos: composição própria, feita aqui em código (sem direito autoral de ninguém).
Uso: python3 scripts/video/musica.py SEGUNDOS SAIDA.wav [BATIDAS_POR_MINUTO]"""
import sys, wave
import numpy as np

SR, BPM = 44100, float(sys.argv[3]) if len(sys.argv) > 3 else 88
B = 60 / BPM
hz = lambda n: 440 * 2 ** ((n - 69) / 12)
rng = np.random.default_rng(7)

def passa_baixa(x, corte):
    f = np.fft.rfft(x); q = np.fft.rfftfreq(len(x), 1 / SR)
    return np.fft.irfft(f / (1 + (q / corte) ** 4), len(x))

def piano(n, dur, v):
    """piano elétrico macio"""
    t = np.arange(int(dur * SR)) / SR; f = hz(n)
    s = np.sin(2 * np.pi * f * t + 1.1 * np.exp(-t * 3.5) * np.sin(2 * np.pi * f * t)) + .22 * np.sin(4 * np.pi * f * t) * np.exp(-t * 4)
    return v * s * np.exp(-t * 1.25) * np.minimum(1, t / .008) * np.minimum(1, (dur - t) / .08)

def sino(n, v):
    t = np.arange(int(1.6 * SR)) / SR; f = hz(n)
    return v * (np.sin(2 * np.pi * f * t) + .3 * np.sin(2 * np.pi * f * 3 * t) * np.exp(-t * 9)) * np.exp(-t * 3.4) * np.minimum(1, t / .004)

def baixo(n, dur, v):
    t = np.arange(int(dur * SR)) / SR; f = hz(n)
    return v * (np.sin(2 * np.pi * f * t) + .25 * np.sin(4 * np.pi * f * t)) * np.exp(-t * .9) * np.minimum(1, t / .01) * np.minimum(1, (dur - t) / .05)

_t = np.arange(int(.32 * SR)) / SR
BUMBO = np.sin(2 * np.pi * (46 * _t + 7 * (1 - np.exp(-_t * 28)))) * np.exp(-_t * 13)
_r = rng.standard_normal(int(.2 * SR)); _tr = np.arange(len(_r)) / SR
CAIXA = passa_baixa(_r, 5200) * np.exp(-_tr * 26) * .55 + .35 * np.sin(2 * np.pi * 190 * _tr) * np.exp(-_tr * 32)
_c = rng.standard_normal(int(.06 * SR)); CHIADO = (_c - passa_baixa(_c, 7000)) * np.exp(-np.arange(len(_c)) / SR * 75)

# ré maior com nona, si menor, sol, lá: clara e tranquila
ACORDES = [(38, (57, 61, 64, 66)), (35, (57, 62, 64, 66)), (31, (55, 59, 62, 66)), (33, (55, 59, 62, 64))]
MELODIA = [[(0, 78), (1.5, 76), (2.5, 73)], [(.5, 74), (2, 73), (3, 69)], [(0, 71), (1.5, 74), (3, 78)], [(1, 76), (2.5, 71)]]

def compor(seg):
    n = int(seg * SR); esq, dr = np.zeros(n + 4 * SR), np.zeros(n + 4 * SR)
    def poe(s, t, lado=0.):
        i = int(t * SR)
        if i >= n: return
        esq[i:i + len(s)] += (s * (1 - max(0, lado)))[: len(esq) - i]; dr[i:i + len(s)] += (s * (1 + min(0, lado)))[: len(dr) - i]
    comp = 0
    while comp * 4 * B < seg:
        t0 = comp * 4 * B; b, notas = ACORDES[comp % 4]
        for q, v in ((0, .13), (1.5, .075), (2.75, .06)):
            for i, a in enumerate(notas): poe(piano(a, B * 2.4, v), t0 + q * B + i * .012, (i - 1.5) * .22)
        if comp >= 1:
            poe(baixo(b, B * 1.6, .24), t0); poe(baixo(b, B * .7, .2), t0 + 1.75 * B); poe(baixo(b + 7, B * .9, .2), t0 + 2.75 * B)
        if comp >= 2:
            for q in (0, 1.75, 2): poe(BUMBO * (.5 if q != 1.75 else .3), t0 + q * B)
            for q in (1, 3): poe(CAIXA * .2, t0 + q * B)
            for k in range(8): poe(CHIADO * (.10 if k % 2 else .06), t0 + (k * .5 + (.06 if k % 2 else 0)) * B, .3)
        if comp >= 2 and comp % 8 < 6:
            for q, m in MELODIA[comp % 4]:
                poe(sino(m, .11), t0 + q * B, -.3); poe(sino(m, .03), t0 + (q + .75) * B, .5)
        comp += 1
    out = np.stack([passa_baixa(esq, 9000)[:n], passa_baixa(dr, 9000)[:n]], 1)
    t = np.arange(n) / SR
    out *= (np.minimum(1, t / .4) * np.clip((seg - t) / 2.8, 0, 1))[:, None]
    return np.tanh(out / np.abs(out).max() * 1.15) * .8

if __name__ == '__main__':
    a = compor(float(sys.argv[1]))
    with wave.open(sys.argv[2], 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((a * 32767).astype('<i2').tobytes())
