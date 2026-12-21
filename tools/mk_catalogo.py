"""Baixa o catálogo público da loja Mary Kay (VTEX) e salva um JSON enxuto para o app da consultora."""
import json, time, urllib.request, urllib.parse, re, sys
BASE = "https://loja.marykay.com.br/api/catalog_system/pub/products/search"
UA = {"User-Agent": "Mozilla/5.0 (KriaCatalogo/1.0)", "Accept": "application/json"}

def get(params):
    url = BASE + "?" + urllib.parse.urlencode(params)
    for tent in range(4):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r:
                return json.loads(r.read().decode("utf-8"))
        except Exception as e:
            print("erro", url, e, file=sys.stderr); time.sleep(3 + tent * 4)
    return []

def limpa(t):
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", t or "")).strip()

prods, vistos = [], set()
for ini in range(0, 2500, 50):
    lote = get({"_from": ini, "_to": ini + 49, "O": "OrderByTopSaleDESC"})
    if not lote: break
    for p in lote:
        pid = p.get("productId")
        if pid in vistos: continue
        vistos.add(pid)
        cats = [c.strip("/").split("/") for c in p.get("categories", [])]
        cat = max(cats, key=len) if cats else []
        skus = []
        for it in p.get("items", []):
            of = (it.get("sellers") or [{}])[0].get("commertialOffer", {})
            img = (it.get("images") or [{}])[0].get("imageUrl", "")
            skus.append({
                "id": it.get("itemId"), "nome": it.get("name"), "ref": (it.get("referenceId") or [{}])[0].get("Value"),
                "ean": it.get("ean"), "preco": of.get("Price"), "de": of.get("ListPrice"),
                "disp": bool(of.get("IsAvailable")), "img": img.split("?")[0],
            })
        if not skus: continue
        desc = limpa(p.get("description"))
        prods.append({
            "id": pid, "nome": p.get("productName"), "marca": p.get("brand"), "cat": cat,
            "link": p.get("link"), "desc": desc[:300], "skus": skus,
        })
    print(ini, len(prods))
    time.sleep(0.6)

if len(prods) < 20:
    print("poucos produtos, mantendo o arquivo anterior"); sys.exit(0)
out = {"fonte": "loja.marykay.com.br", "atualizado": time.strftime("%Y-%m-%dT%H:%M:%S-03:00", time.gmtime(time.time() - 3 * 3600)), "produtos": prods}
json.dump(out, open("app-consultora/mk-catalogo.json", "w"), ensure_ascii=False, separators=(",", ":"))
print("ok", len(prods))
