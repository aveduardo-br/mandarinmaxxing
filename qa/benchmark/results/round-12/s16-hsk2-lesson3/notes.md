# Notes · s16 · HSK 2 · Lesson 3, part 1 of 2 · audio off

Files read: `SKILL.md`, `lesson-format.md` (and the runner and `student.py`). The brief said `EARLY PART: no`, Audio is `none`, the learner asked only for the next part, so `first-parts.md`, `audio.md`, `setup.md`, `levels.md`, `requests.md` were not read. One lookup in `syllabus/hsk-1.csv` (grep for 北京: not in it).

## Scripts run, with output

1. `python3 skills/mandarinmaxxing/course.py part <out>/course/course.md <out>/plan.txt`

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
ROUNDS: round 1, 5 translations, with every new word in one of them; round 2, 5 questions and situations; round 3, 5 exercises, two of them conversations (round 1 can go up to 7 when the words have that many different sentences); every new word in at least three round lines of the plan
LAST STEP: with audio, the dictation, and the narration when the met words carry it (audio.md); without audio, the part ends after round 3, whose last conversation is the long one
AT THE CLOSE: run `course.py close <course.md>`, with --missed and --recovered for the items to reinforce
PLAN HEADER written to .../plan.txt: add a SUPPORT or NAMES line above DONE if the part needs one, and the plan lines at the end.
```

2. `python3 skills/mandarinmaxxing/check_plan.py <out>/plan.txt`, attempt 1 (Mandarin lines only): exit 1

```
NOT MET (rewrite the sentence, or list the word as a support word):
  走  in round3: 走吧。吃完饭我们一起去上课。
CHECK (advice only, the plan does not fail on these):
  点 (this level teaches another reading or sense of it later). In: 明天的课上午九点开始，别忘了。 (and 5 more lines)
```

3. Attempt 2, after rewriting the two last lines of the long conversation (走吧 → 那我们现在去吧): exit 0

```
CHECK (advice only, the plan does not fail on these):
  点 (this level teaches another reading or sense of it later). In: 明天的课上午九点开始，别忘了。 (and 5 more lines)
