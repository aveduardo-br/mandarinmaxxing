# Handoff: skill mandarinmaxxing

Estado em 18/12/2026. Este arquivo diz só o que vale hoje. Como cada coisa chegou aqui (rodadas de revisão, versões antigas, decisões já superadas) está em `HANDOFF-history.md`, que ninguém precisa ler para continuar.

## Onde está cada coisa

- **Foco agora (18/12/2026, decisão do Eduardo): a estrutura das aulas.** "Progresso primeiro, depois a gente verifica tudo." Ficam para depois: estudar o conteúdo do HSK 3.0, a revisão por nativo (só quando o projeto estiver pronto), as aulas piloto e a instalação.

- **Na `main` desde 18/12/2026 (PR 8), sem versão nova (segue 0.10.0):** tudo o que estava na branch de teste `claude/project-thread-b5la4l` (setup Pa4 com ritmo de 1 a 10, hanzi em peso normal, contador em código inline, abrir e fechar deslizando, índice com a aula aberta em peso regular), menos o commit que ligava a gravação de teste à aula 1 (`d2757a1`, revertido: a gravação volta a ser `1-example`, fora de qualquer aula). 123 de 123 testes. O setup Pa4 e a animação foram testados no chat do Claude só pelo ZIP de teste `28c8d3d`, que é o mesmo código com a gravação na aula 1.

- **Ajustes do teste do ZIP `b02e2ac` (16/12/2026), na `main` (PR 8).** Pedidos do Eduardo:
  - No índice, a aula aberta não fica mais em negrito (título e número em peso regular); a cor e a setinha marcam a aula aberta.
  - Abrir e fechar agora desliza (200 ms) em vez de pular: as perguntas do setup e as aulas do índice. É o `slide()` do `mmx.js`, que anima a altura da `<details>`; no índice, a aula que fecha quando outra abre também desliza (o script tira o `name` para o navegador não fechar as outras de uma vez). Com "reduzir movimento" ligado, ou sem o script, abre direto como antes. Um timer garante o fim da animação num quadro escondido. Conferido no navegador: abrir, trocar de aula, fechar, clique duplo, e o conteúdo de baixo não pula.
  - **Para decidir depois:** no ritmo 7 a aula 1 do HSK 1 veio com 9 palavras numa parte só. Não é bug: o ritmo é a média por parte, e uma parte vai até cerca de 1,45 vez o ritmo (no 7, até 10). A alternativa é o número virar teto ("até 7 palavras"): simulado, o HSK 1 no ritmo 7 iria de 41 para 58 partes (o mesmo que o ritmo 5 dá hoje); com teto, os totais nos ritmos 1 a 10 seriam HSK 1 97 / 97 / 97 / 97 / 88 / 67 / 58 / 50 / 43 / 42.

