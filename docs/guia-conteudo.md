# Guia do conteúdo: frases úteis e diálogos, do HSK 1 ao 4

O guia para escrever, aula por aula, o **texto** de duas peças do `MODELO-AULA.md`: as **frases úteis** de cada bloco do mapa e os **diálogos** do áudio do fim da aula. Áudio não se gera aqui: os diálogos ficam escritos, esperando revisão e gravação. Combinado com o Eduardo em 17 e 18/12/2026; junta o antigo `docs/molde-dialogos.md`.

## Como o trabalho é dividido

Cada conversa escreve um **lote**: umas 12 aulas seguidas de um nível, na ordem do mapa, e para ali. A conversa seguinte abre os mesmos arquivos e continua da próxima aula. O tamanho é para a qualidade não cair no fim da conversa e para o Eduardo revisar em partes.

| Nível | Aulas | Lotes |
|---|---|---|
| HSK 1 | 22 | 1 (o piloto: vai primeiro, sozinho) |
| HSK 2 | 19 | 2 |
| HSK 3 | 37 | 3 |
| HSK 4 | 56 | 5 |

Os níveis não dependem um do outro: cada um usa só as **palavras** dos níveis de baixo, que já estão no repositório, e não o texto deles. Então, depois que o piloto do HSK 1 for aprovado, os HSK 2, 3 e 4 podem rodar ao mesmo tempo, um lote por nível de cada vez.

## Começar um lote

1. Clone o repositório, leia `HANDOFF.md` e este guia, e crie uma branch a partir da `main`.
2. `python3 tools/check_level.py N` mostra o placar do nível e a **próxima aula a escrever**. O lote começa nela.
3. Para cada aula, `python3 tools/check_level.py N AA` (por exemplo `1 08`) mostra o que ela pede: o tema, os blocos com as palavras novas e o pinyin, o que o aluno já viu (pior caso) e os nomes e expressões permitidos nos diálogos.
4. Escreva a aula inteira (frases úteis, depois diálogos) e rode `python3 tools/check_level.py N` até ficar sem problema, antes de passar à próxima.

Não mexa em `SKILL.md`, `lesson-format.md`, nos mapas nem no `course.py`. Se uma aula parecer impossível com as palavras que tem, anote e siga: não mude o mapa.

## O que o aluno já viu (vale para as duas peças)

Vale o **pior caso**, o mesmo das âncoras: o aluno que pulou da largada direto para esta aula. Ele conhece
- todas as palavras dos níveis de baixo;
- a largada (*jump start*) do nível; numa aula da largada, só as aulas dela que vêm antes;
- as palavras da própria aula. Numa frase útil, só os blocos até o dela.

Ele **não** conhece as outras aulas de situação do mesmo nível, mesmo as de número menor. Uma palavra do nível que ainda não foi ensinada também não pode aparecer escondida em pedaços que ele conhece (国家 lido como 国 + 家): o conferidor pega.

## Fala antes da escrita (vale para as duas peças)

O foco é a conversa casual (Eduardo, 18/12/2026): frases e diálogos usam sempre a **forma falada**. Datas com 号 (九月一号), não 日 (九月一日); números como se dizem, não como em documento. Quando a palavra da aula é a forma escrita (日, 星期日), ela aparece onde soe natural e ganha um **adendo** curto na cópia de revisão, dizendo que é a forma escrita e qual é a falada. O mesmo vale para outras formas de escrita que surgirem nos níveis seguintes: um adendo para o aluno saber que existem, sem virar foco.

## 1. As frases úteis

O aluno vê as frases logo abaixo da tabela. Cada uma é um pedaço de fala que ele pode usar no dia seguinte.

- **O máximo de frases úteis, mas só as naturais** (decisão do Eduardo, 18/12: "não quero perder se for útil"). Cada bloco do mapa ganha todas as frases úteis que as palavras dele formam com naturalidade, até 4, **a mais útil primeiro**. Um bloco pode ficar sem nenhuma (no HSK 1, os números e 多少 零 ficaram sem).
- **O aluno vê até 4 por parte.** Uma parte junta de 1 a 3 blocos, conforme o ritmo, e o `course.py` mostra no máximo 4 frases: a primeira de cada bloco, depois a segunda, e assim por diante. Por isso a ordem dentro do bloco importa.
- **Só palavras vistas**, também nos blocos de sentido apagados, **mais as expressões de fala** de `skills/mandarinmaxxing/chunks/expressions.md` (嗯 uhum, 哦 ah, 好的 tá bom, 好吧 então tá...). Elas se repetem o tempo todo na fala do dia a dia, e perder uma é perder uma parte da conversa real. Sem nomes próprios. Um nome em letras, como Ana, pode, marcado como trocável.
- **Cada expressão explicada.** No arquivo de expressões, cada uma tem o significado e quando se diz (好吧: tá, então tá, ao ceder, meio a contragosto). Expressão nova entra lá antes de ser usada; o hover das frases mostra a expressão inteira, não pedaço por pedaço.
- **Mais que uma palavra da tabela.** Uma frase que é só 爸爸 (pai) ou só repete a fala do outro (你好！— 你好！) não conta.
- **Estrutura em duas formas.** Palavra que é estrutura (过, 了, 比, 把, 被, 得) aparece em duas frases com usos diferentes, para o aluno ver o molde.
- **Blocos de sentido** são o que se diz junto e serve em outra situação: [我要][茶] (eu quero / chá), [你叫什么名字] (como você se chama).

