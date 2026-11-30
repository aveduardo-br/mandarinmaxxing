# Notes · round 11 · s18-first-regular

Scenario: `próxima aula`, HSK 1, Lesson 03 part 1 of 2, 23 words met, audio off, language Português.
Files read: `SKILL.md`, `lesson-format.md` (plus the runner and `student.py`). `first-parts.md` was not read: the brief said `EARLY PART: no`. `audio.md`, `requests.md`, `setup.md`, `levels.md` not read (no trigger).

## Scripts run, with output

Paths shortened here: `S` = `/home/claude/repos/mm/skills/mandarinmaxxing`, `O` = the output directory. Every command was run with full paths.

1. `python3 S/course.py part O/course/course.md O/plan.txt` (exit 0)

```
PART: HSK 1 · Lesson 3 · Say who you are · part 1 of 2
NEW WORDS, in blocks that work together: 叫 什么 名字 请问
REVIEW: one prompt per word of 1-02.2: 喝 吃 饭 请 想 喜欢 做
OLDER WORDS: use one from each line, the one that fits a sentence best:
  3 back (1-01.2): 您 or 好
EARLY PART: no (23 words met before this part)
ROUNDS: round 1, 4 translations; round 2, 4 questions and situations; round 3, 3 situations, one of them a conversation (up to 5 in rounds 1 and 2 when the words have that many different contexts); every new word in at least three round lines of the plan
LAST STEP: with audio, the dictation, and the narration when the met words carry it (audio.md); without audio, the part ends after round 3
AT THE CLOSE: run `course.py close <course.md>`, with --missed and --recovered for the items to reinforce
PLAN HEADER written to .../plan.txt: add a SUPPORT or NAMES line above DONE if the part needs one, and the plan lines at the end.
```

2. `python3 S/check_plan.py O/plan.txt`, attempt 1, Mandarin lines only (exit 0, passed)

```
CHECK (advice only, the plan does not fail on these):
  做饭: met words cover it, but it is also a word not met yet. Keep it only if you mean the parts. In: 你喜欢做饭吗？ (and 1 more lines)
OK: 28 lines, every character met, every new word in three round lines or more.
```

