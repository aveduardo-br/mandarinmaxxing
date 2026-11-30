# Notes · round 11 · s9-hsk4-mid

HSK 4, Lesson 28 "At the gym", part 1 of 3. Portuguese. Audio: ElevenLabs, voice Sarah (no audio generated; markers only).

Files read: `SKILL.md`, `lesson-format.md`, `audio.md` (Audio names a provider), `runner-fixed.md`, `student.py`. Not read: `first-parts.md` (brief says `EARLY PART: no`), `setup.md`, `requests.md`, `levels.md`, `web/`, `maps/`, the code of the scripts. Three single-word lookups with `grep` in `syllabus/hsk-*.csv` (pinyin and part of speech of the new words, 定, 一身).

## Scripts run, with output

1. `python3 skills/mandarinmaxxing/course.py part <out>/course/course.md <out>/plan.txt` → exit 0

```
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
ROUNDS: round 1, 5 translations; round 2, 5 questions and situations; round 3, 3 situations, one of them a conversation; every new word in at least three round lines of the plan
LAST STEP: with audio, the dictation, and the narration when the met words carry it (audio.md); without audio, the part ends after round 3
AT THE CLOSE: run `course.py close <course.md>`, with --missed and --recovered for the items to reinforce
PLAN HEADER written to .../plan.txt: add a SUPPORT or NAMES line above DONE if the part needs one, and the plan lines at the end.
```

2. `python3 skills/mandarinmaxxing/check_plan.py <out>/plan.txt`, attempt 1 → exit 1

```
NOT MET (rewrite the sentence, or list the word as a support word):
  机器  in review: 机器忽然停止了工作，我们不得不找师傅来修。
  火  in review: 厨房里全是烟，你是不是忘了关火？
  台  in review: 这台洗衣机一使用就发出奇怪的声音，恐怕得找人修理。
  步  in round3: 没关系，我会一步一步教你。你为什么想开始健身？
  儿  in round3: 明白了。那我们今天慢慢练，流点儿汗就行。
CHECK (advice only, the plan does not fail on these):
  一身: met words cover it, but it is also a word not met yet. ... In: 出了一身汗 (and 5 more lines)
  个人: ... In: 他力气很大，这么重的箱子一个人就能拿上楼。
  正常: ... In: 教练说，健身的时候流汗很正常，不用担心。
  大多: ... In: (the narration)
```

3. `check_plan.py`, attempt 2 (seven sentences rewritten) → exit 0: **passed on the second attempt**

```
CHECK (advice only, the plan does not fail on these):
  一身 ... 个人 ... 大多 ...
OK: 38 lines, every character met, every new word in three round lines or more.
```

4. `check_plan.py`, a third run after adding the `prompt:` lines and reworking one round 3 reference (the rework that the correction at N=12 called for) → exit 0, same output, 38 lines.

5. `python3 qa/benchmark/student.py N "<expected>"` for N = 1 to 22 (and N = 18 a second time for the reworked reference). Replies as in the transcript; N = 13, 14, 17, 20 printed `não sei essa` / the reference and were replaced by the runner's four fixed replies.

6. `python3 skills/mandarinmaxxing/course.py close <out>/course/course.md --missed "响, 身体不太好所以去健身房"` → exit 0

```
CLOSED: 4-28.1 | 健身 教练 力气 健身房 汗 流 身
SAVED to .../course/course.md: Next is `Lesson 28, part 2 of 3`. Put this file back where the course is kept.
TO REINFORCE: 响, 身体不太好所以去健身房
```

File re-read: `Next: Lesson 28, part 2 of 3`, `To reinforce: 响, 身体不太好所以去健身房`, new Done line `4-28.1 | …` present.

## Where the skill's text was unclear, silent or contradictory

1. **Lesson names still in English, and nothing asks to translate them.** `SKILL.md`: "never edit that file by hand, except to translate the names and labels it asks you to" and "**Lessons** holds each lesson's map number and its name in the learner's language. Use these names in every chat." The file's name is `At the gym`, the brief printed `At the gym`, and neither `course.py part` nor `close` asked for a translation. Following the text literally the title would be "HSK 4 · Aula 28 · At the gym · parte 1 de 3". I translated only on screen ("Na academia") because the task said so; the file still says `28 At the gym`, so the next chat may translate it differently ("Na academia" / "Na academia de ginástica"), against "Use exactly these in every chat". The skill has no rule for a file whose names are not in the course language.

