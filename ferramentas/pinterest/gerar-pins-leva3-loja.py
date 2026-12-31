# Leva 3: pins dos dez produtos 3D da loja (1000×1500) em public/pins/ + CSV de criação em massa.
# Uso: python3 gerar-pins-leva3-loja.py PASTA_DAS_FOTOS PASTA_DAS_FONTES (node_modules/@fontsource)
import csv, datetime as dt, os, sys
from playwright.sync_api import sync_playwright
FOTOS, F = os.path.abspath(sys.argv[1]), os.path.abspath(sys.argv[2])
RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), "../.."))
SITE = "https://www.atlasdoaprender.com.br"
JOGOS, M13, M45, CIE, POR = "Jogos e materiais educativos", "Matemática do 1º ao 3º ano", "Matemática do 4º e 5º ano", "Ciências para crianças", "Português do 3º ao 5º ano"
# slug: cor, pill, foto A, h1, destaque, sub | olho, h1 B, sub B, foto B, pasta B | título A, título B, descrição, palavras-chave
P = {
"constelacoes-do-brasil": ("#5b3aa8", "Astronomia · 3º ao 5º ano", 2, "O céu do Brasil", "na mão da criança", "Ela copia a constelação furo por furo. Depois, procura no céu.", "Hoje à noite", "Como achar o Cruzeiro do Sul?", "Primeiro na base, depois no quintal", 4, CIE,
  "Constelações do Brasil: jogo de montar o céu do sul", "Cruzeiro do Sul, Três Marias e Escorpião: constelações para crianças",
  "A onça segura o cartão e a criança monta a constelação com estrelas e elásticos: Cruzeiro do Sul, Órion com as Três Marias, Escorpião e mais sete, como se veem do Brasil. Do 3º ao 5º ano, com caderno de atividades em PDF grátis. Não indicado para menores de 3 anos.", "constelações, astronomia para crianças, Cruzeiro do Sul, Três Marias, jogo educativo, ciências"),
"regua-do-valor": ("#b8730f", "Matemática · 2º e 3º ano", 2, "Em 347,", "o 4 vale 40", "Empurre as tiras e veja o número se abrir: 300 + 40 + 7.", "Centena, dezena, unidade", "Quanto vale cada algarismo?", "A régua mostra o número inteiro e o número aberto", 3, M13,
  "Régua do Valor: centena, dezena e unidade", "Valor posicional: como mostrar que o 4 vale 40",
  "Material para ensinar valor posicional: a criança empurra três tiras e lê o número inteiro em cima, 347, e o número aberto embaixo, 300 + 40 + 7. Para o 2º e o 3º ano, com caderno de atividades em PDF grátis.", "valor posicional, centena dezena unidade, sistema de numeração decimal, material de matemática, 2º ano"),
"tabuada-de-quadradinhos": ("#2f7d4f", "Tabuada · 3º e 4º ano", 2, "6 × 7 é quanto?", "A cobrinha mostra", "Ela abraça a conta, e os 42 quadradinhos aparecem.", "Tabuada sem decoreba", "De onde vem o resultado?", "Cada conta vira um retângulo de quadradinhos", 3, M13,
  "Tabuada de Quadradinhos: a cobrinha que abraça a conta", "Como ensinar a tabuada sem decorar: ver a multiplicação",
  "Na placa de 100 quadradinhos, a cobrinha em L abraça 6 linhas e 7 colunas, e a criança vê os 42. Um jeito de entender a tabuada antes de decorar. Para o 3º e o 4º ano, com caderno de atividades em PDF grátis.", "tabuada, multiplicação, como ensinar tabuada, material de matemática, 3º ano"),
"planificacoes-do-cubo": ("#c4483b", "Geometria · 3º ao 5º ano", 2, "Existem 11 jeitos", "de abrir um cubo", "O kit traz todos. Deitada é planificação, dobrada é cubo.", "Geometria na mão", "Qual destas vira cubo?", "Todas! Dobre, confira e desdobre quantas vezes quiser", 3, M45,
  "Planificação do cubo: as 11 maneiras de abrir um cubo", "Planificações do cubo para dobrar: geometria concreta",
  "As 11 planificações do cubo, com faces já ligadas por dobradiças: não precisa montar nem colar. A criança dobra, vê o cubo se formar e descobre onde cada face vai parar. Do 3º ao 5º ano, com caderno de atividades em PDF grátis.", "planificação do cubo, geometria, sólidos geométricos, 4º ano, material concreto"),
"kit-de-fracoes": ("#2a5db0", "Frações · a partir do 4º ano", 2, "Por que 1/8 é", "menor que 1/2?", "Com as barras na mão, a criança vê a resposta.", "Frações de verdade", "Metade é igual a quantos quartos?", "39 barras para comparar, trocar e somar", 4, M45,
  "Kit de frações em barras: comparar, trocar e somar", "Frações equivalentes com material concreto: barras de frações",
  "39 barras em 8 cores, do inteiro aos décimos, em uma caixa com tampa de correr. A criança põe uma barra embaixo da outra e vê quais frações são iguais e qual é maior. A partir do 4º ano, com caderno de atividades em PDF grátis. Contém partes pequenas: não indicado para menores de 3 anos.", "frações, frações equivalentes, barras de frações, material concreto, 4º ano, matemática"),
"kit-contar-ate-cem": ("#1d6f7a", "Alfabetização e 1º ano", 2, "Falar de cor", "não é contar", "No quadro de dez, cada ficha ocupa uma casa.", "Contar até 100", "Como a criança entende o dez?", "Quadro de dez, 20 fichas e janelas para o quadro dos 100", 3, M13,
  "Kit Contar até Cem: quadro de dez, fichas e janelas", "Quadro de dez: como ensinar a criança a contar de verdade",
  "Dois quadros de dez, 20 fichas grandes e janelas para passear pelo quadro dos 100. A criança vê o 10 se formar e descobre os padrões dos números. Para a alfabetização e o 1º ano, com caderno de atividades em PDF grátis. Não indicado para menores de 3 anos.", "quadro de dez, contar até 100, números, matemática 1º ano, alfabetização matemática"),
"regua-dos-verbos": ("#c4483b", "Português · a partir do 4º ano", 2, "Nós venderam ou", "nós vendemos?", "Puxe o cartão e leia a terminação na janela.", "Ontem, hoje e amanhã", "Como o verbo termina?", "A régua mostra passado, presente e futuro", 3, POR,
  "Régua dos Verbos: conjugação de ontem, hoje e amanhã", "Como ensinar conjugação de verbos sem decorar tabela",
  "A criança escolhe quem faz a ação, e a régua mostra a terminação de ontem, de hoje e de amanhã. Traz verbos em -AR, -ER e -IR e o verbo ser. A partir do 4º ano, com caderno de atividades em PDF grátis.", "conjugação de verbos, tempos verbais, português 4º ano, verbos, material de português"),
"gabarito-da-chave": ("#2a5db0", "Divisão · 4º ano em diante", 2, "A conta deu errado", "ou entortou?", "O molde segura cada número na coluna certa.", "Conta de dividir", "Os números escorregam no caderno?", "Um gabarito fino para armar a conta na chave", 3, M45,
  "Gabarito da Chave: molde para armar conta de divisão", "Divisão na chave: como manter os números alinhados no caderno",
  "Um molde fino que vai em cima do caderno e segura o lugar do dividendo, do divisor e do quociente. Serve também para armar multiplicação. Do 4º ano em diante, com caderno em PDF grátis, com folhas pautadas na medida.", "conta de divisão, divisão na chave, 4º ano, matemática, caderno organizado"),
"pequenos-invisiveis": ("#2f7d4f", "Ciências · a partir do 4º ano", 2, "O que tem dentro", "de um vírus?", "Bactéria, fungo e vírus que abrem, com 14 plaquinhas.", "Microrganismos na mão", "Bactéria, fungo ou vírus?", "Abra, nomeie as partes e compare os três", 3, CIE,
  "Bactéria, fungo e vírus: modelos 3D que abrem", "Microrganismos para crianças: diferença entre bactéria, fungo e vírus",
  "Três modelos ampliados que abrem para mostrar o que há por dentro, com 14 plaquinhas para nomear as partes. Para casa, escola e laboratório, a partir do 4º ano, com caderno de atividades em PDF grátis. Não indicado para menores de 3 anos.", "microrganismos, bactéria, vírus, fungo, ciências 4º ano, modelo 3D, aula de ciências"),
"abre-angulo": ("#b8730f", "Ângulos · 4º ao 6º ano", 2, "Todo canto", "é um ângulo", "Encoste os dois braços, abra e leia a medida.", "Caça aos ângulos", "Quantos graus tem este canto?", "Na caixa, na porta e no papel: de 0 a 180 graus", 4, M45,
  "Abre-Ângulo: medidor de ângulos de 0° a 180°", "Como ensinar ângulos: caça aos cantos da casa",
  "A criança encosta os braços em um canto, abre e lê a medida: na caixa, na parede, na porta e no desenho. Do 4º ao 6º ano, com caderno de atividades em PDF grátis. É material de estudo, não instrumento de precisão.", "ângulos, medir ângulos, transferidor, geometria, 4º ano, 5º ano"),
}
ff = lambda n, w, a, r="": f"@font-face{{font-family:{n};font-weight:{w};src:url(file://{F}/{a}){r}}}"
LX = ";unicode-range:U+0100-024F"
CSS = ff("IT", 800, "inter-tight/files/inter-tight-latin-800-normal.woff2") + ff("IT", 800, "inter-tight/files/inter-tight-latin-ext-800-normal.woff2", LX) + ff("IN", 400, "inter/files/inter-latin-400-normal.woff2") + ff("IN", 700, "inter/files/inter-latin-700-normal.woff2") + ff("CV", 700, "caveat/files/caveat-latin-700-normal.woff2") + """
*{box-sizing:border-box;margin:0;padding:0}body{width:1000px;height:1500px;overflow:hidden;font-family:IN;color:#1c2333;position:relative;display:flex;flex-direction:column}
.creme{background:#fff9ed;background-image:linear-gradient(#ece6dc 1.5px,transparent 1.5px),linear-gradient(90deg,#ece6dc 1.5px,transparent 1.5px);background-size:50px 50px;padding:70px 70px 0}
.pill{align-self:flex-start;background:var(--c);color:#fff;font:700 29px IN;letter-spacing:.06em;text-transform:uppercase;padding:14px 26px;border-radius:40px}
h1{font:800 90px/1.02 IT;letter-spacing:-.02em;margin-top:30px;text-wrap:balance}h1 em{font-style:normal;color:var(--c)}.sub{font:400 38px/1.3 IN;margin-top:22px;text-wrap:balance}
.foto{flex:1;min-height:0;margin:34px 0 36px;border:4px solid #1c2333;border-radius:34px;box-shadow:14px 14px 0 #1c2333;overflow:hidden}.foto img{width:100%;height:100%;object-fit:cover;display:block}
.rodape{margin:0 -70px;height:130px;flex:none;background:var(--c);display:flex;align-items:center;justify-content:space-between;padding:0 60px;color:#fff;font:700 36px IN}.dots{display:flex;gap:12px}.dots i{width:22px;height:22px;border-radius:50%}
.cor{background:var(--c);color:#fff;text-align:center;align-items:center;padding:64px 60px 44px}.olho{font:700 58px CV}.cor h1{margin-top:6px;font-size:84px}.cor .sub{font:700 40px/1.25 IN;margin-top:18px}
.meio{flex:1;min-height:0;display:flex;align-items:center;justify-content:center}.meio img{width:690px;height:690px;object-fit:cover;border:18px solid #fff;transform:rotate(-3deg);box-shadow:0 26px 60px rgba(0,0,0,.35)}
.btn{background:#fff9ed;color:#1c2333;font:800 42px IT;padding:24px 46px;border-radius:60px}.url{font:700 34px IN;margin-top:22px}"""
dots = '<span class="dots"><i style="background:#e8776b"></i><i style="background:#6f93df"></i><i style="background:#5fb382"></i></span>'
A, B = [], []
with sync_playwright() as p:
    pg = p.chromium.launch().new_page(viewport={"width": 1000, "height": 1500}); tmp = "/tmp/pin.html"
    for s, (c, pill, fa, h, em, sub, olho, hb, sb, fb, pasta, ta, tb, d, k) in P.items():
        assert max(len(ta), len(tb)) <= 100 and len(d) <= 500, s
        a = f'<body class="creme" style="--c:{c}"><span class="pill">{pill}</span><h1>{h}<br><em>{em}</em></h1><p class="sub">{sub}</p><div class="foto"><img src="file://{FOTOS}/{s}-{fa}.jpg"></div><div class="rodape"><span>atlasdoaprender.com.br</span>{dots}</div></body>'
        b = f'<body class="cor" style="--c:{c}"><p class="olho">{olho}</p><h1>{hb}</h1><p class="sub">{sb}</p><div class="meio"><img src="file://{FOTOS}/{s}-{fb}.jpg"></div><span class="btn">Com caderno de atividades grátis</span><p class="url">atlasdoaprender.com.br</p></body>'
        for v, html, t, bd, L in (("a", a, ta, JOGOS, A), ("b", b, tb, pasta, B)):
            arq = f"loja-{s}-{v}"
            open(tmp, "w").write(f'<!doctype html><meta charset="utf-8"><style>{CSS}</style>{html}'); pg.goto("file://" + tmp); pg.evaluate("document.fonts.ready")
            if pg.evaluate("document.body.scrollHeight>1500||document.body.scrollWidth>1000"): print("PASSOU", arq)
            pg.screenshot(path=f"{RAIZ}/public/pins/{arq}.jpg", type="jpeg", quality=86)
            L.append([t, f"{SITE}/pins/{arq}.jpg", bd, "", d, f"{SITE}/loja/{s}?utm_source=pinterest&utm_medium=social&utm_campaign=leva-3-loja&utm_content={arq}", "", k])
# 2 por dia, às 8h e às 20h de Fortaleza (UTC-3). Primeiro as versões A, depois as B; quem já está à venda vem na frente.
for i, l in enumerate(A + B): l[6] = (dt.datetime(2027, 1, 2) + dt.timedelta(days=i // 2, hours=(11, 23)[i % 2])).strftime("%Y-%m-%dT%H:%M:%S")
with open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "pinterest-leva-3-loja.csv"), "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f); w.writerow(["Title", "Media URL", "Pinterest board", "Thumbnail", "Description", "Link", "Publish date", "Keywords"]); w.writerows(A + B)
print(len(A + B), (A + B)[-1][6])
