#!/usr/bin/env python3
"""Cria o protótipo de uma empresa da prospecção a partir do modelo do mesmo segmento.

Uso:
  python3 tools/novo_prototipo.py --empresa "GIO Estética Avançada" --instagram @gioaldeota \
      --segmento "Clínica de estética" --cidade "Aldeota, Fortaleza" --logo /caminho/logo.jpg \
      --cores "#481E73,#9778A9,#2B0E4C,#FFFFFF" [--whatsapp "(85) 9..."] [--slug gio-estetica] [--forcar]

Os protótipos de clínica, barbearia, salão e pet shop usam o mesmo motor (estetica/app.js);
cada empresa é só uma configuração (window.CLINICA). O script copia a configuração do melhor
modelo do segmento, troca marca, cores, logo e textos, e grava <slug>/index.html + <slug>/logo.jpg.
Depois registra a empresa em tools/prospeccao-prototipos.json e em painel/prototipos.json.
Imprime o link do protótipo. Sai com código 2 se o segmento não tiver modelo.
"""
import argparse, colorsys, json, os, re, shutil, sys, unicodedata

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MAPA = os.path.join(RAIZ, "tools", "prospeccao-prototipos.json")
PROTOS = os.path.join(RAIZ, "painel", "prototipos.json")

# segmento -> (pasta modelo, nomes do modelo a substituir, rótulo do segmento)
MODELOS = {
    "estetica": ("vivianne-braga", ["Dra. Vivianne Braga", "Dra. Vivianne", "Vivianne Braga", "VIVIANNE BRAGA", "Vivianne", "viviannebraga"], "Clínica de estética"),
    "barbearia": ("divina-barbearia", ["Divina Barbearia", "DIVINA", "Divina", "divinabarbearia"], "Barbearia"),
    "salao": ("paizinha-studio", ["Paizinha Studio de Beleza", "Paizinha Studio", "Paizinha", "paizinha"], "Salão de beleza"),
    "pet": ("pet-ville", ["Pet Ville", "PetVille", "petville"], "Pet shop"),
    "pilates": ("modelo-pilates", ["Studio Lumen Pilates", "Studio Lumen", "STUDIO LUMEN PILATES", "Lumen", "studiolumen"], "Studio de pilates"),
    "academia": ("modelo-academia", ["Forja Academia", "FORJA ACADEMIA", "Forja", "forjaacademia"], "Academia"),
    "oficina": ("modelo-oficina", ["Oficina Pistão", "OFICINA PISTÃO", "Pistão", "oficinapistao"], "Oficina mecânica"),
}
FRASES = {
    "estetica": "Cada paciente com o seu plano, do primeiro contato ao retorno.",
    "barbearia": "Seu horário, seu barbeiro, seu estilo.",
    "salao": "Agenda, pacotes e clientes de todas as profissionais num lugar só.",
    "pet": "Banho, tosa e cuidado com cada pet, do agendamento à entrega.",
    "pilates": "Cada aluna com o seu plano, da aula experimental à evolução.",
    "academia": "Matrícula, treino e mensalidade de cada aluno num lugar só.",
    "oficina": "Cada carro com o seu histórico, do orçamento à entrega.",
}

def norm(s):
    return unicodedata.normalize("NFD", str(s or "")).encode("ascii", "ignore").decode().lower()

def slugify(s):
    return re.sub(r"[^a-z0-9]+", "-", norm(s)).strip("-")

def seg_de(segmento):
    n = norm(segmento)
    if "barbear" in n and "salao" not in n: return "barbearia"
    if "pet" in n or "vet" in n or "tosa" in n: return "pet"
    if "pilates" in n or "fisio" in n: return "pilates"
    if "academia" in n or "crossfit" in n or "funcional" in n or re.search(r"\bbox\b", n): return "academia"
    if "oficina" in n or "auto center" in n or "automot" in n or "mecanic" in n: return "oficina"
    if "salao" in n or "beleza" in n or "cabel" in n or "unha" in n: return "salao"
    if "estetic" in n or "clinic" in n or "harmoniz" in n or "derma" in n: return "estetica"
    return None

# ---------- cores ----------
def hx(c):
    c = c.strip().lstrip("#")
    if len(c) == 3: c = "".join(ch * 2 for ch in c)
    return tuple(int(c[i:i + 2], 16) / 255 for i in (0, 2, 4))
