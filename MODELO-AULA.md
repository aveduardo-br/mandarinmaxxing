# Modelo da aula

O padrão para refazer as aulas quando o conteúdo do HSK 3.0 estiver fechado. Vale para toda aula, do HSK 1 ao 4. Aprovado pelo Eduardo entre 13 e 15/12/2026: a tabela e as frases em 14/12 (release 0.10.0) e o player de áudio em 15/12, testado dentro do chat do Claude.

Uma aula tem três peças, nesta ordem: **a tabela**, **as frases úteis** e **o áudio**. As três são desenhadas pelo mesmo script (`skills/mandarinmaxxing/web/mmx.js`), carregado pelo jsDelivr. O tutor escreve só um HTML mínimo com o texto na língua do aluno; o hanzi, o pinyin, a divisão em blocos e em palavras e o tempo de cada fala vêm prontos do repositório (`web/data/hsk-N.js`, gerado pelo `tools/build_data.py`). Sem o script, o aluno ainda lê o texto.

As cores saem da cor do texto do chat, então o tema claro e o escuro funcionam. O chat põe o próprio estilo em todo botão e ícone, então as regras do script que precisam valer vão com `!important`.

## 1. A tabela

![Tabela e frases úteis](docs/modelo-aula/1-tabela-frases.png)

- Um card com o título da parte e uma linha por palavra nova: hanzi (36 px; 28 px no celular), pinyin oficial e significado.
- Passar o mouse num hanzi anima os traços; clicar toca a gravação da palavra (repositório `mandarinmaxxing-audio`).
- O tutor escreve a linha `TABLE` que o `course.py part` dá, com os nomes das colunas traduzidos:

```html
<div data-mmx="vocab" data-blocks="1-7.1" data-cols="Hanzi|Pinyin|Significado">
<h2>HSK 1 · Aula 7 · Falar da família · parte 1 de 3</h2>
<p>爸爸 = pai</p>
…
```

- O id do bloco é `nível-aula.bloco`, contado a partir de 1 na ordem do mapa.

## 2. As frases úteis

![Hover no bloco](docs/modelo-aula/2-frases-hover-bloco.png)
![Hover no hanzi](docs/modelo-aula/3-frases-hover-palavra.png)

- Um segundo card, dentro do mesmo bloco da tabela. Cada frase é dividida em **blocos de sentido**, com o pinyin centralizado embaixo de cada bloco.
- O bloco que tem uma palavra da aula fica aceso; os outros, a 50%.
- **Hover no bloco:** acende só ele e mostra a tradução do bloco.
- **Hover no hanzi:** vale para a **palavra inteira** (爸爸 pai, não só 爸): a palavra e as sílabas dela ficam em laranja, e o balão mostra o significado em cima e, menores, a palavra e o pinyin. No celular, o toque faz o papel do hover.
- **Sem número fixo de frases por bloco:** só as que as palavras formam com naturalidade; um bloco pode ficar sem nenhuma.
- **Só palavras já vistas**, também nos blocos apagados.
- Os dados ficam em `skills/mandarinmaxxing/chunks/hsk-N.md`, uma frase por linha: `1-7.1 | [这是][我爸爸]。 | zhè shì / wǒ bàba | this is / my dad`. O pinyin é como se fala (com a mudança de tom de 不 e 一).
- **Ouvir a frase (18/12/2026):** um alto-falante pequeno à esquerda de cada frase pronta toca a gravação dela (voz do Evan Zhao), do repositório `mandarinmaxxing-audio` (`frases/<bloco>-<k>.mp3`, k contado de 1 na ordem do `chunks/hsk-N.md`; os commits de cada nível ficam em `PHRASES`, no `mmx.js`). O segundo clique para; tocar uma frase pausa o diálogo que estiver tocando, e o contrário também. Frase que não é das prontas fica sem alto-falante.
- O tutor escreve, depois das palavras da tabela:

```html
<h3>Frases úteis</h3>
<p>这是 | 我爸爸 = este é | meu pai</p>
<p hidden>这 = este · 是 = ser · 我 = eu</p>
</div>
<script src="https://cdn.jsdelivr.net/gh/aveduardo-br/mandarinmaxxing@vX.Y.Z/skills/mandarinmaxxing/web/mmx.js"></script>
```

A linha escondida traz o significado das palavras das frases que não estão na tabela; o `course.py` lista quais são.

## 3. O áudio

![Player parado](docs/modelo-aula/4-audio-parado.png)
![Transcrição aberta, tocando](docs/modelo-aula/5-audio-transcricao.png)
![Hover numa palavra da transcrição](docs/modelo-aula/6-audio-hover-palavra.png)

