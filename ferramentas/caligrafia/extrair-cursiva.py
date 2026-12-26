"""Gera lib/geradores/cursiva.json a partir da Playwrite Brasil (TypeTogether, licença SIL OFL 1.1).

Para cada letra guarda o CAMINHO DA CANETA (linha central do traço), e não o contorno, para que o
pontilhado corra no meio da letra. As regras de ligação da fonte viram uma tabela (anterior, letra, seguinte).
Uso: pip install fonttools brotli uharfbuzz numpy scipy scikit-image opencv-python-headless; npm pack @fontsource-variable/playwrite-br; python extrair-cursiva.py arquivo.woff2 saida.json
"""
import json, sys, io, random, unicodedata
import cv2, numpy as np, uharfbuzz as hb
from scipy.ndimage import gaussian_filter1d
from skimage.morphology import skeletonize
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.varLib.instancer import instantiateVariableFont

ORIGEM, SAIDA = sys.argv[1:3]
def fonte(peso):
    f = TTFont(ORIGEM); f.flavor = None
    return instantiateVariableFont(f, {"wght": peso})
fina = fonte(100)
MIN = "abcdefghijklmnopqrstuvwxyz"; ACM = "áàâãäéèêëíìîïóòôõöúùûüçñ"
LETRAS = MIN + ACM + MIN.upper() + ACM.upper()
SINAIS = "0123456789.,!?-:;'\"()"
CHARS = LETRAS + SINAIS
ordem = fina.getGlyphOrder()
buf = io.BytesIO(); fina.save(buf); fonte_hb = hb.Font(hb.Face(buf.getvalue()))
def compor(txt):
    b = hb.Buffer(); b.add_str(txt); b.guess_segment_properties(); hb.shape(fonte_hb, b)
    r = [[] for _ in txt]
    for i, p in zip(b.glyph_infos, b.glyph_positions): r[i.cluster].append((ordem[i.codepoint], p.x_offset, p.y_offset, p.x_advance))
    return [tuple(x) for x in r]

# --- tabela de ligação -------------------------------------------------------
viz = " " + CHARS
def trio(p, c, n):
    # a fonte junta I + J em um desenho só; aqui cada letra fica com o seu (o U tem a mesma entrada e a mesma saída)
    if c == "i" and n == "j": return compor(p + "iu")[1][:1] + compor("nuj")[1][1:]  # corpo do i + ligação que o u faz com o j
    if c in "iI" and n in "jJ": n = "u" if n == "j" else "U"
    if c in "jJ" and p in "iI": p = "u" if p == "i" else "U"
    return compor(p + c + n)[1]
seqs, tabela = {}, {}
for c in CHARS:
    m = [[seqs.setdefault(trio(p, c, n), len(seqs)) for n in viz] for p in viz]
    linhas, cls_p = {}, []
    for l in m: cls_p.append(linhas.setdefault(tuple(l), len(linhas)))
    cols, cls_n = {}, []
    for col in zip(*linhas): cls_n.append(cols.setdefault(col, len(cols)))
    tabela[c] = (cls_p, cls_n, [list(x) for x in zip(*cols)])
def pela_tabela(p, c, n):
    a, b, m = tabela[c]; return m[a[viz.index(p)]][b[viz.index(n)]]
inv = {v: k for k, v in seqs.items()}
textos = set(__import__("re").findall(r"[A-Za-zÀ-ú]+", open("lib/apostilas.ts", encoding="utf8").read()))
mal = [w for w in textos if all(c in CHARS for c in w) and any(inv[pela_tabela((" " + w + " ")[i], w[i], (" " + w + " ")[i + 2])] != x for i, x in enumerate(compor(w)))]
print("palavras do site", len(textos), "divergentes", mal[:20])
random.seed(1); ruins = 0
for _ in range(20000):
    w = random.choice(LETRAS) + "".join(random.choice(MIN + ACM) for _ in range(random.randint(1, 9))) + random.choice(["", ".", ",", "!"])
    real = compor(w); q = " " + w + " "
    if any(inv[pela_tabela(q[i], q[i + 1], q[i + 2])] != real[i] for i in range(len(w))): ruins += 1; exemplo = w
print("sequências", len(seqs), "palavras divergentes", ruins, exemplo if ruins else "")

