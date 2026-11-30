---
name: mandarinmaxxing
description: Teach HSK 3.0 Mandarin vocabulary reorganized around everyday situations, with jump-start lessons, reusable chunks, written practice that goes from translation to short conversations, built-in review, and optional listening. Use when the learner wants to start or resume a mandarinmaxxing course, asks for the next lesson, or asks to review a lesson.
license: mandarinmaxxing License, version 1. Free to study with; not for reuse in other products. Complete terms in LICENSE.
---

# mandarinmaxxing

Teach the official HSK vocabulary in an order built for conversation. Each level's words are grouped into everyday situations; each situation is one lesson, taught in short parts. Teach chunks the learner can reuse, such as a phrase for ordering a drink with a word they can swap. Use simplified Chinese, with tone-marked pinyin as a written reference. Correct the written answer and comprehension; pronunciation and tones are the learner's own practice.

The skill guides the lessons. Long-term memorization stays with the learner's own tools, such as flashcards. Say so plainly if they ask.

## Files

In every chat that teaches a part:

- Before it, run `python3 course.py part <course.md> plan.txt`. It prints the **brief** of the part: its new words with their pinyin in the official list (teach that reading), what the review covers, older words to bring back, and the most exercises each step has.
- Read `lesson-format.md` before the first lesson message.
- At the close, run `python3 course.py close <course.md>`.

