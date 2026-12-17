# Molde dos diálogos de áudio

O padrão para escrever os diálogos gravados de todas as aulas, do HSK 1 ao 4. Combinado com o Eduardo em 17/12/2026. Este arquivo trata do **texto**; gravar e montar o MP3 está em `MODELO-AULA.md`, seção 3.

Os diálogos escritos ficam em `dialogues/hsk-N.md`, fora do ZIP da skill. Quem confere é o `python3 tools/check_dialogues.py N`, que roda nos testes. Quando um diálogo é gravado, ele passa para `listening/hsk-N.md` com os tempos de cada fala.

## O que o aluno ganha

Ao fim da aula, o aluno ouve conversas curtas do dia a dia, entre duas pessoas, feitas só com o que ele já estudou. O objetivo é que ele saia com **blocos que dá para repetir na vida real**: 不要，谢谢 (não, obrigado), 你家有几口人？ (quantas pessoas tem na sua família?), 今天不去，明天去 (hoje não vou, vou amanhã).

## As regras

1. **Três áudios por aula.** A aula com poucas palavras pode ter menos (a aula 1 do HSK 1 tem três, bem curtos). O conferidor avisa, mas não trava, quando uma aula de 9 palavras ou mais tem menos de três.
2. **Toda palavra nova da aula aparece em algum áudio.** A meta é cada uma aparecer pelo menos 2 vezes no conjunto. O conferidor trava quando falta palavra e avisa quando uma aparece uma vez só.
3. **Tudo o que se ouve já foi visto até o fim da aula.** Vale o pior caso, o mesmo das âncoras: o aluno que pulou da largada direto para essa aula. Ficam de fora só duas exceções, que o aluno recebe com o significado (na linha escondida do player):
   - **nomes próprios oficiais** da faixa do nível (`syllabus/proper-nouns.csv`: 26 da faixa básica para o HSK 1 a 3, mais 78 da intermediária no HSK 4), como 王老师 (professor Wang), 李阿姨 (tia Li), 老张 (o Zhang), 北京 (Pequim), e nomes em letras, como Ana;
   - **expressões de fala** de `dialogues/extras.md`, como 嗯 (uhum), 哦 (ah, entendi), 好的 (tá bom), 好吧 (tá, então tá), 好啊 (bora!). São bem-vindas: sempre que uma expressão couber, use. Expressão nova entra no arquivo com o significado.
4. **Cena do dia a dia, uma diferente por áudio,** dentro do tema da aula: café, casa de amigo, corredor do trabalho, porta do prédio, mãe insistindo para comer. Nada de cena de livro didático, em que duas pessoas se apresentam sem motivo.
5. **Mandarim solto, não duro.**
   - Resposta curta repetindo o verbo: 喜欢！ (gosto!), 想！ (quero!), 不吃，不吃 (não vou comer, não).
   - Sujeito omitido quando o contexto diz: 不喝茶？喝水吗？ (não quer chá? água?).
   - Repetir para reagir: 没事，没事 (tudo bem, tudo bem).
   - Evitar o estilo 我叫王明。我是中国人。 (eu me chamo Wang Ming. eu sou chinês.).
6. **Uma virada por áudio,** para as perguntas terem o que pegar: alguém muda de ideia, se engana de pessoa, não pôde ir, ou corrige um número. Por exemplo, ele ia visitar a mãe ontem, mas ela tinha ido para Pequim.
7. **Perguntas: a meta é 3 por áudio** (pode ter mais, se couber). Nas primeiras aulas pode ter menos, e o conferidor só avisa. As perguntas pegam a nuance: quando, por quê, quem, quantos, o que mudou. Por exemplo: "Ele foi ontem? Por que não? Quando vai?". Ficam escritas no arquivo em inglês, com a resposta esperada em chinês. O tutor pergunta na língua do aluno, e o aluno responde em chinês.
8. **Tamanho:** a meta é de 20 a 25 segundos por áudio, quando o vocabulário deixa. As primeiras aulas ficam em 10 a 15 segundos. O conferidor estima o tempo (0,28 s por sílaba, 0,6 s entre falas, calculado na gravação de teste).
9. **Duas vozes:** A é a mulher (Yun) e B é o homem ("Yun - Calm Mature Mandarin"). A cena precisa casar com isso (A não pode ser o 高叔叔, tio Gao).
10. **As frases úteis da aula entram como estão, quando couber.** O conferidor conta quantas o aluno ouve inteiras. Isso amarra o que ele viu na tabela ao que ouve.

## O formato

```
## 1-7b | She asks if he went to his mom's yesterday; he couldn't
Q: Did he go to his mom's yesterday? | 没有
Q: Why not? Where is his mom? | 她去北京了
A | [你昨天去你妈妈家了吗]？ | nǐ zuótiān qù nǐ māma jiā le ma
B | [没有]。[我妈妈昨天不在家]。 | méiyǒu / wǒ māma zuótiān bú zài jiā
```

- O id é `nível-aula` mais uma letra (`1-7a`, `1-7b`, `1-7c`), e depois vem a cena, em inglês.
- As linhas `Q:` trazem a pergunta e a resposta esperada.
- Cada fala segue o mesmo formato de `listening/hsk-N.md`: quem fala, o hanzi com os blocos de sentido entre colchetes e a pontuação fora, e o pinyin de cada bloco separado por ` / `, do jeito que se fala (com a mudança de tom de 不 e 一).
- Os blocos são o que o aluno vai repetir. Um bloco é um pedaço que se diz junto e serve em outra situação: [我妈妈昨天不在家] (minha mãe não estava em casa ontem), [今天不去] (hoje não vou).

## Como escrever os áudios de uma aula

1. Liste as palavras novas da aula (no mapa), as frases úteis dela (`chunks/hsk-N.md`) e o que já foi visto antes.
2. Escolha três cenas do dia a dia no tema da aula, cada uma com a sua virada.
3. Distribua as palavras novas entre as cenas, com cada palavra em duas cenas quando der.
4. Escreva as falas: curtas, soltas, com expressões e com as frases úteis onde couberem.
5. Escreva de 3 perguntas para cima por áudio, mirando a virada e os detalhes (hora, dia, número, quem).
6. Rode `python3 tools/check_dialogues.py N` até ficar sem problema, e leia os avisos.
7. Leia em voz alta. Se soa como livro didático, reescreva.
8. Depois vem a revisão de um nativo, e só então a gravação (`MODELO-AULA.md`, seção 3).

## O que o conferidor não faz

Ele não julga se a conversa soa natural, nem se a cena é do dia a dia: isso fica com quem escreve, com o Eduardo ouvindo e com o nativo. Ele também não confere a gramática da aula. Quando existir o mapa de gramática (`docs/hsk3-analise.md`, item 4), os diálogos são o lugar natural para mostrar cada ponto, e o conferidor pode passar a contar quais pontos aparecem.

## Piloto

O HSK 1 tem as aulas 1, 2, 3 e 7 escritas, com 12 diálogos, sem nenhum problema no conferidor e ainda sem revisão de nativo. Elas servem de exemplo de como fica do começo da largada (aula 1, com 9 palavras e áudios de 11 a 14 s) até o fim dela (aula 7, com 3 áudios de 23 a 26 s).
