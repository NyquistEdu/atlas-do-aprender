# Modelos pedagógicos dos geradores

Os objetivos abaixo relacionam as ferramentas a habilidades da [BNCC para Educação Infantil e Ensino Fundamental](https://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf). Os códigos descrevem habilidades relacionadas. Combine as folhas com observação e registro das estratégias da turma.

| Ferramenta e etapa | Foco e aplicação | Habilidades relacionadas |
| --- | --- | --- |
| Matemática, 1º e 2º ano | Compor e decompor, juntar e retirar, usar estratégias para fatos básicos e explicar a regularidade de sequências curtas. | EF01MA07, EF02MA05 |
| Matemática, 3º ao 5º ano | Calcular com números de mais ordens, interpretar grupos iguais, resolver problemas e comparar registros e estratégias. | EF03MA07, EF04MA03, EF05MA01 |
| Caligrafia, 1º e 2º ano | Comparar imprensa e cursiva, identificar maiúsculas e minúsculas e depois escrever palavras e frases curtas. | EF01LP11, EF02LP07 |
| Caça-palavras, alfabetização e revisão | Ler a lista em voz alta, comparar a escrita e os sons iniciais e registrar as palavras encontradas numa frase. | EF01LP08, EF01LP09 |
| Bingo, operação de acordo com o ano | Recuperar fatos básicos de adição, subtração ou multiplicação. Propor um segundo cálculo ao revelar o resultado. | EF02MA05, EF03MA03 |
| Frações, 3º ano | Identificar partes iguais e formar grupos em quantidades divisíveis. | EF03MA09 |
| Frações, 4º ano | Reconhecer frações unitárias em figuras e localizar o ponto correspondente na reta. | EF04MA09 |
| Frações, 5º ano | Comparar inteiros de mesmo tamanho, equivalências, frações acima de um e ordenação. Operações simbólicas de mesmo denominador são um desafio opcional. | EF05MA03, EF05MA04, EF05MA05 |

## Revisar os modelos

- **Matemática.** Em `matematica.ts`, cada conteúdo tem o ano mínimo. Confira os limites dos operandos, os exercícios com incógnita, as histórias e os gabaritos juntos. Os distratores derivam da resposta e o teste verifica unicidade. Dificuldade média inclui lacunas e mudança de representação. Dificuldade alta usa inversão ou mais de uma etapa quando o tipo e o ano permitem.
- **Frações.** Em `fracoes.ts`, o gabarito compara por produtos cruzados e simplifica pelo máximo divisor comum. Na renderização, mantenha comprimento e área dos inteiros consistentes. Mostre grupos distintos para os inteiros quando a fração passar de um. Nas frações de quantidades, use totais divisíveis pelo denominador.
- **Caligrafia.** Em `caligrafia.ts` ficam os exemplos, pautas e modos. Em `tracados.ts`, a base tem coordenada zero, a altura das minúsculas é −6, o topo das hastes é −10 e as descendentes chegam a +4. Confira a passagem de uma minúscula à outra e a posição de cedilha, acentos e pingos. Use Ana, Mariana, João, Educação, Açúcar, Coração, Pão e frases que contenham g, j, p, q e y.
- **Caça-palavras.** Em `palavras.ts`, cada banco tem palavras e pode trazer pistas específicas usando `PALAVRA|pista`. Ao ampliar um banco, verifique plural, acentos, palavras contidas umas nas outras e palavras que excedem a grade pequena. O filtro de preenchimento cobre uma lista curta de termos e o gabarito mostra as ocorrências selecionadas.
- **Bingo.** Em `bingo.ts`, cada chamada tem exatamente um resultado inteiro. As cartelas usam subconjuntos distintos; o algoritmo favorece os números menos usados para equilibrar as frequências. Cartelas pequenas são apropriadas para uma única tabuada. A regra do jogo e as respostas ficam na seção do professor.

Mantenha o código, a referência à BNCC e as amostras impressas juntos durante a revisão. Se mudar a forma como a seed produz atividades, incremente a versão do gerador e documente o tratamento dos links anteriores.
