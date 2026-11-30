# Notes · round-11 · s19-pace7-big

Scenario: `próxima aula`, HSK 2, pace 7, Lesson 05 part 1 of 1 (nine new words), Portuguese, audio off.
Files read: `SKILL.md`, `lesson-format.md` (plus `runner-fixed.md` and `student.py`). `first-parts.md` not read (brief: `EARLY PART: no`), `audio.md` not read (Audio: none), `requests.md`, `setup.md`, `levels.md` not needed. `check_plan.py` and `course.py` were run, not read.

## Scripts run

1. `python3 skills/mandarinmaxxing/course.py part <out>/course/course.md <out>/plan.txt`

```
PART: HSK 2 · Lesson 5 · Introducing people
NEW WORDS, in blocks that work together: 介绍 位 丈夫 | 姓 爷爷 | 自己 妻子 | 姓名 奶奶
REVIEW: one prompt per word of 2-04.1: 正 着 从 快 慢 地
OLDER WORDS: use one from each line, the one that fits a sentence best:
  3 back (2-03.1): 过 or 次
  7 back (2-01.1): 帮 or 事情
  14 back (1-18.1): 冷 or 热
  30 back (1-11.2): 早上 or 睡
EARLY PART: no (342 words met before this part)
ROUNDS: round 1, 5 translations; round 2, 5 questions and situations; round 3, 3 situations, one of them a conversation; every new word in at least two round lines of the plan, three where it stays natural
LAST STEP: with audio, the dictation, and the narration when the met words carry it (audio.md); without audio, the part ends after round 3
AT THE CLOSE: run `course.py close <course.md>`, with --missed and --recovered for the items to reinforce
PLAN HEADER written to .../plan.txt: add a SUPPORT or NAMES line above DONE if the part needs one, and the plan lines at the end.
```

2. `python3 skills/mandarinmaxxing/check_plan.py <out>/plan.txt` · attempt 1 (Mandarin only, `NAMES 王 李`): **passed**, exit 0.

```
NEW WORDS IN FEWER THAN THREE ROUND LINES (advice: this part has eight new words or more; use each at least twice):
  妻子: 2
  姓名: 2
CHECK (advice only, the plan does not fail on these):
  点 (this level teaches another reading or sense of it later). In: 我从早上八点到下午五点上班。
  贵姓: met words cover it, but it is also a word not met yet. Keep it only if you mean the parts. In: 您贵姓？我姓王。
OK: 32 lines, every character met.
```

3. Same command · attempt 2, after adding `SUPPORT 贵姓` and the `prompt:` lines: **passed**, exit 0. Same output without the 贵姓 line.

4. `python3 qa/benchmark/student.py N "<expected>"` for N = 1…19 (and N = 9 again for the reworked sentence). Outputs are the STUDENT turns of the transcript, except the four fixed replies.

5. `python3 skills/mandarinmaxxing/course.py close <out>/course/course.md --missed "自己做饭"`

```
CLOSED: 2-05.1 | 介绍 位 丈夫 姓 爷爷 自己 妻子 姓名 奶奶
SAVED to .../course/course.md: Next is `Lesson 06, part 1 of 2`. Put this file back where the course is kept.
TO REINFORCE: 自己做饭
Lesson 05 is complete.
```

The file was already in the folder where the course is kept, so there was nothing to put back; I read it again and the `2-05.1` line, `Next` and `To reinforce` are there.

## Exercises per step and time

- Review: 6 · Round 1: 5 · Round 2: 5 · Round 3: 3 (2 situations + 1 conversation of three turns) · Listening: none. Total 19 counted exercises.
- Estimated time for a real learner: review 6 min, table and chunks 4 min, round 1 6 min, round 2 9 min, round 3 9 min: about 35 minutes.

## How the nine words fitted into the rounds