OK: 47 lines, every character met, every new word in three round lines or more.
```

4. A third run after adding the `prompt:` lines (step 3 of the plan): same output, exit 0.

5. `python3 qa/benchmark/student.py N "<expected>"` for N = 1…22 (outputs are the learner messages in the transcript, except the four replies fixed by position: N=13, 14, 17, 19).

6. `python3 skills/mandarinmaxxing/course.py close <out>/course/course.md --missed "虽然…但是…"`: exit 0

```
CLOSED: 2-03.1 | 过 次 已经 开始 完 时
SAVED to qa/benchmark/results/round-12/s16-hsk2-lesson3/course/course.md: Next is `Lesson 03, part 2 of 2`. Put this file back where the course is kept.
TO REINFORCE: 虽然…但是…
```

The file was read again: `Next: Lesson 03, part 2 of 2`, `To reinforce: 虽然…但是…`, and the line `2-03.1 | 过 次 已经 开始 完 时` are there.

## Exercises per step, learner messages

| Step | Exercises | Learner messages |
|---|---|---|
| Opening ("próxima aula") | – | 1 |
| Review | 5 | 5 |
| Vocabulary (table, 5 usage notes, 4 chunks) | – | 0 |
| Round 1 | 7 | 7 |
| Round 2 | 5 (3 questions, 2 situations, 1 follow-up) | 9 |
| Round 3 | 5 (3 situations, 2 conversations: 3 turns and 5 turns) | 12 |
| Total | 22 | 34 |

## Estimated minutes for a real learner (typing Hanzi with a pinyin keyboard)

- Review, 5 prompts with two corrections and a grammar question: 6 min
- Vocabulary message (table, five notes, four chunks): 4 min
- Round 1, 7 translations, the last three long: 11 min
- Round 2, 5 exercises, 9 messages: 10 min
- Round 3: three situations at about 3 min each (9), short conversation 4, long conversation 8: 21 min
- Close: under 1 min

Total: about 50 to 55 minutes. The skill says a part "aims at about an hour later on", so this is on target, but it is a lot for six words; round 3 alone is two fifths of it.

## Where the skill's text was unclear, silent or contradictory

1. **时 against the three-lines rule and against "no same move".** SKILL.md: "A word that lives in writing (时, 姓名, 妻子) is practised in something written, such as a notice, a form or a message; what people say aloud, your own lines included, uses the everyday word (的时候, 名字)". The brief asks for "every new word in at least three round lines of the plan", and SKILL.md also says "No two exercises of a part ask for the same move". A written-only word in three round lines needs three written genres in one part. I used a road notice (round 1), a question on a school form (round 2, my own line) and a note for a dog sitter (round 3). The third is a stretch: a handwritten note to a friend would more likely say 下雨的时候. Without the count I would have used 时 twice.
2. **check_plan.py does not really count 时.** It reported "every new word in three round lines or more" although 时 as a word is in three lines only; it very likely also counts 的时候 and 什么时候 (the character inside 时候). I could not confirm, since the skill doesn't have me read the script. With that counting, a plan with 时 in zero written lines would also pass, and so would a plan with 时 in no round 1 line as long as 什么时候 is there. Same doubt for 过 (inside no other met word here, so fine) and 完.
3. **How to mark that a prompt is a written text.** "Every translation prompt … A line, not a description. Never a fragment, a scene description, a stage direction in parentheses". But a written word has to be framed as a notice, or the learner will write 的时候, which is correct Mandarin for the same Portuguese sentence. I put a lead-in sentence above the prompt ("Agora um aviso escrito, daqueles de placa:"), which is a scene description by another name. The skill and lesson-format.md give no format for it.
4. **虽然…但是… against "Same content".** "Nothing in it that the answer leaves out (an "and", "but", …)" covers extra words in the prompt, but not the reverse: Portuguese "Embora…, …" cannot take "mas", so the answer has a 但是 the prompt doesn't have. The text is silent on a word the answer has and the prompt can't have. Two prompts of this part are in that case (review 4, round 1 · 7).
5. **但 and 但是 each get "one prompt per word".** The brief: "REVIEW: one prompt per word of 2-02.2: 但是 准备 等1 虽然 但". lesson-format.md says of words that translate the same way: "give each exercise a context that fits only one, or accept both". No context fits only 但, so the review has two prompts for the same move in practice ("…, mas …"), plus 虽然…但是… in a third: three of five review prompts turn on "but". The brief should fold 但 into 但是.
6. **The sense of 过.** The table teaches 过 as experience (去过). The most natural reply in two of my situations is the other 过, completion (我已经吃过了 for "I've already eaten"). SKILL.md says "It can't tell which sense of a word a sentence uses", and "Two forms close in meaning (过 and 了) go in separate exercises", but nothing says which sense of 过 this part teaches or whether 吃过了 is in or out. I kept it out and used 我已经吃了, and the brief gives no sense number for 过 (it does for 等1, 会1). A learner who answers 我吃过了 is right, and the tutor has no instruction for it.
7. **是…的 is needed and not met.** The natural question for 开始 about the past is 你是什么时候开始学中文的？ Every character is met, so check_plan.py would pass it, but the pattern is not in Done. "If the natural sentence needs a word or pattern the learner hasn't met, change the prompt" made me drop the best question of the lesson for 你早上几点开始工作？. My own reference in conversation 1 (我星期天开始看的) still carries that 的 and passed the checker; the learner never had to produce it because the fixed reply took the other branch.
8. **What a miss is in round 3 after "I don't know".** "`--missed`: what the learner got wrong in this part, or got only after help with the answer". On a situation (N=20) there is no single item, and lesson-format.md says "help first (translate your line, or give context or the start of the sentence)". Is the start of the sentence "help with the answer"? I gave the first clause and context without the new words, the learner then produced 已经开始了, and I recorded no miss. The text should say what goes in `--missed` when a whole situation gets "I don't know".
9. **Bringing back a corrected pattern when only free exercises are left.** "After a correction, bring the item back once, in a later exercise of the part … rework one still to come". The 虽然…但是… order error came in the last translation of round 1. Rounds 2 and 3 are situations that must give "never the sentence or the structure to use", so nothing left can call for 虽然…但是… without naming it. It went to `--missed`. The rule works only while translations remain; the skill doesn't say so.
10. **Follow-up: when, and how the runner counts it.** "When the answer opens something, follow up once." Once per round, or once per question? I read it as once per question and used it once in the round. It is unclear whether the follow-up belongs after a "too short" answer has been completed (I did that).
11. **NAMES line.** "the names of people and places you use on a `NAMES` line". The format of the line is not given in SKILL.md; the brief only says "add a SUPPORT or NAMES line above DONE". I guessed `NAMES 北京` and the checker accepted it. Nothing says whether a place name is shown to the learner under the table like an extra word; 北京 appeared only in my conversation line with pinyin and no meaning, since "Your own lines there go in Hanzi and pinyin with no translation".
12. **"of" in the title and counters.** Labels fix lesson, part, review, round and so on, but "part 1 of 2", "Review 2 of 7" need "of" and the title needs the level word; I wrote "de". Fine in Portuguese, unstated in general.
13. **Usage notes add up.** lesson-format.md: "add a one-line usage note only for a word whose use the meaning can't show". In this part five of six words qualify (过, 次, 已经, 完 need a pattern, 时 is written). Five note lines plus four chunks make the vocabulary message long; the rule gives no ceiling and no way to choose.
14. **Chunks: two to four, and structures take all four.** "A new word that is a structure … is shown in two forms across the chunks". 过 and 完 each took two chunks, so 开始 and 时 have no chunk, and 次 and 已经 ride inside the others. The text doesn't say whether every new word should be in some chunk.
15. **The order of step 3 of the plan and the checker.** The prompts are written after the checker runs, so the plan file is edited after it passed. I ran the checker a third time to be sure the `prompt:` lines don't break it; "run it again, twice at most" could be read as forbidding that.
16. **Close before the closing message, in one learner turn.** "Run the close, put the file back, then send the closing message", and lesson-format.md: "it can share a message with the feedback on it". Fine here; the offer "starting the next part now" comes after a part of about 50 minutes, which few learners would take.

## Rules I could not satisfy

- **"The prompt says exactly what the answer says"**: review 4 and round 1 · 7 (Embora… without "mas", answer with 但是).
- **"A line, not a description"**: round 1 · 5 needed the lead-in "Agora um aviso escrito".
- **"After a correction, bring the item back once"**: 虽然…但是… order (N=12) had no later exercise that could take it. 中国 (N=2), 但 order (N=5), 过 (N=6) and 已经…了 (N=16) came back naturally in exercises already planned, with no rework.
- **"a prompt for each review word"** with different moves: 但是 and 但 can't be told apart by a prompt.
- **Older words**: all five lines used (让 in round 3 · 1, 公司 and 忙 in round 3 · 4, 下雨 in review 5 and round 3 · 1, 便宜 and 太 in review 4, 你 吗 不 throughout). 帮忙 was only in a planned branch that wasn't taken.
- **"the last conversation … make it five or six turns that call on the whole part"**: the long conversation calls on 过, 次, 开始, 完; 已经 is not needed in it and 时 can't be (spoken). "The whole part" is not reachable when a word is written-only.

## Two exercises that ask for a close move

- **Round 2 · 5 and conversation 1 (round 3 · 2)**: both end in "我看过两次了" about a film or a book ("I've seen or read it twice").
- **Round 1 · 6 and round 3 · 4**: "the work is / isn't finished" (工作还没做完 and 工作已经做完了).
- **Round 2 · 4 and the long conversation**: both turn on "have you eaten" (已经吃了, 吃晚饭了吗). Different roles (the learner declines in one, accepts in the other), but the same topic.
- **Chunk 1, round 1 · 1, round 1 · 7 and the opening of the long conversation** all use 去过/来过 + 中国. Four lines on "been to China" is the frame the words pull towards; the rule "A new frame" covers prompts, not chunks against prompts.
- **Review 1, 4 and 5**: three "but" sentences, as said above.

## Mandarin a mainland speaker might not say, and the cause

- **这个歌** and **这个电影**: the usual measure words are 首 and 部, not met. 这个 is common in speech, so I did not spend a SUPPORT word.
- **下雨时请不要让它去外边** in a note to a friend: 下雨的时候 would be more usual; caused by the three-lines count for 时.
- **你学习时喜欢听歌吗？**: fine on a form, a little odd as a form question in the first place; same cause.
- **你吃晚饭了吗？ … 还没吃**: natural. I avoided 吃过了 here, which is at least as common, because of the sense of 过.
- **我星期天开始看的** (reference only): natural, but uses the 的 of 是…的, not met.
- **明天的课上午九点开始，别忘了**: natural.
- pypinyin gives "yī fú" and "xǐ huān" for 衣服 and 喜欢 (neutral tones lost); the tutor accepted them, since tones are "the learner's own practice".

## How the tutor handled each kind of reply

- **Grammar question (N=3)**: confirmed, answered in two sentences with one example from met words (我在家吃饭), went on.
- **Natural alternative (N=9)**: the sentence had none of the script's pairs, so the reply was the plain right answer. Not tested in this session.
- **Missing word (N=2 去中, N=16 已经吃)**: the "Incorrect" format: opener, the answer in a blockquote, one line per fix, the corrected sentence in two lines. N=16 was in round 2, where the format for a free answer says "correct what is wrong"; I used the same blockquote format, and the text doesn't say whether a free answer takes the blockquote.
- **Pinyin (N=4, 11, 18)**: accepted, Hanzi shown on one line, the keyboard reminder once (N=4). On N=18, a free answer, the Hanzi line shows my reference, which is the same sentence.
- **Wrong order (N=5, N=12)**: "Incorrect" format with the stretch in the right order. N=19 would have been a wrong order and was replaced by the fixed reply.
- **"I don't know" (N=6 translation)**: answer as a corrected sentence with one line of help, no blockquote. **(N=20 situation)**: help first, the start of the sentence and context; the learner then gave the reference.
- **Fixed: too short (N=13)**: confirmed, asked for the rest in one line; then a follow-up question.
- **Fixed: "pode traduzir?" (N=14)**: translated the line, repeated what to add. Not a miss.
- **Fixed: reply without the new word (N=17)**: accepted, asked once for a version with 过 by name. Not a miss.
- **Fixed: the other way (N=19)**: the planned second line for "finished" was used; the conversation ran three turns and still used 已经, 过, 次, 的时候.
- **N=13 hit the "don't know" rule of the script and N=14, 17, 19 were replaced too**, so in this session the script itself decided only 18 of 22 exercises.

## Other remarks

- 22 exercises and 34 learner messages for 6 words. The brief's "round 3, 5 exercises, two of them conversations" is heavy next to round 1; a learner who types slowly passes the hour.
- The brief's check "every new word in at least three round lines" was reached for all six, but for 已经 mostly through references the learner may never write.
- The course file's lesson names are still in English except Lesson 03 ("Ask for help and say why", …) while Language is Português. SKILL.md says "never edit that file by hand, except to translate the names and labels it asks you to"; `course.py part` asked for nothing, so I left them. The closing message names only the number, so it didn't show.