- **Três diálogos gravados** (18/12/2026; ids `nível-aula` + letra, como 1-7a, 1-7b, 1-7c), no fim da **última parte da aula**, depois da última bateria, cada um no seu card ("Áudio 1 de 3"), com as perguntas dele embaixo. Substituem o ditado e a narração: nessa parte o tutor não gera áudio.
- O player: play, a barra dividida em um traço por fala, o tempo ("/ 0:07" some no celular) e "Transcrição", com a seta, que abre e fecha.
- **Player limpo:** sem botão de velocidade. Um player pausa os outros da página. MP3 que não carrega deixa o play apagado e o tempo em "-:--".
- **A transcrição mostra 3 falas** (a anterior, a que toca e a próxima), com quem fala (A ou B), e a janela anda junto com o áudio. A fala que toca fica acesa. Clicar na barra pula para o ponto; clicar numa fala volta ao começo dela.

![Transcrição com 9 falas](docs/modelo-aula/7-audio-9-falas.png)

- Os blocos e o hover da transcrição são os mesmos das frases úteis.
- Embaixo, as perguntas sobre o que foi dito (escritas com o diálogo, em inglês, com a resposta esperada; o tutor traduz), que o aluno responde em chinês no chat.
- Os dados ficam em `skills/mandarinmaxxing/listening/hsk-N.md`:

```
## 1-7 | hsk-1/1-7.mp3 | 0.0 2.58 5.48 | 7.16
A | [对不起]，[我来晚了]！ | duìbuqǐ / wǒ lái wǎn le
B | [没关系]，[下次早点来]。 | méi guānxi / xià cì zǎo diǎn lái
```

O id é `nível-aula` ou `nível-aula` + letra; o arquivo é um caminho em `listening/` ou uma URL completa (os diálogos do curso estão no jsDelivr, repositório `mandarinmaxxing-audio`, uma branch por nível); os números são o início de cada fala e a duração, em segundos; linhas `Q: pergunta | resposta` logo depois do título são as perguntas. Um id que não é `nível-aula` (como `1-example`, o diálogo de teste do Pa2) não aparece em aula nenhuma: serve para testar o player.
- O MP3 fica em `skills/mandarinmaxxing/listening/hsk-N/` e é servido pelo jsDelivr; o ZIP da skill não leva os MP3.
- Na última parte, o `course.py part` imprime a linha `AUDIO` com até 3 gravações, cada uma com as falas, as palavras e as perguntas. O tutor escreve, para cada uma:

```html
<div data-mmx="audio" data-id="1-7" data-head="Áudio|Ouça e responda em chinês|Transcrição">
<p hidden>对不起 | 我来晚了 = desculpa | cheguei atrasado</p>
<p hidden>对不起 = desculpa · 我 = eu · 来 = vir</p>
<ol><li>Por que a pessoa A pediu desculpa?</li></ol>
</div>
<script src="…/mmx.js"></script>
```

## Como fazer o áudio de uma aula

O curso inteiro foi gravado em 18/12/2026 com as vozes A Yating Lin e B Evan Zhao; o caminho usado está em `tools/audio/README.md`. Os passos abaixo são o jeito antigo, fala por fala, que ainda serve para uma gravação avulsa.

1. Escrever os diálogos seguindo o **guia** (`docs/guia-conteudo.md`): três por aula, cenas do dia a dia, só palavras já vistas (mais nomes próprios oficiais e expressões de fala), perguntas sobre os detalhes. Eles ficam em `dialogues/hsk-N.md` e passam pelo `python3 tools/check_dialogues.py N`.
2. Gravar **fala por fala** no ElevenLabs, modelo `eleven_v4`: A com a Yun (`4AfodMgwXps9oZFhHzoj`, mulher) e B com a "Yun - Calm Mature Mandarin" (`t0rw9qQF814RSPRK0vm2`, homem).
3. Juntar as falas com 0,6 s de pausa num MP3 só, em `listening/hsk-N/N-aula.mp3`.
4. Escrever o diálogo em `listening/hsk-N.md`, com os blocos entre colchetes e o pinyin de cada bloco.
5. `python3 tools/listening.py N N-aula` acha o início de cada fala pelas pausas (macOS, Python até 3.12).
6. `python3 tools/build_data.py` e `python3 tools/test_scripts.py`.
7. Ouvir e conferir num ZIP de teste (`sh tools/build.sh test`), dentro do chat do Claude.

## Checklist para refazer uma aula

- [ ] Mapa (`maps/hsk-N.md`): blocos de 2 a 4 palavras que formam frases juntas; `check_map.py` sem aviso.
- [ ] Frases úteis (`chunks/hsk-N.md`): só palavras vistas, nenhuma frase que é só uma palavra da tabela; `check_anchors.py N` sem aviso.
- [ ] Diálogo e MP3 (`listening/`), seguindo os passos acima.
- [ ] `build_data.py` e `test_scripts.py`.
- [ ] Revisão por nativo das frases e do diálogo.
- [ ] ZIP de teste e uma parte feita no chat.

## Em aberto

- Um áudio por aula (hoje) ou um por parte.
- Tirar da skill o ditado e a narração pelo conector do ElevenLabs (`audio.md`) quando todas as aulas tiverem gravação.
- Da aula 8 em diante: frases prontas no repositório (como da 1 à 7) ou escritas pelo tutor.
