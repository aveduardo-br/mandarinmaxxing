# HSK 3.0 contra o método: o que muda e o que fazer

Análise de 16/12/2026. Só leitura: nada no repositório mudou por causa dela.

## A conclusão em três linhas

1. **O vocabulário da skill já é o do HSK 3.0.** Os arquivos `syllabus/hsk-1..6.csv` batem palavra por palavra e pinyin por pinyin com o 《HSK考试大纲》 (programa do exame HSK) de novembro de 2025, que é o que vale nas provas desde 13/12/2026. Os mapas cobrem todas as palavras. **Não há aula a refazer por causa de vocabulário.**
2. **O que o programa oficial tem e a skill não usa:** a lista de gramática por nível, a lista de nomes próprios e as listas de caracteres. A gramática é a lacuna que vale a pena fechar.
3. **O trabalho grande que sobra é produção, não análise:** frases úteis prontas para as aulas que ainda não têm, os diálogos e os 3 áudios por aula, e revisão de nativo.

Discordo de uma premissa: a ideia de que "o conteúdo vai mudar depois de estudar o HSK 3.0" (anotada em 14/12, quando o áudio foi adiado). Não vai mudar no vocabulário nem na ordem das aulas. O que pode mudar é o texto das frases e dos diálogos, se aceitarmos a gramática e os nomes próprios oficiais. Então o áudio pode começar já pelo HSK 1, sem esperar.

**O que esta análise conferiu e o que não conferiu.** Conferido: o vocabulário do HSK 1 ao 6 contra a lista oficial (palavra e pinyin) e os mapas do HSK 1 ao 4 com o `check_map.py` (toda palavra oficial uma vez). Não conferido: em que aula cada ponto de gramática aparece (só contei os pontos), as tarefas oficiais contra as aulas além do nome, e o HSK 5 e 6, que não têm mapa.

## 1. O que é o HSK 3.0 hoje

| | Programa de 2025 (vale para a prova) | Norma de 2021 (GF0025-2021) |
|---|---|---|
| Palavras por nível, acumulado | 300 · 500 · 1.000 · 2.000 · 3.600 · 5.400 · 11.000 (7-9) | 500 · 1.272 · 2.245 · 3.245 · 4.316 · 5.456 · 11.092 |
| Usada pela skill | **sim** | não |

- Publicado em novembro de 2025 pelo 中外语言交流合作中心 (Centro de Educação e Cooperação em Língua), em vigor desde julho de 2026. Provas do HSK 1 a 6 no formato novo desde 13/12/2026.
- Material na internet que fala em 500 palavras no HSK 1 está usando a norma de 2021, não a prova.
- Prova: HSK 1 tem escuta e leitura; a escrita entra no HSK 2; do HSK 3 ao 6 há prova oral junto; tradução só no 7-9.

**O que tem no programa, por nível** (novo / acumulado):

| Nível | Palavras | Gramática | Caracteres para ler | Caracteres para escrever à mão | Tarefas | Temas |
|---|---|---|---|---|---|---|
| 1 | 300 / 300 | 70 / 70 | 246 / 246 | 0 | 59 | 30 |
| 2 | 200 / 500 | 78 / 148 | 125 / 371 | 100 / 100 | 76 | 34 |
| 3 | 500 / 1.000 | 96 / 244 | 284 / 655 | 150 / 250 | 109 | 54 |
| 4 | 1.000 / 2.000 | 95 / 339 | 441 / 1.096 | 150 / 400 | 139 | 77 |

Mais uma lista de 231 nomes próprios fora das 11.000 palavras: 26 no nível básico (HSK 1 a 3) e 78 no intermediário (HSK 4 a 6).

## 2. Comparação com o método

**Vocabulário e mapas: em dia.** 3.000 palavras do HSK 1 ao 4, zero diferença de grafia ou pinyin. 134 aulas (22 + 19 + 37 + 56), 660 blocos.

**Aulas por situação: o programa oficial confirma o desenho.** As tarefas do HSK 1 são quase as nossas aulas: 问答个人基本信息 (perguntar e responder dados pessoais) = aulas 03 a 07; 问答饮食喜好 (gostos de comida) = 12; 问答商品信息 (produtos e preço) = 13 e 14; 告知生病 (dizer que está doente) = 22; 交流工作信息 (falar do trabalho) = 21. O HSK 2 e o 3 seguem igual. A diferença está no HSK 3 e 4: o programa pede temas de cultura e sociedade (风俗传统 costumes, 名胜古迹 lugares famosos, 历史人物 personagens históricos, 俗语 ditados, 经济 economia) que os nossos mapas não têm como aula. Acho certo não criar aula de cultura: o norte é conversa do dia a dia. Os nomes próprios (abaixo) cobrem parte disso nas frases.