def tohex(rgb): return "#" + "".join(f"{max(0, min(255, round(v * 255))):02X}" for v in rgb)
def lum(rgb):
    f = lambda v: v / 12.92 if v <= .03928 else ((v + .055) / 1.055) ** 2.4
    r, g, b = map(f, rgb); return .2126 * r + .7152 * g + .0722 * b
def contraste(a, b):
    la, lb = sorted([lum(a), lum(b)], reverse=True); return (la + .05) / (lb + .05)
def mix(a, b, t): return tuple(a[i] * (1 - t) + b[i] * t for i in range(3))
def sat(rgb):
    h, l, s = colorsys.rgb_to_hls(*rgb); return s * (1 - abs(2 * l - 1))
BRANCO, PRETO = (1, 1, 1), (0, 0, 0)
def escurecer_ate(c, fundo, alvo=4.5):
    t = 0
    while contraste(c, fundo) < alvo and t < 1: c = mix(c, PRETO, .08); t += .08
    return c

def tema(cores, base_vars):
    """Monta as variáveis de cor do tema a partir da paleta do Muse (primária, secundária, fundo, texto)."""
    pal = [hx(c) for c in cores if re.match(r"^#?[0-9a-fA-F]{3,6}$", c.strip())]
    if not pal: return dict(base_vars), None
    # cor de marca = a mais "colorida" da paleta que não seja quase branca
    # a primeira cor do Muse é a primária; só é trocada se for quase branca, quase preta ou cinza
    cand = [c for c in pal if lum(c) < .85] or pal
    boas = [c for c in cand if sat(c) > .12 and lum(c) > .01]
    marca = boas[0] if boas else min(cand, key=lum)
    escuras = [c for c in pal if lum(c) < .06]
    side = escuras[0] if escuras else mix(marca, PRETO, .72)
    if lum(side) > .06: side = mix(side, PRETO, .5)
    outras = [c for c in pal if c != marca and .04 < lum(c) < .8 and sat(c) > .08]
    acc = outras[0] if outras else marca
    bg = mix(marca, BRANCO, .955); tint = mix(marca, BRANCO, .9); line = mix(marca, BRANCO, .82)
    prim = escurecer_ate(marca, BRANCO, 4.5)
    accd = escurecer_ate(acc, BRANCO, 3.0)
    side_ink = mix(acc if contraste(acc, side) > 4.5 else BRANCO, BRANCO, .25)
    v = dict(base_vars)
    v.update({
        "bg": tohex(bg), "tint": tohex(tint), "line": tohex(line), "line2": tohex(mix(line, BRANCO, .4)), "surface": "#FFFFFF",
        "primary": tohex(prim), "on-primary": "#FFFFFF" if contraste(prim, BRANCO) >= 4.5 else "#111111",
        "accent": tohex(accd), "on-accent": "#FFFFFF" if contraste(accd, BRANCO) >= 3 else "#111111",
        "side": tohex(side), "side-ink": tohex(side_ink),
        "ink": "#17181C", "ink2": "#454852", "muted": "#7C808C",
    })
    return v, {"marca": tohex(marca), "acc": tohex(acc), "side": tohex(side), "sideInk": tohex(side_ink), "prim": tohex(prim), "accd": tohex(accd)}

# ---------- leitura / escrita do modelo ----------
def ler_modelo(pasta):
    s = open(os.path.join(RAIZ, pasta, "index.html"), encoding="utf-8").read()
    m = re.search(r"window\.CLINICA = (\{.*?\n\});", s, re.S)
    return s, json.loads(m.group(1)), m

GENERICAS = r"(?i)^(studio|st[uú]dio|cl[ií]nica|academia|oficina|auto|center|barbearia|barber|shop|espa[cç]o|est[eé]tica|pet|petshop|restaurante|instituto|sal[aã]o|odontol[oó]gica|pilates|de|da|do|das|dos|e)$"
def equipe_de(nome):
    ws = nome.split()
    if len(ws) <= 2: return nome
    i = 0
    while i < len(ws) - 1 and re.match(GENERICAS, ws[i]): i += 1
    if i == 0: return ws[0]
    resto = ws[i:]
    if len(resto) <= 2 or (len(resto) == 3 and re.match(r"(?i)^(de|da|do|das|dos|e)$", resto[1])): return " ".join(resto)
    return resto[0]

def curto(nome):
    return re.split(r"\s+[—–-]\s+|\s*\(", nome)[0].strip()

