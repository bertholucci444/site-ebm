"""
Instala (ou atualiza) o app EBM Gastos dentro do site, em public/app/.

Uso:
  python3 scripts/instalar-app.py CAMINHO/DA/PASTA-DO-APP

A pasta do app é o build dele (a que tem index.html, sw.js, manifest.webmanifest...).
O script copia tudo para public/app/ e coloca a trava de acesso no index.html:
só entra no app quem fez login e está no teste grátis, pagou ou ganhou cortesia.
"""

import base64
import hashlib
import re
import shutil
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
DESTINO = RAIZ / 'public' / 'app'
MARCA = '<!-- trava-ebm -->'
TRAVA = (
    MARCA
    + '<style>html.trava-espera body{visibility:hidden}</style>'
    + "<script>document.documentElement.classList.add('trava-espera')</script>"
    + '<script type="module" src="../app-trava.js"></script>'
)


def autorizar_codigos(html: str) -> None:
    """Atualiza no vercel.json a lista de códigos que o navegador pode rodar em /app/."""
    codigos = re.findall(r'<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)</script>', html)
    hashes = ' '.join("'sha256-%s'" % base64.b64encode(hashlib.sha256(c.encode()).digest()).decode() for c in codigos)
    arq = RAIZ / 'vercel.json'
    txt = arq.read_text(encoding='utf-8')
    novo = re.sub(r"script-src 'self'(?: 'sha256-[^']+')+", lambda _: f"script-src 'self' {hashes}", txt)
    arq.write_text(novo, encoding='utf-8')


def main() -> None:
    if len(sys.argv) != 2:
        print(__doc__)
        sys.exit(1)
    origem = Path(sys.argv[1]).resolve()
    if not (origem / 'index.html').is_file():
        sys.exit(f'Não achei index.html em {origem}')

    if DESTINO.exists():
        shutil.rmtree(DESTINO)
    shutil.copytree(origem, DESTINO, ignore=shutil.ignore_patterns('vercel.json', '.git', 'node_modules'))

    html_path = DESTINO / 'index.html'
    html = html_path.read_text(encoding='utf-8')
    if MARCA not in html:
        if '<head>' not in html:
            sys.exit('index.html sem <head>: não sei onde colocar a trava')
        html = html.replace('<head>', '<head>' + TRAVA, 1)
        html_path.write_text(html, encoding='utf-8')
    autorizar_codigos(html)
    print(f'App instalado em {DESTINO} com a trava de acesso.')


if __name__ == '__main__':
    main()
