"""Gera o caderno e a imagem social do cluster. Requer reportlab, pillow e qrcode."""

from io import BytesIO
from math import cos, radians, sin
from pathlib import Path

import qrcode
from PIL import Image, ImageDraw, ImageFont
from reportlab import rl_config
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import ImageReader, simpleSplit
from reportlab.pdfgen.canvas import Canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
import reportlab

FONTS = Path(reportlab.__file__).parent / "fonts"
pdfmetrics.registerFont(TTFont("AtlasRegular", FONTS / "Vera.ttf"))
pdfmetrics.registerFont(TTFont("AtlasBold", FONTS / "VeraBd.ttf"))

ROOT = Path(__file__).resolve().parents[2]
PUBLIC = ROOT / "public"
PDF = PUBLIC / "apostilas-pdf" / "atividades-angulos-4-e-5-ano.pdf"
CAPA = PUBLIC / "angulos" / "transferidor.png"
LOJA = "https://www.atlasdoaprender.com.br/loja/kit-de-angulos"
QR_URL = LOJA + "?utm_source=pdf-angulos&utm_medium=qr&utm_campaign=kit-angulos"
BNCC = "https://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf#page=295"

PAPEL = "#FFFBF1"
BRANCO = "#FFFFFF"
TINTA = "#192538"
MUTED = "#47566A"
LINHA = "#BAC4CE"
AZUL = "#216982"
OURO = "#FFE3A0"
AMARELO = "#F3B745"
GRADE = "#E8E0D0"

L, H = A4
M = 42
W = L - 2 * M

PAGINAS = [
    ("Ache o canto reto", "4º ano · EF04MA18", [
        ("Seu esquadro de papel", "Dobre uma folha. Faça outra dobra, alinhando a primeira dobra sobre ela mesma. Use o canto formado como molde. Confira os três desenhos abaixo e escreva quais são retos.",
         "1. Canto reto: ________  Por quê? __________________________", "tipos"),
        ("Caça aos cantos", "Escolha um livro, uma caixa e mais um objeto. Use seu esquadro de papel nos cantos. Anote dois exemplos de ângulo reto que você encontrou e diga onde encostou o vértice.",
         "2. Objeto e canto: ________________________________________", "cantos"),
        ("Quadrado na ponta", "O quadrado A está apoiado em um lado. O B foi girado. Marque os cantos retos nos desenhos e escreva quantos há em cada um.",
         "3. Quadrado A: ________  Quadrado B: ________", "quadrados"),
    ]),
    ("Compare os polígonos", "4º e 5º ano · EF04MA18 / EF05MA17", [
        ("Triângulo com um canto reto", "Use o esquadro e marque o ângulo reto no triângulo. Classifique os dois outros como menores ou maiores que 90°.",
         "4. Ângulo reto: ________  Os outros dois: ___________________", "triangulo"),
        ("Paralelogramo inclinado", "Teste os quatro vértices com o esquadro. Ponha um ponto nos que têm menos de 90° e um traço nos que têm mais. O que você percebe nos vértices opostos?",
         "5. Minha observação: ______________________________________", "paralelogramo"),
        ("Desenhe e compare", "Na malha, desenhe um retângulo e um triângulo com um canto reto. Escreva quantos lados, vértices e ângulos retos há em cada figura.",
         "6. Retângulo: ____, ____, ____  Triângulo: ____, ____, ____", "malha"),
    ]),
    ("Do quarto à volta inteira", "4º e 5º ano · exploração de giros", [
        ("Giro de ponteiro", "O ponteiro começa no 12 e gira no sentido horário. Quanto ele gira para chegar ao 3? E para chegar ao 6, começando outra vez no 12? Desenhe os caminhos com cores diferentes.",
         "7. Até o 3: ________  Até o 6: ________", "relogio"),
        ("Quanto falta para 360°?", "Imagine que cada disco é uma volta completa. Use a parte pintada ou faça a subtração para achar a abertura que falta em cada caso.",
         "8. a) 300° + ____ = 360°   b) 270° + ____ = 360°   c) 240° + ____ = 360°", "pares"),
    ]),
    ("Classifique e desenhe", "5º ano · retomada e ampliação", [
        ("Seis medidas, seis tipos", "Escreva o tipo de cada abertura. Use os nomes agudo, reto, obtuso, raso, reflexo e completo uma vez cada.",
         "9. Anote sua classificação ao lado de cada medida.", "classificar"),
        ("A mesma direção, dois giros", "Uma haste pode começar e terminar apontando para a direita sem girar ou depois de uma volta inteira. Desenhe os dois casos e use um arco para mostrar onde houve giro. Escreva as medidas.",
         "10. Sem giro: ________  Depois de uma volta: ________", "duplo"),
    ]),
]