**Formato,** em `skills/mandarinmaxxing/chunks/hsk-N.md` (o cabeçalho do arquivo do HSK 1 é o modelo; copie-o para um nível novo):

```
## 08
1-8.2 | [我给妈妈][打电话]。 | wǒ gěi māma / dǎ diànhuà | I, to mom / make a phone call
```

- `## AA` marca a aula como escrita, **mesmo sem frase nenhuma**: com ela, o `course.py` passa a dar ao tutor só estas frases nessa aula.
- O id é `nível-aula.bloco`, contado a partir de 1 na ordem do mapa (o `check_level.py N AA` mostra cada um).
- O hanzi leva os blocos entre colchetes e a pontuação fora. O pinyin e o significado em inglês têm uma entrada por bloco, separadas por ` / `. O pinyin é como se fala: 不 e 一 com a mudança de tom (bú kèqi, yí ge); os outros tons ficam como no dicionário.
- Depois de mudar o arquivo, rode `python3 tools/build_data.py`: os testes falham enquanto `web/data` estiver velho.

## 2. Os diálogos

Ao fim da aula, o aluno ouve conversas curtas do dia a dia entre duas pessoas, feitas só do que ele já estudou, e responde em chinês a perguntas sobre elas. Ele sai com **blocos que dá para repetir na vida real**: 不要，谢谢 (não, obrigado), 你家有几口人？ (quantas pessoas tem na sua família?), 今天不去，明天去 (hoje não vou, amanhã vou).

**O objetivo vem antes das regras** (Eduardo, 18/12): diálogos interessantes, com o máximo de expressões do dia a dia e de frases comuns. Os números abaixo (3 diálogos, 3 perguntas, 20 a 25 s) são referência; o conferidor só trava no que o aluno não pode ouvir (palavra não vista, palavra da aula esquecida, pinyin errado, diálogo sem pergunta).

1. **Três diálogos por aula.** Uma aula com poucas palavras pode ter menos. O conferidor avisa, sem travar, quando uma aula de 9 palavras ou mais tem menos de três.
2. **Toda palavra nova da aula aparece em algum diálogo,** e a meta é cada uma aparecer pelo menos 2 vezes no conjunto. O conferidor trava quando falta palavra e avisa quando uma aparece uma vez só.
3. **Tudo o que se ouve já foi visto** (pior caso, acima), com duas exceções, que o aluno recebe com o significado:
   - **nomes próprios oficiais** da faixa do nível (`syllabus/proper-nouns.csv`: a faixa básica no HSK 1 a 3, mais a intermediária no HSK 4), como 老张 (o Zhang), 陈 (Chen), 北京 (Pequim), e nomes em letras, como Ana ou Leo;
   - **expressões de fala** de `skills/mandarinmaxxing/chunks/expressions.md`: 嗯 (uhum), 哦 (ah, entendi), 好的 (tá bom), 好吧 (tá, então tá), 好啊 (bora!). São bem-vindas: use sempre que couber. Expressão nova entra no arquivo com o pinyin, o significado e quando se diz.
4. **Cena do dia a dia, uma diferente por diálogo,** dentro do tema da aula: café, casa de amigo, mensagem de voz, porta do prédio, mãe insistindo para comer. Nada de cena de livro didático, em que duas pessoas se apresentam sem motivo.
5. **Duas vozes fixas, papéis livres** (Eduardo, 18/12). A é sempre a mesma voz feminina e B sempre a mesma voz masculina, do HSK 1 ao 4; escolhidas pelo Eduardo no ElevenLabs em 18/12: A = Yating Lin (`5eoK8NqMBsMdqUmImHNs`), B = Evan Zhao (`MI36FIkp9wRP7cpWKPTl`). Não há personagens fixos: em cada cena, as duas vozes são quem a cena pedir (dois amigos, na maioria, mas também aluna e professor, mãe e filho, casal, cliente e atendente quando chegarem as profissões), e o aluno descobre quem é quem pelo diálogo. O clima é casual. Nomes, quando precisar: em letras (Ana, Leo) ou oficiais (老张, 王老师, 李阿姨, e 小陈 ou 小刘 depois que o aluno viu 小). O piloto do HSK 1 fica como está.
6. **Mandarim solto, não duro.**
   - Resposta curta repetindo o verbo: 喜欢！ (gosto!), 想！ (quero!), 不吃，不吃 (não vou comer, não).
   - Sujeito omitido quando o contexto diz: 不喝茶？喝水吗？ (não quer chá? água?).
   - Repetir para reagir: 没事，没事 (tudo bem, tudo bem).
   - Evitar o estilo 我叫王明。我是中国人。 (eu me chamo Wang Ming. eu sou chinês.).
