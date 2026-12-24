"""Faz a voz de um vídeo no ElevenLabs e encaixa cada fala na hora certa, com a música mais baixa por trás.
Vozes da conta:  python3 scripts/video/narrar.py --vozes
Narrar:          python3 scripts/video/narrar.py FALAS.json VIDEO.mp4 SAIDA.mp4 [--voz ID]
FALAS.json: {"falas": [{"de": 0.3, "ate": 6.8, "texto": "..."}]}. A voz padrão fica em voz.json.
A chave não fica aqui: a rede do ambiente coloca o cabeçalho xi-api-key sozinha (sem isso, use a variável ELEVENLABS_API_KEY).
Fala já gerada fica guardada em ~/.cache/ebm-voz e não gasta crédito de novo."""
import hashlib, json, os, subprocess, sys, urllib.error, urllib.request

AQUI = os.path.dirname(os.path.abspath(__file__))
API = os.environ.get('ELEVENLABS_URL', 'https://api.elevenlabs.io')
CACHE = os.path.expanduser('~/.cache/ebm-voz')
MAX = 1.18  # mais rápido que isso a voz soa corrida

def chama(rota, corpo=None):
    r = urllib.request.Request(API + rota, data=json.dumps(corpo).encode() if corpo else None,
        headers={'Content-Type': 'application/json', 'xi-api-key': os.environ.get('ELEVENLABS_API_KEY', 'proxy-injected')})
    try:
        with urllib.request.urlopen(r, timeout=90) as x: return x.read()
    except urllib.error.HTTPError as e:
        sys.exit(f'ElevenLabs recusou ({e.code}): {e.read().decode(errors="replace")[:400]}')

def ff(*a): return subprocess.run(['ffmpeg', '-hide_banner', '-y', *a], check=True, capture_output=True, text=True).stderr
def dur(f): return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], check=True, capture_output=True, text=True).stdout)

def fala(i, F, cfg):
    corpo = {'text': F[i]['texto'], 'model_id': cfg['modelo'], 'voice_settings': cfg['ajustes']}
    # o texto vizinho deixa a entonação contínua de uma fala pra outra
    if i: corpo['previous_text'] = F[i - 1]['texto']
    if i + 1 < len(F): corpo['next_text'] = F[i + 1]['texto']
    h = hashlib.sha256(json.dumps([cfg['voz'], corpo], sort_keys=True).encode()).hexdigest()[:20]
    mp3, wav = f'{CACHE}/{h}.mp3', f'{CACHE}/{h}.wav'
    if not os.path.exists(mp3):
        d = chama(f"/v1/text-to-speech/{cfg['voz']}?output_format=mp3_44100_128", corpo)
        if len(d) < 1000: sys.exit('O ElevenLabs devolveu um áudio vazio. Rode de novo.')
        with open(mp3 + '.novo', 'wb') as f: f.write(d)
        os.replace(mp3 + '.novo', mp3)
    corta = 'silenceremove=start_periods=1:start_threshold=-45dB'
    ff('-i', mp3, '-af', f'{corta},areverse,{corta},areverse', '-ar', '48000', '-ac', '1', wav)
    return wav

def main():
    a = sys.argv[1:]
    if a[:1] == ['--vozes']:
        for v in json.loads(chama('/v1/voices'))['voices']:
            l = v.get('labels') or {}; print(v['voice_id'], '|', v['name'], '|', v.get('category'), '|', ', '.join(f'{k}: {x}' for k, x in l.items()))
        return
    cfg = json.load(open(AQUI + '/voz.json'))
    if '--voz' in a: k = a.index('--voz'); cfg['voz'] = a[k + 1]; del a[k:k + 2]
    if len(a) != 3: sys.exit(__doc__)
    if not cfg['voz']: sys.exit('Falta escolher a voz: rode --vozes e coloque o ID em scripts/video/voz.json, ou use --voz ID.')
    F, video, saida = json.load(open(a[0]))['falas'], a[1], a[2]
    os.makedirs(CACHE, exist_ok=True); T = dur(video)
    for x, y in zip(F, F[1:]): assert x['de'] < x['ate'] <= y['de'], f"tempos fora de ordem: {x['texto']}"
    assert F[-1]['ate'] <= T + .05, 'a última fala passa do fim do vídeo'
    ent, fil, fora = [], [], 0
    for i, f in enumerate(F):
        w = fala(i, F, cfg); d, vaga = dur(w), f['ate'] - f['de']; v = max(1, d / vaga); fora += v > MAX
        print(f"{f['de']:5.1f}s  fala {d:4.1f}s  espaço {vaga:4.1f}s  {'ENCURTAR O TEXTO' if v > MAX else 'ok' if v == 1 else f'acelerada {v:.2f}x'}  {f['texto'][:50]}")
        ent += ['-i', w]; fil.append(f"[{i + 1}]atempo={min(v, MAX):.4f},adelay={round(f['de'] * 1000)}[f{i}]")
    if fora: sys.exit(f'{fora} fala(s) não cabem. Encurte o texto e rode de novo; o vídeo não foi gerado.')
    fil.append(''.join(f'[f{i}]' for i in range(len(F))) + f'amix={len(F)}:normalize=0:duration=longest,apad,atrim=0:{T},loudnorm=I=-16:TP=-1.5,aresample=48000,asplit[v][lado]')
    fil.append('[0:a]aresample=48000,volume=-7dB[m];[m][lado]sidechaincompress=threshold=.02:ratio=6:attack=60:release=500[mb]')
    fil.append('[mb][v]amix=2:normalize=0:duration=first,alimiter=limit=.95:level=0[s]')
    ff('-i', video, *ent, '-filter_complex', ';'.join(fil), '-map', '0:v', '-map', '[s]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', saida)
    print(saida, f'{dur(saida):.1f} s')
main()