GABARITO = [
    ("Seu esquadro de papel", "O desenho B é reto (90°). O vértice do molde coincide com o vértice do desenho e os dois lados se alinham."),
    ("Caça aos cantos", "Resposta pessoal. Exemplos: um canto da capa retangular do livro e um canto da face retangular da caixa."),
    ("Quadrado na ponta", "A: 4. B: 4. Girar o quadrado não muda a abertura dos cantos."),
    ("Triângulo com um canto reto", "O ângulo reto está em A. Os ângulos em B e C são menores que 90°."),
    ("Paralelogramo inclinado", "A e C são menores que 90°. B e D são maiores. Os vértices opostos têm ângulos com a mesma medida."),
    ("Desenhe e compare", "Retângulo: 4 lados, 4 vértices e 4 ângulos retos. Triângulo retângulo: 3 lados, 3 vértices e 1 ângulo reto."),
    ("Giro de ponteiro", "Até o 3: 90°. Até o 6: 180°. Cada intervalo entre números vizinhos mede 30°."),
    ("Quanto falta para 360°?", "a) 60°. b) 90°. c) 120°. Confira somando cada resposta à medida dada."),
    ("Seis medidas, seis tipos", "45° agudo, 90° reto, 135° obtuso, 180° raso, 270° reflexo e 360° completo."),
    ("A mesma direção, dois giros", "Sem giro: 0°. Depois de uma volta: 360°. O desenho de 360° tem o arco da volta inteira."),
]


def cor(cor_hex):
    return HexColor(cor_hex)


def texto(c, x, topo, conteudo, tamanho=11, negrito=False, tinta=TINTA):
    c.setFont("AtlasBold" if negrito else "AtlasRegular", tamanho)
    c.setFillColor(cor(tinta))
    c.drawString(x, H - topo, conteudo)


def linhas(c, x, topo, conteudo, largura, tamanho=11, espaco=15):
    trechos = simpleSplit(conteudo, "AtlasRegular", tamanho, largura)
    for i, linha in enumerate(trechos):
        texto(c, x, topo + i * espaco, linha, tamanho)
    return topo + len(trechos) * espaco


def caixa(c, x, topo, largura, altura, fundo=BRANCO, borda=LINHA):
    c.setStrokeColor(cor(borda))
    c.setFillColor(cor(fundo))
    c.roundRect(x, H - topo - altura, largura, altura, 11, fill=1, stroke=1)


def segmento(c, x1, y1, x2, y2, tinta=TINTA):
    c.setStrokeColor(cor(tinta))
    c.line(x1, H - y1, x2, H - y2)


def contorno(c, pontos, x, y, letras=False):
    c.setLineWidth(1.9)
    for a, b in zip(pontos, pontos[1:] + pontos[:1]):
        segmento(c, x + a[0], y + a[1], x + b[0], y + b[1], AZUL)
    if letras:
        for letra, (dx, dy) in zip("ABCD", pontos):
            texto(c, x + dx - 5, y + dy + (12 if dy >= 40 else -5), letra, 9, True)


def angulo(c, x, y, graus, raio=36, disco=False):
    centro = H - y
    c.setLineWidth(1.3)
    c.setStrokeColor(cor(LINHA))
    if disco:
        c.circle(x, centro, raio, stroke=1)
    c.setFillColor(cor(OURO))
    if graus == 360:
        c.circle(x, centro, raio if disco else raio * .65, fill=1, stroke=1)
    elif graus:
        r = raio if disco else raio * .63
        c.wedge(x - r, centro - r, x + r, centro + r, 0, graus, stroke=1, fill=1)
    segmento(c, x, y, x + raio, y)
    segmento(c, x, y, x + raio * cos(radians(graus)), y - raio * sin(radians(graus)), AZUL)
    c.setFillColor(cor(TINTA))
    c.circle(x, centro, 2, fill=1, stroke=0)


