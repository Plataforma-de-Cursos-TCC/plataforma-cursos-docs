#!/usr/bin/env python3
"""Exporta os quadros do Figma (página Protótipo) como PNG para o item 10.

Substitui scripts/render_prototypes.py. Lê a árvore pela API REST do Figma e grava:
  laptop, claro   -> prototipos/png/<UC>/<png>.png            (é a que entra no DOCX)
  laptop, escuro  -> prototipos/png/escuro/<UC>/<png>.png
  outro dispositivo -> prototipos/png/<dispositivo>/<UC>/<png>.png e .../<dispositivo>/escuro/<UC>/
Os quadros se chamam "UCxxx-yy-n / dispositivo"; os reusos ("@" nas listas de estados) viram cópia
do PNG de origem. Quadros com sufixo ("... / chat-fechado") não estão na lista e são só avisados.

Token pessoal (escopo file_content:read), nunca no repositório: variável FIGMA_TOKEN ou o arquivo
~/.config/figma/token. Uso:
  yarn não se aplica (Python):  python3 scripts/export_figma.py --check
  python3 scripts/export_figma.py                      # exporta tudo
  python3 scripts/export_figma.py UC005 UC006          # só esses casos de uso
  python3 scripts/export_figma.py --device laptop      # só um dispositivo
  python3 scripts/export_figma.py --scale 2
"""
import argparse
import json
import os
import re
import shutil
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

FILE_KEY = "B0n6b8Y9MmAJ2GDAG89eN9"
PAGINA = "Protótipo"
API = "https://api.figma.com/v1"
RAIZ = Path(__file__).resolve().parent.parent
BASE = RAIZ / "especificacao/10-especificacoes-de-caso-de-uso/prototipos"
PNG = BASE / "png"
DISPOSITIVOS = ("desktop", "laptop", "tablet", "telefone")
NOME = re.compile(r"^(UC\d{3})-(\S+-\d+[a-z]?) / (desktop|laptop|tablet|telefone)$")
LOTE = 40  # ids por chamada de /v1/images


def listas_de_estados():
    """Lê as listas de estados (ficam em prototipos/ ou, até a remoção, em prototipos/html/)."""
    arqs = sorted(BASE.glob("estados-*.txt")) or sorted((BASE / "html").glob("estados-*.txt"))
    capturas, reusos = set(), []
    for arq in arqs:
        for raw in arq.read_text().splitlines():
            raw = raw.strip()
            if not raw or raw.startswith("#"):
                continue
            campos = raw.partition(" | ")[0].split()
            if campos[0] == "@":
                reusos.append((campos[1], campos[2]))  # (origem, destino)
            else:
                capturas.add(campos[2])
    return capturas, reusos


def token():
    t = os.environ.get("FIGMA_TOKEN") or ""
    f = Path.home() / ".config/figma/token"
    if not t and f.is_file():
        t = f.read_text().strip()
    if not t:
        sys.exit("Sem token: defina FIGMA_TOKEN ou grave em ~/.config/figma/token (file_content:read).")
    return t


def api(caminho, tok, params=None):
    url = f"{API}/{caminho}" + ("?" + urllib.parse.urlencode(params) if params else "")
    for tentativa in range(5):
        req = urllib.request.Request(url, headers={"X-Figma-Token": tok})
        try:
            with urllib.request.urlopen(req, timeout=120) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            if e.code == 429 and tentativa < 4:
                time.sleep(int(e.headers.get("Retry-After", "10")))
                continue
            sys.exit(f"HTTP {e.code} em {caminho}: {e.read()[:200]!r}")


def quadros(tok):
    """[(png, dispositivo, tema, id)] da página Protótipo + nomes de quadros que não casam."""
    arq = api(f"files/{FILE_KEY}", tok, {"depth": 1})
    pagina = next(p for p in arq["document"]["children"] if p["name"] == PAGINA)
    no = api(f"files/{FILE_KEY}/nodes", tok, {"ids": pagina["id"], "depth": 2})["nodes"][pagina["id"]]["document"]
    achados, sufixados = [], []
    for sec in no["children"]:
        tema = "escuro" if sec["name"].endswith("Escuro") else "claro"
        for f in sec.get("children", []):
            m = NOME.match(f["name"])
            if m:
                achados.append((f"{m[1]}-{m[2]}", m[3], tema, f["id"]))
            elif f["type"] == "FRAME" and f["name"].startswith("UC"):
                sufixados.append(f["name"])
    return achados, sufixados


def destino(png, dispositivo, tema):
    p = PNG if dispositivo == "laptop" else PNG / dispositivo
    if tema == "escuro":
        p = p / "escuro"
    return p / png[:5] / f"{png}.png"


def check(achados, sufixados):
    capturas, reusos = listas_de_estados()
    vistos = {(p, d, t) for p, d, t, _ in achados}
    erros = []
    for png in sorted(capturas):
        for d in DISPOSITIVOS:
            for t in ("claro", "escuro"):
                if (png, d, t) not in vistos:
                    erros.append(f"falta quadro {png} / {d} ({t})")
    extras = sorted({p for p, _, _, _ in achados} - capturas)
    for e in erros[:40]:
        print(e)
    if len(erros) > 40:
        print(f"... e mais {len(erros) - 40}")
    print(f"{len(capturas)} capturas na lista, {len(reusos)} reusos, {len(achados)} quadros no Figma, "
          f"{len(erros)} faltando, {len(extras)} fora da lista {extras[:6]}, {len(sufixados)} com sufixo")
    return not erros


def baixar(url, alvo):
    alvo.parent.mkdir(parents=True, exist_ok=True)
    with urllib.request.urlopen(url, timeout=120) as r:
        alvo.write_bytes(r.read())


def exportar(achados, tok, filtros, dispositivo, escala):
    capturas, reusos = listas_de_estados()
    fila = [a for a in achados
            if a[0] in capturas and a[0].startswith(filtros) and (not dispositivo or a[1] == dispositivo)]
    print(f"exportando {len(fila)} quadros (escala {escala})")
    for i in range(0, len(fila), LOTE):
        lote = fila[i:i + LOTE]
        urls = api(f"images/{FILE_KEY}", tok,
                   {"ids": ",".join(a[3] for a in lote), "format": "png", "scale": escala})["images"]
        for png, d, t, nid in lote:
            if not urls.get(nid):
                print(f"sem imagem: {png} / {d} ({t})")
                continue
            baixar(urls[nid], destino(png, d, t))
        print(f"{min(i + LOTE, len(fila))}/{len(fila)}")
    for origem, dest in reusos:  # reuso = mesma imagem sob o id do outro fluxo
        if not dest.startswith(filtros):
            continue
        for d in DISPOSITIVOS:
            for t in ("claro", "escuro"):
                src = destino(origem, d, t)
                if src.is_file() and (not dispositivo or d == dispositivo):
                    alvo = destino(dest, d, t)
                    alvo.parent.mkdir(parents=True, exist_ok=True)
                    shutil.copyfile(src, alvo)


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("filtros", nargs="*", help="prefixos de PNG (ex.: UC005)")
    ap.add_argument("--check", action="store_true", help="só valida nomes e contagem contra as listas")
    ap.add_argument("--device", choices=DISPOSITIVOS)
    ap.add_argument("--scale", type=float, default=1)
    a = ap.parse_args()
    tok = token()
    achados, sufixados = quadros(tok)
    ok = check(achados, sufixados)
    if not a.check:
        if not ok:
            sys.exit("Há quadros faltando; corrija antes de exportar.")
        exportar(achados, tok, tuple(a.filtros) or ("",), a.device, a.scale)
    sys.exit(0 if ok else 1)