# --- linha central: esqueleto da versão mais fina da fonte, com os traços emendados pela direção mais reta ---
E = .6  # pixels por unidade
gs = fina.getGlyphSet()
def imagem(g):
    pen = DecomposingRecordingPen(gs); gs[g].draw(pen); cs, cur = [], []
    for op, a in pen.value:
        if op == "moveTo": cur = [np.array(a[0], float)]
        elif op == "lineTo": cur.append(np.array(a[0], float))
        elif op == "qCurveTo":
            pts = [np.array(x, float) for x in a]; off, fim = pts[:-1], pts[-1]
            for i, o in enumerate(off):
                e = fim if i == len(off) - 1 else (o + off[i + 1]) / 2; q = cur[-1]
                cur += [(1 - t) ** 2 * q + 2 * t * (1 - t) * o + t * t * e for t in np.linspace(0, 1, 13)[1:]]
        elif op in ("closePath", "endPath"): cs.append(np.array(cur))
    if not cs: return None
    t = np.vstack(cs); x0, y1 = t[:, 0].min() - 20, t[:, 1].max() + 20
    w, h = int((t[:, 0].max() - x0 + 20) * E), int((y1 - t[:, 1].min() + 20) * E); im = np.zeros((h, w), np.uint8)
    # soma por número de voltas: o sentido do contorno diz se é preenchimento ou furo
    soma = np.zeros((h, w), np.int16)
    for c in cs:
        q = np.c_[(c[:, 0] - x0) * E, (y1 - c[:, 1]) * E]; m = np.zeros((h, w), np.uint8); cv2.fillPoly(m, [np.round(q * 16).astype(np.int32)], 1, shift=4)
        area = np.sum(q[:, 0] * np.roll(q[:, 1], -1) - np.roll(q[:, 0], -1) * q[:, 1]); soma += m.astype(np.int16) * (1 if area > 0 else -1)
    return soma != 0, x0, y1
VIZ8 = [(-1, 0), (0, 1), (1, 0), (0, -1), (-1, -1), (-1, 1), (1, 1), (1, -1)]
def centro(g):
    r = imagem(g)
    if r is None: return []
    im, x0, y1 = r; n, rot = cv2.connectedComponents(im.astype(np.uint8)); saida = []
    for k in range(1, n):
        ys, xs = np.where(rot == k)
        if np.ptp(xs) < 90 * E and np.ptp(ys) < 90 * E: saida.append(("ponto", np.array([xs.mean() / E + x0, y1 - ys.mean() / E]))); continue
        sk = skeletonize(rot == k); P = set(zip(*map(lambda v: v.tolist(), np.where(sk))))
        if len(P) < 45 * E: saida.append(("ponto", np.array([xs.mean() / E + x0, y1 - ys.mean() / E]))); continue
        def vz(p):  # vizinhos, sem as diagonais já ligadas por um vizinho reto
            reto = [(p[0] + a, p[1] + b) for a, b in VIZ8[:4] if (p[0] + a, p[1] + b) in P]
            return reto + [q for a, b in VIZ8[4:] if (q := (p[0] + a, p[1] + b)) in P and (p[0] + a, p[1]) not in P and (p[0], p[1] + b) not in P]
        viz_ = {p: vz(p) for p in P}; nos = {p for p in P if len(viz_[p]) != 2}
        arestas, vistos = [], set()
        for p in nos:
            for q in viz_[p]:
                if (p, q) in vistos: continue
                c = [p, q]
                while c[-1] not in nos:
                    prox = [z for z in viz_[c[-1]] if z != c[-2]]
                    if not prox: break
                    c.append(prox[0])
                vistos |= {(p, q), (c[-1], c[-2])}; arestas.append(c)
        cobertos = {p for c in arestas for p in c}; resto = P - cobertos
        while resto:  # anéis fechados
            c = [max(resto, key=lambda p: (-p[0], p[1]))]; ant = None
            while True:
                prox = [z for z in viz_[c[-1]] if z != ant]
                if not prox: break
                ant = c[-1]
                if prox[0] == c[0]: c.append(c[0]); break
                c.append(prox[0])
            resto -= set(c)
            if len(c) < 60 * E: saida.append(("ponto", np.array([xs.mean() / E + x0, y1 - ys.mean() / E]))); continue
            saida.append(("anel", np.array([(x / E + x0, y1 - y / E) for y, x in c])))
        grau = lambda p: sum((c[0] == p) + (c[-1] == p) for c in arestas)
        arestas = [c for c in arestas if not (len(c) < 26 * E and (grau(c[0]) == 1) != (grau(c[-1]) == 1))]
        # junta cruzamentos vizinhos (ligados por aresta curtinha) em um só nó
        pai = {}
        def raiz(p):
            while pai.get(p, p) != p: p = pai[p]
            return p
        curtas = [c for c in arestas if len(c) < 34 * E and grau(c[0]) > 1 and grau(c[-1]) > 1 and c[0] != c[-1]]
        for c in curtas: pai[raiz(c[0])] = raiz(c[-1])
        arestas = [c for c in arestas if c not in curtas]
        pontas = {}
        for i, c in enumerate(arestas):
            for lado in (0, 1): pontas.setdefault(raiz(c[0] if lado == 0 else c[-1]), []).append((i, lado))
        def dirc(i, lado):
            c = np.array(arestas[i] if lado == 0 else arestas[i][::-1], float); a = c[min(len(c) - 1, int(16 * E))]; z = c[min(len(c) - 1, int(75 * E))]
            if len(c) < 30 * E: a = c[0]
            v = z - a; return v / (np.hypot(*v) or 1)
        par = {}
        for no, ps in pontas.items():
            op = sorted((float(np.dot(dirc(*a), dirc(*b))), a, b) for x, a in enumerate(ps) for b in ps[x + 1:])
            for cosseno, a, b in op:
                if cosseno < (-.55 if len(ps) > 2 else .4) and a not in par and b not in par: par[a] = b; par[b] = a
        usados = set()
        def percorre(i, lado):
            t = []
            while i not in usados:
                usados.add(i); t += arestas[i] if lado == 0 else arestas[i][::-1]
                fim = (i, 1 - lado)
                if fim not in par: break
                i, lado = par[fim]
            return t
        inicios = [(i, l) for i in range(len(arestas)) for l in (0, 1) if (i, l) not in par]
        inicios.sort(key=lambda e: (arestas[e[0]][0 if e[1] == 0 else -1][1], arestas[e[0]][0 if e[1] == 0 else -1][0]))
        for i, l in inicios + [(i, 0) for i in range(len(arestas))]:
            t = percorre(i, l)
            if len(t) > 6: saida.append(("traco", np.array([(x / E + x0, y1 - y / E) for y, x in t])))
    return [(t, suave(p, t == "anel") if t != "ponto" else p) for t, p in saida]