def desenho(c, modo, y):
    x = M + 18
    if modo == "tipos":
        for i, (nome, graus) in enumerate(zip("ABC", (60, 90, 120))):
            angulo(c, x + 73 + i * 151, y + 55, graus)
            texto(c, x + 70 + i * 151, y + 72, nome, 10, True)
    elif modo == "cantos":
        contorno(c, [(0, 0), (83, 0), (83, 48), (0, 48)], x + 55, y + 8)
        contorno(c, [(0, 15), (70, 0), (70, 48), (0, 63)], x + 225, y + 5)
        angulo(c, x + 375, y + 56, 90)
    elif modo == "quadrados":
        contorno(c, [(0, 0), (47, 0), (47, 47), (0, 47)], x + 105, y + 9)
        texto(c, x + 124, y + 75, "A", 10, True)
        contorno(c, [(0, 30), (30, 0), (60, 30), (30, 60)], x + 280, y + 3)
        texto(c, x + 306, y + 75, "B", 10, True)
    elif modo == "triangulo":
        contorno(c, [(0, 45), (0, 0), (131, 45)], x + 151, y + 16, True)
    elif modo == "paralelogramo":
        contorno(c, [(0, 54), (135, 54), (167, 0), (32, 0)], x + 151, y + 12, True)
    elif modo == "malha":
        for inicio in [x + 73, x + 262]:
            for i in range(7):
                segmento(c, inicio + i * 12, y + 9, inicio + i * 12, y + 69, LINHA)
            for i in range(6):
                segmento(c, inicio, y + 9 + i * 12, inicio + 72, y + 9 + i * 12, LINHA)
    elif modo == "relogio":
        cx, cy = x + 236, y + 76
        c.setLineWidth(1.4)
        c.setStrokeColor(cor(AZUL))
        c.circle(cx, H - cy, 60)
        for i in range(12):
            rad = radians(i * 30)
            texto(c, cx + 49 * sin(rad) - 4, cy - 49 * cos(rad) + 3, str(i or 12), 10, True)
        segmento(c, cx, cy, cx, cy - 35, AZUL)
    elif modo == "pares":
        for i, graus in enumerate([300, 270, 240]):
            cx = x + 70 + i * 160
            angulo(c, cx, y + 77, graus, raio=51, disco=True)
            texto(c, cx - 13, y + 148, f"{graus}°", 11, True)
    elif modo == "classificar":
        for i, graus in enumerate([45, 90, 135, 180, 270, 360]):
            cx, cy = x + 54 + (i % 3) * 160, y + 31 + (i // 3) * 73
            angulo(c, cx, cy, graus, raio=25)
            texto(c, cx - 26, cy + 37, f"{graus}°: ____________", 10, True)
    elif modo == "duplo":
        caixa(c, x + 55, y + 12, 148, 117, BRANCO)
        caixa(c, x + 266, y + 12, 148, 117, BRANCO)


def base(c, pagina, titulo, linha):
    c.setFillColor(cor(PAPEL))
    c.rect(0, 0, L, H, fill=1, stroke=0)
    c.setFillColor(cor(AMARELO))
    c.roundRect(M, H - 55, 10, 10, 2, fill=1, stroke=0)
    texto(c, M + 17, 54, "ATLAS DO APRENDER  /  MATEMÁTICA", 10, True)
    texto(c, M, 93, titulo, 28, True)
    texto(c, M, 115, linha, 12, False, MUTED)
    segmento(c, M, 793, L - M, 793, LINHA)
    texto(c, M, 814, "ÂNGULOS  /  10 ATIVIDADES", 9, True, MUTED)
    texto(c, L - M - 27, 814, f"{pagina} / 6", 10, True)


def gerar_pdf():
    rl_config.useA85 = 0
    PDF.parent.mkdir(parents=True, exist_ok=True)
    c = Canvas(str(PDF), pagesize=A4, pageCompression=1, invariant=1)
    c.setTitle("10 atividades sobre ângulos | Atlas do Aprender")
    c.setAuthor("Atlas do Aprender")
    c.setSubject("Geometria para 4º e 5º ano: ângulos retos, polígonos e giros")
    numero = 0
    for pagina, (tema, linha, atividades) in enumerate(PAGINAS, 1):
        titulo = "10 atividades sobre ângulos" if pagina == 1 else tema
        base(c, pagina, titulo, linha if pagina > 1 else "Ache o canto reto · 4º ano · EF04MA18")
        if pagina == 1:
            texto(c, M, 144, "Nome: _________________________________  Data: ___________________", 11)
        topo = 160 if pagina == 1 else 140
        altura = 191 if len(atividades) == 3 else 297
        for nome, instrucao, resposta, modo in atividades:
            numero += 1
            caixa(c, M, topo, W, altura)
            texto(c, M + 17, topo + 31, f"{numero:02d}   {nome}", 15, True)
            fim = linhas(c, M + 17, topo + 53, instrucao, W - 34, 11)
            desenho(c, modo, max(fim + 1, topo + 92))
            texto(c, M + 17, topo + altura - 14, resposta, 10, True, MUTED)
            topo += altura + 12
        c.showPage()

    base(c, 5, "Gabarito comentado", "Use depois de a criança explicar como pensou.")
    topo = 143
    for i, (nome, resposta) in enumerate(GABARITO, 1):
        caixa(c, M, topo, W, 55)
        texto(c, M + 12, topo + 18, f"{i:02d}   {nome}", 11, True)
        linhas(c, M + 12, topo + 34, resposta, W - 24, 10, 13)
        topo += 59
    texto(c, M, topo + 15, "Referência curricular: BNCC, Ministério da Educação (2018).", 10, True)
    c.linkURL(BNCC, (M, H - topo - 19, M + 330, H - topo + 1))
    texto(c, M, topo + 32, "EF04MA18: reconhecer ângulos retos e não retos em polígonos.", 10)
    texto(c, M, topo + 48, "EF05MA17: reconhecer, comparar e desenhar polígonos.", 10)
    c.showPage()

    base(c, 6, "Ângulos que cabem na mão", "Kit Educativo de Ângulos 0° a 360°")
    foto = Image.open(PUBLIC / "loja" / "kit-de-angulos.webp").convert("RGB")
    foto.thumbnail((800, 800))
    jpg = BytesIO()
    foto.save(jpg, format="JPEG", quality=92)
    c.drawImage(ImageReader(jpg), M, H - 507, 365, 365)
    texto(c, M, 527, "Fotografia do kit físico do Atlas do Aprender.", 10, False, MUTED)
    linhas(c, M, 553, "Compare 60°, 90° e 120° nos cantos das molduras. Depois, encaixe 300° e 60° no círculo para conferir uma volta inteira.", W, 12, 16)
    caixa(c, M, 600, W, 145, BRANCO)
    qr = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, box_size=8, border=4)
    qr.add_data(QR_URL)
    qr.make(fit=True)
    c.drawImage(ImageReader(qr.make_image(fill_color="black", back_color="white").convert("RGB")), M + 9, H - 733, 123, 123)
    texto(c, M + 141, 644, "Veja o kit e as peças incluídas", 15, True)
    texto(c, M + 141, 668, "Aponte a câmera para o QR Code ou clique abaixo.", 10)
    texto(c, M + 141, 693, "atlasdoaprender.com.br/loja/kit-de-angulos", 10, True, AZUL)
    c.linkURL(QR_URL, (M + 141, H - 699, L - M - 22, H - 682))
    c.save()