7. **Uma virada por diálogo,** para as perguntas terem o que pegar: alguém muda de ideia, se engana de pessoa, não pôde ir, corrige um número.
8. **Perguntas: a meta é 3 por diálogo** (pode ter mais). Nas primeiras aulas pode ter menos; o conferidor só avisa. Elas pegam a nuance: quando, por quê, quem, quantos, o que mudou ("ela ia quando? por que não foi?"). Ficam no arquivo em inglês, com a resposta esperada em chinês. O tutor pergunta na língua do aluno, e o aluno responde em chinês.
9. **Tamanho:** a meta é de 20 a 25 segundos por diálogo, quando o vocabulário deixa (a aula não precisa ser curta). As primeiras aulas do HSK 1 ficam em 10 a 15. O conferidor estima o tempo.
10. **As frases úteis da aula entram como estão, quando couber.** O conferidor conta quantas o aluno ouve inteiras: isso amarra o que ele viu na tabela ao que ouve.

**Formato,** em `dialogues/hsk-N.md` (fora do ZIP; copie o cabeçalho do HSK 1 para um nível novo):

```
## 1-7b | She asks if he went to his mom's yesterday; he couldn't
Q: Did he go to his mom's yesterday? | 没有
Q: Why not? Where is his mom? | 她去北京了
A | [你昨天去你妈妈家了吗]？ | nǐ zuótiān qù nǐ māma jiā le ma
B | [没有]。[我妈妈昨天不在家]。 | méiyǒu / wǒ māma zuótiān bú zài jiā
```

- O id é `nível-aula` mais uma letra (`1-7a`, `1-7b`, `1-7c`); depois vem a cena, em inglês, com a virada.
- As linhas `Q:` trazem a pergunta e a resposta esperada.
- Cada fala: quem fala (A ou B), o hanzi com os blocos de sentido entre colchetes e a pontuação fora, e o pinyin de cada bloco, como nas frases úteis.

## A ordem dentro de uma aula

1. `python3 tools/check_level.py N AA`.
2. As frases úteis, bloco por bloco, a mais útil primeiro. `## AA` no arquivo, mesmo que nenhum bloco tenha frase.
3. Três cenas no tema, cada uma com a sua virada. Distribua as palavras novas entre elas, cada palavra em duas cenas quando der.
4. As falas: curtas, soltas, com expressões e com as frases úteis onde couberem.
5. As perguntas, mirando a virada e os detalhes.
6. `python3 tools/check_level.py N`: zero problema. Leia os avisos (palavra ouvida uma vez, poucas perguntas, tempo).
7. Leia em voz alta. Se soa como livro didático, reescreva.

O conferidor trava se uma aula tiver diálogo sem ter `## AA` nas frases úteis: as frases vêm primeiro.

## Fechar o lote

1. `python3 tools/build_data.py` e `python3 tools/test_scripts.py`, tudo passando.
2. **Cópia para o Eduardo revisar**, fora do repositório, em `/mnt/project-files/conteudo/hsk-N-aulas-AA-BB.md`. Ele não lê hanzi com fluência, então toda linha leva o significado em português: as frases úteis (hanzi, pinyin, significado) e cada diálogo com a cena, as falas (hanzi, pinyin, tradução) e as perguntas com a resposta. O modelo é `/mnt/project-files/dialogos/piloto-hsk1.md`.
3. Commit na branch, PR, e uma linha no HANDOFF, na seção do conteúdo, com o nível, as aulas feitas e o que ficou estranho. Com lotes de níveis diferentes ao mesmo tempo, cada um mexe só na linha do seu nível; num conflito, faça rebase e mantenha as duas linhas.
4. No fim, diga ao Eduardo a próxima aula do nível (o `check_level.py` mostra).

## O que o conferidor não faz

Ele não julga se a frase soa natural nem se a cena é do dia a dia: isso fica com quem escreve, com o Eduardo ouvindo e com o nativo. Também não confere a gramática da aula. Quando existir o mapa de gramática (`docs/hsk3-analise.md`, item 4), os diálogos são o lugar natural para mostrar cada ponto.

## Depois do texto

Nada aqui é revisado por nativo ainda: a revisão vem no fim do projeto, antes de gravar. A gravação segue o `MODELO-AULA.md`, seção 3. Falta adaptar o `course.py` e o player para 3 áudios na última parte; isso só importa quando houver gravação.