3. Same command after the `prompt:` lines were added: same output, exit 0.
4. Same command after the conversation was reworked mid-part (see T40/T42): same output, exit 0. The skill does not ask for this run; I did it because the reworked lines are new Mandarin.
5. `python3 qa/benchmark/student.py N "<expected>"` for N = 1 to 18. Replies as in the transcript (N 12, 13, 15 and 18 replaced by the runner's fixed replies; raw outputs were: N12 `你叫什么名字，我叫Marco。`, N13 `não sei essa`, N15 the reference unchanged, N18 `nǐ hǎo ！ wǒ jiào 。 wǒ hē ， xiè xiè 。`, computed on the first version of the conversation).
6. `python3 S/course.py close O/course/course.md` (no `--missed`, no `--recovered`; exit 0)

```
CLOSED: 1-03.1 | 叫 什么 名字 请问
SAVED to .../course/course.md: Next is `Lesson 03, part 2 of 2`. Put this file back where the course is kept.
TO REINFORCE: none
```

The file was read back: `Next: Lesson 03, part 2 of 2`, new line `1-03.1 | 叫 什么 名字 请问` under Done.

Order slip of mine, not the skill's: I ran the close before writing the transcript file (the session itself was already fully determined by the plan and the student script). In the transcript the close sits where the skill puts it, before the closing message.

## Exercises per step and time

| Step | Brief asked | Given |
|---|---|---|
| Review | 7 | 7 |
| Round 1 | 4 | 4 |
| Round 2 | 4 | 4 |
| Round 3 | 3 (one conversation) | 3 (2 situations + 1 conversation of 2 learner turns) |
| Listening | none | none |

18 counted exercises, 46 messages. Estimated 20 to 25 minutes for a real learner at this level (typing Hanzi slowly), inside "about ten minutes for the very first ones, up to about an hour later on".

## How well rounds 2 and 3 could be filled with 23 + 4 words

Short answer: the counts were reached, but only by reusing three frames. The numbers the brief gives (4 + 4 + 3) are too high for this part if "A new frame" is read strictly.

- What the met words allow. Pronouns: 我 你 您 only (no 他, no 的, no 是, no 也, no 呢). Verbs: 要 想 喜欢 喝 吃 做 叫. Nouns: 水 茶 饭 名字. So every sentence with a new word is one of three frames: `X 叫什么名字`, `我叫 N`, `X (想/要/喜欢) V 什么`. I count about six sentences that are really different. The part needed 11 round exercises plus 3 chunks.
- Frame reuse that resulted. `…叫什么名字？` is the answer or part of the answer in the chunk, Round 1 · 1, Round 1 · 4, Round 2 · 1, Round 3 · 1 and the conversation (six times). `你/您想喝什么` is in Round 2 · 4, Round 3 · 2 and my conversation line. `check_plan.py` passed because no two lines are the same string, but "No two prompts are the same sentence with one piece swapped (the subject, the object, the time, the place, a name)" is strained by Round 1 · 1 (`对不起，您叫什么名字？`) against the chunk (`请问，你叫什么名字？`), and by Round 3 · 1 against the Round 2 · 1 reference (same sentence plus 你好).
- 名字 can be said only inside `叫什么名字`. "A word that is natural on its own is used on its own at least once" cannot be met: 你的名字 needs 的, 名字是 needs 是. The "three round lines" rule for 名字 was met only by repeating the one frame.
- 请问 has one natural use here (before a question to a stranger). To reach three round lines I put it in Round 2 · 4's reference, `你好！请问，你想喝什么？`, said to a visitor at home: slightly stiff, a host would just say 你想喝什么.
- Round 2 "question about the learner": only two questions exist that the learner can answer (name; what they like to drink). "an instruction to answer and add one thing (when, how often, why)" has no usable "one thing": no time words, no 因为, no frequency. I used "devolva a pergunta" and "diga também do que você não gosta". The second reference (`我喜欢喝茶，我不喜欢喝水`) is true of nobody: the drinks are 水 and 茶, the foods are 饭.
- Round 2 "situation with a goal": workable (café, visitor), but every goal is "find out what someone wants / is called".
- Round 3 "Situations that take two or three linked pieces of information": reachable only as greeting + name + question, or greeting + two 什么 questions. No connector exists to link pieces.
- Round 3 conversation: workable for two learner turns. "Plan your second line for the two likeliest replies" was possible only after I changed the opening from a name question to a yes/no question (`你想喝茶吗？`), which is not about this part's words; the part's words come in on the second line.
- "Naturalness comes before every count … give fewer" would have justified Round 2 with 3 and Round 3 with 2. I kept the brief's numbers because each exercise, taken alone, is a natural sentence in a different situation; a stricter reader would cut. The skill gives no test for when "different situation, same sentence" counts as a repeated frame in rounds 2 and 3: the "A new frame" check is written under "Every translation prompt", which covers "the review and round 1" only.

## Where the skill's text was unclear, silent or contradictory

1. **NAMES is never explained.** The brief says "add a SUPPORT or NAMES line above DONE if the part needs one". `SKILL.md` explains only SUPPORT ("Put them on a `SUPPORT` line of the plan"). A part called "Say who you are" cannot be taught without a name. I guessed the syntax (`NAMES 王明`), and the check passed, so the guess was accepted; nothing says whether names go separated by spaces, whether a name counts toward the "two at most" extra words, or whether it must be shown to the learner with pinyin.
2. **The learner's own name: silent.** Nothing in `SKILL.md` or `lesson-format.md` says what the learner writes after 我叫: Latin letters, a transliteration the tutor offers, or a Chinese name. I told the learner to write the name in Latin letters and used `Marco` in the references. Side effect: a translation prompt cannot contain 我叫 + name, because the tutor does not know the name, so 我叫 was practised only in rounds 2 and 3, never in round 1. Second side effect, in the test tooling: `student.py` drops non-Hanzi in its pinyin rule (N18 raw output `wǒ jiào 。`).
3. **Lesson names in English with Language: Português.** "never edit that file by hand, except to translate the names and labels it asks you to" and "**Lessons** holds each lesson's map number and its name in the learner's language. Use these names in every chat". The file holds English names, and `course.py part` asked for no translation (its brief prints `Say who you are`). I translated the title on the fly ("Dizer quem você é") and did not touch the file, as the task said. A later chat will translate it again, possibly differently, which breaks "Use these names in every chat". The skill should say what to do when the names in the file are not in **Language**.
4. **"Say what to do … before the first exercise of each kind, and nowhere else: 'Translate into Mandarin' in the review and in round 1".** Two readings: once per kind (then only in the review), or once in the review and once in round 1. I wrote it in both places. Also nothing is given for the conversation: neither a counter rule ("Round 3 · 3 of 3" then context then my line was my guess) nor an instruction line.
5. **Which of the brief's older words count as used.** "Use one from each line in the review or the rounds." The line was `您 or 好`; 好 is inside 你好 and 您好 in almost every plan, and 您 was needed anyway. The line carries no information at this stage.
6. **The review "at the level of the course".** "Write the prompts at the level of the course … full sentences built from everything met before this part". With 23 words and seven review words that are all verbs of wanting, eating and drinking, the seven prompts are close variations (`我不喝茶，我要水` / `我不想吃饭，谢谢` / `对不起，我不喜欢喝茶`). "A new frame" is under real strain in the review as well, and the skill says "shorten round 3 and the listening step, never the review", so the review cannot be cut to fewer than one prompt per word.
7. **`--missed` after help that was not on the item.** "what the learner got wrong in this part, or got only with help, and didn't get right unaided later in it". In Round 2 · 2 the learner asked for my question to be translated, then produced 我不喜欢喝水 correctly. Is that "unaided" for 不喜欢 (missed at Review 6)? I read it as unaided, since the help was on my line, not on their answer. The same doubt applies to "ask once for a version with that word, by name": is a version given on request "with help"? I read it as not.
8. **Reworking after a correction against the plan check.** "rework one still to come, in a new frame". I reworked the conversation after T40 so the learner would have to produce 名字. The skill does not say whether reworked lines go back through `check_plan.py`; "run it again, twice at most" reads as a limit for the planning stage only.
9. **"The first time in a course, read the kept document again to confirm the new line is there."** A chat cannot know whether an earlier chat already did this. I read it back anyway.
10. **Chunk "shown in two forms".** "A new word that is a structure (a particle, a complement, a pattern such as 过, 完 or 比) is shown in two forms across the chunks: statement and negative, or question and answer." It is unclear whether 什么 is "a structure". I treated the pair `你叫什么名字？` / `我叫王明。` as question and answer.
11. **Usage note under the table.** "add a one-line usage note only for a word whose use the meaning can't show … a word that needs a pattern". I gave one line for 什么 (stays in place, no 吗). The list has no case for a question word, so this was a judgement.
12. **check_plan advice on 做饭.** "met words cover it, but it is also a word not met yet. Keep it only if you mean the parts." 做 and 饭 were taught together in 1-02.2 and 做饭 is the only way to say "cook" there; the advice will fire in every part from now on.

## Rules I could not satisfy

- "A word that is natural on its own is used on its own at least once": 名字, never outside 叫什么名字 (no 的, no 是).
- "Each prompt joins a new word or chunk to words met earlier, in a form the chunks didn't show: the negative, the question, another person or time": no natural negative of the new words exists (我不叫 needs a context with 是 or a second name), no other person than 你/您, no time word. Round 1 · 1 differs from the chunk only by 您 and the opener.
- "The first prompt for a new structure is one sentence of middling length; the last ones are a long sentence or two connected ones": Round 1 · 2 is five characters (`你想做什么？`); only Round 1 · 4 is long, and it is three short sentences in a row, not one long one.
- "A question about the learner … add one thing (when, how often, why)": none of the three is sayable.
- "mix in structures of earlier parts": only 吗 questions, 不 and 请 exist; they are mixed in, thinly.
- "A new frame" across the part: see the section above.
- "Fix the total in the first counter and keep it" and all formatting rules: satisfied.
- "Never a choice between answers": satisfied.

## Mandarin a mainland speaker would not quite say

- `你好！请问，你想喝什么？` to a visitor at home (Round 2 · 4 reference): 请问 is too formal for a guest. Cause: the "three round lines" rule for 请问.
- `对不起，您叫什么名字？` (Round 1 · 1): to someone addressed as 您 a speaker would say 请问您贵姓 or 怎么称呼; 您叫什么名字 is correct but blunt. Cause: no 姓, 贵 or 怎么; and the same holds for Round 1 · 4.
- `您好，请喝茶。` (Review 4): fine. `我想喝水，你要吗？` (Review 5): natural.
- `我喜欢喝茶，我不喜欢喝水。` (Round 2 · 2 reference): grammatical, odd as content. Cause: two drinks in the vocabulary.
- `你好！你想喝茶吗？` as the first words of a stranger opening a door (conversation): abrupt. Cause: the opening line had to be a yes/no question built from 23 words, with my name removed so the learner would ask for it.
- `您好！请问，您想吃什么？想喝什么？` (Round 3 · 2): natural waiter talk.
- Student's `你叫什么名？` (T39): heard in casual speech. I corrected it as incomplete because 名 alone is not taught; a stricter reading of "Judge the learner's answer by whether it is natural Mandarin" would accept it with a remark.

## How the tutor handled each kind of reply

- **Grammar question (N3, T7)**: confirmed, answered in two sentences with an example from met words (我不要茶), then the next exercise. The question was vague ("por que a frase fica nessa ordem?"); the answer picks the 不 + verb order, the only order point in the sentence.
- **Natural alternative (N9, T19)**: `student.py` knows no alternative for `你想做什么？`, so it answered right. Not exercised in this session.
- **Missing word (N2, T5: 吗 dropped; N16, T39: last character of 名字 dropped)**: "Incorrect" format, one fix line, corrected sentence in two lines. 吗 came back unaided in Review 7. 名字 came back in the reworked conversation.
- **Pinyin (N4, T9; N11, T23)**: accepted, Hanzi shown on one line; keyboard reminder once, at the first one. At N11 I added one line on *míngzi*, because pypinyin writes `míng zì`; "pronunciation and tones are the learner's own practice" could be read as forbidding that remark.
- **Wrong order (N5, T11)**: "Incorrect" format with the stretch in the right order. The same two-clause shape (statement, then question) came back in Round 1 · 3 and was right.
- **"I don't know" (N6, T13)**: answer given as a corrected sentence with one line of help, no blockquote. 不喜欢 came back in Round 2 · 2, whose task asks what the learner does not like.
- **Round 2 first, too short (T25)**: "ask for the rest in one line"; the learner gave the reference; I then answered the returned question with my name.
- **Round 2 second, "não entendi, pode traduzir?" (T29)**: translated my line and repeated the instruction; reference given back; confirmed.
- **Round 2 last, correct without the new word (T35, `你好！你想喝茶吗？`)**: accepted, then "ask once for a version with that word, by name" (什么); reference given back.
- **Round 3 conversation, the other way (T43)**: the reference said yes to tea, the fixed reply says no. My planned line for "no" was used (`没关系。我叫王明。你想喝什么？`). The learner's second turn used the reference (the runner fixes only the first reply; I did not count it in N).

A caution on the result: the reply at T43 is written by the tutor under the runner's rule, and it contains 名字 written correctly. That is what keeps `你叫什么名字` out of `--missed`. With a real learner the outcome could differ; the close with no `--missed` is therefore the weakest judgement of this session.

## Other observations

- `course.py close` printed "Put this file back where the course is kept" although the file it wrote is already the kept one; harmless here.
- The table template pins `@v0.9.0` in the script URL; copied character for character as told.
- Nothing in the part needed a SUPPORT word.
