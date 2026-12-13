"""Gera o PDF e a capa social. Rode python -m ferramentas.fracoes.gerar com reportlab, Pillow e qrcode."""
from io import BytesIO

import qrcode
from PIL import Image, ImageDraw, ImageFont
from reportlab import rl_config
from reportlab.lib.utils import ImageReader
from reportlab.pdfgen.canvas import Canvas

from ferramentas.angulos.gerar import (
    AMARELO, AZUL, BRANCO, FONTS, GRADE, H, L, LINHA, M, MUTED, OURO, PAPEL,
    PUBLIC, TINTA, W, caixa, cor, linhas, segmento, texto,
)

PDF = PUBLIC / "apostilas-pdf" / "20-atividades-de-fracoes.pdf"
CAPA = PUBLIC / "fracoes" / "capa.png"
LOJA = "https://www.atlasdoaprender.com.br/loja/jogo-de-fracoes"
QR = LOJA + "?utm_source=pdf&utm_medium=material_gratuito&utm_campaign=jogo_de_fracoes&utm_content=atividades_de_fracoes"
BNCC = "https://cdn.mec.gov.br/basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf#page=289"
IES = "https://ies.ed.gov/ncee/wwc/PracticeGuide/15"
TEAL = "#70C5BB"

# Em cada atividade: série, título, enunciado, diagrama e resposta comentada.
FOLHAS = [
    ("Identifique as frações", [
        ("3º ano", "Uma de duas", "Observe a parte pintada. Como se chama essa parte do inteiro? Escreva seu nome e sua fração.", ("barras", [(1,2)]), "Metade, 1/2. Uma das duas partes iguais foi pintada."),
        ("3º ano", "Quartos pintados", "O inteiro está dividido em quartos. Quantas partes iguais há? Quantas estão pintadas? Escreva a fração.", ("barras", [(3,4)]), "São quatro partes iguais, três pintadas: 3/4."),
        ("4º ano", "Partes de tamanhos diferentes", "As quatro partes abaixo ocupam larguras diferentes. Podemos dizer que cada uma é 1/4 da barra? Explique.", ("desiguais", []), "Não. Para cada parte ser 1/4, todas precisam ocupar a mesma área."),
        ("4º ano", "O primeiro passo", "A reta foi dividida em intervalos iguais entre 0 e 1. Qual fração indica o ponto marcado?", ("reta", [5,1,1]), "1/5. O ponto está um intervalo depois de zero, de um total de cinco intervalos iguais."),
    ]),
    ("Represente em desenhos", [
        ("3º ano", "Pinte a terça parte", "Pinte 1/3 da barra. Em seguida, circule o número que informa quantas partes iguais há no inteiro: 1 ou 3?", ("barras", [(0,3)]), "Uma de três partes deve estar pintada. O denominador é 3."),
        ("4º ano", "Mostre três quintos", "Pinte 3/5 da barra. Circule os grupos pintados numa coleção de 15 bolinhas dividida em cinco grupos iguais. Quantas bolinhas foram escolhidas?", ("barras", [(0,5)]), "Três setores pintados na barra. Cada grupo da coleção tem 3 bolinhas e três grupos têm 9."),
        ("4º ano", "Marque na reta", "Marque 1/4 e 3/4. Escreva os dois rótulos junto aos pontos, contando intervalos a partir de 0.", ("reta", [4,1,None]), "Os pontos são a primeira e a terceira marcas depois do 0."),
        ("5º ano", "Além de um inteiro", "Pinte 5/4 usando as duas barras iguais. Depois, descreva o desenho com um inteiro e uma parte.", ("barras", [(0,4),(0,4)]), "Uma barra inteira e um quarto da segunda. 5/4 = 1 + 1/4."),
    ]),
    ("Compare as quantidades", [
        ("3º ano", "Terço ou quinto?", "As duas barras têm o mesmo comprimento. Compare a parte pintada em cada uma e escreva 1/3 __ 1/5.", ("barras", [(1,3),(1,5)]), "1/3 > 1/5. No mesmo inteiro, um de três pedaços ocupa mais que um de cinco."),
        ("4º ano", "O mesmo tipo de pedaço", "Compare 2/5 e 4/5. Escreva <, > ou = e explique o que acontece quando todas as partes têm o mesmo tamanho.", ("barras", [(2,5),(4,5)]), "2/5 < 4/5. Nos dois casos, o pedaço unitário é 1/5; quatro pedaços ocupam mais que dois."),
        ("5º ano", "Quartos e sextos", "Compare 3/4 e 5/6. Use as barras de doze espaços para redesenhar as duas frações e conferir.", ("barras", [(0,12),(0,12)]), "3/4 = 9/12 e 5/6 = 10/12. Portanto, 3/4 < 5/6."),
        ("5º ano", "Ordene na reta", "Marque 1/2, 2/3 e 5/6 numa reta dividida em sextos. Escreva as três frações em ordem crescente.", ("reta", [6,1,None]), "1/2 = 3/6, 2/3 = 4/6 e 5/6 = 5/6. A ordem é 1/2, 2/3, 5/6."),
    ]),
    ("Encontre equivalências", [
        ("4º ano", "Metade com quartos", "A primeira barra mostra 1/2. Pinte a mesma área na segunda barra. Complete 1/2 = __/4.", ("barras", [(1,2),(0,4)]), "2/4. Dois quartos ocupam a metade da mesma unidade."),
        ("5º ano", "Terço com sextos", "Qual fração com denominador 6 ocupa a mesma área que 1/3? Use as barras para mostrar.", ("barras", [(1,3),(0,6)]), "2/6. Cada terço foi repartido em dois sextos."),
        ("5º ano", "Duas trocas de peças", "Complete: 2/3 = __/6 e 2/5 = __/10. Use as barras para desenhar os dois resultados.", ("barras", [(0,6),(0,10)]), "4/6 e 4/10. Em cada caso, dobramos a quantidade de partes e a quantidade selecionada."),
        ("5º ano", "Três nomes, um ponto", "Marque 1/2, 2/4 e 3/6 numa reta dividida em doze avos. Quantos pontos distintos você marcou?", ("reta", [12,1,None]), "Um ponto. As três frações equivalem a 6/12 e ficam no meio do intervalo."),
    ]),
    ("Resolva problemas", [
        ("3º ano", "Partilha de figurinhas", "Quinze figurinhas foram repartidas igualmente entre cinco crianças. Quantas cada uma recebeu? Que parte da coleção cada uma ficou?", ("grupos",[5]), "3 figurinhas. Cada criança recebeu 1/5 de 15."),
        ("4º ano", "Receita de aveia", "Lia tem uma medida de 1/4 de xícara. Quantas medidas iguais precisa usar para colocar 3/4 de xícara de aveia?", ("barras", [(0,4)]), "Três medidas. São três porções de 1/4 de xícara."),
        ("5º ano", "Quatro pães, três amigos", "Três amigos dividiram quatro pães iguais em quantidades iguais. Que fração de um pão cada um recebeu? Represente o resultado em uma reta até 2.", ("reta", [3,2,None]), "4/3 de pão por pessoa. Cada pessoa recebe 1 pão e mais 1/3 do último pão."),
        ("5º ano", "Complete o círculo", "Há uma peça de 1/3 no círculo. Usando apenas sextos, de quantas peças mais você precisa para completar um inteiro?", ("barras", [(1,3),(0,6)]), "Quatro sextos. Como 1/3 = 2/6, faltam 4/6 para chegar a 6/6."),
    ]),
]