2. **`check_plan.py`'s advice "also a word not met yet" hides two different cases.** `SKILL.md` describes it as "a stretch that is also a word the learner hasn't met (要是 from 要 and 是)". Attempt 1 listed 正常 under CHECK, not under NOT MET, although I did mean the unmet word 正常 (正 and 常 happen to be coverable). The same list held 一身, 个人, 大多, where I meant the parts. The script cannot tell them apart and says "Keep it only if you mean the parts", but the wording of the skill ("What it prints under CHECK is advice") invites skipping the list. A tutor in a hurry would have kept 正常. I rewrote it.

3. **The checker reports a not-met character only at its first occurrence, or accepts it inside another split.** Attempt 1 flagged 步 in 一步一步 but said nothing about `他跑完步` in the listening lines (跑步 split by 完). I cannot tell whether 步 is covered there by a met 跑步 or simply not reported twice. I rewrote both. The skill says nothing about separable words (跑步 → 跑完步, 健身 → 健过身, 洗澡 → 洗了澡); I avoided 健过身 for that reason only.

4. **一身 is an HSK 6 word, and the part's own word 身 (名、量) can hardly be used without it.** The brief gives 身 as a new word in the block `健身房 汗 流 身`; the only everyday use on its own is 一身汗 / 一身都是汗, which the checker flags every time as the unmet word 一身 (six lines). "A word that is natural on its own is used on its own at least once" pushes toward exactly the use the checker warns against. The skill gives no meaning or intended chunk for a new word, so the table's gloss for 身 ("corpo; como medida") was my guess from the part of speech in the csv.

5. **"twice at most" for the checker versus prompts written during the part.** `SKILL.md`: "Rewrite what it reports and run it again, twice at most" and later "Check the pair before it goes into the plan, and again for any prompt you write during the part". When a correction makes the tutor rework an exercise ("rework one still to come"), it is not said whether `check_plan.py` should be run again on the reworked plan or the check is by eye. I ran it a third time; that may or may not break "twice at most".

6. **Step 3 of the plan comes after the check, so the plan that passed is not the plan that is taught.** "Then write what the learner reads ... on a line that starts with `prompt:`". The skill never says to run the checker after adding prompt lines, nor whether `prompt:` lines are checked at all (same content, a new frame). It also does not say what the `prompt:` line is for a round 2 question (I put the "answer and add" instruction there) or for the conversation.

7. **Order of the plan and the fixed replies.** The plan is written whole before the first message, but "After a correction ... rework one still to come". In this run the rework (round 3 · 1, to bring back 本来…可是…) is recorded in the plan file as its final state; the first version is kept only in a transcript comment. The skill does not say whether plan.txt should be updated when the part changes mid-way.

8. **`--missed` separates items with commas, and a chunk for a word-order slip naturally contains one.** `SKILL.md`: "each in quotes with commas between items" and "For a slip of word order or grammar, give the short chunk as it should be said". The two order slips of this session were across a comma (本来…，可是… and …，所以…). I had to write the chunk without punctuation (`身体不太好所以去健身房`), which is not "as it should be said". No other separator is documented.

9. **What "got only with help" covers.** `--missed` is "what the learner got wrong in this part, or got only with help". In round 2 · 2 the learner asked for a translation of my question and then answered correctly. Is the help of translating the tutor's line "help" in this sense, and if so which item goes to `--missed` (the question? 好事?)? I gave nothing. Likewise for round 2 · 1 (too short, completed when asked) and round 2 · 5 (did the task without 力气, then gave it when asked by name): I gave nothing because 力气 came back right in round 3 · 1, but the text does not say whether a version produced "by name" counts as unaided.

10. **The conversation has no format.** `lesson-format.md` covers a question ("A line of yours goes on two lines ... under a question, what to add") and a situation ("plain text"), and says "the later turns of a conversation take no counter". It does not say how the conversation opens: whether a scene line in the learner's language may precede the opening Mandarin line, whether "Say it in Mandarin" / "Answer in Mandarin" applies, and how to end it (I closed with a third tutor line and one line of feedback). "In a conversation, correct first, in two or three lines, then say your next line" covers wrong replies only.

