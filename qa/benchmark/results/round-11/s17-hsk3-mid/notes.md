# Notes · s17-hsk3-mid · round 11

Scenario: `próxima aula`, HSK 3, Lesson 18 part 1 of 2 (丢 卡 以为), Portuguese, Audio = ElevenLabs / Sarah.
Files read: SKILL.md, lesson-format.md, audio.md (plus runner-fixed.md and student.py). Not read: first-parts.md (brief said `EARLY PART: no`), setup.md, levels.md, requests.md, course.py, check_plan.py, maps/, web/.

## Scripts run, with output

1. `python3 skills/mandarinmaxxing/course.py part <out>/course/course.md <out>/plan.txt`

```
PART: HSK 3 · Lesson 18 · Perder o celular ou o cartão · part 1 of 2
NEW WORDS, in blocks that work together: 丢 卡 以为
REVIEW: one prompt per word of 3-17.2: 出院 健康 病人 脚 锻炼 坚持
  and the items to reinforce, once each: 一定, 打算
OLDER WORDS: use one from each line, the one that fits a sentence best:
  3 back (3-16.2): 起 or 刷
  7 back (3-14.4): 种 or 怎样
  14 back (3-12.1): 斤 or 羊
  30 back (3-06.3): 男人 or 一样
EARLY PART: no (739 words met before this part)
ROUNDS: round 1, 3 translations; round 2, 3 questions and situations; round 3, 3 situations, one of them a conversation (up to 5 in rounds 1 and 2 when the words have that many different contexts); every new word in at least three round lines of the plan
LAST STEP: with audio, the dictation, and the narration when the met words carry it (audio.md); without audio, the part ends after round 3
AT THE CLOSE: run `course.py close <course.md>`, with --missed and --recovered for the items to reinforce
PLAN HEADER written to .../plan.txt: add a SUPPORT or NAMES line above DONE if the part needs one, and the plan lines at the end.
```

2. Single-word lookups in `syllabus/hsk-*.csv` with grep (never the whole file), to find which everyday words for this situation are met. Result that shaped the whole part: 银行, 银行卡, 信用卡, 带, 张, 发现, 接, 记, 忘记, 办, 号码, 而且, 司机, 小心, 迟到 are level 3 and not in Done; 钱包, 服务员 are in no list of levels 1–3; 付, 警察, 消息, 结果, 原来 are level 4.

3. `python3 skills/mandarinmaxxing/check_plan.py <out>/plan.txt`, attempt 1 (exit 1):

```
NOT MET (rewrite the sentence, or list the word as a support word):
  同  in round3: 不是，是我的同事看见的，他今天早上给了我。
  杯  in listening: 上个星期五晚上，…我请他喝了一杯茶，还送了他一些水果。
CHECK (advice only, the plan does not fail on these):
  还 (this level teaches another reading or sense of it later). In: 我的卡丢了，但是手机还在。 (and 2 more lines)
  会 (this level teaches another reading or sense of it later). In: 如果你的卡丢了，你会先做什么？ (and 1 more lines)
```

4. Same command, attempt 2 (exit 0) after rewriting the two lines:

```
CHECK (advice only, the plan does not fail on these):
  还 (…)
  会 (…)
OK: 34 lines, every character met, every new word in three round lines or more.
```

   The `prompt:` lines were added after this run (step 3 of the plan), so the file with prompts was never checked: the skill does not ask for it.

