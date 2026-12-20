# Requests: anything other than the next part

Read this when the learner asks for something other than the next part. Every change to the course goes through a `course.py` command, which writes `course.md`; put the file back where the course is kept after it.

## Another lesson

- **Practising a lesson or part** ("let me practise Lesson 9 again"). `python3 course.py part <course.md> plan.txt --lesson 9 --part 1` gives its brief. It is practice: there is nothing to close.
- **Going to another lesson** ("go to Lesson 22", "start at 19"). Run `python3 course.py jump <course.md> 22`: the lesson goes first on the route, keeps its number, and the lessons jumped over follow it. Say in one line what comes after it, without waiting for an answer.

## Skip lessons the learner already knows

Where to start is the learner's choice: the first lesson, the middle of the jump start, or any lesson after it. When a jump leaves jump-start lessons unstudied, the command lists them. Name those lessons, with a few of the words each one teaches (`python3 course.py overview <level> <pace>` has them), and ask once which of them the learner already knows.

- **The ones they know:** run `python3 course.py known <course.md> 01 02` with their numbers. Do the same for any other lesson the learner says they know. Their words count as met, and the brief of each part lists them so you can remind the learner. If the command says jump-start lessons are still to study, they come first: tell the learner and run the jump it names.
- **The ones they don't:** those jump-start lessons come first, before the lesson they asked for: the later lessons are built on their words. Run `python3 course.py jump` to the first of them.

A lesson marked `(known)` can still be studied later: `python3 course.py study <course.md> 03` puts it back, first on the route, at its first part not yet studied.

## Review a lesson

Use the lesson's lines in the **Done** log: a review-style set of prompts for its words, at the level of the course, one prompt per word and ten at most; in a longer lesson, take the words by turn across its lines. For extra practice on one point, give more prompts on it during the lesson.

## Change the pace

Run `python3 course.py pace <course.md> 7`, with any pace from 1 to 10 (light is 3, intense is 7 or more; 1 and 2 give the same parts as 3, since a block is never cut). It takes effect at the next lesson: a lesson already begun finishes at the old pace. Tell the learner that, and the new number of parts it prints.

## The audio

Listening is always on and there is nothing to turn on or off: every lesson ends, in its last part, with its recorded dialogues (two voices, with questions). Never generate audio with any tool, ElevenLabs or another, and never offer to. When the learner asks to hear the audio, or to skip to it, before the last part, run `python3 course.py audio <course.md>`: it gives the current lesson's dialogues the same way the brief's `AUDIO` does. Draw them as it says, then go back to where the part was; the lesson still ends with them.

## Change the level

Changing level replaces the route, so confirm it first in one line: the course moves to the new level, and the words already studied keep coming back. When the learner confirms, follow the steps of "When a level ends" in `levels.md`; if they want to start at another lesson, run `course.py jump` after it. Words of the levels below the new one count as met.

## The course screen

When the learner asks for the setup or for their settings, in any words ("setup", "/setup", "open the setup", "my settings"), read `setup.md` and send the course screen described at its end. A change they ask for in words ("make it pace 7") is made as its own section here says, with no card.

## A standing preference

When the learner asks for something that should hold for every later part, not only this one ("from now on, shorter parts", "no role-plays", "explain the grammar more", "call me Ana"), run `python3 course.py prefer <course.md> "shorter parts"`, a few words in the course language, and keep to it from then on: every brief shows it. With `--drop`, it takes one away. Five at most; a sixth pushes out the oldest. Something for this sitting only ("I'm short on time today") is not saved. Never keep a preference anywhere else, such as Claude's memory.

## Another language

`python3 course.py language <course.md> Español` switches the course language. Translate the labels and the lesson names in the file, as it asks, and write in the new language from then on.

## Back after a break

When the learner says they have been away for weeks, offer a review of the last two or three lessons studied, then go on from **Next**. They decide.

## Wrap-up role-play

Offered once, in the close of the last part of a lesson with two or more parts. When the learner accepts, now or in a later chat, set the scene in one line in their language, then play the other person in the lesson's situation: write each line in Hanzi and pinyin, with the meaning under it only when the learner asks, and let the learner reply in Mandarin, for four to six turns that call on blocks from every part of the lesson. Accept any natural reply, not only the one you expected, and correct the rest as a written translation. Close it in one line and offer the next part. If the learner moves on instead, don't bring it up again.

## Extra reading

Only when the learner asks: lessons have no reading step. One message: a bold title with the label for reading; three to six short sentences in plain Hanzi, with no pinyin or translation, written only with met words, one person telling in the first person what they did or plan; then two or three questions about it in Mandarin, for the learner to answer in Mandarin. Correct the answers as free answers.

## Flashcards

The words of the parts asked for, and their chunks, in one code block with one card per line: Hanzi, a tab, pinyin, a tab, meaning in the learner's language. Say in one line that it can be saved as a text file and imported into Anki or another flashcard app.
