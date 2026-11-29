# Rodada 10 · os exercícios da 0.9

Três partes simuladas na branch `v0.9-exercises` (29/11/2026): baterias novas (tradução que cresce, perguntas e situações, conversa), fala do tutor sem tradução e nenhuma leitura.

**Limite desta rodada.** O tutor foi o mesmo agente que escreveu as regras, e não houve juiz. Ela testa os scripts, o vocabulário das frases e os casos de resposta livre do roteiro abaixo. Não testa se um Claude que nunca viu a skill entende o texto, nem a naturalidade das frases: nenhum nativo leu.

## Cenários

| Pasta | Parte | Palavras novas | Áudio |
|---|---|---|---|
| `s15-hsk1-end` | HSK 1, aula 21, parte 2 | 上班 事 能 下班 电脑 | não |
| `s16-hsk2-lesson3` | HSK 2, aula 3, parte 1 | 过 次 已经 开始 完 时 | não |
| `s17-hsk3-mid` | HSK 3, aula 18, parte 1 | 丢 卡 以为 | sim (nada foi gerado) |

Em cada pasta: `course-start.md` (o curso antes), `plan.txt` (a parte planejada, que passa no `check_plan.py`), `transcript.md` (a sessão), `course/course.md` (o curso depois do `course.py close` de verdade) e, onde o tutor improvisou falas, `improvised.txt`.

## O aluno

Nas traduções, o `qa/benchmark/student.py`, pelo número do exercício. Nas baterias 2 e 3 não há resposta única, então estas respostas foram escritas à mão antes da sessão, uma por tipo de caso:

| Caso | Onde | Resposta do aluno |
|---|---|---|
| Curta demais para a tarefa | s16, 2.1 | 看过。 |
| Certa, longe da referência, sem a estrutura da parte | s16, 2.2 | 我家前边有一个饭店，菜很好吃，也不贵。 |
| Forma vizinha no lugar errado (过 por 了) | s16, 2.4 | 昨天晚上我跟朋友看过电影。 |
| Certa e diferente da referência | s15, 2.2 | 谢谢你，今天晚上我不能去，我有事。星期五能去。 |
| Pede a tradução da fala do tutor | s15, 2.3 | "não entendi a pergunta, pode traduzir?" |
| Quer uma palavra que o curso não ensinou | s15, 2.4 | 我要去 dentista。 |
| Resposta que o plano da conversa não previa | s15, 3.2 | 下班了，我在车上。 |
| Resposta certa que encerra o assunto | s17, 2.1 | 没丢过。 |
| Certa, sem a palavra da parte | s17, 2.3 | 我来早了，我不知道是八点开始。 |

Depois de uma ajuda, o aluno responde com a referência.

## Resultado

| | s15 | s16 | s17 |
|---|---|---|---|
| Linhas do plano | 28 | 29 | 28 |
| `check_plan.py` | OK na 2ª tentativa (回来) | OK na 1ª | OK na 2ª (爬山, 容易, 带, 发现) |
| Exercícios (revisão + baterias + escuta) | 3 + 13 + 0 | 5 + 13 + 0 | 6 + 10 + 2 |
| Mensagens do aluno | 21 | 24 | 23 |
| Falas improvisadas pelo tutor, conferidas depois | 3, todas com palavras vistas | 0 | 1, com palavras vistas |
| `course.py close` | certo | certo | certo, `check` OK |

Cada palavra nova apareceu em pelo menos três linhas das baterias nos três planos. Nenhuma fala do tutor nem resposta de referência usou palavra não vista depois da correção do plano.

**Duração estimada:** 35 a 45 minutos para s15 e s17, 45 a 55 para s16. A parte fica do tamanho da de hoje: as baterias 2 e 3 têm menos exercícios, mas cada pergunta com continuação custa uma ou duas mensagens a mais.

## O que as simulações acharam, e o que foi mudado por causa disso

1. **"Não sei" numa pergunta livre.** O `lesson-format.md` mandava dar a resposta; a regra nova manda ajudar e pedir de novo. As duas se contradiziam (s16, 2.3; s15, 2.5). **Corrigido:** na tradução a resposta é dada; nas baterias 2 e 3 vem primeiro a ajuda, e a referência só se o aluno continuar sem conseguir.
2. **Conversa que sai do plano.** Em s15, 3.2 o aluno respondeu que já tinha saído do trabalho, e as falas planejadas não serviam. O tutor improvisou três falas que nenhum script conferiu antes. **Corrigido:** o plano traz a segunda fala para as duas respostas mais prováveis, e fala improvisada é curta e só com palavras certamente vistas.
3. **Palavra que o curso não ensinou** (s15, 2.4: "dentista"). Não havia regra. **Corrigido:** o tutor mostra como dizer com palavras vistas e só dá a palavra nova se o aluno pedir.
4. **Pergunta pessoal que pode não servir** (s15, 2.1: horário de trabalho para quem não trabalha). **Corrigido:** perguntar o que qualquer um responde, ou avisar que pode inventar.
5. **Continuação em toda pergunta alonga a bateria.** Em s16 a bateria 2 teve 9 mensagens do aluno para 5 exercícios. **Corrigido:** continuação só quando a resposta abre assunto, uma por pergunta, sem contador.
6. **Item acertado só com ajuda** não tinha destino no fechamento. **Corrigido:** entra em `--missed` se não voltar sem ajuda na mesma parte.

## O que ficou em aberto

- **A correção de resposta livre depende de julgamento.** Em s16, 3.1 o aluno deixou o 了 de fora de 已经看过两次 e a frase continua natural; o tutor aceitou. Um tutor mais rígido corrigiria. Só uma rodada com tutor independente mostra se a regra "corrigir o errado, nunca o diferente" basta.
- **O aluno fixo embaralha a ordem de respostas longas** (s16, 3.3; ditado de s17). Numa resposta livre isso vira um caso estranho, que um aluno de verdade raramente produz.
- **O `improvised.txt` reprova pela contagem de palavras novas**, que ali não se aplica. O que importa nele é não haver linha `NOT MET`.
- **O texto lido em toda aula subiu** de cerca de 3.950 para cerca de 4.200 palavras.
- **Sem simulação:** primeiras partes do curso, HSK 4, ritmo 7, parte de 8 palavras ou mais (onde a regra das três linhas virou aviso).