**Gramática: a lacuna real.** A skill ensina palavras e deixa a gramática aparecer nas frases. O programa lista 339 pontos do HSK 1 ao 4, com exemplo. Alguns que um aluno do HSK 1 precisa ver e que nada garante hoje:
- 了 (le) em dois usos: ação concluída (了1, 我买了一本书 comprei um livro) e mudança (了2, 下雨了 começou a chover).
- 呢 (ne) em três usos: "e você?" (你呢), ação em curso (他看书呢 ele está lendo) e pergunta com ênfase.
- 连动句 (dois verbos em sequência: 去商店买东西 ir à loja comprar coisas) e 双宾语句 (dois objetos: 给我一本书 me dá um livro).

A ordem bate: o programa põe 比 (comparação) e 过 (já fiz) no HSK 2, 把 e 被 no HSK 3, como os nossos mapas. Falta só **saber, ponto por ponto, em que aula cada um aparece**, e garantir que as frases úteis e os diálogos mostrem cada um ao menos uma vez.

**Nomes próprios: corrige uma nota do HANDOFF.** O HANDOFF diz que não há sobrenomes nem cidades nos níveis 1 a 4. O programa de 2025 tem: 北京 (Pequim), 上海 (Xangai), 西安 (Xi'an), 长城 (Grande Muralha), 天安门 (Tian'anmen), 春节 (Ano Novo Chinês), 中秋节 (Festival do Meio do Outono), 老张 (o velho Zhang), 王老师 (professor Wang), 李阿姨 (tia Li), os sobrenomes 陈 (Chen) e 刘 (Liu), 北京大学 (Universidade de Pequim). Isso resolve personagem e lugar nos diálogos sem "palavra de apoio".

Como o programa trata esses nomes: uma lista à parte de 231, fora das 11.000 palavras, dividida só por faixa (básica, HSK 1 a 3: 26; intermediária, HSK 4 a 6: 78; avançada: 127) e por tipo (cidade, sobrenome, festa, lugar famoso, livro). Não é vocabulário a aprender, mas pode aparecer. Não conferi se a prova põe pinyin neles. **Decisão do Eduardo (17/12/2026):** usar nas aulas com uma nota. Proposta: o nome não entra na tabela (que é só de palavra nova); vai na linha escondida de significados, então o hover de 北京 mostra "Pequim".

**Exercícios: nada a mudar por causa da prova.** A skill treina escrever mandarim digitado e conversar por escrito. A prova pede escuta (os áudios vão ajudar), leitura, escrita à mão a partir do HSK 2 e fala a partir do HSK 3. Minha opinião: não virar curso preparatório. Escrita à mão e fala exigiriam ferramenta que o chat não tem bem (reconhecer traço, reconhecer voz). Fica registrado como limite, não como tarefa.

**Caracteres:** a lista de leitura sai das palavras, então já está coberta. A de escrita à mão fica de fora pelo motivo acima.

## 3. Os 3 áudios por aula

Hoje o modelo (MODELO-AULA.md) tem **um** diálogo na última parte. Três por aula dão **402 diálogos** no HSK 1 a 4 (66 só no HSK 1).

**Decisão do Eduardo (16/12/2026): os três ficam no fim da aula**, na última parte, depois da última bateria, como o áudio de hoje. É o mais simples: nada muda no jeito de dividir a aula, e todo aluno ouve os mesmos três, em qualquer ritmo. O custo: a última parte fica mais longa, e o meio da aula fica sem escuta.

Sugestão para os três não repetirem tarefa (a confirmar na primeira aula feita):
- **Áudio 1:** diálogo curto, 2 a 4 falas, as palavras da aula em frases simples.
- **Áudio 2:** a situação da aula, 4 a 6 falas.
- **Áudio 3:** o diálogo maior, com as palavras novas que couberem e as 2 ou 3 perguntas.
- Os três substituem o ditado e a narração gerados na hora (`audio.md`), que saem da skill quando o HSK 1 inteiro tiver gravação.

Custo de produção por aula: escrever 3 diálogos com só palavras vistas, gravar fala por fala (Yun e "Yun - Calm Mature Mandarin", `eleven_v4`), juntar, marcar os inícios (`listening.py`, só no Mac), conferir. Para 402 diálogos, isso é trabalho de muitas sessões: por isso o HSK 1 primeiro, como piloto.

## 4. Lista priorizada

**Agora (decisões, sem produzir nada)**
1. Aceitar que o vocabulário está fechado e não refazer mapas. *(Eduardo)*
2. ~~Definir onde ficam os 3 áudios~~: no fim da aula (decidido em 16/12).
3. Decidir as frases úteis das aulas 8 em diante: prontas no repositório, como a 1 a 7. Recomendo que sim, porque os diálogos e o índice precisam delas iguais para todo aluno. *(Eduardo)*

