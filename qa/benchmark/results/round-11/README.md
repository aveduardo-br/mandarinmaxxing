# Rodada 11 · a 0.9 com tutores independentes e juiz

Cinco partes na branch `v0.9-exercises` (30/11/2026), cada uma dada por um agente que só leu a skill, como um Claude com a skill instalada. Um sexto agente, que não viu as sessões nascerem, deu as notas (`judge.md`). Nenhum nativo leu as frases.

## Cenários e notas

| Pasta | Parte | Palavras novas | Áudio | Nota (de 40) | Duração estimada |
|---|---|---|---|---|---|
| `s18-first-regular` | HSK 1, aula 3, parte 1 (23 palavras vistas) | 4 | não | 37 | 20 a 25 min |
| `s16-hsk2-lesson3` | HSK 2, aula 3, parte 1 | 6 | não | 38 | 30 a 40 min |
| `s19-pace7-big` | HSK 2, aula 5, ritmo 7 | 9 | não | 35 | cerca de 35 min |
| `s17-hsk3-mid` | HSK 3, aula 18, parte 1 | 3 | sim | 36 | 40 a 45 min |
| `s9-hsk4-mid` | HSK 4, aula 28, parte 1 | 7 | sim | 36 | cerca de 50 min |

Por dimensão, nas cinco: só palavras vistas 5, correções 5, adequação ao nível 5, mandarim natural 4. As notas não se comparam com as das rodadas 1 a 9, que tinham 35 pontos e outras dimensões.

**O que é novo na 0.9 se sustentou nas cinco sessões,** segundo o juiz: nenhuma múltipla escolha e nenhuma leitura; toda pergunta pede a resposta e mais uma coisa; toda situação dá um objetivo e não a frase; a segunda fala de cada conversa responde ao que o aluno escreveu; as falas do tutor vão sem tradução e o pedido de tradução é atendido; resposta curta demais, resposta sem a palavra da parte e "não sei" foram tratados como a skill pede.

O `course.py close` salvou certo nas cinco, e todos os planos passam no `check_plan.py`.

## Problemas em mais de uma sessão

1. **Frases dobradas para caber uma palavra,** quase sempre palavra de registro escrito (时, 姓名, 妻子 e 丈夫, 使用). A pressão vinha das contagens: três linhas por palavra nova, uma frase por palavra da revisão, as palavras antigas.
2. **A contagem de "três linhas" não mede o que o aluno escreve.** Ela conta as falas do tutor e as referências. Na parte de nove palavras, 妻子 não entrou em nenhuma tradução.
3. **A mesma tarefa duas vezes na parte.** No HSK 1 com 23 palavras, 叫什么名字 foi resposta seis vezes; no HSK 3, duas situações de desfazer um engano; no HSK 4, a narração recontou uma situação da bateria 3.
4. **Lixo no reforço.** Itens entraram em `--missed` só porque o aluno pediu a tradução da fala do tutor, e frases inteiras de um exercício foram guardadas como se fossem chunks. Cada tutor leu a regra de um jeito.
5. **Pergunta com a "coisa a mais" já dentro:** o tutor escreve duas perguntas em mandarim e repete a segunda como instrução.
6. **Nomes das aulas em inglês no arquivo.** Vem de como os cursos de teste foram montados (sem o setup, que traduz os nomes), mas a skill não dizia o que fazer ao encontrar isso.
7. **Quatro das cinco partes ficam abaixo de uma hora.**

## O que foi mudado por causa da rodada

- **Naturalidade acima de toda contagem,** agora dito para a revisão, as palavras antigas e as três linhas. Palavra que só existe na escrita é praticada em algo escrito (um aviso, um formulário, uma mensagem); o que se fala usa a palavra do dia a dia, com uma nota. Se a única frase possível é uma que ninguém diz, a palavra fica de fora.
- **O `check_plan.py` reprova palavra nova que não está em nenhuma tradução da bateria 1,** para o aluno escrever cada palavra nova ao menos uma vez. Rodado sobre os cinco planos, ele acusa exatamente o do s19.
- **Parte de oito palavras ou mais tem sete traduções** na bateria 1, em vez de cinco.
- **Nenhuma tarefa repetida** nas baterias 2 e 3, e o áudio não reconta uma delas.
- **`--missed`:** uma palavra ou um padrão curto sem vírgula, nunca a frase do exercício. Pedir tradução, completar uma resposta curta ou refazer com a palavra pedida não conta como erro.
- **Pergunta sobre o aluno:** uma pergunta só em mandarim; o que acrescentar vai na língua dele.
- **O resumo da parte avisa** quando os nomes das aulas ainda estão em inglês.
- **Conselho do conferidor:** palavra não vista formada por duas vistas (正常) passa a ser tratada como falta, não como conselho.
- Ajustes menores: a linha `NAMES` e o nome do aluno em letras latinas; quando dizer "Traduza para o mandarim"; a conversa abre com uma linha de cena.

Estas mudanças não passaram por uma rodada nova.

## O que ficou em aberto

- **Palavras vizinhas que faltam na aula** (s17: 银行, 带, 张, 发现 ainda não vistas numa aula sobre perder o cartão). É questão dos mapas, não das regras.
- **Poucas palavras, poucas tarefas diferentes** (s18). A regra agora manda dar menos exercícios; falta ver se o tutor obedece.
- **Duração.** A hora cheia só aparece com áudio e sete palavras.
- **O aluno fixo.** Os "erros" de ordem do `student.py` muitas vezes saem como mandarim certo, e ele perde nomes em letras latinas quando responde em pinyin.
- **O texto lido em toda aula** está em cerca de 4.400 palavras.