11. **Instruction lines "nowhere else" versus mixed kinds.** "Say what to do in one short line before the first exercise of each kind, and nowhere else". Round 1 starts after the vocabulary, a long message later; I repeated "Traduza para o mandarim" there, which the sentence forbids if "kind" means translation overall. Same in round 3, where I repeated "Diga em mandarim" (first situation was in round 2). Unclear whether "kind" is per step or per session.

12. **Dictation and narration feedback for a fully right answer.** `audio.md`: "For each wrong sentence give the blockquote and the fix line, then show the full script once with pinyin and meaning." and for the narration only "mark each right or wrong". Not said: the language of the narration questions and answers (I used Portuguese), and whether the narration script is shown after the answers ("Show it, with pinyin and meaning, only after the learner answers or if they ask" suggests yes, I showed it). A full narration with pinyin and meaning makes a long message right before the close.

13. **"with every new word that fits" (listening) against the dictation rules.** `SKILL.md` step 4 wants every new word that fits; `audio.md` wants dictation sentences where "No sentence repeats a chunk or a prompt of the part". With 身 usable only in 一身汗 (a chunk), a dictation line with 身 has to be a near-repeat (一身都是汗). I kept it and count it as borderline.

14. **Audio voice.** The file says `voice Sarah`; `audio.md` says Yun "unless the learner asks for another, and Sarah ... if their account can't use Yun". Fine here because "Use that provider and voice, and only that", but the voice ID is only in `audio.md`, not in the course file, so a chat depends on the skill text to find the ID for a name.

15. **"put the file back", when the course is a working folder.** The close prints "Put this file back where the course is kept" although the file it wrote is the kept one. Harmless, but with "The first time in a course, read the kept document again" there is no way to know from the file whether this is the first time; I re-read anyway.

16. **Runner (not the skill), for the record.** It fixes only the first reply of the conversation; for the second turn I used my planned reference. It does not say whether the narration questions count as an exercise (I counted it as N = 22). The fixed reply for round 2's first exercise ("the reference cut at its first comma") produced 我平常健身, which is in fact a complete answer to 你平常健身吗？ and only short for the "add one thing" instruction.

## Rules I could not satisfy, or satisfied only partly

- **Older words, "Use one from each line".** Used 粗心 and 寄 (review 1), 使用 (review 7), 重 (round 1 · 2), 皮鞋 (round 1 · 1). All five lines covered, but review 1 carries two of them at once and round 1 · 1 was built around 皮鞋 rather than the other way round ("the one that fits a sentence naturally").
- **"After a correction, bring the item back once".** Done for 本来…可是… (round 3 · 1 reworked) and for 力气 (same exercise). Not possible for 响 (missed at review 6: no gym exercise takes "ring" naturally) nor for the …，所以… order (corrected at round 3 · 2, only the conversation was left). Both went to `--missed`.
- **Round 1, "in a form the chunks didn't show".** 出了一身汗 appears in round 1 · 4 in the same affirmative form inside a question (你怎么出了一身汗？); the chunk 一点儿力气都没有 never appears in round 1 at all (力气 is practised as 力气很大). 流了很多汗 appears in round 1 only as 流汗.
- **"A new word that is a structure ... shown in two forms".** None of the seven words is a structure, so not applicable; but 身 as a measure is close to one and is shown only in one form.
- **"Never a choice between answers".** Round 2 · 1's instruction "diga com que frequência ou onde" and round 2 · 3's situation ("entre pagar uma academia ou treinar em casa") both contain an "or". They are not answer choices, but the rule's "no A or B" is worded broadly enough to catch them. My first draft of the conversation had 练力气还是跑步？ and I removed it for this rule.
- **"Keep messages on the exercise".** T16 says "Agora as palavras novas." and T50 "Agora a parte de ouvir.": one-line transitions the format file neither gives nor forbids.
- **Plan written "privately" before the first message**: done, but the prompts (step 3) were added in the same pass as the round 3 rework, see point 7 above.

## Mandarin a mainland speaker would not say, or would say differently

