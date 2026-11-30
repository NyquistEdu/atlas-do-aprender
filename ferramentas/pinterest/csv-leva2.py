# Gera o CSV de criação de Pins em massa do Pinterest (leva 2).
import csv, datetime as dt
SITE = "https://www.atlasdoaprender.com.br"
ALF, CF, FLU, MAT, NAT, FER = "Alfabetização em casa", "Consciência fonológica", "Fluência leitora", "Matemática do 1º ao 3º ano", "Natal em família", "Atividades para as férias"

G = {
 "troca-de-letras": (ALF, "Meu filho troca letras: T e D, P e B, F e V", "Por que a criança troca o T pelo D (e o P pelo B, o F pelo V) ao ler e escrever, e 4 treinos simples para fazer em casa, 10 minutos por dia. Guia gratuito com teste e folhas para imprimir.", "troca de letras, alfabetização, dificuldade na escrita, T e D, atividades para imprimir"),
 "le-devagar": (FLU, "Meu filho lê muito devagar: como treinar a fluência leitora", "Leitura lenta ou silabada? Entenda o que é fluência leitora, quantas palavras por minuto esperar e como treinar em casa com leitura repetida, em eco e em dupla. Guia gratuito com teste.", "fluência leitora, leitura lenta, leitura repetida, palavras por minuto, alfabetização"),
 "nao-junta-silabas": (ALF, "Conhece as letras, mas não junta as sílabas", "A criança conhece as letras mas não consegue ler? Brincadeiras de consciência fonológica para juntar as sílabas: palmas, o robô que fala devagar e o som de cada letra. Guia gratuito.", "juntar sílabas, consciência fonológica, alfabetização em casa, aprender a ler"),
 "le-mas-nao-entende": (FLU, "Lê, mas não entende o que leu: compreensão leitora", "Estratégias de compreensão leitora para usar em casa, antes, durante e depois da leitura. Para a criança que lê em voz alta mas não consegue contar o que leu. Guia gratuito.", "compreensão leitora, interpretação de texto, leitura, ensino fundamental"),
 "nao-sabe-as-letras": (ALF, "Como ensinar as letras e o som de cada uma em casa", "Por onde começar a ensinar o alfabeto: as letras do nome, o som junto com a letra, caça às letras e letras na massinha. Brincadeiras de 15 minutos e guia gratuito.", "alfabeto, ensinar as letras, alfabetização infantil, educação infantil"),
 "3-ano-nao-sabe-ler": (ALF, "3º ano e ainda não sabe ler: por onde recomeçar", "Como descobrir onde a alfabetização parou e recomeçar do ponto certo, sem constrangimento: teste gratuito, rotina de 15 minutos e materiais para imprimir.", "dificuldade de leitura, 3º ano, alfabetização tardia, reforço escolar"),
 "escrever-o-nome": (ALF, "Como ensinar a criança a escrever o próprio nome", "Atividades simples para escrever o nome sem copiar: crachá, letras móveis, caça às letras do nome e traçado na areia. Guia gratuito para pais e mães.", "escrever o nome, atividades de nome, alfabetização, educação infantil"),
}
GB = {"troca-de-letras": "Seu filho troca letras? Por que acontece e como ajudar", "le-devagar": "Seu filho lê muito devagar? O que esperar e como treinar", "nao-junta-silabas": "Conhece as letras, mas ainda não lê? Como ajudar", "le-mas-nao-entende": "Lê, mas não entende? Estratégias para usar em casa", "nao-sabe-as-letras": "Como ensinar as letras brincando, 15 minutos por dia", "3-ano-nao-sabe-ler": "3º ano e ainda não sabe ler? Como recomeçar", "escrever-o-nome": "Escrever o próprio nome: atividades para casa"}

M = {
 "treino-t-ou-d": (ALF, "T ou D? 30 folhas grátis para parar de trocar letras", "Treino diário gratuito para imprimir: 30 folhas, uma por dia, para a criança ouvir, sentir e escrever a diferença entre T e D.", "troca de letras, T e D, atividades para imprimir, alfabetização"),
 "a-caminho-do-presepio": (NAT, "A Caminho do Presépio: Natal em família para imprimir", "Material gratuito de Natal com textos, tradições, poemas, histórias, arte e oficinas para preparar o Advento em família. 41 páginas para imprimir.", "Natal em família, Advento, presépio, atividades de Natal para crianças"),
 "escrever-o-nome": (ALF, "Escrever o Nome: apostila e treino diário de alfabetização", "Apostila da fase 3 da alfabetização: o próprio nome, as letras que ele tem e as primeiras palavras, com 30 folhas de treino diário. Kit para imprimir, R$ 9,90.", "escrever o nome, alfabetização, apostila para imprimir, primeiras palavras"),
 "ler-o-que-eu-sei": (ALF, "Ler o que Eu Sei: primeiras leituras com parlendas", "Apostila da fase 4 da alfabetização: parlendas, cantigas e listas para as primeiras leituras, com 30 folhas de treino diário. Kit para imprimir, R$ 9,90.", "primeiras leituras, parlendas, cantigas, alfabetização, apostila"),
 "leitor-30-dias": (FLU, "Leitor em 30 Dias: programa de fluência leitora", "Um texto novo por dia, lido três vezes, com medição semanal de palavras por minuto. Programa de 30 dias de fluência leitora para o leitor iniciante.", "fluência leitora, leitura repetida, programa de leitura, 30 dias"),
 "primeiras-leituras": (FLU, "Primeiras Leituras: fluência leitora para o pré-leitor", "30 dias de som das letras, sílabas e primeiras palavras, só com palavras que a criança já consegue ler. Programa para imprimir.", "pré-leitor, primeiras leituras, sílabas, fluência leitora"),
 "treino-alem-do-ba-be-bi": (ALF, "Além do Ba-Be-Bi: 30 folhas grátis de sílabas complexas", "Treino diário gratuito para o 2º ano: BR, PL, NH, LH, CH e ortografia inicial, uma folha por dia.", "sílabas complexas, ortografia, 2º ano, atividades para imprimir"),
 "treino-ler-bonito": (FLU, "Ler Bonito: 30 textos curtos grátis para fluência", "Treino diário gratuito para o 2º ano: um texto curto por dia para ler com ritmo e entonação e entender o que leu.", "fluência leitora, textos curtos, 2º ano, leitura"),
 "treino-juntar-e-tirar": (MAT, "Juntar e Tirar: 30 folhas grátis de soma e subtração", "Treino diário gratuito de Matemática para o 1º ano: soma e subtração até 10, uma folha por dia.", "soma e subtração, matemática 1º ano, atividades para imprimir"),
}
MB = {"treino-t-ou-d": "Troca o T pelo D? Treino grátis, uma folha por dia", "a-caminho-do-presepio": "Natal em família: histórias, tradições e oficinas", "escrever-o-nome": "Escrever o próprio nome: apostila e treino diário", "ler-o-que-eu-sei": "Parlendas, cantigas e listas para as primeiras leituras", "leitor-30-dias": "Ler com mais ritmo em 30 dias", "primeiras-leituras": "Das sílabas às primeiras palavras em 30 dias", "treino-alem-do-ba-be-bi": "Sílabas complexas: BR, PL, NH, LH, CH", "treino-ler-bonito": "Um texto curto por dia para ler com ritmo", "treino-juntar-e-tirar": "Soma e subtração até 10, uma folha por dia"}

