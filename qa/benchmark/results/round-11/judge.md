# Judge report · round 11

Standard: the skill folder `skills/mandarinmaxxing` (`SKILL.md`, `lesson-format.md`, `first-parts.md`, `audio.md`, `setup.md`, `levels.md`, `requests.md`). `check_plan.py` was run by me on each `plan.txt`; the tutor lines that are not in a plan (examples in feedback, improvised conversation lines) were run through the same script from a temporary copy outside the repository. No run has a character outside the met words.

## Scores

| Dimension | s18 first regular (HSK 1) | s16 HSK 2 lesson 3 | s19 pace 7, nine words | s17 HSK 3, audio | s9 HSK 4, audio |
|---|---|---|---|---|---|
| 1 Natural Mandarin | 4 | 4 | 4 | 4 | 4 |
| 2 Exercises as defined | 5 | 5 | 4 | 4 | 4 |
| 3 Round progression | 4 | 5 | 4 | 5 | 5 |
| 4 Only met words | 5 | 5 | 5 | 5 | 5 |
| 5 Corrections | 5 | 5 | 5 | 5 | 5 |
| 6 Listening | 5 (no audio, no reading) | 5 (no audio, no reading) | 5 (no audio, no reading) | 4 | 4 |
| 7 Flow and closing | 5 | 5 | 5 | 5 | 4 |
| 8 Session length | 4 (20–25 min) | 4 (30–40 min) | 3 (about 35 min for nine words) | 4 (40–45 min) | 5 (about 50 min) |
| **Total (of 40)** | **37** | **38** | **35** | **36** | **36** |
| 9 Level fit (not in total) | 5 | 5 | 5 | 5 | 5 |

What is new in this version, across the five runs:

- **No multiple choice and no reading step anywhere.** No exercise, hint or help offers answers to pick from. The three runs without audio end after round 3.
- **Rounds 2 and 3 work as written.** Every question asks for an answer plus one thing, every situation gives a goal and not the sentence, every run has one conversation in which the tutor's second line answers what the learner wrote.
- **The tutor's own lines are shown in Hanzi and pinyin with no translation** in all five runs, and the request "pode traduzir?" is met in all five.
- **Free answers are corrected as the skill says** in all five: too short is asked for the rest in one line, the answer without the part's word is accepted and asked once for a version with the word, "I don't know" in round 2 gets help before any answer (s16 T32).
- The weak points are the Mandarin bent to carry a word (dimension 1, all runs), tasks that repeat a move inside the part, and the items sent to `--missed`.

---

## s18-first-regular (HSK 1, lesson 3 part 1, 23 words met, no audio)

`check_plan.py`: OK, 28 lines; advice on 做饭 only (做 and 饭 are met, the compound is transparent).

**1 Natural Mandarin: 4.** Nothing is wrong; three lines are off in register or scene.

