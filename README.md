# mandarinmaxxing

**The same HSK words, reorganized around everyday conversations.**

**Website:** [mandarinmaxxing.vercel.app](https://mandarinmaxxing.vercel.app). See how a lesson works, with examples from every level, before you install.

A Claude skill for learning Mandarin vocabulary. The words are the same as the official HSK. What changes is the order: instead of a list, you learn by situation. Saying hello, introducing yourself, ordering food, shopping.

I built this skill for myself. The textbook order felt slow to me, with words that didn't belong together in the same lesson, and I wanted to be able to talk about one thing at a time. I keep improving it as I study, and I'm sharing it in case it helps you too. No method is wrong. This is one option for people who like to study this way.

## How a lesson works

Each lesson is one situation, such as **Shopping and paying**. You study it in parts, a few new words at a time. The very first parts take ten or fifteen minutes, because you know almost no words yet. After that a part takes from half an hour to about an hour: the practice follows the number of new words. If you have less time, ask for a shorter session.

1. **Review.** One sentence to translate for each word of your last part, and anything you got wrong last time. Older words turn up again inside the exercises now and then. That keeps them in view; to memorize them, use flashcards alongside.
2. **New words.** A table with Hanzi, pinyin, and the meaning in your language, plus a few ready-to-use phrases.
3. **Three rounds of exercises**, all answered in Mandarin. First you translate sentences that grow longer. Then you decide what to say: the tutor asks you questions about yourself, in Mandarin, and gives you situations with a goal, such as helping a friend pick a restaurant. Last, you put it together in situations with more to tell and a short conversation where the tutor plays the other person. There is no multiple choice anywhere: you always write the Mandarin yourself. If something is off, you see what to change and the corrected sentence.
4. **Listening**, at the end of each lesson: three recorded dialogues in two native voices, with questions to answer in Mandarin. Each useful phrase has its own recording too.
5. **Wrap-up.** When you finish a lesson, you can play out its situation in a short role-play.

Your progress is saved in your Claude project, so on any device you can say "next lesson" in it.

## Install

You need a Claude account where you can add skills and create projects. It takes about five minutes.

1. **Download the skill.** [mandarinmaxxing-claude.zip](https://github.com/aveduardo-br/mandarinmaxxing/releases/latest/download/mandarinmaxxing-claude.zip)
2. **Add it to Claude.** Open **Customize → Skills**, click **+**, choose **Create skill**, then **Upload a skill**, and pick the ZIP. Don't see Skills? Turn on code execution in **Settings → Capabilities** first. [Claude's guide to skills](https://support.claude.com/en/articles/12512180-use-skills-in-claude)
3. **Create a project** for your course, for example "Mandarin". In the project's instructions, paste this:

   ```text
   Use the mandarinmaxxing skill. Do the setup and the course screen here in the project conversation, and teach each part in its own thread, with no progress checklist. My course is saved in mandarinmaxxing/course.md in the project files.
   ```

4. **In the project's conversation**, write:

   ```text
   start mandarinmaxxing
   ```

The project is your course's home. The setup, your course screen and the review page live in the project conversation, and each part of a lesson opens in its own thread, so your lessons stay listed in order. Your progress is saved in the project's files. Say "next lesson" in the project conversation to open the next one.

If you start the skill outside a project, it shows you these same steps and offers a trial lesson that isn't saved.

## Set up your course

The first message is a short card with two choices. They are suggestions, and you can change any of them later: type `setup` in the project conversation to see where you are and change them.

- **Level.** New to Mandarin? Start with HSK 1, lesson 1. If you've studied before, name the level or the lesson you want to pick up from, and tell the skill which earlier lessons you already know: it counts their words as known and reminds you of them when they come up.
- **Pace.** How many new words each part brings, from 1 to 10: light is about 3, 5 is the default, intense is 7 or more. Parts are built from whole groups of two to four words, so some come out a word or two shorter or longer, and paces 1 and 2 give the same parts as 3. When a part ends early, as in the first lessons, the skill offers the next part right away.

Then the skill shows you the full list of lessons for your level and how long it should take. You can move lessons around before you start, for example to study food before phone calls.

The skill writes in the language you write in. Ask if you want another one.

**What you can ask for.** At any time: review a lesson, change the pace, a shorter session, one more round of exercises, an extra reading with only the words you know, or flashcards of a part's words ready to import into Anki.

**Keyboard.** You answer in Mandarin from the first lesson. You can start by typing pinyin. When you want the next step, turn on your device's Chinese keyboard (Pinyin, Simplified): you type the sound and pick the character.

## Audio

Always on, nothing to set up. Every lesson ends with three recorded dialogues (two native voices, a woman and a man) with a transcript and questions, and every useful phrase has a play button. The recordings are ready-made and served from the repository: the skill never generates audio or spends credits on a voice service.

## What it covers

- **HSK 1 to 4 are ready.** 2,000 words in 134 lessons: HSK 1 has 300 words in 22 lessons, HSK 2 has 200 in 19, HSK 3 has 500 in 37, and HSK 4 has 1,000 in 56.
- **How long it takes.** At pace 5, HSK 1 is 58 parts, about two months at one part a day. HSK 2 is 38 parts, HSK 3 is 94, and HSK 4 is 173. The skill shows the estimate for your own pace when you start.
- **Each level opens with a jump start.** In HSK 1 it's greetings, saying what you want, saying who you are. In the later levels it's the connecting words every other lesson uses, such as "because", "already" and "if".
- **Finish a level and the course moves on to the next.** Words from the level you finished keep coming back.
- **HSK 5 and 6 aren't ready yet.** Their official word lists are included, and their lesson maps will be written and checked the same way as the others.
- **The word list** is the HSK syllabus released in November 2025, levels 1 to 6. Every word of a level appears once in its map.

## What it doesn't do

- It doesn't check your pronunciation or tones. Speaking practice is up to you.
- It doesn't replace flashcards for long-term memory. Older words come back inside lessons, but the skill doesn't schedule every word for you. Ask for flashcards and it gives you a part's words ready to import into Anki.
- It doesn't promise fluency or a passing exam score. It covers the vocabulary. The exam also tests grammar, handwriting, and speaking.

## How it's made

The course isn't improvised lesson by lesson. Two things are built and checked before anyone studies with them.

**The maps.** Every official word of a level is placed once, in groups of two to four words that make sentences together, inside a situation you can actually talk about. Words that look alike or belong to the same category go in different groups, so they don't blur. A script checks that no word is missing or repeated. Each of the 660 groups in HSK 1 to 4 has a test sentence that uses only words taught by that point, and two independent reviews went through every group.

**The lessons.** The skill teaches simulated lessons, and the results are checked two ways: by script (only words you've met, every new word practised at least three times, older words coming back, your progress saved correctly) and by a separate AI reviewer that reads each lesson against the method. So far that's 39 simulated lessons across HSK 1 to 4, plus one run of all 19 parts of the HSK 1 jump start with a simulated student who saw the language as made-up words, so it really knew nothing but what it was taught. In that run, 95 words were taught and every one came back in later parts.

What this shows: the lessons follow the method. What it doesn't show: how much you'll remember. That part comes from people using it, which is why feedback matters. Everything is in [`qa/benchmark/`](qa/benchmark/), including every simulated lesson.

## Help improve it

The skill gets better when the people who study with it say what felt off: a word in the wrong situation, a lesson that dragged, a situation that's missing. Open [an issue](https://github.com/aveduardo-br/mandarinmaxxing/issues), in any language. [CONTRIBUTING.md](CONTRIBUTING.md) has the details.

## Free forever, and yours to keep

The skill is free, and it stays free. Study with it, change your own copy, read how it's made, help improve it.

The one thing you can't do is take the maps and the lesson texts to build something else, or feed them to an AI to mass-produce copies. That's what the [license](LICENSE) is for: it protects what this project and its community build. The method itself is yours to borrow. If you want to make your own course by situation, start from your own words.

## Other ways to run it

The skill is a folder of plain files, so it also runs in coding agents such as Claude Code and Codex. There the course is saved in your working folder. I test it mostly in the Claude app, so expect rougher edges here.

```sh
npx skills add aveduardo-br/mandarinmaxxing --skill mandarinmaxxing -a claude-code
```

Use `-a codex` for Codex. The installer needs Node.js 22.20.0 or newer.

## What's in this repository

| Path | What it is |
|---|---|
| `skills/mandarinmaxxing/SKILL.md` | How a lesson works: parts, review, exercises, saving |
| `skills/mandarinmaxxing/setup.md`, `first-parts.md`, `levels.md`, `requests.md` | Starting a course, the very first parts, changing level, and what you can ask for. Read only when needed |
| `skills/mandarinmaxxing/course.py` | The course's bookkeeping, done by script: it says what each part brings (words, review, older words, how many exercises) and writes every change to your course file, so progress never depends on the tutor editing a file by hand |
| `skills/mandarinmaxxing/lesson-format.md` | How each message of a lesson looks |
| `skills/mandarinmaxxing/check_plan.py` | A script the skill runs on each planned part: only words you've met, every new word practised three times |
| `skills/mandarinmaxxing/maps/` | The lesson map for each level |
| `skills/mandarinmaxxing/syllabus/` | The official word lists, levels 1 to 6 |
| `skills/mandarinmaxxing/fonts/` | The Hanzi font used in the vocabulary table. The table loads it from this repository, so the ZIP leaves the font file out |
| `skills/mandarinmaxxing/web/` | `mmx.js`, the one script the lesson's HTML blocks load, and `data/`, each lesson's words with their pinyin, written from the maps by `tools/build_data.py`: the vocabulary table (its look, the font, the stroke-order animation on hover, the word's sound on click) and the setup and course screens |
| `skills/mandarinmaxxing/LICENSE` | A copy of the [license](LICENSE), so it travels with the ZIP |
| `skills/mandarinmaxxing/anchors/` | One test sentence for every group of words in a map, also shown in the course index when a lesson has no ready-made phrases |
| `qa/benchmark/` | Simulated lessons used to test each version: scenarios, scripts, results |
| `tools/` | Scripts that check the maps and the test sentences, test the skill's own scripts, print editorial warnings about the maps, and build the ZIP |

To check a map and build the ZIP locally, run these from the repository root:

```sh
python3 tools/check_map.py skills/mandarinmaxxing/maps/hsk-1.md
python3 tools/check_anchors.py 1
python3 tools/test_scripts.py
python3 tools/check_urls.py <commit>
sh tools/build.sh
```

## Credits

- Word lists: the HSK syllabus published by the Center for Language Education and Cooperation, converted from the mirror at [ofou/hsk](https://github.com/ofou/hsk) (MIT License). Details in [`syllabus/SOURCE.md`](skills/mandarinmaxxing/syllabus/SOURCE.md).
- Word recordings: one per word, in [mandarinmaxxing-audio](https://github.com/aveduardo-br/mandarinmaxxing-audio), generated with ElevenLabs. HSK 1 to 4 are recorded.
- Stroke-order animation: [Hanzi Writer](https://hanziwriter.org) (MIT License), with stroke data from [Make Me a Hanzi](https://github.com/skishore/makemeahanzi).
- Hanzi font: [LXGW WenKai GB](https://github.com/lxgw/LxgwWenkaiGB), under the SIL Open Font License. Details in [`fonts/SOURCE.md`](skills/mandarinmaxxing/fonts/SOURCE.md).