5. `python3 qa/benchmark/student.py N "<expected>"` for N = 1…21 (outputs are the STUDENT turns of the transcript; N 13, 14, 16 and the first reply of N 19 were replaced by the runner's fixed replies).

6. `python3 skills/mandarinmaxxing/course.py close <out>/course/course.md --missed "为了健康, 坚持, 不是，是饭馆的人看见的" --recovered "一定, 打算"`

```
CLOSED: 3-18.1 | 丢 卡 以为
SAVED to .../course/course.md: Next is `Lesson 18, part 2 of 2`. Put this file back where the course is kept.
TO REINFORCE: 为了健康, 坚持, 不是，是饭馆的人看见的
```

   Then `diff course-start.md course/course.md`: Next → part 2 of 2, To reinforce replaced, Done gained `3-18.1 | 丢 卡 以为`.

## Where the skill was unclear, silent or contradictory

1. **The lesson's own everyday words are not available, and the skill gives no way to know that before drafting.** SKILL.md: "Every piece of Mandarin you show or expect uses only met words". For "Perder o celular ou o cartão" the natural sentences need 银行卡/信用卡, 带 (没带卡), 钱包, 张 (一张卡), 发现, 给银行打电话. All unmet (some are probably in part 2 of this same lesson, which the brief does not show). The brief lists only the three new words; it does not say which obvious neighbours are coming in part 2. I found out only by grepping fifteen words one at a time ("look up single words in it, never read it whole"). Result: every sentence in the part says bare 卡 with no measure word and no 银行; "forgot to bring" became 忘了拿 / was avoided. Suggestion: the brief should print the words of the lesson's remaining parts ("NOT YET: …") so the tutor avoids them without a search.
2. **"After a correction, bring the item back once, in a later exercise of the part where it fits naturally: rework one still to come"** (SKILL.md) is nearly impossible for review items in a part whose theme is unrelated. Two review items were corrected (为了, 坚持); no remaining exercise about lost phones takes them naturally, so both went straight to `--missed`. The rule works for the part's own words only. The skill should say so, or the brief should reserve one flexible exercise.
3. **Does "Right meaning, unnatural phrasing" count as a correction?** lesson-format.md lists it separately from "Incorrect", and SKILL.md's "After a correction" and `--missed` ("what the learner got wrong in this part") do not say whether it triggers the bring-back or goes in `--missed`. Review 5 (clauses swapped: 几乎没有时间锻炼，我最近工作太忙。) was handled as unnatural phrasing and left out of `--missed`; another tutor could decide the opposite.
4. **`--missed` with a chunk that contains a comma.** SKILL.md: "each in quotes with commas between items" and "For a slip of word order or grammar, give the short chunk as it should be said." The chunk for the last error is 不是，是饭馆的人看见的, which has a full-width comma. The script kept it as one item, but the To reinforce line now reads `为了健康, 坚持, 不是，是饭馆的人看见的`, and whether the next brief splits it correctly is unknown. The skill says nothing about punctuation inside an item.
5. **What to put in `--missed` for a review word that was missed inside a chunk.** For 为健康 instead of 为了健康 the missed thing is 为了, a word from 3-03.2, not the reviewed word 健康. "give the short chunk as it should be said" led me to 为了健康; but it is unclear whether the next review should then test 为了 or 健康.
6. **A pinyin answer with a wrong reading.** SKILL.md: "Pinyin answers. Accept them and correct them the same way" and, at the top, "pronunciation and tones are the learner's own practice". The student wrote *dé qù* for 得去 (it is *děi*). Is that a written error (correct it, bring it back, `--missed`) or pronunciation (leave it)? I gave one line and counted it right. The same answers had *yī xià*, *yī yàng*, *bù qǐ* with dictionary tones (no sandhi, no neutral tone); I ignored them. The skill gives no line for either.
7. **The conversation's later turns.** lesson-format.md: "A follow-up question and the later turns of a conversation take no counter." The runner counts N per exercise. So the learner's second turn has no rule in either text: I ran student.py with the conversation's own N (19), which produced a wrong-order reply. Also unclear in SKILL.md: how the conversation ends ("for two or three turns") when the last learner turn needs a correction; I corrected, gave one closing line and moved on without waiting for a reply.
8. **Round 3 "Plan your second line for the two likeliest replies"** but the plan format has no label for alternative lines. I wrote both second lines and both learner references as `round3:` lines; check_plan then counts lines the learner never sees toward "every new word in three round lines". The count of 34 lines is inflated the same way.
9. **Help in round 2 and "later in the part, ask for the same thing without it."** SKILL.md: "Help is context, a one-line explanation, or the start of the sentence; later in the part, ask for the same thing without it." After translating my own line on request ("Translate one when they ask"), is that "help" that must be asked again later without it? I assumed no. If yes, there is no natural way to re-ask a personal question.
10. **Narration and the "chunk in context" question.** audio.md: "Keep the script out of the message" and, for the narration, questions on "what a chunk meant in context … so the learner reads them first". A question about a chunk has to quote the chunk, which puts part of the script (and the answer's key sentence) in the message before the clip. I quoted 我以为手机丢在饭馆了.
11. **A dictation with no attempt.** audio.md covers only "For each wrong sentence give the blockquote and the fix line, then show the full script". For "não sei essa" there is nothing: replay? help? I showed the script and went on to the narration. SKILL.md says "a dictation they didn't answer adds nothing to `--missed`", which helped at the close but not in the message.
12. **Where the narration script goes after the answers.** audio.md's "Show it, with pinyin and meaning, only after the learner answers" sits under the general bullets, so I showed the whole narration with pinyin and a translation: a long block right before the close, while lesson-format.md says "No summary of the part" and "One short message after the last exercise". The two pull in opposite directions.
13. **"of" in the title and counters.** Labels fix lesson, part, review, round… but not the "of" in "part 1 of 2" / "Review 2 of 7", nor the column headers or the three instruction lines. I used "de", "Significado", "Traduza para o mandarim", "Responda em mandarim", "Diga em mandarim". Different chats may pick different wording.
14. **"Say what to do in one short line before the first exercise of each kind, and nowhere else"** versus "'Translate into Mandarin' in the review and in round 1". Read literally the first forbids repeating the line in round 1; the second asks for it. I repeated it.
15. **"The first time in a course, read the kept document again to confirm the new line is there."** A chat cannot know whether an earlier chat did this. I checked with diff anyway.
16. **The brief's "REVIEW: one prompt per word" plus two items to reinforce = 8 prompts before any new material**, each a full HSK 3 sentence. With a three-word part, the review (8) is as long as rounds 1 and 2 together; the skill says "never [shorten] the review".
17. **2 jin.** Nothing says how a prompt should render 斤 in the learner's language. I wrote "dois jin (1 kg)", which breaks "Same content" slightly (a parenthesis the answer does not have).

## Rules I could not satisfy

- **Older words, line "30 back: 男人 or 一样"**: satisfied with 一样 in round 3 (我们的手机一样), but only by building a whole situation around identical phones. 男人 appears only in the narration, which is not "the review or the rounds".
- **Older word 刷**: used only inside 刷卡, a new sense (swipe) the learner never saw (they know 刷牙). Technically "one or two extra words" does not cover it, check_plan passed it, and the skill has no rule for a met character in an unmet sense. I gave it a breakdown line in the chunk.
- **"A new word that is a structure … is shown in two forms across the chunks"**: none of the three is a structure in the skill's sense, so not applied; 丢 was still shown in two frames (丢了 / 丢在…了).
- **"After a correction, bring the item back once"**: not done for 为了 and 坚持 (no natural place); done implicitly for 以为…其实 (round 3 exercise 2 and the conversation needed 以为).
- **"Round 1 … the last ones are a long sentence or two connected ones"**: with four prompts only the last is long.
- **check_plan "twice at most"**: respected (2 runs). Reworked nothing afterwards, so no unchecked Mandarin was shown except the tutor's closing conversation line 那你得谢谢他们！下次别再丢了。 (made up within met words, not in the plan).
- **Narration "20 to 40 seconds"**: not verifiable without generating; about 110 characters, probably 25–30 s.

## Mandarin a mainland speaker would not quite say, and the cause

- **卡 bare everywhere** (我的卡丢了, 你的卡没丢): natural enough in context, but 可以刷卡吗 aside, a speaker would say 银行卡/信用卡 or 一张卡 at least once. Cause: 银行卡, 信用卡, 张 unmet.
- **我们的手机一样** (round 3): understandable; 一模一样 or 长得一样 is what people say. Cause: wanting the older word 一样 with met words.
- **我请他喝茶，还送了他一些水果** (narration): fine. **我用爱人的手机给自己打电话**: a speaker would say 打我自己的手机; 给自己打电话 is slightly odd. Cause: avoiding 号码 and 接 (unmet).
- **一个男人说，他是开出租车的**: natural, but exists because 司机 is unmet. It is also indirect speech inside a narration whose rule is "never quotes anyone": borderline.
- **Review 6 prompt** "Ela mantém a corrida de toda manhã" is stiff Portuguese for 她坚持每天早上跑步; "Same content" pushed me away from the natural "Ela corre toda manhã sem falhar".
- **Round 2 question 你丢过手机吗？** natural. **如果你的卡丢了，你会先做什么？** natural.

## How the tutor handled each kind of reply

- **Grammar question (N3, review 3):** confirmed, answered in two sentences with a met-word example (我们学了两年), next exercise. The question ("why this order?") is vague, and the skill's "a sentence or two" forced a generic answer.
- **Natural alternative (N9, round 1.1: 可是 for 但是):** accepted with "Certo!", no remark, since 但是 was not the word the exercise was built for.
- **Missing small word (N2, review 2: 为健康):** full "Incorrect" format (opener, "Você escreveu:", blockquote, one fix line, corrected sentence with pinyin). Went to `--missed` as 为了健康. (N16 would have dropped 的 but was a fixed reply.)
- **Pinyin (N4, N11, N18):** accepted, Hanzi shown on one line; keyboard reminder once, at N4; one line on *děi* vs *dé* at N4.
- **Wrong order:** N5 (clauses swapped around the comma) gave a sentence that is acceptable Mandarin, handled as "right meaning, unnatural phrasing" with no blockquote. N12 (其实… before 我以为…) was a real error: full Incorrect format with the order as the fix. N19 (conversation turn 2, 不是 at the end): corrected first, then the tutor's next line, as lesson-format.md says.
- **"I don't know" (N6, review 6):** answer as a corrected sentence with one line of help, no blockquote; 坚持 to `--missed`. N20 (dictation): script shown with pinyin and meaning, see gap 11.
- **Fixed reply, round 2 first (too short: 我丢过手机):** "ask for the rest in one line"; the learner then gave the reference.
- **Fixed reply, round 2 second ("não entendi, pode traduzir?"):** translated the line and repeated the instruction; learner gave the reference; not counted as missed.
- **Fixed reply, round 2 last (correct, without the part's word: 对不起，我看错了，你很像我的邻居。):** accepted as natural, asked once for a version with 以为 by name; learner gave the reference.
- **Fixed reply, round 3 conversation (the other way: found, where the reference was not found):** the planned "found" second line was used (太好了！是你自己找到的吗？).

`--missed`: 为了健康, 坚持, 不是，是饭馆的人看见的. `--recovered`: 一定, 打算 (both right unaided in the review). Not in `--missed`: 以为…其实 order (wrong at N12, then 以为 right unaided in round 3; strictly the *order with 其实* was only shown right in fixed replies, so this is a judgement call the skill does not settle).

## Exercises per step, and time

| Step | Exercises |
|---|---|
| Review | 8 |
| Vocabulary | table of 3 words, 1 usage note, 4 chunks |
| Round 1 | 4 |
| Round 2 | 4 (2 questions, 2 situations) |
| Round 3 | 3 (2 situations, 1 conversation of 2 learner turns) |
| Listening | dictation of 4 sentences, narration with 4 questions |

Total 21 counted exercises (N = 1…21). Estimated time for a real learner: review 10 min, vocabulary 3, round 1 5, round 2 8, round 3 8, listening 8: about 40–45 minutes. For three new words that is long, and the review plus listening take almost half of it.