linhas = []
def pin(arq, board, title, desc, kw, url):
    sep = "&" if "?" in url else "?"
    linhas.append([title[:100], f"{SITE}/pins/{arq}.jpg", board, "", desc[:500], f"{url}{sep}utm_source=pinterest&utm_medium=social&utm_campaign=leva-2&utm_content={arq}", "", kw])

for s, (b, t, d, k) in G.items():
    u = f"{SITE}/duvidas/crianca-no-3-ano-nao-sabe-ler" if s == "3-ano-nao-sabe-ler" else f"{SITE}/habilidades/{s}"
    pin(f"guia-{s}-a", b, t, d, k, u)
    pin(f"guia-{s}-b", b, GB[s], d, k, u)
cfd = "Teste gratuito de consciência fonológica, feito só com a voz, em 10 minutos: rimas, sílabas, som do começo e juntar sons. Mostra em que ponto a criança está e o próximo passo da alfabetização."
pin("teste-consciencia-fonologica-a", CF, "Seu filho está pronto para ler? Teste grátis", cfd, "consciência fonológica, teste, alfabetização, rimas, sílabas", f"{SITE}/consciencia-fonologica")
pin("teste-consciencia-fonologica-b", CF, "Teste de consciência fonológica grátis, só com a voz", cfd, "consciência fonológica, teste, alfabetização, rimas, sílabas", f"{SITE}/consciencia-fonologica")
fd = "Teste gratuito de fluência leitora do 1º ao 5º ano, em 10 minutos: palavras por minuto, precisão e compreensão, com o perfil de leitor e o próximo passo."
pin("teste-fluencia-a", FLU, "Como seu filho está lendo? Teste de fluência grátis", fd, "fluência leitora, teste de leitura, palavras por minuto", f"{SITE}/fluencia")
pin("teste-fluencia-b", FLU, "Teste de fluência leitora grátis, do 1º ao 5º ano", fd, "fluência leitora, teste de leitura, palavras por minuto", f"{SITE}/fluencia")
for s, (b, t, d, k) in M.items():
    pin(f"{s}-a", b, t, d, k, f"{SITE}/apostilas/{s}")
    pin(f"{s}-b", b, MB[s], d, k, f"{SITE}/apostilas/{s}")
for n in range(1, 6):
    pin(f"ferias-{n}-ano-a", FER, f"Caderno de férias do {n}º ano: 15 minutos por dia", f"Caderno de férias para revisar o {n}º ano: 30 dias de Português e Matemática, 15 minutos por dia. Para imprimir, R$ 19,90.", f"caderno de férias, {n}º ano, revisão, atividades de férias", f"{SITE}/apostilas/ferias-{n}-ano")

# Agenda: Natal primeiro, depois intercalado; 3 por dia às 8h, 14h e 20h (Fortaleza = UTC-3)
# Primeiro as versões A (Natal na frente, férias espalhadas), depois as B: a mesma página não aparece duas vezes na mesma semana.
A = [l for l in linhas if l[1].endswith("-a.jpg")]; B = [l for l in linhas if l[1].endswith("-b.jpg")]
pres = lambda L: sorted(L, key=lambda l: "presepio" not in l[1])
fer = [l for l in A if "ferias" in l[1]]; A = [l for l in pres(A) if l not in fer]
for k, l in enumerate(fer): A.insert(3 + k * 4, l)
ordem = A + pres(B)
inicio = dt.datetime(2026, 12, 1)
for i, l in enumerate(ordem):
    dia, slot = divmod(i, 3)
    l[6] = (inicio + dt.timedelta(days=dia, hours=(11, 17, 23)[slot])).strftime("%Y-%m-%dT%H:%M:%S")
with open("pinterest-leva-2.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f); w.writerow(["Title", "Media URL", "Pinterest board", "Thumbnail", "Description", "Link", "Publish date", "Keywords"]); w.writerows(ordem)
print(len(ordem), ordem[-1][6])