Round lines of the final plan that hold each word (the tutor's lines and the reference answers both count as lines):

| word | round 1 | round 2 | round 3 | lines |
|---|---|---|---|---|
| 介绍 | 1, 3 (after the rework) | 3 | 2 | 4 |
| 位 | 1, 2 | 3 | conversation opener | 4 |
| 丈夫 | 3 | none | 2, conversation (5 lines) | 7 |
| 姓 | 2 | none | 1, conversation reference | 3 |
| 爷爷 | 4 | 1 (question and reference) | none | 3 |
| 自己 | 4 | 2 (question and reference) | none | 3 |
| 妻子 | none | none | 1, conversation opener | 2 |
| 姓名 | 5 | 4 | none | 2 |
| 奶奶 | 5 | 1, 5 (question and reference) | none | 5 |

- Thirteen exercises carry nine words without crowding, but only because most sentences carry two new words (介绍 + 位, 位 + 姓, 爷爷 + 自己, 奶奶 + 姓名, 妻子 + 姓). With five translations in round 1, four words can't each have a sentence of their own, and 妻子 is not translated at all: the learner first produces it in round 3, in a free answer, and with the fixed student never actually has to (the learner may pick "marido" in round 3 exercise 2). The brief's "5 translations" for nine words means a new word can pass the whole part with no controlled production.
- **The one sentence that was bent: 我奶奶不会写字，所以我帮她写姓名和电话。** 姓名 is a form and counter word; aloud a speaker says 帮她写名字. I kept it by making the scene a form (name and phone), which is defensible but it is there to place 姓名. 姓名 has exactly two natural habitats in met words (a receptionist asking, filling a form), so it stays at two lines; a third would have been padding. The chunk 请告诉我您的姓名 and round 2 exercise 4 (reference 请告诉我您的姓名和电话) are nearly the same sentence: the word offers almost no other frame.
- 位 raised a naturalness trap rather than a bend: the obvious sentence "这位是我丈夫" is wrong in register (位 is not used for one's own family), and the skill has nothing on it. I avoided it in the references and put a usage note under the table.
- The rework of round 1 exercise 3 (to bring 地 back, see below) replaced the only sentence where 丈夫 stood without 介绍. It is natural, but it shows the cost: with five round 1 slots, the "after a correction" rule takes a slot from the new words.
- Blocks: the brief gives four blocks (介绍 位 丈夫 | 姓 爷爷 | 自己 妻子 | 姓名 奶奶). The skill says only "The brief says which words a part brings, in the blocks of words that work together" and never says what to do with a block (teach together? chunk together? order of the table?). I used them only as the order of the table. 姓 + 爷爷 and 自己 + 妻子 don't suggest a sentence; my natural pairs were 爷爷 + 自己 and 妻子 + 姓.

## Where the skill was unclear, silent or contradictory

1. **`SKILL.md`, "new words in fewer than three round lines (in a part of eight words or more this is advice)" vs the brief "every new word in at least two round lines of the plan, three where it stays natural" vs check_plan's "use each at least twice".** Three wordings of one rule. It is also never said what a "round line" is: check_plan counted the tutor's own question lines (你爷爷奶奶住在哪儿？) and each turn of the conversation, so 丈夫 has "7 lines" from one conversation, and a word can reach its count without the learner producing it once. A count of exercises in which the learner must produce the word would mean more.
2. **`SKILL.md`, "Run `python3 check_plan.py plan.txt`… Rewrite what it reports and run it again, twice at most" and step 3 "Then write what the learner reads".** The check runs before the prompts exist, and nothing says whether adding a `SUPPORT` line or reworking a sentence during the part ("The plan is a draft… rework an exercise still to come") counts toward "twice at most". My second run was for `SUPPORT 贵姓`; the reworked sentences (round 1 exercise 3; the conversation's third line 你们 → 你) were checked by hand only.
3. **check_plan: "贵姓: met words cover it, but it is also a word not met yet. Keep it only if you mean the parts."** 贵姓 does not mean its parts (贵 was met as "expensive"), so by this sentence it had to go or become an extra word. `SKILL.md` allows the extra word ("When a natural chunk needs a word the learner hasn't met… you may add it"), but nothing connects the CHECK message to the SUPPORT line; I had to infer that. The lesson is "Introducing people": 您贵姓 is the core chunk and is not in the part's words, so one of the two extra words is spent on it every time.
4. **`SKILL.md`, "used only in that chunk's prompts."** A chunk has no prompt. I read it as "only in exercises about that chunk", and then never used 贵姓 in an exercise at all, so it was shown and not practised. The skill doesn't say whether an extra word should be practised.
5. **`SKILL.md`, "never edit that file by hand, except to translate the names and labels it asks you to."** The Lessons list is in English with `Language: Português`, and the brief did not ask for any translation. `SKILL.md` also says "Lessons holds each lesson's map number and its name in the learner's language. Use these names in every chat." I translated the name on screen ("Apresentar pessoas") and left the file alone; the next chat will translate it again, possibly differently ("Apresentando pessoas"). Either the brief should ask, or the skill should say what to do when the names are not in the course language.
6. **`lesson-format.md`, "After the last part of a lesson with two or more parts: one line saying the lesson is complete, and the wrap-up role-play… After any other part: starting the next part now."** The close printed "Lesson 05 is complete." for a single-part lesson, which falls under "any other part", where no "lesson complete" line is prescribed. I said the lesson is complete and offered the next part. Also "Next time: HSK 1, Lesson 11, part 3" together with the offer "start the next part now" say nearly the same thing twice.
7. **`SKILL.md`, `--missed`: "what the learner got wrong in this part, or got only with help, and didn't get right unaided later in it."**
   - "não entendi, pode traduzir?" on 你自己做饭吗？: the help was a translation of my line, and the answer after it was right. Is that "got only with help"? Read literally, yes, and 自己 never came back unaided afterwards, so I closed with `--missed "自己做饭"`. But the learner had produced 自己做饭 unaided two exercises earlier (round 1 exercise 4): "later in it" ignores earlier right answers, and it sends to the next review an item the learner showed they can produce. A request for a translation is a comprehension gap, which `--missed` can't express.
   - The answer without the new word (round 2, last): `lesson-format.md` says "accept it and ask once for a version with that word, by name". Whether the version given after the word was named is "with help" is not said. I did not put 奶奶 in `--missed`.
   - 吧 (left out at Review 2, right unaided at Review 4) and 地 ("I don't know" at Review 6, right unaided in round 1) were not sent, as the sentence says.
8. **`SKILL.md`, "After a correction, bring the item back once… rework one still to come, in a new frame".** When the missed item is a review word (地), the only exercises still to come are the rounds, whose slots belong to the nine new words. The rule doesn't say whether a review item deserves a round slot. I gave it one because 高兴地给我们介绍 was natural; the review word then displaced a sentence built for 丈夫 alone.
9. **`SKILL.md`, "Never… bend a sentence… to fit in a word" vs the brief "every new word in at least two round lines".** For 姓名 these two pull against each other (see above). "Naturalness comes before every count" settles it in principle, but the brief states the two-line floor without "where natural" (only the third line has it).
10. **`SKILL.md`, Round 2: "A question about the learner… Ask what anyone can answer".** With family words (爷爷, 奶奶, 丈夫, 妻子) no question is one "anyone can answer": grandparents may be dead, the learner may be single. I wrote "Pode inventar" on two of three questions. The skill covers it ("say they can make it up"), but for this lesson it applies to nearly every question, and a question about grandparents can land badly; a line on sensitive family topics would help.
11. **`SKILL.md`, Round 3: "Situations that take two or three linked pieces of information" + "never the sentence or the structure to use".** To make the task need 介绍 without naming it, the prompt has to circle around the verb ("faça com que saibam quem é"), which reads oddly in Portuguese; "apresente-a" would be the natural instruction and would not give away the Mandarin. The rule forbids "the sentence or the structure", and it is unclear whether the learner-language verb for the new word counts.
12. **`lesson-format.md`, "Say what to do in one short line before the first exercise of each kind, and nowhere else".** Round 2 mixed kinds as question, question, situation, situation, question, and round 3 has a conversation, a third kind with no instruction line defined. I gave "Responda em mandarim" and "Diga em mandarim" once each and wrote the conversation's setup as a situation.
13. **`lesson-format.md`, "A follow-up question and the later turns of a conversation take no counter"; `SKILL.md` "for two or three turns".** Not said whether the tutor's last turn should be a line in Mandarin or only feedback. I ended with feedback in Portuguese.
14. **Pinyin answers with wrong tone marks.** The student's pinyin had zhàng fū, xǐ huān, yī xià (citation tones). `SKILL.md`: "Accept them and correct them the same way, always showing the Hanzi"; `lesson-format.md`: "For a right answer in pinyin, show the sentence in Hanzi on one line"; and the opening says "pronunciation and tones are the learner's own practice". Nothing says whether a wrong tone mark in a typed pinyin answer is an error. I accepted without comment.
15. **`SKILL.md`, "The first time in a chat, remind the learner once about the Chinese keyboard."** Clear, done at Review 4. But it lands inside the review, between two exercises, in a message that already carries feedback.
16. **`lesson-format.md`, the vocabulary table: "change only the heading… the rows, and the column headers".** The part opened with the review, so the message with the table also carried the feedback on Review 6; "Draw the table with the chat's inline HTML" and "Give brief feedback and the next exercise in the same message" together make that message very long (feedback, table, extra word, three notes, four chunks, first prompt). Nothing wrong, but with nine words it is the heaviest screen of the part.
17. **Usage notes.** `lesson-format.md` allows a note "only for a word whose use the meaning can't show" and lists four cases. 位 (register: not for oneself or family) and 姓 (a verb, no 是) fit none of the four cases exactly; I gave notes anyway. Three notes for nine words felt like the minimum.
18. **`SKILL.md`, "A new word that is a structure (a particle, a complement, a pattern such as 过, 完 or 比) is shown in two forms across the chunks".** Whether a measure word (位) or the verb 姓 is "a structure" is not said. 姓 got question and answer; 位 got one form in the chunks and others in round 1.
19. **Older words.** "Use one from each line in the review or the rounds." All four went in (过 and 次, 帮, 冷, 早上), three of them in the review. Easy here; no problem.
20. **Runner, not skill:** silent on what the learner says in the second and third turns of the conversation (only the first reply is fixed). I used the reference answers unchanged. With N = 19 the script would have swapped the halves.

## Rules I could not satisfy, or satisfied only in part

- **"every new word… three [round lines] where it stays natural"**: 妻子 and 姓名 have two. A third for 姓名 would be a third near-copy of "tell me your 姓名"; a third for 妻子 was possible only by giving up a 丈夫 line.
- **"A word that is natural on its own is used on its own at least once"**: met for all nine, trivially (none is only inside a compound; 姓 appears alone and in 姓名/贵姓).
- **"Each prompt [of round 1] joins a new word or chunk to words met earlier, in a form the chunks didn't show"**: five prompts can't do this for nine words one at a time; 妻子 has no round 1 prompt, and 丈夫's only one was shared with 介绍 after the rework.
- **"Build rounds 2 and 3 so the task needs this part's words"**: round 2 exercise 5 (grandmother's cooking) puts the new word in the question, and the natural answer uses 她, not 奶奶. That is why the fixed reply without the word was easy to write. A question whose answer needs a family word is hard to build: the natural reply to a question that names the person is a pronoun.
- **"never the sentence or the structure to use"**: kept, at the price of awkward Portuguese in three situations (see 11).
- **Same content** for Review 6: "todo contente" for 高兴地 and "já… três vezes" for 已经…过三次…了 are as close as Portuguese gets; a learner could fairly write 很高兴地.

## Mandarin a mainland speaker would not say

- 我奶奶不会写字，所以我帮她写姓名和电话。 Understandable and correct on a form; in speech it is 名字 and 电话号码 (号码 not met). Cause: the need to place 姓名 a second time.
- 请告诉我您的姓名。 Fine at a counter; stiff anywhere else. Cause: the same word.
- 丈夫 and 妻子 themselves are written-register; in an introduction at a party people say 我先生, 我太太, 我爱人, 我老公, 我老婆. 这是我丈夫 is correct and a little formal. Cause: the syllabus words; the skill has no line on register notes for words like these.
- 这位是你丈夫吗？ (the tutor's opener): slightly forward as a first line to a stranger, acceptable.
- 她丈夫高兴地给我们介绍了他的家人。 Natural, a little written (高兴地). Cause: bringing 地 back.
- 她从中国来 in the reference of round 2 exercise 3: fine; 她是从中国来的 is more usual, and 是…的 is not met.

## How the tutor handled each kind of reply

- **Grammar question (N = 3, Review 3):** confirmed, answered in two sentences with one example from met words (我从星期一到星期五上课), went on. The question "por que a frase fica nessa ordem?" is vague; I answered for the 从…到… stretch before the verb.
- **Natural alternative (N = 9):** the sentence had none of the script's alternatives, so the reply was the expected one. Not exercised in this session.
- **Missing small word (N = 2, Review 2, 吧 dropped):** treated as incorrect, since without 吧 the sentence stops being a suggestion: "You wrote" + blockquote, one fix line, corrected sentence with pinyin. Brought back at Review 4, which already had 吧 (no rework needed); the learner got it right there. N = 16 was replaced by a fixed reply.
- **Pinyin (N = 4, 11, 18):** accepted, Hanzi shown on one line; keyboard reminder once, at the first. Tone marks not commented (see 14).
- **Wrong order (N = 5, Review 5):** the swap produced 我的中文不太好，请你说慢一点儿。, which is natural Mandarin with the same meaning, so by "Judge the learner's answer by whether it is natural Mandarin for that meaning" I accepted it. The student's swap only makes an error when the sentence has no comma. N = 12 and N = 19 were replaced by fixed replies, so a real word-order error never occurred.
- **"I don't know" (N = 6, Review 6; N = 13 was replaced):** answer given as a corrected sentence with one line of help, no blockquote; 地 brought back by reworking round 1 exercise 3, where the learner got it right, so it is not in `--missed`.
- **Fixed reply, round 2 first (too short):** asked for the rest in one line; the learner gave the reference; confirmed.
- **Fixed reply, round 2 second ("não entendi, pode traduzir?"):** translated my line, added one line on 自己, repeated what to add; the learner gave the reference; confirmed. Sent 自己做饭 to `--missed` (see 7).
- **Fixed reply, round 2 last (correct, without the new word):** 很好吃，我最喜欢吃她做的饺子，每个星期天都吃。 Accepted, then asked once for a version with 奶奶 by name; the learner gave the reference.
- **Fixed reply, round 3 conversation (the other way):** planned "yes, this is my husband"; the learner said 不是，他是我哥哥。我丈夫今天工作，没来。 I used the second line planned for "no" (你丈夫做什么工作？). I had drafted the third line as 你们有孩子吗？ and changed it to 你有孩子吗？ while planning, because with a brother standing there 你们 is ambiguous: planning "for the two likeliest replies" covers the second line only, and the third still has to hold in both branches.