def main():
    ap = argparse.ArgumentParser()
    for a in ["empresa", "instagram", "segmento", "cidade", "logo", "cores", "whatsapp", "slug"]: ap.add_argument("--" + a, default="")
    ap.add_argument("--forcar", action="store_true", help="recria mesmo se a pasta já existir")
    ap.add_argument("--monograma", action="store_true", help="a imagem é foto de pessoa: usa as iniciais da marca no lugar da foto")
    a = ap.parse_args()
    seg = seg_de(a.segmento)
    if not seg:
        print(f"SEM MODELO para o segmento '{a.segmento}'", file=sys.stderr); sys.exit(2)
    base, nomes_base, rotulo = MODELOS[seg]
    nome = curto(a.empresa) or a.empresa
    slug = a.slug or slugify(nome)[:32].strip("-")
    pasta = os.path.join(RAIZ, slug)
    ig = a.instagram if a.instagram.startswith("@") or not a.instagram else "@" + a.instagram
    mapa = json.load(open(MAPA, encoding="utf-8")) if os.path.exists(MAPA) else {}
    dono = mapa.get(ig[1:].lower(), {}).get("slug") if ig else None
    if os.path.exists(pasta) and dono != slug and not a.forcar:
        print(f"A pasta {slug}/ já existe e é de outra empresa; use --slug", file=sys.stderr); sys.exit(3)

    html, C, m = ler_modelo(base)
    bairro = a.cidade.split(",")[0].strip() if a.cidade else "Fortaleza"
    curto_up = nome.upper()
    dra = re.match(r"(?i)^(dra?\.?)\s+(\S+)", nome)
    saud = f"{dra.group(1).capitalize().rstrip('.')}. {dra.group(2)}" if dra else f"equipe {equipe_de(nome)}"
    dominio = re.sub(r"[^a-z0-9]", "", norm(nome))[:24] or slug.replace("-", "")

    # troca os nomes do modelo em todos os textos da configuração
    txt = json.dumps(C, ensure_ascii=False)
    for n in sorted(nomes_base, key=len, reverse=True):
        if n.isupper(): alvo = curto_up
        elif n.islower(): alvo = dominio
        elif n.startswith(("Dra. ", "Dr. ")) and len(n.split()) == 2: alvo = saud
        else: alvo = nome
        txt = txt.replace(n, alvo)
    C = json.loads(txt)
    C.update({"slug": slug, "nome": nome, "saudacao": saud, "frase": FRASES[seg],
              "endereco": a.cidade or "Fortaleza", "loginDemo": f"recepcao@{dominio}.com.br"})
    resp = re.search(r"\(([^)]+)\)", a.empresa)
    if C.get("equipe") and seg != "pet":
        C["equipe"][0]["nome"] = resp.group(1).strip() if resp else (nome if dra else {"barbearia": "Rafael Lima", "salao": "Ana Paula Rocha", "pilates": "Camila Rocha", "academia": "Diego Martins", "oficina": "Marcos Silva"}.get(seg, "Dra. Larissa Melo"))
    v, cores = tema([c for c in re.split(r"[,·;| ]+", a.cores) if c.strip().startswith("#")], C["tema"]["vars"])
    C["tema"]["vars"] = v
    capa = C.get("capa", {})
    ini = "".join(w[0] for w in re.findall(r"[A-Za-zÀ-ú]+", re.sub(r"(?i)\b(dra?|cl[ií]nica|est[eé]tica|studio|espa[cç]o|de|da|do|e)\b\.?", " ", nome))[:2]).upper() or nome[:2].upper()
    sig = re.match(r"^([A-ZÀ-Ú]{2,3})\b", nome)
    if sig: ini = sig.group(1)
    usar_foto = bool(a.logo and os.path.exists(a.logo) and not a.monograma)
    LOGO = "logo.jpg" if usar_foto else "logo.svg"
    if "letra" in capa: capa["letra"] = ini
    if "selo" in capa: capa["selo"] = f"{rotulo} · {bairro}"
    if "bg" in capa and cores: capa["bg"] = cores["marca"]
    if "marca" in capa: capa["marca"] = f'<img src="{LOGO}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:50%">'
    C["capa"] = capa
    if ig: C["instagram"] = ig
    if a.whatsapp: C["whatsapp"] = a.whatsapp
    C["prospeccao"] = True

    side = cores["side"] if cores else v.get("side", "#111111")
    ink_d = cores["sideInk"] if cores else "#FFFFFF"; acc_d = cores["acc"] if cores else v.get("accent", "#999")
    logo_js = ("window.CLINICA.logo = function(d,cp,ce){ const c=d?'%s':'%s', s=d?'%s':'%s', z=cp?34:(ce?88:46); "
               "return `<div style=\"display:flex;align-items:center;gap:${cp?10:12}px;${ce?'flex-direction:column;text-align:center;gap:14px;':''}color:${c}\">"
               "<img src=\"%s\" alt=\"\" style=\"width:${z}px;height:${z}px;border-radius:50%%;object-fit:cover;flex:none;box-shadow:0 0 0 1px rgba(127,127,127,.28)\">"
               "<div style=\"min-width:0\"><div style=\"font-family:var(--f-disp);font-weight:600;font-size:${cp?15:(ce?26:%d)}px;line-height:1.05;letter-spacing:.02em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis\">%s</div>"
               "${cp?'':`<div style=\"font-size:${ce?11:8.5}px;letter-spacing:.3em;margin-top:6px;color:${s};font-weight:600\">%s</div>`}</div></div>`; };"
               ) % (ink_d, v.get("ink", "#17181C"), acc_d, v.get("primary", "#333"), LOGO, 18 if len(nome) <= 18 else (15 if len(nome) <= 24 else 13), nome.replace("`", "'"), f"{rotulo} · {bairro}".upper())
    head = html[:html.index("<script>", html.index("<body>"))]
    head = re.sub(r"<title>.*?</title>", f"<title>{nome} · Gestão</title>", head)
    head = re.sub(r'<meta name="theme-color" content="[^"]*">', f'<meta name="theme-color" content="{side}">', head)
    head = re.sub(r'<link rel="icon"[^>]*>', f'<link rel="icon" href="{LOGO}">', head)
    novo = head + "<script>\nwindow.CLINICA = " + json.dumps(C, ensure_ascii=False, indent=1) + ";\n" + logo_js + "\n</script>\n" + html[html.index('<script src="../estetica/app.js'):]

    sobras = [n for n in nomes_base + ["Vivianne", "Divina", "Paizinha", "Pet Ville", "Varjota", "Meireles", "Messejana", "Jacarecanga"] if n in novo and n not in nome and n not in a.cidade]
    os.makedirs(pasta, exist_ok=True)
    open(os.path.join(pasta, "index.html"), "w", encoding="utf-8").write(novo)
    for velho in ("logo.jpg", "logo.svg"):
        if velho != LOGO and os.path.exists(os.path.join(pasta, velho)): os.remove(os.path.join(pasta, velho))
    if not usar_foto:
        fundo = cores["marca"] if cores else v.get("primary", "#333")
        letra = "#FFFFFF" if contraste(hx(fundo), BRANCO) >= 3 else "#111111"
        fonte = "Georgia, 'Times New Roman', serif" if seg in ("estetica", "salao") else "Arial Black, Arial, sans-serif"
        open(os.path.join(pasta, "logo.svg"), "w", encoding="utf-8").write(
            f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><circle cx="60" cy="60" r="60" fill="{fundo}"/>'
            f'<circle cx="60" cy="60" r="52" fill="none" stroke="{letra}" stroke-opacity=".35" stroke-width="1.2"/>'
            f'<text x="60" y="{73 if len(ini) > 1 else 76}" text-anchor="middle" font-family="{fonte}" font-size="{40 if len(ini) > 1 else 50}" fill="{letra}" letter-spacing="1">{ini}</text></svg>')
    elif a.logo and os.path.exists(a.logo):
        try:
            from PIL import Image
            im = Image.open(a.logo).convert("RGB"); w, h = im.size; s = min(w, h)
            im = im.crop(((w - s) // 2, (h - s) // 2, (w - s) // 2 + s, (h - s) // 2 + s)).resize((256, 256), Image.LANCZOS)
            im.save(os.path.join(pasta, "logo.jpg"), quality=90)
        except Exception:
            shutil.copy(a.logo, os.path.join(pasta, "logo.jpg"))
    url = f"https://kriasistemas.github.io/{slug}/"
    if ig:
        mapa[ig[1:].lower()] = {"slug": slug, "empresa": a.empresa, "modelo": base}
        json.dump(dict(sorted(mapa.items())), open(MAPA, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    pj = json.load(open(PROTOS, encoding="utf-8")) if os.path.exists(PROTOS) else {"prototipos": []}
    if not any(p["slug"] == slug for p in pj["prototipos"]):
        pj["prototipos"].append({"slug": slug, "nome": nome, "segmento": rotulo, "sistema": "Protótipo da prospecção", "url": url})
        json.dump(pj, open(PROTOS, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    if sobras: print("ATENÇÃO, sobrou texto do modelo:", sorted(set(sobras)), file=sys.stderr)
    print(url)

if __name__ == "__main__":
    main()
