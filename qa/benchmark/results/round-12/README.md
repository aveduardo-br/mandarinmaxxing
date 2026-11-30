# Rodada 12 · a parte mais longa

Duas partes na branch `v0.9-exercises` (30/11/2026), depois da mudança que mira cerca de uma hora: bateria 1 com até sete traduções, bateria 3 com até cinco exercícios e duas conversas, e a última conversa fechando a parte sem áudio. Tutores independentes e um juiz (`judge.md`), como na rodada 11. Nenhum nativo leu as frases.

## Resultado

| Pasta | Exercícios | Minutos (tutor) | Minutos (juiz) | Nota (de 40) | Na rodada 11 |
|---|---|---|---|---|---|
| `s16-hsk2-lesson3` (6 palavras, sem áudio) | 22 | 50 a 55 | cerca de 40 | 34 | 38, 30 a 40 min |
| `s9-hsk4-mid` (7 palavras, com áudio) | 25 | cerca de 56 | cerca de 52 | 34 | 36, cerca de 50 min |

O `course.py close` salvou certo nas duas e os planos passam no `check_plan.py`.

**A parte ficou mais longa e pior.** As notas caíram nas duas, em mandarim natural (s16) e em progressão das baterias (s9). O juiz resume: seis ou sete palavras não alimentam de 17 a 22 exercícios, então as partes reciclam três ou quatro jogadas. Ele lista seis pares de tarefa repetida no s16 e oito no s9 ("sem força" escrito quatro vezes; "já fui à China" quatro vezes; a narração recontando exercícios). Os dois tutores viram a repetição, anotaram e deram os exercícios mesmo assim: os números do resumo da parte venceram a regra de dar menos.

**As conversas:** a primeira de cada sessão foi uma troca de verdade, com o tutor respondendo ao que o aluno escreveu. A segunda não foi testada de fato, porque o aluno fixo responde com a referência.

**Palavra de escrita (时):** o aviso de trânsito ficou bom; a pergunta de formulário e o bilhete para quem cuida do cachorro ficaram forçados. A causa foi a contagem de três linhas por palavra nova.

## O que foi mudado por causa da rodada

- **Os números do resumo da parte são um teto.** O resumo agora diz "no máximo, e menos quando os exercícios repetiriam uma jogada". Exercício que repetiria é cortado, não reescrito, e o aluno escreve a mesma forma de uma palavra nova no máximo duas vezes.
- **Uma ou duas conversas,** em vez de duas sempre. Elas são planejadas pelo lado do aluno: em duas falas a resposta natural precisa de uma palavra nova que a fala do tutor não trouxe, e em uma o aluno tem que perguntar algo.
- **Palavra de escrita:** um exercício só, na bateria 1, como texto para desconhecidos (placa, formulário, etiqueta), fora das contagens. Bilhete ou mensagem para conhecido usa a palavra do dia a dia.
- **Reforço:** deslize isolado de ordem ou partícula esquecida não entra.
- **Revisão:** duas palavras que nenhuma frase distingue (但 e 但是) dividem uma frase.

Estas mudanças não passaram por uma rodada nova. Com elas, a parte de seis ou sete palavras deve voltar a ficar mais perto de 40 a 50 minutos do que de uma hora.

## O que a rodada ensina

- **Com as mesmas palavras, mais exercícios viram repetição.** Para a parte durar uma hora sem repetir, o caminho é ter mais palavras por parte (ritmo 7) ou o áudio, não mais exercícios.
- **Regras demais.** O texto lido em toda aula está em cerca de 4.600 palavras, contra 3.950 na 0.8.1. As rodadas 11 e 12 acrescentaram regra a cada achado, que é o ciclo que o HANDOFF manda evitar. O próximo passo de texto é enxugar, não acrescentar.
- **Em aberto:** o `course.py part` reescreve o cabeçalho do `plan.txt` se for rodado de novo; o resumo da parte não dá o sentido da palavra nova (身, 流, e qual 过); frases com classificador que o aluno não viu (这个电影 por 这部电影).