- Review 7: `这个洗衣机一使用就发出奇怪的声音` is stiff. A speaker says 这台洗衣机一用就响 / 一开就有怪声. Causes: 台 is not met (checker failed it), and the review must place 发出 plus the older word 使用, both written-register words, in a household sentence.
- Review 3: `由于一直下雨，比赛不得不暂时停止` is correct but written style (暂停 would be the word); caused by having to use 停止 with met words only after 机器 failed.
- Round 1 · 3: `健身的时候流汗是好事` replaced the natural `流汗很正常` because 正常 is not met. Acceptable, slightly off in meaning.
- Round 1 · 5: `教练收费太高` is understandable, 教练太贵了 / 私教太贵 is what people say; I reached for 收费 as an older word.
- Round 2 · 2: `健身的时候流很多汗是好事吗` is a slightly textbook question, built to get 流 into a third round line.
- Dictation 5: `他刚跑完，一身都是汗` is fine, but 他刚跑完步 is more natural and 步 failed the check.
- Conversation, last line: `流一点儿汗就行` for the more colloquial 出点儿汗就行; 点儿 alone failed the check (儿), and 流 needed lines.
- Round 3 · 3 opening `你以前去过健身房吗？` avoids the more direct 你以前健过身吗 / 练过吗.
- Tone marks in the student's pinyin (`yī shēn hàn`, `yì diǎn ér`, `lì qì`) come from pypinyin and were accepted as right; the tutor showed the Hanzi only.

## How the tutor handled each kind of reply

- **Grammar question (N = 3, review 3):** confirmed the answer, answered in two sentences (cause clause first, modifiers before the verb) with one example in met words (由于价格太高，我只好暂时不买), then the next prompt in the same message.
- **Natural alternative (N = 9):** the expected answer held none of the script's pairs, so the student answered right; nothing to handle. A natural alternative did appear elsewhere: N = 2 dropped 的 (见面时间) and N = 5 swapped the two clauses (你赶快把窗户打开吧，客厅里全是烟); both are natural and were accepted with one line saying so. N = 16 dropped 了 (我去爬山，出了一身汗): natural, accepted without comment.
- **Missing word:** N = 2 and N = 16 as above (the "mistakes" produced correct Mandarin). In round 2 · 5 the fixed reply left out 力气: accepted, asked once for a version with 力气 by name, then the word came back in round 3 · 1.
- **Pinyin (N = 4, 11, 18):** accepted, Hanzi shown on one line; the keyboard reminder given once, at N = 4.
- **Wrong order (N = 5, 12, 19):** N = 5 was natural and accepted. N = 12 and N = 19: opener, "Você escreveu:", blockquote, one fix line with the stretch in the right order, corrected sentence with pinyin, next exercise. N = 12's item was brought back by reworking round 3 · 1 and came back right; N = 19's went to `--missed`.
- **"I don't know" (N = 6, review 6):** answer given as a corrected sentence with one line of help, no blockquote; treated as a correction; 响 could not be brought back and went to `--missed`. (N = 13 and N = 20 also print "não sei essa" but are replaced by fixed replies.)
- **Fixed reply 1, round 2 first, too short (我平常健身):** confirmed, asked for the rest in one line; the reference followed.
- **Fixed reply 2, round 2 second (não entendi, pode traduzir?):** translated the line, nothing else; the reference followed. Nothing recorded as missed (see point 9).
- **Fixed reply 3, round 2 last, without the new word (我太累了，拿不动了，让我先休息一下吧):** accepted as natural, asked once for a version with 力气; the reference followed.
- **Fixed reply 4, conversation the other way (去过，我以前每周去两次健身房):** used the second line planned for "yes" (那很好！你现在为什么想重新开始？), then one more turn and a closing line.

## Exercises per step and time

| Step | Exercises |
|---|---|
| Review | 7 |
| Vocabulary | table of 7 words, 4 chunks, 2 usage notes, no extra words |
| Round 1 | 5 |
| Round 2 | 5 (3 questions, 2 situations; 3 of them took a second learner turn) |
| Round 3 | 3 (2 situations, 1 conversation of 2 learner turns) |
| Listening | dictation of 5 sentences, narration of 6 sentences with 3 questions |
| Total | 20 written exercises + 2 listening, 54 turns |

Estimated time for a real learner: review 8 min, vocabulary 4 min, round 1 8 min, round 2 10 min, round 3 10 min, listening 10 min: about 50 minutes.