- **Conteúdo das aulas: frases úteis e diálogos (18/12/2026), guia em `docs/guia-conteudo.md`. Só texto: nada gravado.** Pedido do Eduardo: primeiro o texto de todas as aulas do HSK 1 ao 4 (frases úteis de cada bloco e os scripts dos 3 diálogos do fim da aula), depois os áudios.
  - O guia junta o antigo `docs/molde-dialogos.md` (que saiu) com as regras das frases úteis, a ordem dentro de uma aula (frases primeiro, diálogos depois), o formato de saída (`skills/mandarinmaxxing/chunks/hsk-N.md` e `dialogues/hsk-N.md`) e como fechar um lote (cópia em português para o Eduardo revisar em `/mnt/project-files/conteudo/`).
  - **Lotes** (decisão do Eduardo, 18/12): cada conversa escreve umas 12 aulas seguidas e para; a seguinte continua de onde parou. HSK 1 em 1 lote, HSK 2 em 2, HSK 3 em 3, HSK 4 em 5. O HSK 1 vai primeiro como piloto; aprovado, os HSK 2 a 4 rodam em paralelo.
  - **Decisões do Eduardo sobre o guia (18/12):**
    - **Elenco:** duas vozes fixas do HSK 1 ao 4 (A feminina, B masculina, escolhidas depois no ElevenLabs), papéis livres a cada cena (amigos na maioria, mas também professor, pais, profissões); sem personagens fixos. O piloto fica como está.
    - **Frases úteis:** o máximo das naturais ("não quero perder se for útil"), até 4 por bloco do mapa, a mais útil primeiro; o aluno vê até 4 por parte. O `course.py part` agora escolhe: a primeira de cada bloco, depois a segunda, mostradas na ordem do mapa (antes mostrava todas as dos blocos da parte; no ritmo 7, a aula 1 do HSK 1 perde 对不起！— 没事 desculpa / tudo bem). É o mesmo "dois a quatro" que o `SKILL.md` já pede quando não há frase pronta.
    - **Expressões de fala entram nas frases úteis** (nomes próprios não). A lista saiu de `dialogues/extras.md` para `skills/mandarinmaxxing/chunks/expressions.md`, com o significado e quando se diz; o `course.py` lê a lista para o hover mostrar a expressão inteira (好的 tá bom, não 好 + 的), e o `check_anchors.py` aceita as expressões nos chunks.
    - **Diálogos:** o objetivo vem antes das regras: interessantes, com o máximo de expressões e frases comuns; os números (3 diálogos, 3 perguntas, 20 a 25 s) são referência.
  - `tools/check_level.py N` roda o `check_anchors.py` e o `check_dialogues.py` do nível e mostra o placar por aula (blocos com frase, diálogos, perguntas, segundos) e a próxima aula a escrever; trava se uma aula tiver diálogo antes das frases. `tools/check_level.py N AA` mostra o que a aula pede: blocos com ids, palavras com pinyin, o que o aluno já viu (pior caso) e os nomes e expressões permitidos. Está nos testes. Corrigido junto: o `check_dialogues.py` lia a linha de formato da lista de expressões como uma expressão.
  - Os diálogos escritos ficam em `dialogues/hsk-N.md` (fora do ZIP). `syllabus/proper-nouns.csv` tem os 231 nomes próprios oficiais, por faixa (básica no HSK 1 a 3, mais a intermediária no HSK 4); os diálogos aceitam nomes e expressões; as frases úteis, só as expressões.
  - **Placar em 18/12:** HSK 1 com as 22 aulas escritas (frases úteis e 66 diálogos), conferidor sem problema. HSK 2 a 4 sem nada. Próximo: HSK 2, 3 e 4, em lotes de umas 12 aulas, podendo rodar em paralelo.
  - **Lote HSK 1, aulas 4 a 22 (18/12, branch `claude/project-thread-eodbl6`):** frases das aulas 8 a 22 (e uma a mais na 4), diálogos das aulas 4 a 6 e 8 a 22 (3 por aula), expressões novas 哈哈 (rs), 哇 (uau) e 哎呀 (ai, não!). Cópias de revisão em `/mnt/project-files/conteudo/hsk-1-aulas-04-12.md` (aprovada pelo Eduardo: "tá perfeito") e `hsk-1-aulas-13-22.md`. Decisão do Eduardo na revisão: **a forma falada sempre**, a escrita (日 nas datas, 元, números em documento) só como adendo; está no guia. O que ficou estranho: as aulas de situação só podem usar a largada e a própria aula, então várias cenas saíram mais simples (sem 知道 saber na 20, sem 下雪 nevar na 18, sem 时候 quando fora da 11); 这个歌 (essa música) no lugar de 这首歌, porque 首 não é do HSK 1; 玩 sem 儿 numa frase, porque o conferidor não aceita o 儿 solto. Consertado no `tools/chunks.py`: ü com tom (女 nǚ), 儿 como sílaba (儿子, 女儿), apóstrofo no pinyin (nǚ'ér) e sílabas em -nr (一点儿, 有点儿). O teste de "aula sem frases prontas" passou a usar o HSK 2, porque o HSK 1 agora cobre todas.
  - **HSK 3 escrito inteiro (18/12, branch `claude/project-thread-2t8wp0`):** as 37 aulas, com frases úteis em todos os blocos e 111 diálogos (3 por aula, média de uns 24 s); conferidor sem problema, 134 de 134 testes. Cópias de revisão com o português ao lado de todo hanzi em `/mnt/project-files/conteudo/hsk-3-aulas-01-12.md`, `-13-24.md` e `-25-37.md`, cada uma com as dúvidas do lote no topo. Atenção para quem escreve: o resumo do `check_level.py 3 NN` mostra o pinyin do nível mais baixo para palavras repetidas; a leitura do HSK 3 é 只 zhǐ (só, aula 01; a primeira versão ensinou o classificador zhī e foi corrigida), 得 děi (03) e dé (35), 长 zhǎng (06), 地 dì (16), 站 zhàn (21), 还 huán (31), 会 reunião (33). Armadilhas do conferidor: caracteres soltos de palavras ainda não vistas (红, 杯, 久, 别的, 客气, 话 em 讲话, 试, 方便, 着急), verbo separado (照个相) e aspas ou reticências dentro dos colchetes. **Revisão independente (18/12):** corrigidos só erros claros: 或/或者 em pergunta de alternativa (vira 还是; 或 só em afirmação), 件 para saia (条), 觉得 no lugar de 以为 (3-33b reescrita), 看来 sem sujeito (3-1c) e o gloss "you're welcome" de 欢迎. Segunda rodada, com as questões de gosto deixadas a nosso critério pelo Eduardo: a forma falada onde o vocabulário deixa (你是哪儿人 no lugar de 你来自哪个城市, 路上不安全, 中国茶), palavra escrita da aula mantida uma vez com adendo na cópia de revisão (感到, 怎样, 选择, 有关, 地点, 喜爱, 来自, 直到, 室, 中, 班级, 会议, 根据), e o pintor do 3-36c pinta cachorros (havia gato demais). Relatório (registro escrito de 来自, 感到, 根据, 有关, 怎样, 选择, 喜爱; frases pouco naturais) em `/mnt/project-files/revisao/hsk-3.md`.
  - **HSK 2 inteiro, aulas 1 a 19 (18/12, branch `claude/project-thread-e44bpu`, dois lotes numa conversa):** 244 frases úteis (todos os 71 blocos com frase) e 57 diálogos (3 por aula, 3 a 5 perguntas, 17 a 26 s), conferidor sem problema; nenhuma expressão nova. Cópias de revisão em `/mnt/project-files/conteudo/hsk-2-aulas-01-12.md` e `hsk-2-aulas-13-19.md`; a segunda termina com as escolhas para o Eduardo revisar. O que ficou estranho: sem 杯 nem 张 (não são do HSK 1 e 2), então nada de 一杯咖啡 ou 两张床; 别的 (outro) evitado, porque o hover mostraria 别 como "não faça"; 回来, 出去, 进来 e 路上 só nas próprias aulas; 李 sozinho não é nome da lista, então a aula 5 usa 陈; 喂 escrito wéi. Aviso do conferidor que ficou: várias palavras ouvidas uma vez só (sobretudo na aula 15). O teste de "aula sem frases prontas" passou a usar a aula 56 do HSK 4.
  - **Revisão de fora do HSK 2 (18/12, no PR 11):** leitura com olhar de nativo. Corrigidos: 奶茶 é chá com leite, não bubble tea (2-7.4, 2-7a); 这个题我错了 virou 这个题我做错了 e 第三个题 virou 第三题 (2-15.3, 2-15b); o médico respondia 不要 (não quero) a "preciso tomar remédio?", agora 不吃药 (用 ainda não foi visto, então nada de 不用) (2-18b); 你为什么来 virou 你怎么来了 (2-14c); na 2-4a ela dizia que estava comendo e que todos o esperavam com a comida esfriando, agora está cozinhando. O Eduardo deixou as questões de gosto a nosso critério (critério único para os 4 níveis: variar cenas repetidas, fala no lugar da escrita quando o vocabulário deixa, trocar o antiquado ou traduzido, manter o que o vocabulário não deixa melhorar). Aplicado: 哪里哪里 virou 没有没有 (que nada); 2-4b, 2-9c, 2-11a, 2-12c e 2-16b ganharam viradas novas (eram repetidas); 吃饭 (fazer refeição) no cinema virou 吃东西 (comer algo), com 时 mantido e um adendo de que é mais escrito; 请打开门 virou 你能帮我打开门吗; 你去过外国吗 virou 你有外国朋友吗; 这位是我妻子 virou 这是我妻子; ordem de 经常 na 2-17a; três perguntas óbvias trocadas. Ficaram como estão, porque o vocabulário não deixa: 你爷爷多大了 (sem 年纪), 我帮你 na natação (教 é da aula 15), 因为…所以 na 2-1c (são as palavras da aula) e 教汉语 na 2-15a. Relatório em `/mnt/project-files/revisao/hsk-2.md`.
  - Falta, para quando houver gravação: o `course.py` e o player tocarem 3 áudios na última parte.
  - **Revisão de fora do HSK 1 (18/12, branch `claude/project-thread-gnuc1m`, PR sem merge):** um revisor que não escreveu o texto leu as 22 aulas (frases úteis e 66 diálogos) com olhar de nativo. Corrigido só o que era erro claro: passado sem 了 na 1-4c (virou "ele está em Xangai desde ontem"), 你几岁 (quantos aninhos, para criança) dito a uma adulta na 1-6a (agora 你多大了) e passado para o menino de 14 anos na 1-6c, resposta errada na 1-6c (四十八, não 四十), cena trocada na 1-8a (é ele quem liga), 很晚了 na 1-11a, duas falas seguidas da mesma voz na 1-14b, 我回来 dito por quem está fora de casa na 1-16c (agora 我回家), resposta da 1-19a, contradição na 1-20b (o irmão já está na faculdade e "gosta do ensino médio"), espaço depois do travessão em duas frases e o significado de 中学生 (ensino fundamental II ou médio). Depois, o Eduardo deixou as questões de gosto a critério da revisão, com um critério único para os 4 níveis (foco na conversa casual): cenas e fechos repetidos são reescritos; forma escrita na fala vira forma falada quando o vocabulário visto deixa, e a palavra da aula que precisa aparecer fica com adendo; frase que soa traduzida vira a natural; o que o vocabulário não deixa melhorar fica. Aplicado no HSK 1: cenas novas na 1-4c (ele diz que fala chinês e só sabe 你好 e 谢谢) e na 1-15a (encontro no café, ela atrás dele), no lugar de mais duas procuras pelo 王老师; fechos novos na 1-5a, 1-10b, 1-10c (eram 我请你喝茶) e 1-21b, 1-21c (eram a mãe ou a comida); 星期天 na fala da 1-10c (星期日 fica uma vez, com adendo); lógica da 1-8b (o celular dele sumiu) e da 1-7c (五个人); frases 你今天很早啊, 这个太少了, 我想要一些新衣服, 我没有一千块, 两点睡的, 你病了吗. Ficaram, por falta de vocabulário: 我也看病 (sem 来), 下班了，我们去喝茶, 你爸爸开车去 (sem 接), 我的电话 (sem 号码), 喂 com o pinyin do dicionário (ao telefone se diz wéi: nota para a gravação). As cópias em `/mnt/project-files/conteudo/hsk-1-aulas-*.md` e `dialogos/piloto-hsk1.md` foram atualizadas, com as mudanças marcadas *revisado*.

- **Análise do HSK 3.0 contra o método (16 e 17/12/2026), em `docs/hsk3-analise.md`. Só análise: nenhum arquivo da skill mudou.**
  - O vocabulário da skill já é o do HSK 3.0: `syllabus/hsk-1..6.csv` bate palavra por palavra e pinyin por pinyin com o programa oficial de 2025 (dados em github.com/ofou/hsk), e os mapas do HSK 1 ao 4 cobrem tudo. Nenhuma aula precisa ser refeita por vocabulário, então o áudio pode começar pelo HSK 1.
  - O que o programa tem e a skill não usa: gramática por nível (70 / 78 / 96 / 95 pontos do HSK 1 ao 4) e uma lista de 231 nomes próprios fora das 11.000 palavras.
  - Decisões do Eduardo: **3 áudios por aula, os três no fim da aula** (última parte, depois da última bateria); **nomes próprios oficiais nas aulas com uma nota** (fora da tabela, na linha de significados); **moldes** (a mesma estrutura com peças trocadas, até virar automático) sem passo novo nem rótulo, usados em 2 ou 3 exercícios seguidos quando os dados da parte têm um, e de volta na revisão. Ele avalia os moldes no teste.
  - Próximo passo da lista: mapa de gramática e moldes do HSK 1, nomes próprios em `syllabus/`, frases úteis das aulas 8 a 22 do HSK 1, depois os 66 áudios do HSK 1.

- **Setup novo e ritmo de 1 a 10 (15/12/2026), na `main` (PR 8), sem versão nova.** A página Pa4 do Paper ("Xenodochial dragon"). Decisões do Eduardo no mesmo dia: o ritmo é livre de 1 a 10 (antes só 3, 5 e 7), o áudio sai totalmente do setup, e o /setup usa o mesmo card.
  - **Ritmo.** A linha `Split` de cada aula, nos mapas, agora tem 10 divisões (ritmos 1 a 10). As de 3, 5 e 7 são as de antes, sem mudança, então os cursos em andamento não mudam. As outras saíram do `split_map.py` (mesma regra, com o máximo de palavras por parte em `max(4, ritmo × 1,45)`), que agora guarda as divisões já escritas à mão. Um bloco nunca se divide, então os ritmos 1 e 2 dão as mesmas partes do 3 (o Eduardo aceitou que o card mostre isso). Três divisões foram acertadas à mão para nenhum ritmo maior ter mais partes que um menor: HSK 1 aula 01 (abre com dois blocos, como antes, até o ritmo 6) e HSK 3 aula 01 (2-3 do ritmo 7 em diante). Totais nos ritmos 1 a 10: HSK 1, 96 / 96 / 96 / 87 / 58 / 50 / 41 / 37 / 36 / 33; HSK 2, 66 / 66 / 66 / 56 / 38 / 34 / 29 / 27 / 23 / 22; HSK 3, 168 / 168 / 168 / 151 / 94 / 85 / 68 / 64 / 56 / 52; HSK 4, 319 / 319 / 319 / 312 / 173 / 168 / 130 / 129 / 105 / 99.
  - O `course.py` aceita qualquer ritmo de 1 a 10 (acima de 10 vira 10). Corrigido junto: trocar o ritmo antes de começar a aula da vez agora divide essa aula no ritmo novo (antes ficava com o "de N" do ritmo antigo). O `check_themes.py` roda nos 10 ritmos: 把 e 被, e 只要 e 只有, ficam em partes diferentes em todos. Testes novos: os 40 totais (4 níveis × 10 ritmos) batem com o cabeçalho dos mapas, ritmo 4 e 12, troca para 9 e 11, aula começada no ritmo 4 e continuada no 9.
  - **O card.** O `mmx.js` desenha o Pa4: o nome em letras de pixel (desenhadas no próprio script, sem fonte nova), o texto de abertura, o card "Antes de começar" (duas perguntas: a do áudio saiu) e o card "Seu curso", com as abas de nível (HSK 5 e 6 apagados; o clique mostra uma nota), a régua de 1 a 10 (o escolhido aceso, os vizinhos em laranja fraco), os totais e a data de término, que mudam na hora, e o botão "Ver minhas aulas →". O botão envia "Nível: HSK 1. Ritmo: 5 palavras novas por parte." Os totais vêm de uma linha `TOTALS` no `mmx.js`, escrita pelo `build_data.py`; o teste falha se ela não bater com os mapas.
  - O /setup tem o mesmo visual: um card com o progresso, a próxima aula e os botões Continuar, Revisar e Pular, e um card "Ajustes" com as abas e a régua; "Salvar mudanças" só aparece quando algo muda.
  - A largura estreita (celular ou coluna de chat estreita) põe o rótulo em cima das opções, por container query. As cores saem da cor do texto do chat, e os laranjas mudam no tema claro.
  - Conferido num Chrome sem tela (prints em `setup-pa4-prints/` no Desktop do Mac do Eduardo): tema escuro e claro, 760 e 360 px, sem script, o estilo do chat simulado, cliques (ritmo, nível, HSK 5, envio, /setup sem mudança). Falta testar dentro do chat do Claude com um ZIP de teste, e o site: o FAQ e a seção do ritmo ainda falam em leve, recomendado e intenso e em áudio no setup.

- **Índice do curso (15/12/2026), na `main` (PR 6) sem versão nova.** A página Pa3 do Paper ("Xenodochial dragon"), feita como o Eduardo desenhou ("o jeito que tá ali tá bom"). Entra no lugar da lista em Markdown que fechava o setup, e aparece de novo no /setup, embaixo do cartão do curso.
  - `course.py index <nível> <ritmo>` (ou `index <course.md>`, com os nomes do arquivo, sem as aulas `(known)` e com a data contada das partes que faltam) imprime o HTML pronto: título, três números (aulas, partes, previsão de término com uma parte por dia a partir de amanhã), a nota, e um card por grupo (Largada e Situações) com uma `<details>` por aula. Aberta, a aula mostra "São N palavras novas. Ao final desta aula, você vai conseguir dizer:" e as frases. O tutor traduz o texto visível e escreve o significado de cada frase; o `setup.md` diz como, e o script vai numa linha só, como no cartão.
  - As frases: os chunks prontos, quando a aula tem (o mais longo de cada bloco, de até três blocos: na aula 2 sai igual ao Paper, 我要茶 eu quero chá / 你要茶吗？— 不要，谢谢 quer chá? não, obrigado / 我喜欢做饭 eu gosto de cozinhar). Sem chunk, as duas frases-âncora mais curtas da aula (pedido do Eduardo: nenhuma aula vazia). Sem âncora, a primeira palavra de dois blocos. As âncoras saíram de `qa/anchors/` para `skills/mandarinmaxxing/anchors/`, porque agora a skill lê; continuam sem revisão de nativo, como os chunks.
  - O `mmx.js` (`courseIndex`) só põe o visual: sem o script, a lista já é um acordeão nativo que se lê. Uma aula aberta por vez (`<details name>` e, para navegador antigo, o script fecha a anterior). A setinha é borda em CSS e as regras vão com `!important`, porque o chat estiliza `svg`, `details` e títulos. As cores saem da cor do texto do chat, lida uma vez na seção (`--ink`), então o tema claro funciona e no escuro batem com o Paper.
  - Stress test (15/12/2026): os 4 níveis nos 3 ritmos (toda aula com frase, totais iguais ao `overview`; HSK 4 com 56 aulas dá 18 KB de HTML para o tutor traduzir), aula sem âncora, curso com toda a Largada `(known)` (o card some e a frase das Situações muda), curso inteiro `(known)`, e no navegador: tema escuro e claro, 360 e 760 px, a frase mais longa do HSK 3 num celular, sem script, e erros do tutor (sem número, sem partes, sem `name`, sem frase, `MEANING` esquecido, data longa, título longo, dois índices e uma tabela na mesma página, o script carregado duas vezes). Prints em `indice-prints/` no Desktop do Mac do Eduardo. Falta testar dentro do chat do Claude com um ZIP de teste.
  - **ZIP de teste no chat (15/12/2026, branch `claude/project-thread-b5la4l`):** feito da `main` com o PR 6 (índice, chunks do HSK 1 aulas 1 a 7, player), com uma única mudança: a gravação de teste volta a ser da aula 1 (`## 1-1` em `listening/hsk-1.md` e `web/data/hsk-1.js` regerado), para o player aparecer na última parte da aula 1. Por isso o teste "the example recording is tied to no lesson" falha nesta branch (78 de 79), de propósito. ZIP no Desktop do Mac do Eduardo. Roteiro: setup novo no HSK 1 ritmo 7 (o índice fecha o setup), aula 1 (uma parte só: tabela, frases úteis e player), aula 7 (chunks e hover com mais palavras), e `/setup` para ver o índice de novo. Resultado (15/12): "funcionando perfeitamente", com três pedidos. Feitos nesta branch: (1) hanzi em peso normal no índice, na tabela e nas frases úteis (era negrito sintetizado, `font-synthesis:weight`, que a Kaiti não tem e o navegador engrossava à força); (2) o contador das baterias e da revisão vai em código inline (`` `Bateria 1 · 1 de 5` ``), que o chat mostra com fundo cinza, escolha do Eduardo sabendo que a fonte fica monoespaçada (`lesson-format.md`, mesma contagem de palavras). O terceiro, o setup no visual da página Pa4 do Paper, ficou para outra conversa. Os dois foram para a `main` no PR 8; a gravação na aula 1 não. Depois a branch recebeu, por merge, o setup novo do Pa4 (commit `41500c2` da branch `claude/setup-pa4`, aplicado aqui do patch como `e530179`, sem conflito; 122 de 123 testes, só o da gravação falha), para um ZIP de teste com tudo junto.
  - Ficou de fora, por ser fiel ao Pa3: marcar as aulas feitas no /setup, "começar por esta aula" e encurtar a lista do HSK 3 e 4.

- **Player de áudio da aula (15/12/2026), na `main` sem versão nova.** Testado e aprovado pelo Eduardo no chat do Claude em 15/12 (ZIP de teste `6b84e3b`): "perfeito". **É o modelo das aulas:** tabela, frases úteis e áudio estão descritos, com prints, em `MODELO-AULA.md`, que é a referência para refazer as aulas com o HSK 3.0. Nenhuma aula tem gravação ainda: a de teste virou `1-example` (decisão do Eduardo, 15/12), fora de qualquer aula. Item 3 da ordem de 13/12, mudado pelo Eduardo: o áudio das aulas só vai ser gravado depois que ele estudar o HSK 3.0 e o texto das aulas mudar, então primeiro veio o jeito de apresentar o áudio, no visual da página Pa2 do Paper ("Xenodochial dragon").
  - O tutor escreveria `<div data-mmx="audio" data-id="1-7" data-head="Áudio 1 de 2|Ouça e responda em chinês|Transcrição">`, com uma linha escondida de significados por fala (`<p hidden>对不起 | 我来晚了 = desculpa | cheguei atrasado</p>`), uma linha escondida com as outras palavras (`<p hidden>早 = cedo · 点 = um pouco</p>`) e as perguntas num `<ol>`. Sem o script, só as perguntas aparecem.
  - O `mmx.js` desenha: play, a barra dividida em um traço por fala, o tempo ("/ 0:07" some abaixo de 480 px) e "Transcrição", que abre 3 falas (a anterior, a que toca e a próxima), com quem fala (A ou B) e os mesmos blocos e hover das frases úteis. A fala que toca acende e a janela anda junto. Clicar na barra pula para o ponto; clicar numa fala volta ao começo dela. Um player pausa os outros da página. MP3 que não carrega deixa o play apagado e o tempo em "-:--". O balão do hanzi segue as frases úteis, não o Pa2 (decisão delegada pelo Eduardo).
  - Os dados vêm de `listening/hsk-N.md`: `## id | arquivo | inícios | duração` e uma linha `quem | Hanzi com blocos | pinyin` por fala. O `build_data.py` põe em `web/data/hsk-N.js` (chave `listening`). O MP3 fica em `skills/mandarinmaxxing/listening/` e é servido pelo jsDelivr (o jsDelivr aceita pedido de trecho, então pular funciona); o `build.sh` deixa os MP3 fora do ZIP. O `tools/listening.py 1 1-7` acha o início de cada fala pelas pausas do MP3 (precisa de pausa clara entre as falas; usa o `afconvert` do macOS). O `import aifc` fica dentro da função que lê o MP3: o Python 3.13 tirou o `aifc`, e assim o `build_data.py` e os testes rodam em qualquer Python; só o `listening.py` precisa de Python até 3.12.
  - Áudio de teste `1-example` (`listening/hsk-1/example.mp3`, ligado a nenhuma aula; desenhe com `data-id="1-example"` para testar o player): o diálogo do Pa2 (对不起，我来晚了 / 没关系，下次早点来 / 好，谢谢老师), gerado fala por fala no ElevenLabs (`eleven_v4`): Yun (`4AfodMgwXps9oZFhHzoj`, mulher) em A e "Yun - Calm Mature Mandarin" (`t0rw9qQF814RSPRK0vm2`, homem) em B, juntadas com 0,6 s de pausa. O conector gera uma voz por vez.
  - Conferido num navegador local (não no chat do Claude): estados do Pa2 com o áudio real, tema claro e escuro, 360 e 760 px; stress test com 9 falas, 27 cliques na barra, hover nos 72 blocos e hanzi, teclado, dois players na página, erros de escrita do tutor e MP3 que não carrega. Falta testar dentro do chat do Claude, com um ZIP de teste.
  - **Teste no chat (15/12/2026, branch `claude/project-thread-vjn1d1`):** o `course.py part` imprime uma linha `AUDIO` na última parte de uma aula que tem gravação em `listening/hsk-N.md`: as falas, a abertura pronta do player, a linha escondida com as palavras a traduzir e o pedido de 2 ou 3 perguntas na língua do aluno, respondidas em mandarim. Nessa parte o tutor não gera áudio, qualquer que seja a linha `Audio` do curso. `SKILL.md` e `lesson-format.md` não mudaram. Só um id `nível-aula` (como `1-7`) liga a gravação a uma aula; o teste cobre isso numa cópia da skill. O player tocou o MP3 do jsDelivr dentro do chat (teste do Eduardo com a gravação ligada à aula 1, depois tirada).
  - **Primeiro teste no chat (15/12/2026, ZIP `e4f8490`):** o player apareceu e tocou. Dois defeitos, corrigidos: o estilo do próprio chat põe borda e tamanho em todo `button` e tira o preenchimento dos `svg`, então o play ficou vazio e "Transcrição" ganhou uma caixa (as regras do player agora vão com `!important`, como no cartão de setup); e uma linha escondida de palavras que começasse por uma palavra igual a uma fala inteira (好) era lida como os significados dessa fala. Conferido num Chrome sem tela com o estilo do chat simulado e um diálogo falso de 9 falas: a janela de 3 falas anda com o áudio.
  - **Por que a aula 7 deu errado no teste de 15/12:** a skill instalada era o ZIP de teste antigo do commit `5b5aebe` (hover por caractere, antes da decisão da palavra inteira), não a 0.10.0. E, com o áudio ligado no curso, o tutor seguiu o `audio.md` e gerou a narração pelo ElevenLabs, cujo card é o player do próprio conector. Antes de testar, conferir qual commit o `lesson-format.md` da skill instalada carrega.
  - Em aberto, para quando for aplicar nas aulas: um áudio por aula (na última parte) ou por parte; perguntas fixas no arquivo; tirar da skill o ditado e a narração pelo conector do ElevenLabs (`audio.md`); `course.py` avisar o tutor do áudio da aula. Sem botão de velocidade (decisão do Eduardo: player limpo).

- **`main` e a release publicada: 0.10.0 (14/12/2026)**, com as branches `mmx-js` e `claude/project-thread-pziuaz` juntadas. Item 2 da ordem de 13/12, piloto: chunks prontos no jump start do HSK 1 (aulas 1 a 7), no visual que o Eduardo desenhou no Paper (arquivo "Xenodochial dragon", página Pa1). **Não revisado por nativo.**
  - Os chunks ficam em `skills/mandarinmaxxing/chunks/hsk-1.md`, um por linha: id do bloco (`1-5.3`), hanzi com os blocos de sentido entre colchetes (`[我喜欢喝茶]，[你呢]？`), o pinyin de cada bloco (como se fala, com a mudança de tom de 不 e 一) e um significado em inglês por bloco. São 48 chunks. Decisões do Eduardo: **sem número fixo por bloco**, porque cada bloco ganha só os chunks que as palavras formam com naturalidade (1-6.3, os números, e 1-7.5, 多少 零, ficaram sem chunk); e **só palavras já vistas**, também nos blocos esmaecidos.
  - `tools/chunks.py` divide cada chunk em blocos e dá a cada hanzi a sua sílaba (儿 junta com a sílaba anterior). O `build_data.py` põe isso em `web/data/hsk-1.js`, e marca como aceso o bloco que tem uma palavra do bloco do mapa. O `check_anchors.py 1` confere os chunks: só palavras ensinadas, um bloco aceso, pinyin alinhado com o hanzi, e nada de chunk que é só uma palavra da tabela ou que repete a mesma fala (como 你好！— 你好！).
  - O `course.py part` imprime uma linha `CHUNKS` com os chunks da parte e a instrução de como escrever. O tutor escreve, dentro do bloco da tabela, um `<h3>` com o rótulo e uma linha por chunk: `<p>我喜欢喝茶 | 你呢 = gosto de chá | e você?</p>`, ou seja, os blocos e o significado de cada um, na língua do aluno. Se a aula está no arquivo e a parte não tem chunk, a linha manda não mostrar frases úteis. Da aula 8 em diante segue como antes, com o tutor inventando os chunks em Markdown.
  - O `mmx.js` desenha a tabela num card (hanzi de 36px) e as frases úteis num segundo card. O pinyin fica centralizado embaixo de cada bloco, o bloco da aula fica aceso e os outros a 50%. O hover num bloco acende só esse bloco e mostra a tradução num balão. O hover num hanzi vale para a palavra inteira a que ele pertence (pedido do Eduardo em 13/12): a palavra e as sílabas dela ficam em laranja, e o balão mostra o significado em cima e, embaixo e menores, a palavra e o pinyin, sem a tradução do bloco. A divisão em palavras vem do `course.chunk_words` (as palavras do curso até o nível, a mais longa primeiro) e vai pronta nos dados. O significado das palavras da tabela vem das linhas da tabela; o das outras palavras das frases, de uma linha escondida que o tutor escreve (`<p hidden>你 = você · 在 = estar em</p>`), com as palavras listadas pelo `course.py` na linha `CHUNKS`. No celular, o toque faz o mesmo papel do hover. As cores saem da cor do texto do chat, então o tema claro funciona; no escuro, batem com o Paper.
  - Ficou de fora do Paper: o botão de play da frase (só quando houver gravação, item 3) e a dica "Passe o mouse num bloco ou num hanzi" (estaria em português fixo). A fonte é a Kaiti do repositório, em peso normal (o negrito sintetizado saiu em 15/12, pedido do Eduardo: borrava o hanzi).
  - `SKILL.md` ganhou "the brief's `CHUNKS`, or else" no passo 2 e perdeu duas explicações curtas. O texto lido em toda aula caiu para 4.175 palavras, e o teste trava esse número.
  - Conferido num Chrome sem tela (prints dos estados no tema escuro e no claro). O clique na tabela continua pedindo o som de cada palavra, e as frases não pedem som. O `qa/render/compare.js` não vale mais para a tabela, porque o visual mudou de propósito.
  - **Testado no app pelo Eduardo (14/12/2026):** "do meu lado está tudo certo".
  - **Stress test (14/12/2026):** as 59 partes das aulas 1 a 7 nos ritmos 3, 5 e 7 pelo `course.py` (todo chunk aparece na parte certa, e toda palavra das frases tem significado na tabela ou na linha escondida); as 12 partes do ritmo 7 desenhadas com 360 e 760 px, tema escuro e claro, com hover em cada palavra (816) e em cada bloco (368); e oito variações de escrita do tutor (pontuação, ＝, frase sem " | ", número errado de significados, frase fora dos dados, sem linha escondida, sem `<h3>`, significado longo). Corrigido com ele: o balão agora não sai da tela, quebra a linha num significado longo e acompanha a palavra com a seta; a tabela cabe num celular (hanzi de 28px abaixo de 480 px); uma linha com " | " vira frase mesmo sem o `<h3>`; e uma frase escrita sem " | " leva o significado inteiro em cada bloco.
  - Falta: um nativo revisar os 48 chunks. Escrever os chunks das outras aulas é decisão para depois (prontos no repositório, ou o tutor escrevendo o pinyin).
  - A página Pa2 do mesmo arquivo do Paper desenha o player de áudio da aula, feito em 15/12/2026 (item acima).

- **`mmx-js` (13/12/2026), publicada na 0.10.0.** Item 1 da ordem de 13/12: a tabela de vocabulário passa a ser um trecho mínimo mais um script só, sem mudar conteúdo nem visual.
  - O tutor escreve `<div data-mmx="vocab" data-blocks="1-13.1" data-cols="Hanzi|Pinyin|Significado">`, o título em `<h2>` e uma linha `<p>hanzi = significado</p>` por palavra. A linha de abertura vem pronta do `course.py part` (linha `TABLE:`); o tutor só traduz os nomes das colunas. O id `1-13.1` é nível-aula.bloco, contado a partir de 1 na ordem do mapa.
  - `web/mmx.js` substitui `web/vocab.js` e `web/setup.js` (o código dos dois entrou sem mudança). Ele carrega `web/data/hsk-N.js` (as palavras de cada bloco com o pinyin oficial, ou o da linha `Reading:` do mapa) como `<script>`, não por `fetch`, porque só se sabe que o chat aceita script do jsDelivr. Os arquivos de dados são gerados por `tools/build_data.py`; o teste falha se um mapa mudar sem rodar o script.
  - Sem o script ou sem os dados, o aluno ainda lê o título e uma linha `hanzi = significado` por palavra. Linha de uma palavra fora dos blocos entra no fim da tabela, sem pinyin.
  - Conferido: `qa/render/compare.js` desenha num Chrome sem tela as mesmas tabelas (seis, com 空 e 重 de duas leituras) e os dois cartões de setup com os scripts da 0.9.2 e com o `mmx.js`. A tela, o DOM e o áudio pedido por cada palavra saíram iguais em todos. O `lesson-format.md` ficou com 1 palavra e 200 caracteres a menos. Um teste novo trava `SKILL.md` + `lesson-format.md` em 4.178 palavras (contadas pelo Python).
  - **Testado no app pelo Eduardo (13/12/2026), com o ZIP de teste do commit `ffc307f`:** a tabela apareceu completa, com o pinyin. Ou seja, o widget aceita o segundo script (`web/data/hsk-N.js`), que o próprio `mmx.js` carrega. Nas palavras dele: "funcionou perfeitamente".
  - É a base do item 2 (chunks e áudio por bloco): o id do bloco já chega ao script.

- **0.9.2** (30/11/2026). Saiu da avaliação dos mapas do HSK 1 a 4 (doc: https://claude.ai/artifact/U6xZMAZTfQLwLmEapuwuYA). O que muda:
  - O resumo da parte traz o pinyin oficial de cada palavra nova, e avisa quando o hanzi tem outra leitura no curso (`干 gàn`, `着 zháo (here, not zhe)`). Palavra que a lista oficial traz duas vezes no mesmo nível (过, 得, 空, 重) leva uma linha `Reading:` na aula, no mapa; o `check_map.py` cobra essa linha.
  - HSK 3, largada: blocos das aulas 02 e 03 reordenados para 把 e 被, e 只要 e 只有, caírem em partes diferentes em todo ritmo. O total de partes não mudou. O `check_themes.py` avisa se voltarem a se juntar.
  - Quatro âncoras reescritas (HSK 1 aulas 07 e 11, HSK 2 aula 17, HSK 4 aula 13).
  - Não passou por simulação de aula: o ZIP foi percorrido por script do HSK 1 ao 4 nos três ritmos, mas nenhum tutor deu aula com ela. O site ainda mostra v0.9.1 no rodapé.
- **0.9.1** (30/11/2026). Um ajuste vindo da primeira aula de verdade do Eduardo na 0.9.0: palavra em mandarim citada numa nota embaixo da tabela ou numa correção vem com o significado entre parênteses, também quando é palavra antiga. As falas do tutor nas baterias 2 e 3 continuam sem tradução.
- **Branch `map-review-fixes`, parada.** Tem o mesmo que a `v0.9.2` e mais uma mudança nas palavras antigas (cada palavra da parte com a sua distância, parte maior devolve mais palavras). Ficou de fora de propósito: é mecanismo novo sem evidência de aula real. Só retomar se os testes mostrarem que palavra antiga some.
- **Depois da 0.9.2: congelar.** O Eduardo e os testadores fazem aulas de verdade e anotam o que incomodou; a versão seguinte só tira coisa. Sem decisão dele ainda: a largada longa do HSK 4 e os verbos centrais tardios do HSK 1 (itens 4 e 5 do doc).
- **0.9.0** (30/11/2026). Muda os exercícios (seção "Uma parte" abaixo) e tira a leitura da aula. O Eduardo mandou publicar depois das rodadas 10 a 12 de simulação, antes de fazer uma parte de verdade: o teste dele no app é a primeira coisa a fazer. A branch `v0.9-exercises` foi juntada na `main`.
- **Site:** repositório `aveduardo-br/mandarinmaxxing-site`, no ar em mandarinmaxxing.vercel.app. Ainda descreve a 0.8.0: a seção 04, os cards da aula e o FAQ falam em leitura e em três baterias de tradução. Falta atualizar para a 0.9.0.
- **Gravações das palavras:** repositório `aveduardo-br/mandarinmaxxing-audio` (seção "Som das palavras na tabela").

## Como trabalhar com o Eduardo

- **Converse em português.** Os arquivos da skill e o README são em inglês.
- **Mostre o plano antes de mudanças grandes** e espere o ok. Ele valida vendo.
- **Julgue as ideias dele.** Ele traz ideias para alinhar juntos, não ordens: diga quando discordar e por quê.
- **Publicar é decisão dele.**
- **Pesquise antes de afirmar.** Limites de ferramenta, de conector ou de plano só valem depois de testados.
- **Ele não lê hanzi com fluência:** mostre sempre o significado ao lado.
- **Fale simples e direto.**

## O norte

> The same HSK words, reorganized around everyday conversations.

- Mesma lista oficial do HSK, em outra ordem: por situação do dia a dia.
- Nenhum método está errado. É uma opção para quem prefere estudar assim.
- O foco é conversa. O aluno escreve mandarim desde a primeira aula.
- Skill enxuta: instalar e usar tem que ser o mais simples possível. Nada de pasta no computador, script ou chave colada no chat.
- **Cuidado com o ciclo do remendo.** Toda análise acha alguma coisa e todo achado quer virar regra. Antes de acrescentar uma regra, veja se dá para resolver tirando ou reescrevendo outra. O texto que toda aula lê (`SKILL.md` e `lesson-format.md`) está em cerca de 4.100 palavras (a 0.8.1 tinha 3.950; a meta antiga era 3.500). Chegou a 4.600 nas rodadas 11 e 12, com uma regra nova a cada achado, e foi enxugado em 30/11/2026 sem mexer no método: regras repetidas viraram uma só ("os números do resumo são teto"), e o que só vale com áudio foi para `audio.md`. O texto enxugado não passou por simulação.

## Como a skill funciona

**Arquivos** (`skills/mandarinmaxxing/`)

| Arquivo | Quando a skill lê | O que tem |
|---|---|---|
| `SKILL.md` | Todo chat | Achar o curso, o `course.md`, planejar a parte, os passos, as três baterias, regras de enunciado |
| `lesson-format.md` | Todo chat com aula | Títulos e contadores, tabela, correção, fechamento |
| `first-parts.md` | Só com menos de vinte palavras vistas | Exercícios de significado e de resposta, partes curtas |
| `audio.md` | Só com áudio ligado | Ditado e narração |
| `setup.md` | Curso novo, ou o aluno escreve "setup" | Cartão de boas-vindas, visão do nível, tela do curso |
| `levels.md` | Fim de um nível | Passagem de nível |
| `requests.md` | Pedido fora da próxima parte | Pular de aula, aulas conhecidas, revisão, ritmo, role-play, leitura extra, flashcards |
| `course.py` | Nunca lê; roda | Toda a contabilidade: diz o que ensinar e é o único que escreve o `course.md` |
| `check_plan.py` | Nunca lê; roda | Confere o vocabulário da parte planejada |
| `maps/hsk-N.md` | Nunca; o `course.py` lê | O mapa de cada nível (HSK 1 a 4) |
| `anchors/hsk-N.md` | Nunca; o `course.py index` lê | Uma frase-âncora por bloco, para o índice do curso |
| `syllabus/hsk-1..6.csv` | Consulta palavra por palavra | Lista oficial de novembro de 2025 |
| `web/`, `fonts/` | Nunca | `mmx.js` (cartão, tabela, player e índice), `data/hsk-N.js` (blocos com pinyin, gerados por `tools/build_data.py`), fonte Kaiti; carregados pelo jsDelivr |

**Aula e parte.** Cada situação do mapa é uma aula, com número fixo dentro do nível. A aula é dada em partes; o ritmo (de 1 a 10 desde 15/12/2026) é a meta de palavras novas por parte, e as partes são feitas de blocos inteiros, então variam (no ritmo 5, de 3 a 7 palavras; no 7, até 10) e os ritmos 1 e 2 dão as partes do 3. Totais de partes nos ritmos 3 / 5 / 7: HSK 1, 96 / 58 / 41; HSK 2, 66 / 38 / 29; HSK 3, 168 / 94 / 68; HSK 4, 319 / 173 / 130 (os 10 ritmos estão no cabeçalho de cada mapa).

**Uma parte (0.9).** Antes da primeira mensagem a skill planeja a parte inteira em `plan.txt` e roda o `check_plan.py`.

1. **Revisão:** tradução, uma frase por palavra da parte anterior, mais os itens de reforço.
2. **Tabela e frases úteis:** de dois a quatro chunks. Palavra que é estrutura (过, 完, 比) aparece em duas formas.
3. **Bateria 1:** traduções que crescem, juntando a palavra nova a palavras antigas (cinco, até sete). O aluno escreve cada palavra nova ao menos uma vez aqui.
4. **Bateria 2:** o aluno decide o que dizer. Perguntas sobre ele, feitas em mandarim (resposta mais uma informação), e situações com objetivo em vez de frase pronta.
5. **Bateria 3:** até cinco exercícios. Situações com duas ou três informações ligadas e uma ou duas conversas em que o tutor faz a outra pessoa.
6. **Escuta:** só com áudio (ditado e narração de uma voz). Sem áudio, a parte termina na bateria 3, com uma conversa mais longa.

Os números de exercícios são um teto: tarefa que repetiria outra é cortada. A parte mira cerca de uma hora e termina antes quando as palavras não dão mais tarefas diferentes (decisão do Eduardo em 30/11/2026: sem barra dura na duração).
7. **Fechamento:** `course.py close`, o que vem depois e uma oferta.

Com menos de vinte palavras vistas valem as regras de `first-parts.md`: partes de dez a vinte minutos, com exercícios de significado e de resposta.

**Palavras antigas.** Sem fila nem pontuação. A parte anterior volta na revisão, e o `course.py` sugere duas candidatas de cada linha 3, 7, 14, 30 e 60 atrás no `Done`; o tutor usa uma de cada. `To reinforce` guarda até cinco itens que o aluno errou ou só acertou com ajuda. Memorização de verdade fica com o Anki; a skill entrega os cartões quando o aluno pede.

**Onde o curso fica salvo.** Um único `course.md` nos documentos do projeto do Claude, salvo só no fim da parte. Salvar e retomar foi verificado pelo Eduardo num projeto real (28/11/2026).

**Áudio.** Opcional, pelo conector do ElevenLabs na conta do aluno. Voz Yun (`4AfodMgwXps9oZFhHzoj`), ou Sarah (`EXAVITQu4vr4xnSDxMaL`) se a conta não puder usar a Yun. A skill nunca gera áudio com ferramenta que o aluno não escolheu e nunca repete uma geração por conta própria.

## Decisões que continuam valendo

- **Sem múltipla escolha, em nenhum passo, nem como ajuda** (29/11/2026). O aluno sempre escreve o mandarim. Ajuda é contexto, uma explicação curta ou o começo da frase, e depois a mesma coisa volta sem ajuda.
- **A tradução fica** como base: revisão e bateria 1. O Eduardo a considera o melhor exercício da skill por ser leve, e prefere frases longas e complexas.
- **Sem leitura na aula** (29/11/2026). O Eduardo acha a leitura o ponto mais fraco do curso. A entrada em mandarim vem das falas do tutor nas baterias 2 e 3, que vão sem tradução (hanzi e pinyin); o aluno pede a tradução se travar. A leitura extra só existe a pedido.
- **Sem bloco de "entender antes"** (29/11/2026). Foi proposto para as estruturas e o Eduardo tirou: quebra o fluxo. No lugar, a estrutura aparece em duas formas nos chunks.
- **Distinções de sentido (过 e 了) em exercícios separados,** nunca lado a lado, e cobradas pelo que o aluno produz.
- **Sem salvar no meio da parte.** O chat fica guardado e o aluno volta nele.
- **Sem acompanhar domínio de cada palavra nem gramática** em arquivo. O `Done` registra palavras, não usos.
- **Ritmo de 1 a 10** (15/12/2026; antes só 3, 5 e 7). A troca vale a partir da próxima aula. Bloco nunca se divide, mesmo no ritmo 1.
- **Sem áudio no setup** (15/12/2026). O áudio das aulas vai ser refeito por inteiro; quem quiser o de agora pede depois (`requests.md`).
- **HSK 5 e 6 fora** até terem mapa conferido como os níveis 1 a 4.
- **Uma hora por parte é o padrão** depois das primeiras partes. A skill não promete progresso com vinte minutos por dia.
- **Áudio de uma voz só.** Diálogo com duas vozes, script local com chave e o botão "ler em voz alta" do Claude foram descartados (motivos no histórico).
- **Correção em texto simples:** hanzi em negrito, pinyin em itálico, a resposta do aluno em citação só quando há erro, a frase corrigida em duas linhas (hanzi e pinyin).
- **A lista de aulas do setup é a fonte da verdade.** Os números nunca mudam, e a skill não comenta como a aula foi dividida.

## O que a pesquisa disse (29/11/2026)

Antes de mudar os exercícios, o desenho foi comparado com a pesquisa de ensino de línguas. O resumo:

- **As quatro frentes de Paul Nation** (entrada com foco no sentido, produção com foco no sentido, estudo deliberado, fluência). A skill era quase só estudo deliberado. A 0.9 acrescenta produção com mensagem própria (baterias 2 e 3) e alguma entrada (as falas do tutor). Fluência continua sem nada.
- **Lembrar funciona melhor que reconhecer** para aprender a escrever a palavra: sustenta a tradução e a decisão contra a múltipla escolha.
- **Produzir faz o aluno notar o que não sabe** (hipótese da produção, Merrill Swain): sustenta as baterias 2 e 3.
- **Misturar estruturas** retém mais do que praticar uma por vez; o melhor resultado foi primeiro em bloco, depois misturado. É o desenho das baterias.
- **Na prática livre o aluno tende a fugir da forma nova.** Por isso cada situação é escrita para precisar dela, e a skill pede a palavra pelo nome quando ela não aparece.
- **Ponto que ficou de fora por decisão do Eduardo:** a pesquisa de VanPatten pede entrada antes de produção para a gramática. Se os testes do HSK 3 e 4 mostrarem muito erro em 把 e 被, reabrir.

## Como testar

1. `python3 tools/test_scripts.py`: 123 testes do `course.py` e do `check_plan.py`, mais os dados da tabela em dia com os mapas e o teto de palavras do texto lido em toda aula. Roda na release. Depois de mudar um mapa, rode `python3 tools/build_data.py`.
2. `python3 tools/check_map.py skills/mandarinmaxxing/maps/hsk-1.md` e `python3 tools/check_anchors.py 1` (e 2, 3, 4) conferem os mapas e os chunks prontos; `python3 tools/check_level.py 1` (e 2, 3, 4) confere frases úteis e diálogos juntos e mostra o placar do nível.
3. `sh tools/build.sh test` gera `download/mandarinmaxxing-claude-test.zip`, que carrega os scripts do commit atual (precisa estar no GitHub). `sh tools/build.sh` gera o ZIP de release.
4. No Claude: **Customize → Skills → + → Create skill → Upload a skill**. Num projeto com a linha de instruções do README, escrever "start mandarinmaxxing".
5. Fazer uma parte inteira, abrir um segundo chat no mesmo projeto e pedir a próxima.

**Simulações.** `qa/benchmark/` tem os cenários, o roteiro (`runner-fixed.md`), o aluno fixo (`student.py`) e o roteiro do juiz (`judge.md`), os dois já no formato da 0.9. As respostas livres das baterias 2 e 3 não têm resposta única, então o roteiro fixa quatro respostas do aluno por posição. A 0.9 tem três rodadas: a 10 (`results/round-10/`, o tutor foi quem escreveu as regras), a 11 (`results/round-11/`, cinco tutores independentes e um juiz: notas de 35 a 38 em 40) e a 12 (`results/round-12/`, a parte mais longa: 34 em 40 nas duas, com tarefas repetidas). Os resumos estão no `README.md` de cada pasta.

## Ao publicar

- Publicar é automático: com a versão nova em `plugin.json` e o `release-notes.md` atualizado, junte a branch na `main`. A automação em `.github/workflows/release.yml` roda os testes, gera o ZIP e cria a release com a tag.
- Os modelos de `setup.md` (duas vezes) e `lesson-format.md` carregam `web/mmx.js` pela tag da versão (na branch `mmx-js`; a 0.9.2 ainda usa `web/setup.js` e `web/vocab.js`). O `tools/build.sh` para se a versão deles não bater com o `plugin.json`.
- As sessões do Claude não criam tags nem releases direto neste repositório. É a automação que faz isso.
- Avisar o que mudou, para a copy do site ser reescrita.

## O que falta

**1. O Eduardo testar a 0.9.0 publicada numa parte de verdade.** O que só o app mostra:
- Quanto o planejamento maior (falas do tutor e referências) atrasa a primeira mensagem.
- Se a correção das respostas livres fica boa: aceitar o que está certo e é diferente, pedir a palavra que faltou sem ficar chato.
- Se a fala do tutor sem tradução funciona para quem ainda lê pouco hanzi.
- Se o fechamento (`course.py close`) roda sem o aluno pedir. Pedir aos primeiros testadores para abrir um chat novo no dia seguinte e escrever "continuar".

**2. O que as simulações da 0.9 não cobrem.** As correções vindas da rodada 12 (os números do resumo como teto, corte de tarefa repetida, uma ou duas conversas) não passaram por uma rodada nova. Falta também: as primeiras partes do curso (menos de vinte palavras), o curso novo desde o setup, e um aluno que erre de jeitos mais reais que o `student.py`, cujos "erros" de ordem muitas vezes saem como mandarim certo.

**3. Gramática.** As estruturas (过, 得, 着, 把, 被) estão nos mapas como palavras comuns. A 0.9 só pede que apareçam em duas formas nos chunks; quem decide o que é estrutura é o tutor. Próximo passo possível: marcar as estruturas no mapa, com o uso que a aula ensina, para o `course.py` avisar.

**4. Nenhum nativo leu as frases** dos mapas, das âncoras, das simulações nem dos chunks do piloto (`chunks/hsk-1.md`).

**5. Ideias aprovadas e não feitas:** prova de fechamento no fim de uma aula ou nível; instalação mais simples que o ZIP; mapas do HSK 5 e 6.

**6. Conferências pendentes:** o conector do ElevenLabs numa conta gratuita; `tools/check_urls.py` contra os endereços reais (o sandbox bloqueia o jsDelivr); as três leituras sem gravação (过 guo, 得 děi, 着 zháo).

**7. Site:** atualizar para a 0.9 (seção 04, cards da aula, FAQ, card de revisão espaçada, que promete mais do que o mecanismo garante) e o áudio de exemplo do card 04, que ainda é o diálogo de duas vozes.

## Som das palavras na tabela (22/11/2026, publicado na 0.7.0)

- **O que é:** clicar num hanzi da tabela toca a gravação da palavra. O hover continua só desenhando os traços.
- **Onde ficam os áudios:** repositório `aveduardo-br/mandarinmaxxing-audio`, um MP3 por palavra com o próprio hanzi no nome (`audio/你好.mp3`), servido pelo jsDelivr de um commit fixo. O endereço está no começo de `web/vocab.js` (`AUDIO`). Palavra sem gravação fica em silêncio.
- **Como são feitos:** lá, `scripts/generate.py` roda pelo GitHub Actions (botão "Run workflow", por nível, com teto de caracteres), com a chave `ELEVENLABS_API_KEY` nos secrets. Voz Yun (`4AfodMgwXps9oZFhHzoj`) desde 27/11/2026: a Sarah é voz americana e errava palavras soltas (20 ruins só no HSK 4); o idioma `zh` sempre foi aceito, o problema era a voz. HSK 1–4 regravados, 1.989 de 1.992 leituras com áudio (faltam 过 guo, 得 děi, 着 zháo), todas as marcadas ouvidas e aprovadas pelo Eduardo. Duas leituras: grava-se um caractere homófono de leitura única (`special.csv`). Modelo `eleven_v4` (o Eduardo ouviu três modelos e escolheu o v4 "disparado"). Cada arquivo é cortado, nivelado, transcrito para conferência e anotado em `status.csv`.
- **Estado (27/11/2026):** HSK 1 a 4 gravados, 1.978 palavras, 6,8 MB. HSK 1 aprovado de ouvido pelo Eduardo; do 2 ao 4 ele ouviu uma amostra e achou tudo bom, e disse que é coisa demais para revisar sozinho. As 52 suspeitas da conferência foram regravadas com até três tomadas: 32 passaram, 20 continuam marcadas (parte é homófono, como 不便 / 不变; 办理 sai repetida três vezes). HSK 5 e 6 ficam para quando forem mapeados.
- **A régua dele:** o áudio é apoio, não verdade absoluta: o tom muda dentro da frase e a gravação da palavra solta é só referência.
- **Revisão:** feita no chat, com um widget que lê o `status.csv` pelo jsDelivr, toca cada arquivo e devolve a lista das ruins. A conferência por transcrição erra muito em palavra de uma sílaba (ouve 爱 como "I"); essas vão para uma lista "ouvir".
- **Pendente:** as 40 palavras com duas leituras (好, 得, 重…). A leitura que aparece primeiro na lista tem o nome simples; a outra espera uma linha em `special.csv` (arquivo `palavra_pinyin.mp3`, que o `vocab.js` já sabe pedir). Em alguns casos a leitura "padrão" pela ordem da lista não é a que a voz dá ao hanzi sozinho (重, 只): rever antes de gravar o HSK 4.
- **Limite do ambiente:** as sessões do Claude não baixam arquivos do ElevenLabs nem leem os secrets; disparar o workflow e ler o log funcionam pelo `gh`.

## Como fazer o mapa de um nível

O mapa do HSK 1 (`skills/mandarinmaxxing/maps/hsk-1.md`) é o modelo. Os outros níveis seguem o mesmo formato, com as palavras de `syllabus/hsk-N.csv`.

**Formato do arquivo**

- Cabeçalho com a fonte, o número de aulas e o total de partes nos ritmos 1 a 10.
- Uma aula por situação: `## NN | jump-start ou situation | Nome`.
- Abaixo, a linha `Split:` (blocos por parte em cada ritmo, de 1 a 10) e uma linha `- ` por bloco, na ordem em que as palavras são ensinadas.
- As palavras ficam com a grafia oficial, incluindo o número de sentido (como `本1`).

**Critérios que o Eduardo aprovou no HSK 1**

- **A aula precisa de um tema** que dê para conversar: uma situação, não uma categoria. "Compras e pagamento", não "números".
- **Blocos de 2 a 4 palavras que formam frases juntas.** O aluno tem que conseguir dizer algo com o bloco.
- **Palavras parecidas ou da mesma categoria em blocos diferentes**, para não confundir (a pesquisa está em `docs/research.md` do site).
- **Palavras de função cedo.** No HSK 1, as aulas 01 a 07 são o jump start: o que toda aula depois usa. Método "igual um bebê": eu quero, eu gosto, eu sou.
- **Passos pequenos no começo.** As duas primeiras aulas têm partes menores.
- **A aula tem que fazer sentido em qualquer ritmo.** Confira as partes nos ritmos 1 a 10 antes de fechar (`qa_map.py`), e que nenhum ritmo maior dá mais partes que um menor.
- **Palavra de apoio é exceção**, nunca requisito, e nunca se inventa um chunk para justificar uma.
- Não precisa ser perfeito. O Eduardo prefere fechar um mapa bom e melhorar com o uso.

**Como os mapas foram conferidos**

- `tools/check_map.py`: cada palavra oficial uma vez, blocos de 2 a 4.
- `tools/qa_map.py`: tamanho das partes em cada ritmo, parecidas no mesmo bloco, composta antes da simples.
- `skills/mandarinmaxxing/anchors/hsk-N.md` e `tools/check_anchors.py`: uma frase-âncora por bloco (660 blocos nos quatro níveis), usando todas as palavras do bloco e só vocabulário já ensinado no pior caso (jump start mais a própria aula). São a prova de que o bloco funciona e, desde 15/12/2026, as frases do índice do curso nas aulas sem chunk.
- Duas revisões independentes por nível. A segunda foi bloco por bloco, sem teto, com a frase ao lado: reescreveu mais de 40% das frases e reagrupou blocos em cerca de 50 aulas.
- Quatro ensaios da skill com aluno simulado: curso novo no HSK 2, retomada num segundo chat e fim do HSK 1 com passagem para o HSK 2 (duas vezes). Os buracos que apareceram nas instruções foram corrigidos no `SKILL.md` e no `lesson-format.md`.

**O que os mapas do HSK 2 a 4 ensinaram**

- **Cada nível tem jump start curto**, com as palavras de ligação dentro de aulas com tema (dar opinião, explicar por quê). Gramática central e palavras de uso geral vão para lá mesmo que caibam numa situação: 比, 得, 从, 着, 正, 地, 快 e 慢 no HSK 2; 把, 被 e 用 no HSK 3. O sinal de que uma palavra pede jump start é ela fazer falta nas frases-âncora de várias aulas.
- **A palavra simples vem antes da composta** quando as duas estão na mesma aula (考 antes de 考试). Entre aulas de ordem livre não dá para garantir.
- **Uma palavra de cada família por bloco.** Sinônimos, antônimos e séries (cores, pontos cardeais, 高温 / 低温 / 降温) ficam em blocos diferentes.
- **A lista oficial repete grafias** com sentido e pronúncia diferentes: 过 no HSK 2, 得 no HSK 3, 重 e 空 no HSK 4. Cada uma fica em uma aula, e o cabeçalho do mapa diz quais.
- **No máximo quatro partes por aula no ritmo 5.** Aula maior que isso é dividida em duas situações.
- **Sufixos e palavras presas** (子, 员, 性, 感, 者) vão depois das palavras que os contêm, para o aluno reconhecer o padrão.
- **Números de aula só mudam antes de publicar.** Depois de publicado, o número é para sempre. No HSK 1, já publicado, as correções trocaram palavras de bloco sem mudar o tamanho dos blocos, para os totais de partes não mudarem.
- **Frase que passa no script não é frase natural.** O conferidor só garante o vocabulário. Quem julga se a frase soa como chinês de verdade é um revisor que não a escreveu.
- **Faltas da lista oficial:** não há 切 (cortar) nem 杯 (copo, como classificador) nos níveis 1 a 4. São os casos típicos de palavra de apoio. Sobrenomes e cidades (陈 Chen, 刘 Liu, 北京 Pequim, 上海 Xangai) existem, na lista oficial de nomes próprios, fora das palavras: ver `docs/hsk3-analise.md`.

**Passo a passo**

1. Ler `syllabus/hsk-N.csv` e montar a lista de situações com as palavras de cada uma. O Eduardo não lê hanzi: mostre sempre o significado ao lado.
2. Montar os blocos e escrever o arquivo.
3. Rodar `python3 tools/check_map.py skills/mandarinmaxxing/maps/hsk-N.md`. Ele confere que cada palavra oficial aparece uma vez, que os blocos têm de 2 a 4 palavras, e aponta blocos só com substantivos, numerais ou classificadores, que costumam não formar frase.
4. Rodar `python3 tools/split_map.py skills/mandarinmaxxing/maps/hsk-N.md` para escrever as linhas `Split` e atualizar o número de aulas e o total de partes no cabeçalho. Depois, `python3 tools/qa_map.py` no mesmo arquivo: ele lista o tamanho das partes em cada ritmo, palavras parecidas no mesmo bloco e compostas antes da simples. Por fim, escrever `skills/mandarinmaxxing/anchors/hsk-N.md` (uma frase por bloco) e rodar `python3 tools/check_anchors.py N`; bloco sem frase natural é bloco a refazer.
5. Pedir a revisores independentes (subagentes que não viram o mapa nascer), em trechos de umas 20 aulas e sem teto de correções, para ler bloco por bloco com a frase ao lado. Cada um trabalha numa cópia e só entrega com os três conferidores passando.
6. Testar duas ou três aulas de verdade com o Eduardo antes de publicar.
7. Subir a versão em `plugin.json`, atualizar `release-notes.md` e o README (seção "What it covers"). No site, atualizar o FAQ "Which levels" e decidir se a seção 02 mostra os dois níveis.

## Outros projetos parecidos (pesquisa de novembro de 2026)

Ninguém faz o que a skill faz: a lista oficial inteira de cada nível, cada palavra uma vez, reorganizada num mapa fixo e conferido, com a aula dada no chat. O que existe:

- **New HSK Course (o livro oficial do HSK 3.0).** Também é situacional, com "dramas" de personagens em cenas reais. O HSK 1 tem 15 lições com as 300 palavras. Por isso o site não deve dizer que o livro é uma lista solta: a diferença é o jeito, reorganizado do nosso jeito (aulas curtas, blocos que formam frase, ritmo do aluno, grátis e melhorando aos poucos). O contraste "lista solta" ainda vale para o HSK Standard Course antigo.
- **Skills de agente (ClawHub/OpenClaw, para Claude Code):** chinese-tutor (conteúdo real empurrado em horários, sem lista do HSK, revisão de 1, 3, 7 e 14 aulas atrás, e propaganda de um app e de aulas no TikTok), Mandarin Chinese Daily Drill (sessão gerada na hora, sem progresso salvo), hsk-learning (controle de domínio e quizzes), xuezh (motor com CLI local) e chinese-learning-assistant (fluência para HSK 4 ou mais). Nenhuma funciona só subindo um ZIP no app do Claude.
- **Chunking Chinese.** É o mais próximo na ideia de chunks: combina chunks falando em voz alta, por nível do HSK e contexto. É pago (US$ 30 por mês) e não serve para iniciante.
- **Mandarin Temple** (curso completo de HSK com vozes de IA, pago), **LearnChinese.ai** (projeto pessoal que segue a ordem do livro), listas e PDFs "por tema" (categorias como cores e animais, que é a aula de categoria que o Eduardo rejeitou), e GPTs e prompts genéricos sem mapa nem progresso.
- **O que pegamos deles na 0.5.0:** a lista do que o aluno pode pedir (comandos do chinese-tutor), o fechamento da aula (o prompt russo "Laoshi" faz um diálogo a cada sete aulas) e a ponte para o Anki.
- **O que ficou de fora:** avaliação de fala (Chunking Chinese) e ajuste automático de nível (chinese-tutor). A fala exigiria reconhecimento de voz.

A prova: a lista da skill (syllabus de novembro de 2025) vale para as provas regulares do HSK 1 a 6 a partir de 13 de dezembro de 2026. Até 7 de novembro de 2026, as provas usavam o HSK 2.0.

## Regras

- Não inventar palavras nem números do HSK. Conferir contra o syllabus.
- Não prometer fluência, aprovação nem avaliação de pronúncia.
- Não prometer no site o que a skill ainda não faz.