def gerar_capa():
    CAPA.parent.mkdir(parents=True, exist_ok=True)
    im = Image.new("RGB", (1200, 630), PAPEL)
    d = ImageDraw.Draw(im)
    for x in range(0, 1200, 36):
        d.line((x, 0, x, 630), fill=GRADE)
    for y in range(0, 630, 36):
        d.line((0, y, 1200, y), fill=GRADE)
    d.rounded_rectangle((71, 81, 537, 549), radius=31, fill=AMARELO)
    d.rounded_rectangle((63, 73, 529, 541), radius=31, fill=TINTA)
    d.rectangle((103, 138, 131, 146), fill=AMARELO)
    d.text((103, 171), "ATLAS DO APRENDER", font=ImageFont.truetype(str(FONTS / 'Vera.ttf'), 25), fill=OURO)
    d.text((99, 241), "Ângulos", font=ImageFont.truetype(str(FONTS / 'VeraBd.ttf'), 83), fill=BRANCO)
    d.text((105, 362), "Da abertura à volta inteira", font=ImageFont.truetype(str(FONTS / 'Vera.ttf'), 31), fill=BRANCO)
    d.text((105, 442), "MATEMÁTICA · 4º E 5º ANO", font=ImageFont.truetype(str(FONTS / 'Vera.ttf'), 22), fill=OURO)
    cx, cy = 848, 315
    circ = (cx - 234, cy - 234, cx + 234, cy + 234)
    d.ellipse(circ, fill=BRANCO, outline=TINTA, width=4)
    for grau in range(0, 360, 5):
        a = radians(grau)
        r = 201 if grau % 30 == 0 else 216
        d.line((cx + r * cos(a), cy - r * sin(a), cx + 226 * cos(a), cy - 226 * sin(a)), fill=MUTED, width=3)
    d.pieslice((cx - 133, cy - 133, cx + 133, cy + 133), 240, 360, fill=OURO, outline=AZUL, width=3)
    d.line((cx, cy, cx + 190, cy), fill=TINTA, width=8)
    d.line((cx, cy, cx - 93, cy - 161), fill=AZUL, width=8)
    d.ellipse((cx - 7, cy - 7, cx + 7, cy + 7), fill=TINTA)
    d.text((cx + 24, cy - 69), "120°", font=ImageFont.truetype(str(FONTS / 'Vera.ttf'), 34), fill=TINTA)
    im.save(CAPA, optimize=True)


if __name__ == "__main__":
    gerar_pdf()
    gerar_capa()