def suave(p, fechado):
    d = np.r_[0, np.cumsum(np.hypot(*np.diff(p, axis=0).T))]; n = max(8, int(d[-1] / 3)); u = np.linspace(0, d[-1], n)
    q = np.c_[np.interp(u, d, p[:, 0]), np.interp(u, d, p[:, 1])]; f = gaussian_filter1d(q, 5, axis=0, mode="wrap" if fechado else "nearest")
    if fechado: f[-1] = f[0]
    else: f[0], f[-1] = q[0], q[-1]
    return f
def simplificar(p, tol):
    if len(p) < 3: return p
    a, b = p[0], p[-1]; v = b - a; L = np.hypot(*v)
    d = np.abs(v[0] * (p[:, 1] - a[1]) - v[1] * (p[:, 0] - a[0])) / L if L > 1e-6 else np.hypot(*(p - a).T)
    i = int(d.argmax())
    return np.array([a, b]) if d[i] < tol else np.r_[simplificar(p[: i + 1], tol)[:-1], simplificar(p[i:], tol)]
glifos, desenhos = {}, []
def caminho(g):
    s = ""
    for tipo, p in centro(g):
        if tipo == "ponto": s += f"M{round(p[0]) - 13} {round(-p[1])}l13 -13 13 13 -13 13 -13 -13"; continue
        q = np.round(simplificar(p, 1.6)) * [1, -1]; q = q.astype(int); s += f"M{q[0][0]} {q[0][1]}l" + " ".join(f"{x} {y}" for x, y in np.diff(q, axis=0) if x or y)
    return s
lista = []
for seq in seqs:
    item = []
    for g, x, y, av in seq:
        if g not in glifos: glifos[g] = len(desenhos); desenhos.append(caminho(g))
        item.append([glifos[g], x, y, av])
    lista.append(item)
json.dump({"viz": viz, "tracos": desenhos, "seqs": lista, "letras": {c: ["".join(chr(65 + x) for x in a), "".join(chr(65 + x) for x in b), m] for c, (a, b, m) in tabela.items()}}, open(SAIDA, "w"), ensure_ascii=False, separators=(",", ":"))
print("glifos", len(desenhos))
