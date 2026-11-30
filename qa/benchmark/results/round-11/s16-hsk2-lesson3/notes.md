# Notes · round 11 · s16-hsk2-lesson3

Scenario: `próxima aula`, HSK 2, Lesson 03 part 1 of 2, Portuguese, audio off. One part taught to the end; the offer in the closing message was not taken.

Files read: `SKILL.md`, `lesson-format.md` (before the first lesson message), `runner-fixed.md`, `student.py`, the course file. Not read: `first-parts.md` (brief: `EARLY PART: no`), `audio.md`, `setup.md`, `levels.md`, `requests.md`, `maps/`, `web/`. Three single-word lookups in `syllabus/` (see "Scripts").

**A bias to know about.** I read `student.py` and the runner before planning, as the task told me to, so I knew which exercise numbers would fail. Two decisions were helped by that: round 3 · 2 was planned with 已经 + 吃完 (it turned out to be exactly what the help of round 2 · 3 needed brought back), and the rework of round 1 · 5 was thought out while planning. A tutor without that knowledge would have had to rework more on the fly. Also, because every reply is deterministic, I computed the replies and ran the close before typing the transcript; the order inside the transcript is the order the skill asks for.

## Scripts run, with output

1. `python3 /home/claude/repos/mm/skills/mandarinmaxxing/course.py part <out>/course/course.md <out>/plan.txt`

```
PART: HSK 2 · Lesson 3 · Dizer o que você já fez e como foi · part 1 of 2
NEW WORDS, in blocks that work together: 过 次 已经 | 开始 完 时
REVIEW: one prompt per word of 2-02.2: 但是 准备 等1 虽然 但
OLDER WORDS: use one from each line, the one that fits a sentence best:
  3 back (2-01.2): 帮忙 or 让
  7 back (1-21.1): 公司 or 忙
  14 back (1-18.2): 雨 or 下雨
  30 back (1-13.2): 太 or 便宜
  60 back (1-02.1): any of 你 吗 不
EARLY PART: no (323 words met before this part)
ROUNDS: round 1, 5 translations; round 2, 5 questions and situations; round 3, 3 situations, one of them a conversation; every new word in at least three round lines of the plan
LAST STEP: with audio, the dictation, and the narration when the met words carry it (audio.md); without audio, the part ends after round 3
AT THE CLOSE: run `course.py close <course.md>`, with --missed and --recovered for the items to reinforce
PLAN HEADER written to .../s16-hsk2-lesson3/plan.txt: add a SUPPORT or NAMES line above DONE if the part needs one, and the plan lines at the end.
```

2. `python3 .../check_plan.py <out>/plan.txt`, attempt 1 (Mandarin lines only, 33 lines): **passed**, exit 0.

```
CHECK (advice only, the plan does not fail on these):
  点 (this level teaches another reading or sense of it later). In: 中文课上午九点开始，十一点半下课。 (and 6 more lines)
OK: 33 lines, every character met, every new word in three round lines or more.
```

3. `check_plan.py`, run 2 (after adding the `prompt:` lines and the reworked round 1 · 5): **failed, exit 1**, on a note of my own, not on vocabulary:

```
PLAN (fix these):
  `(reworked during the part, after the "não sei essa" on round 1 · 1 and the order slip on review 5; first draft: 我上大学时去过一次中国，但是那时候我不会说中文。)` has Hanzi and no label this script knows. Label answers (review, chunk, round1, round2, round3, listening, reading) and start a prompt line with `prompt:`.
```

4. `check_plan.py`, run 3 (note removed, one situation reworded): passed, same output as run 1.

5. `python3 .../student.py N "<expected>"` for N = 1 to 18. Output:

| N | step | printed | used |
|---|---|---|---|
| 1 | review 1 | the expected sentence | as printed |
| 2 | review 2 | `我们准备星期天去他家帮忙，你想一起去？` (吗 dropped) | as printed |
| 3 | review 3 | expected + `(uma dúvida: por que a frase fica nessa ordem?)` | as printed |
| 4 | review 4 | `suī rán jīn tiān xià yǔ ， dàn shì tā men dōu lái shàng kè le 。` | as printed |
| 5 | review 5 | `但太贵了，这件衣服很好看。` | as printed |
| 6 | round 1 · 1 | `não sei essa` | as printed |
| 7 | round 1 · 2 | expected | as printed |
| 8 | round 1 · 3 | expected | as printed |
| 9 | round 1 · 4 | `汉语课上午九点开始，十一点半下课。` | as printed |
| 10 | round 1 · 5 (reworked) | expected | as printed |
| 11 | round 2 · 1 | `zuò guò ， wǒ zuò guò hěn duō cì 。` | fixed reply `坐过` |
| 12 | round 2 · 2 | `因为我想跟家人说话，我吃饭时不看手机。` | fixed reply `não entendi, pode traduzir?` |
| 13 | round 2 · 3 | `não sei essa` | as printed |
| 14 | round 2 · 4 | expected | as printed |
| 15 | round 2 · 5 | expected | fixed reply `不好意思，我正在读那本书，下星期给你，可以吗？` |
| 16 | round 3 · 1 | `我去过两次中国，那儿菜非常好吃，我很喜欢吃饺子。` (的 dropped) | as printed |
| 17 | round 3 · 2 | expected | as printed |
| 18 | round 3 · 3 (conversation) | pinyin of the reference | fixed reply `我已经下班了，现在坐出租车去电影院。` |

6. `python3 .../course.py close <out>/course/course.md --missed "那儿的菜,吃饭时"`

```
CLOSED: 2-03.1 | 过 次 已经 开始 完 时
SAVED to /home/claude/repos/mm/qa/benchmark/results/round-11/s16-hsk2-lesson3/course/course.md: Next is `Lesson 03, part 2 of 2`. Put this file back where the course is kept.
TO REINFORCE: 那儿的菜, 吃饭时
```

I read the file again: `Next: Lesson 03, part 2 of 2`, `To reinforce: 那儿的菜, 吃饭时`, new last line `2-03.1 | 过 次 已经 开始 完 时`. Nothing else changed (diff against `course-start.md`).

7. `grep` in `syllabus/hsk-1.csv`, `hsk-2.csv`, `hsk-3.csv` for 过, 次, 已经, 开始, 完, 时, 还, 再, 常, 常常, 部 (single-word lookups, for pinyin and to decide whether 常常 and 部 were usable). Result: 过 has two HSK 2 entries (`347 过 guò 动` and `351 过 guo 助`); 常 and 常常 are HSK 3, so I left them out; 部 was not found in levels 1 to 3.

## Exercises per step and time

- Review: 5
- Vocabulary: 6 words, 3 usage notes, 4 chunks, no extra words
- Round 1: 5
- Round 2: 5, plus one follow-up question without counter
- Round 3: 3 (2 situations and 1 conversation of two learner turns)
- Listening: none (Audio: none)
- Total: 18 counted exercises, 50 turns. Estimate for a real learner: 30 to 40 minutes.

## Where the skill was unclear, silent or contradictory

1. **时 against the naturalness rule (SKILL.md).** "Natural. The answer is what a mainland speaker would say aloud" and "Naturalness comes before every count", but the brief demands "every new word in at least three round lines of the plan" for 时, and the learner already knows 时候. Aloud, people say 吃饭的时候 and 上大学的时候; 吃饭时 and 上大学时 are written style. I could not satisfy both, so I used 时 in a question the tutor "says" and in two learner sentences and told the learner in a usage note that it is the shorter, more written form. The skill gives no instruction for a new word whose natural register is written.

2. **Which 过 (SKILL.md and the brief).** The brief lists `过` with no sense number, and the syllabus has two HSK 2 entries (verb guò, particle guo). The lesson name pointed to the particle; nothing in the skill says how to tell. `Done` now records plain `过`, so a later part cannot tell which one was taught either.

3. **Two to four chunks against two forms per structure (SKILL.md).** "then two to four useful chunks" and "A new word that is a structure (a particle, a complement, a pattern such as 过, 完 or 比) is shown in two forms across the chunks". This part has two structures (过, 完), so four chunk sentences are spent before 次, 已经, 开始 and 时 get one. I packed a question and its answer into one chunk (你吃完了吗？ 我已经吃完了。). `lesson-format.md` says "A chunk takes three lines ... the Hanzi, the pinyin, the meaning" and does not say whether a question and answer pair is one chunk or two. Whether 时 counts as a "structure" needing two forms is also not said; I gave it one.

4. **Round 1 "in a form the chunks didn't show" (SKILL.md).** With statement and negative both shown for 过 and question and answer both shown for 完, the only forms left are the 过 question and the 完 negative. That fixes round 1 almost entirely and is at odds with "A new frame", since 次 and 已经 then have to ride inside those same sentences.