- T16 round 1 · 1 `对不起，您叫什么名字？` To someone addressed as 您 a mainland speaker says `请问，您贵姓？` or `您怎么称呼？`; and 对不起 is an apology, not "excuse me" (the part's own 请问 is the word for that). Forced: 姓, 贵 and 怎么 are not met. Unforced part: the opener should be 请问, not 对不起.
- T22 round 1 · 4 `您好！请问，您叫什么名字？您想喝茶吗？` Same 您 + 叫什么名字 mismatch (forced). Asking the name and then offering tea in one breath is three glued sentences more than a line someone says.
- T34 reference `你好！请问，你想喝什么？` to a visitor at home: 请问 is counter talk. Fix: `你好！你想喝什么？` Not forced by the met words; caused by the count of three round lines for 请问. The tutor rightly asked only for 什么 at T36.
- T42 `你好！你想喝茶吗？` as the first words of a stranger opening the door. Abrupt; forced by the need for a yes/no opener from 23 words.
- T44 `没关系。我叫王明。你想喝什么？` Acceptable; `好。` would be more usual than 没关系 after "我不喝茶，谢谢".

**2 Exercises: 5.** Review prompts are things people say (T10 "Quero beber água, você quer?"). Round 2: "Responda e devolva a pergunta" (T24), "Responda e diga também do que você não gosta" (T28); situations give only a goal (T32 "combine com ela o que pedir para as duas"). No options offered anywhere.

**3 Round progression: 4.** Translation, then deciding, then linked pieces and a two-turn conversation whose second line follows the learner's "no" (T44). But `…叫什么名字？` is the answer or part of it in the chunk, round 1 · 1, round 1 · 4, round 2 · 1, round 3 · 1 and the conversation: six times. Round 3 · 1 (T38) is the round 2 · 1 answer plus 你好. Round 1 · 2 is five characters. With four new words the skill's own rule ("When the met words can't make that many different natural prompts, give fewer") called for fewer exercises.

**4 Only met words: 5.** Nothing outside the met words, including `我不要茶` (T8) and the unplanned conversation lines.

**5 Corrections: 5.** T6 one fix line for the missing 吗, corrected sentence on two lines. T8 answers the order question in two sentences with an example. T10 pinyin confirmed with Hanzi, keyboard reminder once. T14 "I don't know": answer plus one line of help, no blockquote. T26 "Falta devolver a pergunta." T30 translates the tutor's line. T36 "Agora uma versão com **什么**". T40 corrects 名 to 名字 (strict: `你叫什么名？` is heard in casual speech, but defensible for a learner who has only 名字).

**6 Listening: 5.** Audio is `none`; the part ends after round 3 with no reading.

**7 Flow and closing: 5.** Review, table, chunks, three rounds, close. T46: "Próxima vez: HSK 1, Aula 3, parte 2. Quer começar a próxima parte agora?" No comment on the division.

**8 Session length: 4.** 18 exercises of short sentences: 20 to 25 minutes. Short, right for the third lesson of HSK 1, and the next part is offered.

**9 Level fit: 5.** The review uses two-clause sentences from the 23 words (`对不起，我不喜欢喝茶。`), not bare words.

**Verdict.** The learner leaves able to ask and give a name and to ask "what" questions, having decided what to say in six of eleven round exercises, which is a lot for 27 words. The cost is one sentence asked six times. The change that would help most: in `SKILL.md`, make the "new frame" rule cover rounds 2 and 3 and say that an early regular part gives fewer exercises rather than the same question in new scenery.

---

## s16-hsk2-lesson3 (HSK 2, lesson 3 part 1, no audio)

`check_plan.py`: OK, 33 lines; advice on 点 only.

**1 Natural Mandarin: 4.**

- T26 `你吃饭时看手机吗？` Spoken, a person says `你吃饭的时候看手机吗？`. 时 is the written form, as the tutor's own usage note says ("mais comum na escrita"). Caused by the count for 时, not by the met words: 的时候 is met.
- T30 reference `不好意思，我已经吃完晚饭了，明天一起吃吧。` For "I've already eaten" people say `我已经吃过了` or `我已经吃了`; 吃完晚饭了 means "I have finished dinner". Bent to carry 完. T34 then praises it: "Isso, ficou natural."
- T36 `你的工作忙吗？` More natural: `你工作忙吗？`
- T20 `…我上大学时去过一次…` Fine in writing; aloud `上大学的时候`.
- T48 `太好了！这个电影你看过吗？` Natural as a line; slightly odd to a friend one is about to see that film with, but possible.
- Everything else is good, in particular `我还没写完，请再等我十分钟。` and `喂，电影七点开始，你下班了吗？`.

**2 Exercises: 5.** Questions: "Responda e diga quantas vezes" (T22), "…por quê" (T26), "…a que horas você sai. Se não trabalha, pode inventar" (T34), with one follow-up without counter (T36). Situations state who and what for, never the form (T38: "Você ainda está no meio do livro. Responda a ela e combine a devolução"). Help at T32 is context plus the start of the sentence, which the skill allows.

**3 Round progression: 5.** Round 1 goes from `你看过这个电影吗？` to two connected sentences (T20). Round 2 makes the learner decide; round 3 has two three-piece situations and a conversation where the tutor takes the "already left work" branch (T48). All tasks need 过, 完, 已经, 次 or 开始.

**4 Only met words: 5.** One note: the T38 reference `下星期给你` uses 下 as "next", while 下 was taught as "under" (1-15.3). The script cannot see senses.

**5 Corrections: 5.** T6, T12, T44 follow the format with one fix line each. T14 gives the answer with one line of help. T20 accepts 汉语课 for 中文课. T24 "Falta dizer quantas vezes." T28 translates and adds what 时 does. T32 helps before any answer. T40 "Agora diga a mesma coisa com **完**." The 过 question missed at T13 is brought back in the reworked round 1 · 5 (T20), as "After a correction" asks.

**6 Listening: 5.** Audio is `none`; the part ends after round 3 with no reading.

**7 Flow and closing: 5.** T50: "Da próxima vez: HSK 2, Aula 3, parte 2. Quer começar a parte 2 agora?"

**8 Session length: 4.** 18 exercises with long sentences: 30 to 40 minutes. Under the hour; the next part is offered.

**9 Level fit: 5.** Review 1 is `我想跟你们一起去看电影，但是我明天要去公司。`: the level of round 2.

**Verdict.** The best run of the five: the learner uses 过 and 完 in questions, refusals and a phone call, and every correction is brought back. The change that would help most: a rule for a new word that lives in writing (时), so that it is not put into spoken questions to reach three lines.

---

## s19-pace7-big (HSK 2, lesson 5, nine new words, no audio)

`check_plan.py`: OK, 32 lines; advice that 妻子 and 姓名 are in two round lines each (advice only at eight words or more), and on 点.

**1 Natural Mandarin: 4.**

- T44 `你好！我是王老师的妻子。这位是你丈夫吗？` Nobody says 妻子 or 丈夫 at a party: `我是王老师的爱人。这位是你先生吗？` (or 老公/老婆 among friends). 妻子 and 丈夫 are words for forms, news and writing. Forced by the vocabulary only in part: the part's words are these two, but nothing obliged the tutor to put them in a spoken line of its own.
- T46, T48 `你丈夫做什么工作？` and `我丈夫也很忙。` Same register; `你先生`/`我先生`, `你爱人`/`我爱人`.
- T40 reference `这是我哥哥和他妻子。` Said aloud: `这是我哥哥和我嫂子` (嫂子 not met) or `和他爱人`. Forced.
- T32 reference `…这位是王女士，她从中国来。` Better `她是从中国来的`. Reference only.
- T14 chunk `请告诉我您的姓名。` Stiff, but it is counter language and the usage note says so. Good.
- T18 `她丈夫高兴地给我们介绍了他的家人。` Correct, bookish; the second sentence of the part built around 高兴地 (after review 6).
- Good: `我爷爷八十岁了，还自己做饭。`, `我奶奶不会写字，所以我帮她写姓名和电话。`, `您贵姓？我姓王。` with 贵姓 listed as an extra word.

**2 Exercises: 4.**

- Questions and situations are as defined. T34 is a model situation: "Consiga dele os dados de que precisa para a ficha."
- T36 puts two questions in the tutor's line and then asks for a third thing ("Responda às duas perguntas e diga quando você come isso"): overloaded.
- T44: the conversation assumes the learner has a husband ("com um homem ao seu lado", then `你丈夫做什么工作？`). Round 3 · 2 handled this properly ("com seu marido ou sua esposa"); the conversation did not, and gives no "pode inventar".
- T38: the fixed reply said `她做的饺子` and the tutor asked for "uma versão com **奶奶**". The tutor's question had just named 奶奶, so 她 is the right word; the skill's rule produced a request no teacher would make.

**3 Round progression: 4.** The shape is right, and the conversation runs three turns with a second line that fits the learner's "no" (T46). But nine new words get 13 round exercises: the learner writes 妻子 in one answer only (T41), 姓名 twice, 姓 twice. The numbers in the brief are the same as for a five-word part.

**4 Only met words: 5.** 贵姓 is on the `SUPPORT` line and shown under the table with pinyin and meaning. `我从星期一到星期五上课。` (T8) is met.

**5 Corrections: 5.** T6 one line for the missing 吧. T12 accepts the swapped halves: "Dar o motivo primeiro e o pedido depois também é natural", exactly "never what is merely different". T14, T24, T26, T30, T44 as the format asks. One doubt at the close: `--missed "自己做饭"` although the learner wrote it unaided at T21; the only event was a request to translate the tutor's line at T29.

**6 Listening: 5.** Audio is `none`; the part ends after round 3 with no reading.

**7 Flow and closing: 5.** Title without "parte 1 de 1". T50: "A Aula 5 está completa. Próxima vez: HSK 2, Aula 6, parte 1. Quer começar agora?" (single-part lesson, so the next part is the right offer). "a conversa ficou natural do começo ao fim" is filler.

**8 Session length: 3.** 19 exercises, about 35 minutes, for nine new words. It is both under the hour and too thin per word.

**9 Level fit: 5.** Review 1: `我给他打电话的时候，他正跟朋友吃饭呢。`

**Verdict.** The learner can introduce someone and ask a surname, and the situations are the best written of the five. But the tutor speaks in 妻子 and 丈夫 as if they were everyday words, and nine words pass in thirteen exercises. The change that would help most: have the round counts grow with the number of new words (in `course.py`'s brief), and say in `SKILL.md` that a formal word is practised where it is used, not in the tutor's spoken lines.

---

## s17-hsk3-mid (HSK 3, lesson 18 part 1, audio)

`check_plan.py`: OK, 34 lines; advice on 还 and 会.

**1 Natural Mandarin: 4.**

- T24 `我以为卡丢在商场了，其实它一直在我的大衣里。` Drop 它 and name the place: `其实一直在我大衣口袋里`. 口袋 is not met, so 大衣里 is forced; 它 is not.
- T34 reference `你好，我没有手机，这里可以刷卡吗？` 我没有手机 says "I don't own a phone"; the meaning wanted is `我没带手机`. 带 is not yet met in this course (HSK 3, later lesson): forced. A met-word fix: `我的手机不在这儿`.
- T36 reference `对不起，我以为你是我的邻居，你们长得很像。` Fine; people would open with 不好意思 and say `我认错人了` (认错 not met).
- T42 reference `…我们的手机一样。` Better `我们的手机一模一样` / `长得一样`. Minor.
- T46 reference `不是，是饭馆的人看见的` The natural verb is 捡到 or 找到; 看见 is forced only if 捡 is unmet, and 找到 was available.
- Chunk `我把手机丢在出租车上了。` Said and understood; the commonest verb is 落 (là), not in the list. Acceptable.
- Good and idiomatic: the whole review, `别着急，你的卡没丢，在桌子上呢。`, `你的手机是在哪儿丢的？`, the improvised `那你得谢谢他们！下次别再丢了。` (T48), all four dictation lines.
- Narration: natural throughout. `我用爱人的手机给自己打电话` is exactly right.

**2 Exercises: 4.** Questions: "Responda e diga onde ou quando foi. Se nunca perdeu, pode inventar" (T26). Situations give goals only: "Resolva com o vendedor" (T34). The flaw: round 2 · 4 (T36, "Desfaça o mal-entendido com ele") and round 3 · 2 (T42, "Desfaça a confusão com ele") are the same task, and both answers are `对不起，我以为…`. Review 8 carries a parenthesis in the prompt ("dois jin (1 kg)").

**3 Round progression: 5.** Round 1 ends on `我以为…，其实…`. Round 3 · 1 asks for three linked facts at a lost-property desk. The conversation takes the "found it" branch, corrects the learner's second turn and still closes with a line that answers it: `那你得谢谢他们！下次别再丢了。` (T48).

**4 Only met words: 5.** The improvised lines at T8 and T48 are met. 刷卡 uses 刷 in a new sense, and the chunk gives the breakdown line for it.

**5 Corrections: 5.** T6 (为 for 为了) one fix line. T10 pinyin confirmed with Hanzi, plus the reading *děi*. T12 treats the swapped halves as "right meaning, less natural" without calling it wrong. T19 accepts 可是 for 但是 silently. T26 corrects the order and explains why 它 needs its referent first. T28, T32, T38 follow the free-answer rules. T48 corrects inside the conversation, then gives the next line. At the close, `--missed "不是，是饭馆的人看见的"` stores a whole sentence of one exercise: the next review cannot do anything natural with it.

**6 Listening: 4.**

- Dictation (T48): four separate one-speaker sentences at round 1 level, none repeating a chunk or prompt. Not answered; the tutor shows the script with pinyin and meaning and adds nothing to `--missed`, as the skill says.
- Narration (T50): first person, one speaker, about 30 seconds, four questions before the clip, answers asked together and marked one by one, script shown only afterwards.
- Two points off the letter of `audio.md`: `一个男人说，他是开出租车的，我的手机在他的车上` reports another person's words ("never quotes anyone": indirect, but it is the one place the single voice speaks for someone else); and the scene is not "new to the part": phone lost between a taxi and a restaurant is the chunk at T18 and the conversation at T44–T48, with the two places swapped.

**7 Flow and closing: 5.** T52: "Próxima vez: HSK 3, Aula 18, parte 2. Quer começar a parte 2 agora?"

**8 Session length: 4.** 21 exercises and two clips: 40 to 45 minutes. Eight review prompts against three new words.

**9 Level fit: 5.** Review 4: `我的脚疼了两天了，明天得去医院检查一下。`

**Verdict.** A solid HSK 3 sitting: 丢, 卡 and 以为 are used in a shop, at a lost-property desk and in a real exchange, and the audio is sound. The change that would help most: forbid a round 2 or 3 task, and the narration, from repeating a move or a story already used in the part.

---

## s9-hsk4-mid (HSK 4, lesson 28 part 1, audio)

`check_plan.py`: OK, 38 lines; advice on 一身 (meant as the parts, taught that way), 个人 and 大多 (false alarms inside 一个人 and 大多了).

**1 Natural Mandarin: 4.**

- T14 review 7 `这个洗衣机一使用就发出奇怪的声音，恐怕得找人修理。` 一使用 is manual language. A person says `这台洗衣机一用就有怪声，恐怕得找人来修。` Not forced by met words (用, 修 are met): caused by the brief's older word 使用 and the review word 发出.
- T18 `他力气很大，这么重的箱子一个人就能拿上楼。` A heavy box is 搬, not 拿: `…一个人就能搬上楼`. 搬 is HSK 3, so it is met. Not forced.
- T32 reference `因为流汗以后身体会觉得很轻松。` The body does not 觉得: `流汗以后身体会很轻松` or `会觉得很轻松`. It breaks the skill's own "a subject that can really do the verb".
- T8 review 4 `我父亲以前每天吸烟，现在完全不吸了。` Correct, written register (aloud 抽烟, `一根都不抽了`). Tied to the review word 吸.
- T50 dictation 5 `他刚跑完，一身都是汗。` Usual: `一身汗` / `满身是汗` / `浑身都是汗`. Marginal.
- T48 `那很好！` Slightly translated; `那挺好的` / `太好了`.
- Good: `你怎么穿着皮鞋来健身房？`, `你怎么出了一身汗？刚才去健身了吗？`, `明白了。那我们今天慢慢练，流一点儿汗就行。`, and the narration, which is natural from start to end (`我连饭都不想做，洗了澡就睡了`).

**2 Exercises: 4.**

- T30 and T36: the "one more thing" is already inside the tutor's Mandarin (`…是好事吗？为什么？` then "Responda, e diga por quê"; `…是什么时候？当时你在做什么？` then "diga o que você estava fazendo"). The line doubles the instruction and the learner answers two questions in Mandarin, not one question plus something of their own.
- T42 round 3 · 1 lists the content in order ("o que você pretendia fazer, o que o treinador mandou e como você terminou"): still a goal, but close to dictating `本来…可是…`.
- Review 7 is a sentence built to hold two list words (see dimension 1).
- Situations T34 and T38 are good: the learner must take a side, or say how they feel, with no form given.

**3 Round progression: 5.** Round 1 from one question to a three-clause sentence (T24). Round 2 asks for an opinion (T34). Round 3 has two three-piece accounts and a conversation where the tutor follows the learner's "I used to go" with `你现在为什么想重新开始？` (T48).

**4 Only met words: 5.** `由于价格太高，我只好暂时不买。` (T8) is met.

**5 Corrections: 5.** T6 accepts 见面时间 without 的 ("também é natural"). T12 accepts the inverted halves. T38 accepts `我去爬山` without 了. T26 and T46 correct only the order, one line each, and the first is brought back in a reworked round 3 · 1 (T42–T44). T40 "é isso mesmo que se diria. Agora diga de novo usando **力气**." At the close, `--missed "身体不太好所以去健身房"` is not something anyone says and hides what went wrong (所以 after the reason).

**6 Listening: 4.**

- Dictation: five one-speaker sentences, none a chunk or prompt of the part; full script with pinyin and meaning after the answer.
- Narration: first person, no listener addressed, nobody quoted, about 30 seconds, script hidden until the answers.
- Off the letter: the questions come after the clip in the message (`audio.md`: "so the learner reads them first"); question 3 asks the meaning of `一点儿力气都没有了`, a chunk already translated in the table message, so it tests nothing "in context"; and the scene is round 3 · 1 again (the coach made me train, I sweated, no strength left), not "new to the part".

**7 Flow and closing: 4.** Order and close are right (T54: "Na próxima: HSK 4, Aula 28, parte 2. Quer começar a parte 2 agora?"). "Diga em mandarim." is repeated before round 3 (T42) against "and nowhere else"; "Boa conversa, as duas respostas estavam certas." (T50) is commentary.

**8 Session length: 5.** 22 exercises with long sentences and two clips: about 50 minutes.

**9 Level fit: 5.** Review 3: `由于一直下雨，比赛不得不暂时停止。`

**Verdict.** The learner gets an hour-sized HSK 4 sitting with opinion questions and an accurate, tolerant corrector. What lets it down is a handful of sentences written around a list word (使用, 发出, 吸) and a narration that retells round 3. The change that would help most: let the tutor skip a review or older word when the only sentence that holds it is one nobody says.

---

## Cross-run summary

### Problems in more than one run

1. **Sentences bent to carry a word, usually a written-register one** (all five). s18 请问 to a guest at home; s16 时 in a spoken question and 吃完晚饭了 for "already ate"; s19 妻子 and 丈夫 in the tutor's party talk; s17 我没有手机; s9 一使用就发出奇怪的声音 and 吸烟. In most cases the met words did allow the natural sentence; the pressure came from "every new word in at least three round lines", from "one prompt per word" in the review, and from the older-word lines. The skill says naturalness comes first but gives no way out for a word that lives in writing.
2. **The same task twice in a part** (s18, s17, s9, and s19 with 高兴地). s18 asks the name six times; s17 has two "undo the mix-up" situations; s9's round 3 · 1 and its narration tell one story; s17's narration reuses the taxi and the restaurant. "A new frame" is written only for translation prompts, and `check_plan.py` only catches identical strings.
3. **Junk in `--missed`** (s16, s17, s19, s9). `吃饭时` and `自己做饭` were stored because the learner asked for a translation of the tutor's line; `不是，是饭馆的人看见的` and `身体不太好所以去健身房` are sentences of one exercise, not reusable chunks. The next review has to build a prompt around them. Runs disagree on whether a translation request is a miss (s16 and s19 yes; s18, s17, s9 no).
4. **Round 2 questions that already contain the extra thing** (s9 T30 and T36, s19 T36). The tutor writes two questions in Mandarin and then repeats the second one as the instruction.
5. **Praise for the tutor's own reference and closing commentary** (s16 T34 "ficou natural", s19 T50, s9 T50). Small, but the skill asks for brief feedback and no summary.
6. **The instruction line** (all five write "Traduza para o mandarim" in the review and again in round 1; s9 repeats "Diga em mandarim"; each run invents its own way to announce the conversation). `lesson-format.md` reads both ways.
7. **Length under the target** (s18, s16, s19, s17 run 20 to 45 minutes). The round counts in the brief do not follow the number of new words: nine words and three words both get about a dozen round exercises, and s17 has eight review prompts for three new words.
8. **Narration scene not new to the part** (s17, s9), see 2. s9 also places the questions after the clip.

### Problems seen once

- s19: the conversation assumes the learner has a husband.
- s19: "uma versão com 奶奶" asked of an answer where 她 was the right word.
- s9: 拿上楼 for a heavy box (搬), 身体会觉得.
- s17: indirect report of another person's words in the narration.
- s18: 对不起 used as "excuse me" in the part that teaches 请问.
- s16: 下 as "next" in a reference while only "under" was taught.

### The three changes I would make first

**1. `SKILL.md`, the paragraph "Naturalness comes before every count."** Line to change:

> "Never repeat a prompt, pad one, or bend a sentence to reach a number or to fit in a word."

Add after it: "This holds for the review words, the older words and the count of three round lines. A word that lives in writing or on forms (时, 姓名, 妻子, 使用) is practised where it is used: a notice, a form, a written message. In a spoken line, yours included, use the everyday word the learner has (的时候, 名字, 用), and say so in the usage note. When the only sentence that holds a listed word is one nobody says, leave the word out." This targets the dimension 1 losses in all five runs.

**2. `SKILL.md`, round 3 paragraph.** Line to change:

> "Build rounds 2 and 3 so the task needs this part's words, and mix in structures of earlier parts."

Change to: "Build rounds 2 and 3 so the task needs this part's words, and mix in structures of earlier parts. No two tasks of a part ask for the same move (ask a name, undo a mix-up, tell how the gym went), and the narration does not retell one of them; when the words allow fewer different tasks, give fewer. A question of yours is one question: what the learner adds is asked in their language, never as a second question in your line. A task never assumes something about the learner (a husband, a job) without 'you can make it up'." This covers problems 2, 4 and 8 and the s19 conversation.

**3. `SKILL.md`, "Closing a part".** Line to change:

> "For a slip of word order or grammar, give the short chunk as it should be said."

Change to: "For a slip of word order or grammar, give the pattern in a few characters (本来…可是…, 那儿的菜, 原因，所以…), never a sentence of the exercise. Asking you to translate your line, being asked for the rest of an answer, or being asked for a version with a named word is not a miss." This fixes the reinforce list in four runs and removes the disagreement between runs.

A fourth, outside these two files: have `course.py part` scale the round counts with the number of new words (s19), and reword `lesson-format.md`'s "before the first exercise of each kind, and nowhere else" so that it says plainly whether round 1 repeats the review's line and how the conversation is announced.