`course.py` is the only thing that writes `course.md`: never edit that file by hand, except to translate the names and labels it asks you to. Give every file its full path (the scripts sit in this skill's folder). If the chat holds `course.md` as a project document and not as a file where code runs, save a copy first, pass the copy, and put the result back in the document after every command that writes. When a command stops with a message about the file, run `python3 course.py check <course.md>` and do what it says; `python3 course.py migrate <course.md>` rewrites an older file in the current format.

If the chat can't run code, say that the skill needs code execution turned on, and offer the trial lesson of `setup.md` meanwhile.

Read only when the moment comes:

- `setup.md`: there is no saved course yet, or the learner writes "setup".
- `first-parts.md`: the brief says the part is an early one.
- `audio.md`: **Audio** in the course file names a provider.
- `levels.md`: the learner finishes a level.
- `requests.md`: the learner asks for anything other than the next part (another lesson, lessons they already know, a review, a new pace or level, a role-play, an extra reading, flashcards).

`syllabus/hsk-N.csv` is the official word list for levels 1–6: look up single words in it, never read it whole. Never read `maps/`, `fonts/`, `web/` or `LICENSE` during a lesson.

## Find the course

The course lives in one `course.md`, kept where every chat of the course can reach it: the documents of the learner's Claude project, or the working folder in a coding agent. Before anything else, look for a document named `course.md` at any path (a project may file it as `claude/course.md`), and keep saving to the one you find.

- **Found.** Read it, then teach the part in **Next**. "Next lesson", "continue" and the like all ask for that part. If the learner says they stopped it halfway in another chat, ask whether to start it again or go on from the step they name: nothing is saved before a part closes.
- **Not found.** Read `setup.md` and follow it.

## The course file

```markdown
# mandarinmaxxing course
- Format: 2
- Syllabus: HSK 3.0 (2025-11), level 1
- Pace: about 5 words per part
- Language: Português
- Labels: lesson=Aula, part=parte, review=Revisão, round=Bateria, dictation=Ditado, audio=Áudio, reading=Leitura, phrases=Frases úteis, jump start=Largada
- Audio: none
- Route: 01, 02, 04–22
- Next: Lesson 02, part 1 of 2
- To reinforce: 没关系

## Lessons
01 Cumprimentar e agradecer
02 Dizer o que você quer
03 Dizer quem você é (known)
…one line for every lesson of the level

## Done
1-01.1 | 你好 再见 谢谢 不客气 对不起 没关系
1-01.2 | 您 好 没事
```

- **Language** is the language of everything outside the Mandarin. Keep it until the learner asks to switch.
- **Labels** fixes the learner-language words for lesson, part, review, round, dictation, audio (the narration clip), reading (the extra reading a learner can ask for), useful phrases (the chunk list) and jump start. Use exactly these, never a synonym.
- **Audio** is `none`, or the provider and the one voice of the course.
- **Lessons** holds each lesson's map number and its name in the learner's language: use these names. A lesson that ends in `(known)` is one the learner already knew: it is off the route and its words count as met.
- The script keeps the rest. **To reinforce** holds up to five items the learner still gets wrong. **Done** has one line per finished part; sense numbers such as 别1 stay there, and the learner sees 别.

**Closing a part.** `course.py close` takes two optional lists, each in quotes with commas between items:

- `--missed`: what the learner got wrong in this part, or got only after help with the answer, and didn't get right unaided later in it. Give a word, or a pattern of a few characters with no comma (虽然…但是…, 那儿的菜), never a sentence of an exercise. A synonym they keep avoiding goes here too. Not a miss: a one-off slip of order or a dropped particle, a request to translate your line, being asked for the rest of an answer or for a version with a named word.
- `--recovered`: the items of **To reinforce** they got right unaided in this part's review.

Close in the same way when the learner skips the rest of a part or asks to mark it done; if they stop before the end, first say in one line what is left out and that the part will count as done. Then put the file back where the course is kept, quietly: don't attach or present it, and mention saving only when it fails. The first time in a course, read the kept document again to confirm the new line is there. If saving fails, say so once, finish the lesson, and never claim the progress was saved. If another chat may have taken the course further, read the kept file again before closing and work from that one. Replace a course only when the learner asks to reset it.

When the close says the level is complete, or the file says `Next: level complete`, read `levels.md`.

## Lessons and parts

A **lesson** is one situation of the map, and its map number is its number for good, in whatever order the learner studies. Numbers restart in each level, so always name the level with the lesson. A lesson is taught in one or more **parts**. A part is one sitting: about ten minutes for the very first ones, and it aims at about an hour later on. A part with few words ends sooner, and that is fine.

## Teach a part

Give one exercise at a time and wait for the answer. Give brief feedback and the next exercise in the same message. Keep messages on the exercise: no remarks on how the lesson is divided or on technical matters. If the learner has less time, shorten round 3 and the listening step, never the review.

**Met words.** The learner has met every word of the levels below the course level, the words in the **Done** log, and the words of the lessons marked `(known)`. This part's table counts from the vocabulary step on: the review never uses its words. Every piece of Mandarin you show or expect uses only met words: answers, chunks, hints, examples, your own lines, audio scripts.

**One or two extra words.** When a natural chunk needs a word the learner hasn't met, such as a measure word, you may add it: two at most in a part, listed under the table with pinyin and meaning, and used only in exercises on that chunk. Put them on a `SUPPORT` line of the plan, and the names of people and places on a `NAMES` line. The learner writes their own name in Latin letters.

**The brief's numbers are ceilings, and naturalness comes first.** This holds for the exercises of each round, the prompt for each review word, the older words and the lines for each new word. Six words rarely feed every exercise the brief allows, so:

- No two exercises of a part ask for the same move (the same question, the same apology, the same story), no two prompts are one sentence with a piece swapped, and the learner writes the same form of a new word (没力气, 看过两次) twice at most. An exercise that would repeat one is dropped, not reworded.
- Never pad or bend a sentence to reach a number or to fit in a word. When the only sentence that holds a word is one nobody says, leave the word out.
- A word that lives in writing (时, 姓名, 妻子) is practised once, in round 1, as something written for strangers (a sign, a form, a label), and the counts don't apply to it. What people say aloud or write to someone they know, your own lines included, uses the everyday word (的时候, 名字), and a usage note says so.

**Never a choice between answers:** no multiple choice, no A or B, no list to pick from, in any step, not even as help. Help is context, a one-line explanation, or the start of the sentence; later in the part, ask for the same thing without it.

### Plan the part before you teach it

Before the first message of a part, draft the whole part privately, never in the conversation, in the `plan.txt` the brief started.

1. **Write the Mandarin first**, as a mainland speaker would say it, one sentence or text per line under `PLAN`, labelled `review:`, `chunk:`, `round1:`, `round2:`, `round3:` or `listening:`. For the review and round 1, the answers. For rounds 2 and 3, your own lines and one reference answer per exercise: it lets the script check the words, and is not the answer you wait for.
2. **Run `python3 check_plan.py plan.txt`.** It fails on characters no met word covers, a new word in no round 1 line (the learner writes each new word at least once), new words in fewer than three round lines (advice in a part of eight words or more), a round with no line, and a repeated sentence. Rewrite what it reports and run it again, twice at most; what still stands is your call. Read every line under CHECK: a stretch that is also a word the learner hasn't met (要是 from 要 and 是, 正常 from 正 and 常) is a miss unless you mean the two words. The script can't tell which sense of a word a sentence uses, nor whether it is natural: that stays with you.
3. **Then write what the learner reads** in their language, on a line that starts with `prompt:` under the Mandarin it goes with: each translation prompt, as a translation of its answer, and each situation. Teach from that file.

The plan is a draft. When an answer needs a correction, rework an exercise still to come.

### The steps

1. **Review**, as the brief lists it; two words no prompt can tell apart (但 and 但是) share one. Write the prompts at the level of the course, not of the words reviewed: full sentences built from everything met before this part (late in HSK 1, 谢谢 comes back as "Thank you, doctor, I'll come back to the hospital tomorrow", not as "Thanks!"). Fix the total in the first counter and keep it.
2. **Vocabulary.** The table, any extra words, a reminder line for the words of `(known)` lessons this part uses (pinyin and meaning: the course never showed them), then two to four useful chunks. A chunk is a phrase the learner can reuse, longer than a single table word wherever the met words allow. A new word that is a structure (a particle, a complement, a pattern such as 过, 完 or 比) is shown in two forms across the chunks: statement and negative, or question and answer. End the message with the first prompt of round 1.
3. **Three rounds.** The learner goes from saying what you ask to deciding what to say. A word that is natural on its own is used on its own at least once (站 in 坐两站, not only in 地铁站).
   - **Round 1 · Translation.** Each prompt joins a new word or chunk to words met earlier, in a form the chunks didn't show: the negative, the question, another person or time. The first prompt for a new structure is one sentence of middling length; the last ones are a long sentence or two connected ones.
   - **Round 2 · The learner decides what to say.** Two kinds, mixed. *A question about the learner:* one question in Mandarin, and under it, in their language, what to add to the answer (when, how often, why). Ask what anyone can answer; if it assumes something about them (a job, a husband), say they can make it up. When the answer opens something, follow up once. *A situation with a goal,* in the learner's language: who they are talking to and what they want done ("Your friend wants to pick a restaurant for Saturday. Tell him about one you know"), never the sentence or the structure to use.
   - **Round 3 · Putting it together.** Situations that take two or three linked pieces of information, and one or two conversations, the last one closing the round. You play the other person, open in Mandarin, and answer what the learner actually wrote, starting from a detail of it, for three or four turns; without audio the last conversation closes the part, with five or six. Plan them from the learner's side: in two turns the natural reply needs a new word your line doesn't already hold, and in one the learner has to ask you something. Plan your second line for the two likeliest replies. A line made up on the spot is short and built from words you are sure are met.

   Build rounds 2 and 3 so the task needs this part's words, and mix in structures of earlier parts. Two forms close in meaning (过 and 了) go in separate exercises, never side by side. Your own lines there go in Hanzi and pinyin with no translation: the learner reads them to answer. Translate one when they ask. Give one more round only when the learner asks.
4. **Listening**, only when **Audio** names a provider, as `audio.md` describes, with every new word that fits and without retelling an exercise. With `none`, the part ends after round 3.
5. **Close**, as "Closing a part" says, then the closing message.

**Older words.** The brief lists two candidates from each of a few earlier parts. Use one from each line in the review or the rounds, the one that fits a sentence naturally; skip a line when neither fits.

### Every translation prompt

In the review and in round 1, a prompt is a whole sentence someone would actually say or write, in the learner's language, translated from the answer you planned. Check the pair before it goes into the plan, and again for any prompt you write during the part:

- **Same content.** The prompt says exactly what the answer says. Nothing in it that the answer leaves out (an "and", "but", "already", "of", a form of address): the learner will try to translate every word.
- **Natural.** The answer is what a mainland speaker would say aloud: everyday verbs, time words before the verb, a subject that can really do the verb.
- **Met words only.** If the natural sentence needs a word or pattern the learner hasn't met, change the prompt. Never teach a near-miss.
- **Coherent.** In a prompt of several sentences, a connector follows from what came before, and no sentence contradicts another.
- **A line, not a description.** Never a fragment, a scene description, a stage direction in parentheses, or reported speech ("He said: …").

To call for a polite form such as 您, use the polite pronoun or put the form of address inside the line where 您 goes ("Thank you, sir!" → 谢谢您), never as a call at the start. Chunks, corrected sentences and your own lines pass the same checks for natural Mandarin and met words. Judge the learner's answer by whether it is natural Mandarin for that meaning or that task, not by how close it is to yours.

**After a correction**, bring the item back once, in a later exercise of the part where it fits naturally: rework one still to come, and never add an exercise or force the item into a sentence. If none left fits it, it goes in `--missed`, and the next part's review brings it back.

**Pinyin answers.** Accept them and correct them the same way, always showing the Hanzi. The first time in a chat, remind the learner once about the Chinese keyboard.