5. **The instruction line (lesson-format.md).** "Say what to do in one short line before the first exercise of each kind, and nowhere else: "Translate into Mandarin" in the review and in round 1". "Before the first exercise of each kind" means once (review and round 1 are the same kind); "in the review and in round 1" reads as twice. I wrote it twice. Nothing is given for the conversation of round 3, which is a new kind; I wrote "Uma conversa." inside the situation.

6. **Follow-up questions (SKILL.md).** "When the answer opens something, follow up once." It is not said whether a follow-up belongs in the plan, whether it needs a reference answer, or whether its lines count toward "three round lines". I planned one (你的工作忙吗？) as `round2:` lines and `check_plan.py` counted them. The fixed-student runner has no rule for the reply to a follow-up; I used my reference.

7. **What counts in `--missed` (SKILL.md).** "what the learner got wrong in this part, or got only with help, and didn't get right unaided later in it". Not said: (a) whether asking for a translation of the tutor's own line is "help" (round 2 · 2: the only new element of that line was 时, the learner produced 时 correctly once it was translated; I put 吃饭时 in `--missed`, but I could defend leaving it out); (b) whether "asked for the rest" (round 2 · 1) and "asked for a version with the word" (round 2 · 5) are misses (I decided no); (c) whether "got right later" means the same sentence or the same item in another sentence (已经吃完 after help in round 2 · 3, then 已经到家了，晚饭也吃完了 unaided in round 3 · 2: I counted it as recovered).

8. **"later in the part, ask for the same thing without it" (SKILL.md, under "Never a choice between answers").** "The same thing" could be the same exercise again or the same word in a new task. The first reading contradicts "never add an exercise"; I took the second.

9. **Reworking against the plan file (SKILL.md).** "The plan is a draft. When an answer needs a correction, rework an exercise still to come." It does not say whether to rewrite `plan.txt` and run `check_plan.py` on the reworked line, nor whether that run counts in "run it again, twice at most". I rewrote the line and ran the check; that made three runs in all. The plan format has no place for a note: a line of my own with Hanzi and no label made the check fail (run 2 above).

10. **Reference answers and tutor lines share the same labels (SKILL.md, step 1 of the plan).** "For rounds 2 and 3, your own lines and one reference answer per exercise". Both go under `round2:` or `round3:`, so "every new word in at least three round lines" can be met by the tutor's lines alone, with the learner never producing the word. Here 开始 was produced by the learner only twice (round 1 · 4, round 2 · 4); its other two lines are mine. The alternative second lines of the conversation ("Plan your second line for the two likeliest replies") are also counted as if both were said.

11. **How much a situation may say (SKILL.md).** "A situation with a goal ... never the sentence or the structure to use." The task still has to make the part's word necessary. My first draft of round 2 · 3 avoided the fact so hard that it became a riddle ("você não vai precisar de outro jantar hoje"); I changed it to "Você jantou às sete", which is close to dictating 已经吃完. There is no guidance on where the line is.

12. **但是 and 但 as two review items (brief and lesson-format.md).** "REVIEW: one prompt per word of 2-02.2: 但是 准备 等1 虽然 但", and lesson-format says of words that translate the same way: "give each exercise a context that fits only one, or accept both". No context fits only 但 and not 但是, so two of five review prompts test the same thing, and the learner could answer both with either word. 虽然…但是 also puts a third 但是 in the review.

13. **Lesson names (SKILL.md).** "Lessons holds each lesson's map number and its name in the learner's language. Use these names in every chat." In this course file only Lesson 03 is in Portuguese; the other eighteen are in English. The skill says to translate names only when the script asks ("except to translate the names and labels it asks you to"), and `course.py part` asked nothing. No effect on this part; the next lesson's title would come out in English.

14. **Closing in a real folder (SKILL.md).** "Then put the file back where the course is kept", and the script prints "Put this file back where the course is kept" even when it has just saved to that very place. "The first time in a course, read the kept document again": the tutor has no way to know whether this is the first close of the course. I read it again anyway.

15. **The 点 advice (check_plan.py output).** "点 (this level teaches another reading or sense of it later)" on seven lines, all of them clock times, which is the met sense. Not actionable; it trains the tutor to skip the CHECK block.

