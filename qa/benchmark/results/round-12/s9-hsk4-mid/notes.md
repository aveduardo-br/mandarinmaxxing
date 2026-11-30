# Notes · round 12 · s9-hsk4-mid

HSK 4 · Lesson 28 (Na academia) · part 1 of 3 · course with audio (ElevenLabs, voice Sarah) · language Português.

Files read, in order: `SKILL.md`, `runner-fixed.md`, `student.py`, `course/course.md`, `lesson-format.md` (before the first lesson message), `audio.md` (Audio names a provider). Not read: `first-parts.md` (brief says `EARLY PART: no`), `setup.md`, `requests.md`, `levels.md`, `maps/`, `check_plan.py` source, `course.py` source, `web/`. Single words were looked up in `syllabus/hsk-*.csv` with grep.

## Scripts run, with output

1. `python3 skills/mandarinmaxxing/course.py part <out>/course/course.md <out>/plan.txt`

```
NOTE: the lesson names in the file are still in English. Translate them into Português in the Lessons list (the names only), put the file back, and use the translated name.
PART: HSK 4 · Lesson 28 · At the gym · part 1 of 3
NEW WORDS, in blocks that work together: 健身 教练 力气 | 健身房 汗 流 身
REVIEW: one prompt per word of 4-27.3: 重新 定 停止 吸 烟 响 发出
OLDER WORDS: use one from each line, the one that fits a sentence best:
  3 back (4-27.1): 使用 or 说明书
  7 back (4-25.3): 重 or 共同
  14 back (4-23.1): 寄 or 扫码
  30 back (4-17.2): 皮鞋 or 袜子
  60 back (4-08.2): 懒 or 粗心
EARLY PART: no (1471 words met before this part)
ROUNDS: round 1, 5 translations, with every new word in one of them; round 2, 5 questions and situations; round 3, 5 exercises, two of them conversations (round 1 can go up to 7 when the words have that many different sentences); every new word in at least three round lines of the plan
LAST STEP: with audio, the dictation, and the narration when the met words carry it (audio.md); without audio, the part ends after round 3, whose last conversation is the long one
AT THE CLOSE: run `course.py close <course.md>`, with --missed and --recovered for the items to reinforce
PLAN HEADER written to .../plan.txt: add a SUPPORT or NAMES line above DONE if the part needs one, and the plan lines at the end.
```

2. Did what the NOTE asked: translated the 56 lesson names in the Lessons list of `course/course.md` (names only, by a small script; nothing else in the file touched). Then `python3 course.py check <course.md>` → `OK: the course file is consistent.`

3. `python3 course.py part ...` a second time (to see the translated title; I piped it to `head -3`, so Python ended with a harmless `BrokenPipeError` after writing the header). First lines: `PART: HSK 4 · Lesson 28 · Na academia · part 1 of 3`. The plan lines were added after this run, so nothing was lost, but see problem 2 below.

4. `python3 check_plan.py plan.txt`, attempt 1 (Mandarin lines only) → exit 1:

```
NOT MET (rewrite the sentence, or list the word as a support word):
  火  in review: 厨房里忽然都是烟，原来是我忘了关火。
  台  in review: 这台洗衣机一开就发出很奇怪的声音，你最好仔细看看说明书。
  湿  in round1: 外面太热了，我才走了十分钟就流了很多汗，身上都湿了。
  样  in round2: 你觉得好教练应该是什么样的？
  儿  in round3: 你怎么了？是不是工作太忙了？去流点儿汗，心情会好很多。
  儿  in round3: 很好！今天先跑二十分钟，流点儿汗。
CHECK (advice only, the plan does not fail on these):
  一身: met words cover it, but it is also a word not met yet. Keep it only if you mean the parts. In: 出了一身汗 (and 2 more lines)
  个人: met words cover it, but it is also a word not met yet. Keep it only if you mean the parts. In: 我觉得你应该请一个教练，刚开始一个人健身很难坚持。
```

5. `check_plan.py`, attempt 2 (six lines rewritten) → exit 0, **passed**:

```
CHECK (advice only, the plan does not fail on these):
  一身: ... In: 出了一身汗 (and 2 more lines)
  个人: ... In: 我觉得你应该请一个教练，刚开始一个人健身很难坚持。
OK: 45 lines, every character met, every new word in three round lines or more.
```