def base(c, n, titulo, subtitulo):
    c.setFillColor(cor(PAPEL))
    c.rect(0, 0, L, H, fill=1, stroke=0)
    c.setFillColor(cor(TEAL))
    c.roundRect(M, H - 54, 10, 10, 2, fill=1, stroke=0)
    texto(c, M + 17, 54, "ATLAS DO APRENDER  /  MATEMÁTICA", 10, True)
    texto(c, M, 94, titulo, 27, True)
    texto(c, M, 116, subtitulo, 11, False, MUTED)
    segmento(c, M, 793, L - M, 793, LINHA)
    texto(c, M, 814, "20 ATIVIDADES  /  FRAÇÕES", 9, True, MUTED)
    texto(c, L - M - 34, 814, f"{n} / 10", 9, True)


def disco(c, x, y, r, total, qtd):
    c.setLineWidth(1)
    c.setStrokeColor(cor(TINTA))
    for i in range(total):
        c.setFillColor(cor(OURO if i < qtd else BRANCO))
        c.wedge(x-r,H-y-r,x+r,H-y+r,90-(i+1)*360/total,360/total,fill=1,stroke=1)


def desenho(c, x, y, modo, dados):
    c.setLineWidth(0.8)
    c.setStrokeColor(cor(TINTA))
    if modo == "barras":
        for j, (n,d) in enumerate(dados):
            largura = 188 / d
            xx = x + j * 216
            for i in range(d):
                c.setFillColor(cor(TEAL if i < n else BRANCO))
                c.rect(xx+i*largura,H-y-23,largura,23,fill=1,stroke=1)
    elif modo=="desiguais":
        for tamanho in [20, 55, 26, 87]:
            c.setFillColor(cor(BRANCO))
            c.rect(x,H-y-23,tamanho,23,fill=1,stroke=1)
            x+=tamanho
    elif modo=="reta":
        partes, ate, ponto = dados
        comprimento = 260
        segmento(c,x,y+12,x+comprimento,y+12)
        for i in range(partes*ate+1):
            xx=x+i*comprimento/(partes*ate)
            segmento(c,xx,y+7,xx,y+17)
            if i%partes==0:
                texto(c,xx-3,y+31,str(i//partes),9)
            if i==ponto:
                c.setFillColor(cor(AZUL))
                c.circle(xx,H-y-12,3,fill=1,stroke=0)
    else:
        for i in range(dados[0]):
            caixa(c,x+i*66,y,52,28,BRANCO)


def gerar_pdf():
    rl_config.useA85=0
    PDF.parent.mkdir(parents=True,exist_ok=True)
    c=Canvas(str(PDF),pagesize=(L,H),pageCompression=1,invariant=1)
    c.setTitle("20 Atividades de Frações para o 3º, 4º e 5º Ano")
    c.setAuthor("Atlas do Aprender")
    base(c,1,"20 Atividades de Frações","Caderno gratuito para o 3º, 4º e 5º ano do Ensino Fundamental")
    caixa(c,M,160,W,325,TINTA,TINTA)
    texto(c,M+28,213,"O mesmo inteiro, novas partes",21,True,BRANCO)
    disco(c,M+146,353,90,2,1)
    disco(c,M+364,353,90,4,2)
    texto(c,M+124,466,"1/2",20,True,BRANCO)
    texto(c,M+346,466,"2/4",20,True,BRANCO)
    texto(c,M,545,"Identifique · represente · compare · encontre equivalências",13,True)
    linhas(c,M,578,"Resolva problemas e use o gabarito comentado para conversar sobre as estratégias.",W,12,17)
    texto(c,M,680,"Nome: __________________________________________________",12)
    c.showPage()
    base(c,2,"Como usar o caderno","Orientações para famílias e professores")
    blocos=[
        ("Comece com o mesmo inteiro", "Escolha folhas, tiras ou círculos de mesmo tamanho. Desenhe a partição e confira se todas as partes ocupam a mesma área. Para coleções de tampinhas, faça grupos com a mesma quantidade."),
        ("Faça, desenhe e explique", "Primeiro, mexa nas peças. Depois, desenhe a montagem, escreva a fração e diga o que cada número representa. Ao usar a reta, marque 0 e 1 e conte os intervalos iguais."),
        ("Escolha as atividades pela série", "No 3º ano, priorize partilhas exatas e os nomes das partes (EF03MA09). No 4º, avance para frações unitárias na reta (EF04MA09). No 5º, compare, encontre equivalências e passe da unidade (EF05MA03, EF05MA04 e EF05MA05)."),
        ("Converse antes de abrir o gabarito", "Peça que a criança aponte o inteiro e explique como conferiu a igualdade das partes. Se houver dúvida, volte ao material ou desenhe uma reta. Aceite estratégias diferentes quando representam a mesma quantidade."),
    ]
    for i,(t,p) in enumerate(blocos):
        y=143+i*132
        caixa(c,M,y,W,115)
        texto(c,M+15,y+26,t,14,True)
        linhas(c,M+15,y+49,p,W-30,11)
    texto(c,M,697,"Referências: Ministério da Educação (BNCC, 2018) e Institute of Education Sciences (2010).",10)
    texto(c,M,725,"Consultar a BNCC",10,True,AZUL)
    texto(c,M+185,725,"Guia do IES sobre ensino de frações",10,True,AZUL)
    c.linkURL(BNCC,(M,H-732,M+155,H-708))
    c.linkURL(IES,(M+185,H-732,M+420,H-708))
    c.showPage()

    numero=0
    for pagina,(tema,atividades) in enumerate(FOLHAS,3):
        base(c,pagina,tema,"Use desenhos ou as peças antes de registrar sua resposta.")
        for indice,(ano,tarefa,comando,(modo,dados),_) in enumerate(atividades):
            numero+=1
            y=134+indice*160
            caixa(c,M,y,W,146)
            texto(c,M+15,y+25,f"{numero:02d}  {tarefa}",13,True)
            texto(c,L-M-83,y+25,ano,10,True,AZUL)
            linhas(c,M+15,y+46,comando,W-30,10.5,13)
            desenho(c,M+22,y+82,modo,dados)
            segmento(c,M+15,y+128,L-M-15,y+128,LINHA)
        c.showPage()

    respostas=[(t,r) for _,grupo in FOLHAS for _,t,_,_,r in grupo]
    for pagina in [8,9]:
        base(c,pagina,"Gabarito comentado","Confira a estratégia, além do resultado.")
        inicio=(pagina-8)*10
        for i,(t,r) in enumerate(respostas[inicio:inicio+10],inicio+1):
            y=137+((i-1)%10)*63
            caixa(c,M,y,W,56)
            texto(c,M+13,y+17,f"{i:02d}  {t}",11,True)
            linhas(c,M+13,y+34,r,W-26,10,12)
        c.showPage()

    base(c,10,"Frações nas mãos","Conheça o Jogo de Frações do Atlas do Aprender")
    foto=Image.open(PUBLIC/"loja"/"jogo-de-fracoes.webp").convert("RGB")
    jpg=BytesIO()
    foto.save(jpg,format="JPEG",quality=92)
    c.drawImage(ImageReader(jpg),M,H-497,355,355)
    texto(c,M,518,"Imagem do catálogo com o tabuleiro e as peças do jogo.",9,False,MUTED)
    linhas(c,M,544,"Seis círculos de encaixe: inteiro, metades, terços, quartos, quintos e sextos. Use as peças para comparar as partes, montar equivalências e completar o inteiro.",W,11)
    caixa(c,M,603,W,148)
    qr=qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M,box_size=8,border=4)
    qr.add_data(QR);qr.make(fit=True)
    c.drawImage(ImageReader(qr.make_image(fill_color="black",back_color="white").convert("RGB")),M+10,H-739,128,128)
    texto(c,M+155,646,"Veja o tabuleiro e as peças",15,True)
    texto(c,M+155,672,"Aponte a câmera para o QR Code ou use o link.",10)
    texto(c,M+155,696,"atlasdoaprender.com.br/loja/jogo-de-fracoes",9,True,AZUL)
    c.linkURL(QR,(M+155,H-704,L-M-15,H-682))
    c.save()


def gerar_imagem_social():
    CAPA.parent.mkdir(parents=True,exist_ok=True)
    im=Image.new("RGB",(1200,630),PAPEL)
    d=ImageDraw.Draw(im)
    for x in range(0,1200,36): d.line((x,0,x,630),fill=GRADE)
    for y in range(0,630,36): d.line((0,y,1200,y),fill=GRADE)
    d.rounded_rectangle((67,93,580,538),radius=30,fill=TINTA)
    d.text((105,149),"ATLAS DO APRENDER",font=ImageFont.truetype(str(FONTS/"Vera.ttf"),24),fill=OURO)
    d.text((102,223),"Frações",font=ImageFont.truetype(str(FONTS/"VeraBd.ttf"),82),fill=BRANCO)
    d.text((107,343),"Da peça ao número",font=ImageFont.truetype(str(FONTS/"Vera.ttf"),36),fill=BRANCO)
    d.text((107,435),"MATEMÁTICA · 3º AO 5º ANO",font=ImageFont.truetype(str(FONTS/"Vera.ttf"),23),fill=OURO)
    for x,total,qtd,legenda in [(625,2,1,"1/2"),(900,4,2,"2/4")]:
        for i in range(total): d.pieslice((x,180,x+220,400),i*360/total,(i+1)*360/total,fill=TEAL if i<qtd else BRANCO,outline=TINTA,width=4)
        d.text((x+73,429),legenda,font=ImageFont.truetype(str(FONTS/"VeraBd.ttf"),44),fill=TINTA)
    im.save(CAPA,optimize=True)


if __name__=="__main__":
    gerar_pdf()
    gerar_imagem_social()