16. **Older words (SKILL.md).** "Use one from each line in the review or the rounds." Used: 帮忙 (review 2), 公司 (review 1) and 忙 (follow-up), 下雨 (review 4), 太 (review 5), 你/吗/不 (many). No problem, but the "60 back: any of 你 吗 不" line is empty work: no sentence avoids them.

## Rules I could not satisfy

- **"what a mainland speaker would say aloud"** for the 时 sentences (item 1).
- **"After a correction, bring the item back once"** for 那儿的菜 (round 3 · 1): only round 3 · 2 and the conversation were left, both free tasks where a place + 的 + noun cannot be required without dictating the sentence. Left out and sent to `--missed`, as the skill says.
- **"No two prompts are the same sentence with one piece swapped"**: satisfied, but round 1 · 5 as reworked carries three brought-back items (the 过 question, final 吗, the 但 order) plus 时 and 次. It is two connected sentences and reads naturally, yet it is close to what "never bend a sentence to fit in a word" warns about.
- **"two to four useful chunks"**: kept to four only by merging a question and its answer into one chunk (item 3).
- **"Hanzi in bold" in usage notes**: forms such as 吃完, 写完 and 上课时 inside parentheses in my usage notes are not bold, and the breakdown line is plain text as its own example shows. The rule and its example disagree on bare Hanzi inside a plain line.

## Mandarin a mainland speaker would not say, and the cause

- **你吃饭时看手机吗？ / 我吃饭时不看手机 / 我上大学时去过一次**: correct, but spoken Mandarin uses 的时候. Cause: 时 is a new word that must appear in three round lines.
- **这个电影**: said in everyday speech, though 这部电影 is the careful form. Cause: 部 is not met; I chose not to spend a SUPPORT word on it.
- **这本书我已经读过两次了**: fine; 看过 is the more usual verb for reading a book in speech. 读 was chosen so the sentence did not share a verb with round 1 · 1.
- **电影开始时，他还没到。** (chunk): narrative, written style, same cause as the first item.
- Everything else I judge natural: 去他家帮忙, 请再等我十分钟, 十一点半下课, 晚饭也吃完了, 电影院见.

## How the tutor handled each kind of reply

- **Small word left out** (T5, 吗; T43, 的): "Incorrect" format: opener, "Você escreveu:", blockquote, one fix line, corrected sentence with pinyin, next exercise. 吗 came back in round 1 · 1 and again in the reworked round 1 · 5, where the learner got it right. 的 could not come back: `--missed`.
- **Grammar question** (T7): confirmed the answer, answered in two sentences with a second example from met words (我给朋友买东西), went on. The student's question ("por que a frase fica nessa ordem?") does not say which part of the order; I answered for 给 + person + verb, the only non-obvious order in the sentence.
- **Pinyin** (T9): confirmed, showed the Hanzi on one line, one reminder about the Chinese keyboard.
- **Wrong order** (T11): "Incorrect" format with the stretch in the right order; 但 came back in the reworked round 1 · 5.
- **"I don't know" on a translation** (T13): the answer as a corrected sentence with one line of help, no blockquote, treated as a correction; the 过 question came back in round 1 · 5 and the learner got it right.
- **Natural alternative** (T19, 汉语课 for 中文课): accepted in one line, naming both. Not asked for again: the learner chose it once, and the skill says to ask for the other "when the learner keeps choosing one".
- **Round 2, first: too short** (T23): confirmed and asked for the rest in one line; reference came.
- **Round 2, second: "não entendi, pode traduzir?"** (T27): translated my line and pointed at 时; reference came. 吃饭时 went to `--missed` (see item 7).
- **"I don't know" on a situation** (T31): help first, as context plus the start of the sentence (不好意思，我已经…), no reference given; reference came. 已经 + 完 was asked again without help in round 3 · 2, right.
- **Round 2, last: correct without the new word** (T39): accepted as natural, asked once for a version with 完, by name; reference came. 完 came back unaided in round 3 · 2.
- **Round 3 conversation, the other way** (T47): the planned second line for "done" was used (太好了！这个电影你看过吗？). The second learner turn used my reference, because the runner fixes only the first reply. Closing line 好，电影院见！ and the closing message shared one message.

## Close

`--missed "那儿的菜,吃饭时"`, no `--recovered` (To reinforce was `none`). Closing message: "Da próxima vez: HSK 2, Aula 3, parte 2." and one offer (start part 2 now), as lesson-format says for a part that is not the last of its lesson. No summary.