6. After the `prompt:` lines and the two in-lesson reworks were written into the plan, two more sanity runs (not part of the "twice at most"). The first failed only because I had left two remark lines that contained Hanzi: `... has Hanzi and no label this script knows`. With the Hanzi removed from the remarks: same `OK: 45 lines ...` as above.

7. `student.py N "<expected>"` for N = 1 to 25 (outputs are the student turns of the transcript; N = 10 and N = 19 were run again after the reworks; N = 14, 15, 18, 20 were replaced by the runner's fixed replies; N = 23 printed `没有，这是我第一次来健身。` and was replaced by the reference because the task says the second conversation is answered with the reference).

8. `python3 course.py close <course.md> --missed "响,可是,的时候"` → exit 0:

```
CLOSED: 4-28.1 | 健身 教练 力气 健身房 汗 流 身
SAVED to .../course/course.md: Next is `Lesson 28, part 2 of 3`. Put this file back where the course is kept.
TO REINFORCE: 响, 可是, 的时候
```

Read the kept file again: `Next: Lesson 28, part 2 of 3`, `To reinforce: 响, 可是, 的时候`, last Done line `4-28.1 | 健身 教练 力气 健身房 汗 流 身`.

## Exercises per step, learner messages, minutes

| Step | Exercises | Learner messages | Minutes (real learner, typing Hanzi) |
|---|---|---|---|
| Opening message | – | 1 | – |
| Revisão | 7 | 7 | 9 (full two-clause HSK 4 sentences, about 75 s each, plus reading three corrections) |
| Vocabulary (table, 4 notes, 4 chunks) | – | – | 4 |
| Bateria 1 | 6 (brief aims at 5, allows 7) | 6 | 9 |
| Bateria 2 | 5 (3 questions, 2 situations), plus 1 follow-up | 9 | 10 |
| Bateria 3 | 5 (3 situations, 2 conversations of 3 learner turns) | 9 | 13 |
| Ditado 1 | 1 clip, 4 sentences | 1 | 4 |
| Áudio 1 (narration, about 30 s, 5 questions) | 1 | 1 | 6 |
| Close | – | 0 | 1 |
| **Total** | **25** | **34** | **about 56** |

The skill's target ("it aims at about an hour later on") is met with seven new words only because the listening step has two clips. Without audio the same part would be about 45 minutes.

## Where the skill's text was unclear, silent or contradictory

1. **The new word 身 against the check's own advice.** `SKILL.md`: "A word that is natural on its own is used on its own at least once (站 in 坐两站, not only in 地铁站)". For 身 the only everyday uses outside 健身/身体 are 一身汗 and 身上. `check_plan.py` then prints `一身: met words cover it, but it is also a word not met yet. Keep it only if you mean the parts`, and `SKILL.md` says such a stretch "is a miss unless you mean the two words". 一身 is in the syllabus as an HSK 6 noun, and in 出了一身汗 it is arguably exactly that word. So the natural chunk for a word of this part is, by the letter, a miss. I kept it and gave a breakdown (一 + 身). The skill should say that a stretch made with a new word of the part in its normal use is fine.

2. **The brief gives no meaning or sense for the new words, and the skill forbids the place where they are.** `SKILL.md`: "You don't need to read `maps/`: `course.py` reads them for you." The brief prints only `健身 教练 力气 | 健身房 汗 流 身`. For 身 (body? measure for a suit of clothes? 一身?) and 流 (flow of sweat, of water, of people?) the tutor has to guess which sense the lesson intends and write the table's meaning column alone. The CSV gives pinyin and part of speech only. I wrote "corpo; o corpo inteiro de (suor, água)" for 身; another run may well teach it as "measure word for clothes". This is a real source of variation between tutors.

3. **`course.py part` writes the plan header every time it runs.** `SKILL.md`: "Before it, run `python3 course.py part <course.md> plan.txt`". The NOTE made me translate the lesson names and run the command again to get the title in Portuguese; a tutor who had already written plan lines would lose them, or get a second header. The skill does not say whether to re-run `part` after translating the names, nor that a second run overwrites the file.

4. **Translating 56 lesson names before a "próxima aula".** The NOTE "Translate them into Português in the Lessons list (the names only), put the file back" is the one hand edit `SKILL.md` allows ("never edit that file by hand, except to translate the names and labels it asks you to"), but there is no command for it, no rule for what a hand edit may break, and nothing tells the tutor to run `course.py check` afterwards (I did). It also adds a long silent step before the first message of a level 4 learner who only asked for the next lesson. The title word "of" in "part 1 of 3" has no entry in Labels either; I wrote "parte 1 de 3".

5. **What goes in `--missed` when the mistake is not a word.** `SKILL.md`: "Give a word, or a pattern of a few characters with no comma (虽然…但是…, 那儿的菜), never a sentence of an exercise." The fixed student's mistakes at N = 12 (clauses in the wrong order around 可是) and N = 16 (的 left out of 的时候) are neither. Following the text literally I closed with `--missed "响,可是,的时候"`, so an HSK 4 course now has two HSK 1–2 items in To reinforce, and the next review will write "full sentences at the level of the course" for 可是 and 的时候, which cannot test the order mistake that put them there. The skill needs a rule: an order slip or a dropped particle in an otherwise right sentence is corrected and not logged, or is logged as a pattern.

6. **"After a correction, bring the item back once" against rounds 2 and 3.** `SKILL.md`: "rework one still to come, in a new frame, and never add an exercise or force the item into a sentence", and for situations: "never the sentence or the structure to use". Once round 1 is over, every exercise left is free, so there is no way to make the learner produce a given word without either naming it or bending the situation. For 请教练 (help given in Bateria 2 · 2) I reworked the situation of Bateria 3 · 1 so that hiring a trainer was one of the goals; that is close to forcing. For 响, 可是 and 的时候 nothing fitted, so they went to `--missed`. The rule works for round 1 only; the skill should say so, or say that in rounds 2 and 3 the item comes back in the tutor's own line.

7. **Is a reworked exercise checked again?** "Rewrite what it reports and run it again, twice at most" covers planning. For a prompt reworked during the part the skill says only "Check the pair before it goes into the plan, and again for any prompt you write during the part". Whether `check_plan.py` should be run on the reworked line is not said; I checked the new words by hand in the syllabus and ran the script once more at the end. Related: any remark line in `plan.txt` that contains Hanzi fails the script (`has Hanzi and no label this script knows`), so the plan cannot record "this line was reworked from X" in Mandarin.

8. **The count "every new word in at least three round lines".** The script counts the tutor's own lines of rounds 2 and 3 and, it seems, a word inside a longer word (身 inside 健身 and 健身房; 健身 inside 健身房). With that, 身 passes with any plan about a gym, while the learner may write 身 as its own word once or never. In this plan the learner writes 身 outside 健身/健身房/身体 three times (身上, 一身汗 twice), but only because I counted by hand.

9. **Round 1 size.** The brief says "round 1, 5 translations, with every new word in one of them" for seven new words, then "(round 1 can go up to 7 when the words have that many different sentences)". With seven words and "the learner writes each new word at least once" I needed six; five would have forced three new words into one sentence. The number 5 looks derived from the pace, not from the word count.

10. **"When the answer opens something, follow up once"** does not say whether this is once per exercise, once per round, or how many follow-ups a round of five should have. I gave one in the whole round (after Bateria 2 · 3). A follow-up after an "asked for the rest" exchange would make three learner messages for one exercise; nothing says whether that is wanted.

11. **Listening rules pull against each other with a small word set.** `audio.md`: "No sentence repeats a chunk or a prompt of the part", narration "in a concrete scene that is new to the part"; `SKILL.md`: "the audio doesn't retell one", and step 4: "with every new word that fits". Seven gym words leave few scenes: after 16 round exercises about going to the gym, sweating and being out of strength, a narration that holds 健身房, 教练, 流汗 and 力气 and retells nothing is hard. Mine (the father who started at sixty) still repeats the "patient trainer" idea of Bateria 2 · 5.

12. **Where the narration's script goes.** `audio.md`: "Show it, with pinyin and meaning, only after the learner answers". `lesson-format.md` on the close: "One short message after the last exercise; it can share a message with the feedback on it" and "No summary of the part". After the narration the feedback, the full script (three paragraphs) and the close are one message, which is not short. Also `audio.md` says for the dictation "For each wrong sentence give the blockquote and the fix line, then show the full script once": with no wrong sentence it is not clear the script is still shown; I showed it.

13. **Order of the close.** `SKILL.md` step 5: "Run the close, put the file back, then send the closing message", while the feedback on the last exercise shares that message. So the close has to run after the learner's last answer and before any feedback is sent; fine in a coding agent, but the skill never says that the marks of the last answer are decided before the close runs (they feed `--missed`).

14. **First clip and the voice.** `audio.md`: "On the first clip of a course, choose the voice and save it with `course.py audio`". The course file already says `voice Sarah`, and nothing tells the tutor how to know whether a clip is the first of the course. I used Sarah and ran nothing.

15. **The usage of 健身 as a separable verb is taught nowhere by the template.** My own line in the last conversation uses 健过身. `lesson-format.md` allows a usage note "for a word that needs a pattern", so I added one, but the chunk rule ("A new word that is a structure ... is shown in two forms") does not cover separable verbs, and the learner meets 健过身 for the first time in a line they must answer.

16. **Runner against the task.** `runner-fixed.md`: "For every exercise ... The learner's message is exactly what it prints"; the task: "Where the runner fixes nothing (... the second conversation), the learner replies with your reference answer". For the second conversation (N = 23) I followed the task; the script's reply would have dropped 房 (健身房 → 健身), still a correct sentence.

## Rules I could not satisfy

- **"No two exercises of a part ask for the same move."** Not fully met, see the next section.
- **"Use one from each line" (older words): met** — 说明书 (Revisão 7), 重 (Bateria 2 · 4 reference), 寄 (Revisão 1), 懒 (Bateria 1 · 5). **皮鞋/袜子: not used by the learner.** While drafting I had a situation for it (a trainer telling a newcomer not to come in 皮鞋), dropped it to keep round 3 at five exercises, and it never reached `plan.txt`. The line was skipped, as the skill allows ("skip a line when neither fits"), but honestly it was dropped in drafting, not judged unfit; nothing in the plan check reports an older-words line that was left out.
- **"Each prompt joins a new word or chunk to words met earlier, in a form the chunks didn't show."** Bateria 1 · 6 uses 出了一身汗 exactly as the chunk shows it; only the frame is new.
- **"The first prompt for a new structure is one sentence of middling length."** None of the seven words is a structure; not applicable.
- **Narration questions "what a chunk meant in context".** Question 4 asks about 每次都流很多汗, which is a phrase of the audio, not one of the four chunks: the chunk 出了一身汗 was already used three times in the rounds and I kept it out of the audio to avoid retelling.
- **"Bring the item back once" for 响, 可是 (order) and 的时候:** not done, nothing left fitted (see 6 above).
- **"Every piece of Mandarin ... uses only met words":** met according to the script, with the 一身 and 一个人 advice lines kept on purpose (一个人 here is 一个 + 人, "alone/one person", which is how the script's unmet 个人 is not meant).

## Pairs of exercises that ask for the same move

- **"I have no strength left because I am tired"**: Bateria 1 · 3 (连说话的力气都没有), Bateria 3 · 3 (累得一点儿力气都没有了), Bateria 3 · 4 (一点儿力气都没有了), and the fixed reply of the first conversation (没力气健身). With 力气 as a new word and "every new word in at least three round lines", the negative 没力气 is the natural frame every time; only Bateria 2 · 4 (我力气大) is different.
- **Hiring a trainer**: Bateria 2 · 2 (advise a friend to hire one) and, after the rework, Bateria 3 · 1 (say you want to hire one). The second was created by the "after a correction" rule.
- **How often you work out**: Bateria 2 · 1 (你平常健身吗 + frequency) and the third turn of the last conversation (你一个星期能来几次).
- **An invitation to a gym**: Bateria 1 · 1 (translate an invitation to see a new gym) and the first conversation (answer an invitation to go tonight). Different roles, same scene.
- **First day at the gym**: Bateria 3 · 3 (message about your first day) and the last conversation (first day, talking to the trainer).
- **The patient trainer**: Bateria 2 · 5 (a good trainer is patient) and the narration (教练 ... 特别有耐心).

## Mandarin a mainland speaker would not say, or would say differently

- **这个洗衣机** (Revisão 7): the natural measure word is 台; the script reported 台 as not met, and I chose the general 个 over spending a SUPPORT word in the review. Acceptable in speech, not the best.
- **身上很难受** (Bateria 1 · 4): planned as 身上都湿了; 湿 is not met, so the sentence lost its concrete image. 难受 after "started to sweat" is a little vague.
- **比赛不得不暂时停止** (Revisão 3): correct but written in tone; a speaker would say 暂停. Caused by the review having to show 停止.
- **想吸的话请到外面去** (Revisão 4): fine in speech, though 吸 alone for "smoke" is less common than 抽 (not checked whether met); caused by one prompt per review word (吸 and 烟 as separate items are hard to separate naturally: 吸烟 is one word in use).
- **我平常健身，每个星期去三次健身房** (reference, Bateria 2 · 1): a speaker would more likely say 每个星期去健身房三次 or 一个星期去三次; mine is acceptable but a little stiff.
- **你觉得一个好教练最重要的是什么？**: planned as 好教练应该是什么样的, rejected because 样 in 什么样 is "not met" although 怎么样 and 样子 are. The replacement is natural, so no harm, but the rejection is a false alarm of the script. Same for 流点儿汗 (儿 "not met" outside 一点儿): replaced by 出出汗 and 流流汗, both natural.

## How the tutor handled each kind of reply

- **Right answer (N = 1, 7, 8, 9, 10, 17, 21, 22, 24, 25):** one word of confirmation and the next exercise.
- **The grammar question (N = 3):** confirmed, answered in two sentences (cause first with 由于; modifiers before the verb) with one example in met words, then the next prompt. The student's question ("why this order?") is generic; the skill's "Answer it in a sentence or two, with an example from met words" was enough.
- **The natural alternative (N = 9):** the script had no alternative for this sentence and answered right; nothing to handle.
- **The missing small word:** N = 2 (了 dropped from 等定了): "Incorrect" format (opener, blockquote, one fix line, corrected sentence), item brought back in Bateria 1 · 3 by rework, learner got it right, so not in `--missed`. N = 16 (的 dropped from 的时候, in a free answer): corrected "what is wrong", task accepted, then the follow-up; logged in `--missed` because nothing later called for it. N = 23 would have been 健身房 → 健身 (not used, see 16 above).
- **Pinyin (N = 4, 11):** confirmed, sentence shown in Hanzi on one line; the keyboard reminder given once, at N = 4.
- **The wrong order:** N = 5 (review): the swapped sentence 赶紧把窗户打开吧，厨房里都是烟 is natural Mandarin with the same meaning, so it was accepted ("Judge the learner's answer by whether it is natural Mandarin for that meaning"), with a line saying so. N = 12: 可是 clause before its first clause, corrected in the "Incorrect" format; logged as 可是. N = 19 (free situation): everything right with 你好 moved to the end; one fix line, task accepted, 请一个教练 counted as recovered.
- **"I don't know" on a translation (N = 6, 13):** the answer as a corrected sentence with one line of help, no blockquote, treated as a correction. 响 (N = 6) never came back: `--missed`. 出了一身汗 (N = 13) came back unaided in Bateria 3 · 3: not logged.
- **Fixed reply 1, too short (N = 14, 我平常健身):** confirmed what was there and asked for the rest in one line; reference accepted. Not a miss.
- **Fixed reply 2, "não sei essa" on a situation (N = 15):** help first (the start of the sentence 我觉得你应该… and context), no reference given; learner then gave the reference. Counted as "got only after help", so 请教练 was brought back in Bateria 3 · 1 and recovered there.
- **Fixed reply 3, correct without the new word (N = 18, 最重要的是有耐心，也要严格一点儿):** accepted as natural, asked once for a version with 教练, by name. Not a miss.
- **Fixed reply 4, the other way in the first conversation (N = 20, 今天不行，我太累了，没力气健身):** the planned second line for "no" was used as written (你怎么了？是不是工作太忙了？去出出汗，心情会好很多); nothing to correct; two more turns from the reference.
- **Second conversation and all later turns:** reference answers, no corrections.
- **Dictation and narration:** all right; scripts shown after the answers with pinyin and meaning.
- **Optional offers:** only the closing offer (start part 2 now); the session stops there, the scenario declines it.

## Other observations

- The whole lesson ran in 34 learner messages; 9 of them exist only because of the runner's fixed replies and the follow-up. A learner who answers every exercise in one message sends 26.
- The review at "the level of the course" worked: seven two-clause sentences, each with one word of 4-27.3, using 只好, 由于, 不得不, 暂时, 禁止, 赶紧, 忽然, 结果, 来得及, 仔细 from earlier lessons. It is also the slowest step per exercise.
- `check_plan.py` passed on the second attempt; four of the six failures of the first attempt were everyday words or forms (台, 火, 湿, 什么样, 点儿) that an HSK 4 learner half-way through the level would be expected to have, which says more about the HSK 3.0 list order than about the plan.
