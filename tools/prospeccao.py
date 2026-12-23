#!/usr/bin/env python3
"""Gera painel/prospeccao.json a partir da planilha "Kria — Prospecção" do Muse.

Uso:  python3 tools/prospeccao.py planilha.json
planilha.json = a resposta do Google Sheets get_values (objeto com "values") ou só a lista de linhas.
A primeira linha é o cabeçalho. O painel guarda o andamento (etapas, anotações) no Firebase;
este arquivo só traz os dados das empresas, então pode ser regerado todo dia sem perder nada.
"""
import json, os, re, sys, unicodedata
from datetime import datetime, timezone, timedelta

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SAIDA = os.path.join(RAIZ, "painel", "prospeccao.json")

# @instagram -> pasta do protótipo no GitHub Pages da Kria
PROTOTIPOS = {
    "draviviannebraga": "vivianne-braga", "dr.jared_estetica": "dr-jared", "spanaturecambeba": "spa-nature",
    "nayaraaraujoestetica": "nayara-araujo", "raquel.souza_estetica": "raquel-souza", "vanessabruno.estetica": "vanessa-bruno",
    "clinicaharmonybodyface": "harmony-body-face", "dra.barbaraqueiroz": "barbara-queiroz", "barbeariavarjota_official": "divina-barbearia",
    "barbeariamatias2": "barbearia-matias", "paizinhastudiobeleza": "paizinha-studio", "petvillefortaleza": "pet-ville",
    "salaodaaurora": "salao-da-aurora", "alepets_messejana": "ale-pets",
}
NAO_SAO_PROTOTIPO = {"painel", "tools", "site", "cloudflare", "estetica", "happy-hour", "app-consultora", "garagem", ".github"}

COLS = {  # nome no cabeçalho (sem acento, minúsculo, começo) -> campo
    "empresa": "empresa", "segmento": "segmento", "@ instagram": "instagram", "instagram": "instagram", "link": "link",
    "bairro": "cidade", "seguidores": "seguidores", "sinal": "sinal", "whatsapp": "whatsapp", "telefone": "whatsapp",
    "prioridade": "prioridade", "status": "statusPlanilha", "data": "dataAbordagem", "mensagem": "mensagem",
    "pasta": "pastaDrive", "cores": "cores", "logo": "logoCapturada",
}

def norm(s):
    s = unicodedata.normalize("NFD", str(s or "")).encode("ascii", "ignore").decode()
    return re.sub(r"\s+", " ", s).strip().lower()

def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", norm(s)).strip("-")

def campo(h):
    n = norm(h)
    for k, v in COLS.items():
        if n.startswith(k):
            return v
    return None

def pastas():
    out = []
    for d in os.listdir(RAIZ):
        if d in NAO_SAO_PROTOTIPO or d.startswith("."):
            continue
        if os.path.isfile(os.path.join(RAIZ, d, "index.html")):
            out.append(d)
    return out

MAPA_AUTO = os.path.join(RAIZ, "tools", "prospeccao-prototipos.json")  # gravado pelo tools/novo_prototipo.py

def acha_prototipo(lead, dirs):
    h = lead["id"]
    if os.path.exists(MAPA_AUTO):
        auto = json.load(open(MAPA_AUTO, encoding="utf-8")).get(h)
        if auto and auto.get("slug") in dirs:
            return auto["slug"]
    if h in PROTOTIPOS and PROTOTIPOS[h] in dirs:
        return PROTOTIPOS[h]
    texto = norm(lead["empresa"] + " " + h).replace(".", " ").replace("_", " ")
    palavras = set(re.findall(r"[a-z0-9]+", texto))
    for d in dirs:
        ws = d.split("-")
        if len(ws) >= 2 and all(w in palavras for w in ws):
            return d
    return ""

def main():
    raw = json.load(open(sys.argv[1], encoding="utf-8"))
    rows = raw.get("values", raw) if isinstance(raw, dict) else raw
    if not rows:
        sys.exit("planilha vazia")
    mapa = [campo(h) for h in rows[0]]
    dirs = pastas()
    leads, vistos = [], set()
    for r in rows[1:]:
        o = {}
        for i, f in enumerate(mapa):
            if f and i < len(r) and str(r[i]).strip() and f not in o:
                o[f] = str(r[i]).strip()
        if not o.get("empresa"):
            continue
        ig = o.get("instagram", "")
        if ig and not ig.startswith("@"):
            ig = "@" + ig
        o["instagram"] = ig
        o["id"] = ig[1:].lower() if ig else slug(o["empresa"])
        if o["id"] in vistos:
            continue
        vistos.add(o["id"])
        if not o.get("link", "").startswith("https://"):
            o["link"] = f"https://www.instagram.com/{ig[1:]}/" if ig else ""
        msg = o.get("mensagem", "")
        # Algumas linhas trazem uma anotação do Muse no lugar da mensagem ("DM enviada 14/12; ...").
        if re.match(r"(?i)^(dm|msg|mensagem) enviad", msg) or re.search(r"\.md\b", msg):
            o["obsMuse"] = msg
            o["mensagem"] = ""
        o["prioridade"] = norm(o.get("prioridade", "")).replace("media", "média")
        p = acha_prototipo(o, dirs)
        if p:
            o["prototipo"] = f"https://kriasistemas.github.io/{p}/"
        leads.append(o)
    # Qualificação do Prospector (feita pelo Claude na tarefa das 10h): nota, motivo, dores, gancho.
    try:
        ia = json.load(open(os.path.join(RAIZ, "tools", "prospeccao-ia.json"), encoding="utf-8"))
    except Exception:
        ia = {}
    for o in leads:
        if o["id"] in ia:
            o["ia"] = ia[o["id"]]
    agora = datetime.now(timezone(timedelta(hours=-3))).isoformat(timespec="seconds")
    json.dump({"atualizado": agora, "fonte": "Planilha Kria — Prospecção (Muse)", "leads": leads},
              open(SAIDA, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"{len(leads)} empresas gravadas em painel/prospeccao.json "
          f"({sum(1 for l in leads if l.get('mensagem'))} com mensagem, {sum(1 for l in leads if l.get('prototipo'))} com protótipo)")

if __name__ == "__main__":
    main()