**Base (uma frente cada, HSK 1 primeiro)**
4. **Mapa de gramática e moldes:** ligar cada um dos 70 pontos do HSK 1 a uma aula e um bloco, num arquivo `grammar/hsk-1.md`, e um conferidor que avisa ponto sem frase. Depois HSK 2, 3 e 4 (78, 96, 95 pontos). Não entra no texto que toda aula lê. Cada ponto que tem peça para trocar ganha um **molde** (seção 5).
5. **Nomes próprios:** pôr `syllabus/proper-nouns.csv` (os 26 do básico e os 78 do intermediário) e deixar o `check_anchors.py` aceitar os do nível. Corrigir a nota do HANDOFF.
6. **Frases úteis do HSK 1, aulas 8 a 22** (69 blocos), usando a gramática e os nomes do item 4 e 5.

**Áudio (depois da base, por nível)**
7. `course.py`, `listening/hsk-N.md` e o player aceitarem 3 áudios na última parte da aula. `SKILL.md` e `lesson-format.md` não crescem.
8. **HSK 1: 66 diálogos** escritos e conferidos (só palavras vistas, nomes próprios permitidos).
9. Gravar e montar os 66 MP3; ZIP de teste; uma aula feita no chat.
10. Tirar o ditado e a narração do ElevenLabs da skill (`audio.md`) quando o HSK 1 estiver gravado.

**Revisão**
11. Nativo revisa: os 48 chunks atuais, os novos, as âncoras e os diálogos do HSK 1.
12. Aulas piloto do Eduardo (item 5 da ordem de 13/12).

**Depois, nível por nível:** repetir 4, 6, 8, 9 e 11 para o HSK 2 (57 áudios), 3 (111) e 4 (168).

**Fora, por decisão:** aulas de cultura, escrita à mão, treino de fala, HSK 5 e 6 (sem mapa).

## 5. Moldes: a mesma estrutura com peças trocadas

Pedido do Eduardo (17/12/2026): frases-modelo em que o aluno troca as peças até a estrutura virar automática. Isso é a frente de **fluência** de Paul Nation, a única que a skill ainda não cobre. Aprovado assim:

- **Sem passo novo, sem rótulo, sem regra fixa.** O aluno não lê "molde"; só percebe que algumas frases seguidas têm a mesma forma.
- Cada ponto de gramática oficial com peça para trocar ganha uma frase-base pronta nos dados, ligada ao bloco em que as palavras dela ficam todas vistas. Quando a parte tem esse bloco, o `course.py` passa o molde ao tutor, que o usa em 2 ou 3 exercícios **seguidos** que já existem (revisão, bateria 1, uma pergunta da bateria 2). Sem bloco assim, nada muda. Quem decide "quando cabe" são os dados, não o improviso do tutor.
- O molde volta numa frase da revisão das partes seguintes: repetição escondida e espaçada.

Exemplo, 比 (mais que, HSK 2), três traduções seguidas da bateria 1: "Hoje está mais frio que ontem" → 今天比昨天冷; "Este é mais caro que aquele" → 这个比那个贵; "Meu irmão é mais alto que eu" → 我哥哥比我高. Na bateria 2: 你和你哥哥，谁高？(você e seu irmão, quem é mais alto?).

Moldes que rendem mais, porque travam uma estrutura (todos na lista oficial de gramática):
- 我坐飞机去上海 (vou a Xangai de avião), verbo + verbo, HSK 1 → 我坐地铁去学校 (vou à escola de metrô).
- 虽然……但是…… (embora… mas…), HSK 2: 虽然很贵，但是很好 (embora caro, é bom).
- 把, HSK 3: 把书放在桌子上 (põe o livro na mesa) → 把手机放在包里 (põe o celular na bolsa).
- 越来越 (cada vez mais), HSK 3: 天气越来越冷 (o tempo está cada vez mais frio) → 他的中文越来越好 (o chinês dele está cada vez melhor).
- 如果……就…… (se… então…), HSK 3: 如果明天下雨，我就不去了 (se chover amanhã, não vou).

Limite: o automático aqui é o de escrever; falar em voz alta não tem como conferir no chat. O Eduardo avalia no teste se ficou bom.

## Fontes

- Programa oficial em dados: [ofou/hsk](https://github.com/ofou/hsk) (vocabulário, gramática, caracteres, tarefas, temas e nomes próprios do 《HSK考试大纲》 de 2025, espelhado do sistema de consulta oficial chinesetest.cn).
- PDF do programa: [新版HSK考试大纲 (hsk.cn-bj.ufileos.com)](https://hsk.cn-bj.ufileos.com/3.0/%E6%96%B0%E7%89%88HSK%E8%80%83%E8%AF%95%E5%A4%A7%E7%BA%B21219.pdf).
- Datas e prova oral do HSK 3 a 6: [Guangming Daily, 19/12/2025](https://m.gmw.cn/2025-12/19/content_1304269625.htm); [Beijing, registro do HSK 3.0](https://english.beijing.gov.cn/studyinginbeijing/news/202512/t20251222_4355931.html).
- Contagens 2.0 vs 3.0 e formato: [GoEast Mandarin](https://goeastmandarin.com/new-hsk-levels/); [CLI, The New HSK](https://studycli.org/hsk/the-new-hsk).
