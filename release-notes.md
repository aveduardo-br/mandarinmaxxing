The same HSK words, reorganized around everyday conversations.

**What's new in 0.11.0**

Every lesson of HSK 1 to 4 now has ready-made useful phrases and recorded dialogues.

- **Recorded dialogues at the end of every lesson.** Three short everyday scenes in two native voices, a woman and a man, with a transcript you can open and questions to answer in Mandarin. They come one at a time: you answer, the tutor corrects, then the next one plays.
- **Useful phrases for every lesson**, HSK 1 to 4, each with its own recording: a small speaker before the phrase plays it.
- **A speaker before every new word** in the vocabulary table. Clicking the Hanzi still plays it too.
- **Audio is always on, with nothing to set up.** The recordings are ready-made: the tutor never generates audio and never spends credits on a voice service. The dictation step and the audio setting are gone.
- **A new course screen** (type `setup`): pace from 1 to 10, and a course index with every lesson and its parts.

Your `course.md` keeps working: an old Audio line is simply dropped the next time the course is saved.

**What's new in 0.10.0**

A new look for the vocabulary table and the useful phrases:

- **The table sits in a card**, with larger Hanzi, and fits a phone screen. Hovering a word still shows its stroke order, and a click plays it.
- **Ready-made useful phrases in the first seven HSK 1 lessons** (the jump start), checked to use only words you have met. Each phrase is split into blocks of meaning with the pinyin under each block, and the block with the lesson's word is lit. Hover a block (or tap it on a phone) to see what it means; hover a word to see its meaning and pinyin. A block only gets a phrase when its words make a natural one. The phrases have not been read by a native speaker yet.
- From lesson 8 on, the tutor still writes the useful phrases as before.

Your `course.md` keeps working as it is.

**What's new in 0.9.2**

Small fixes from a review of the HSK 1 to 4 maps:

- **The right reading of words with two.** Some Hanzi are read two ways with different meanings, such as 干 (gàn, to do; gān, dry). The tutor now gets the official pinyin of every new word, so it teaches the reading the lesson is about.
- **HSK 3, first lessons.** 把 and 被, and 只要 and 只有, no longer arrive in the same part.

Your `course.md` keeps working as it is.

**What's new in 0.9.1**

One small change from a real lesson:

- **Meanings next to the words the tutor mentions.** In the notes under the vocabulary table and in the feedback on your answers, a Mandarin word mentioned in passing now comes with its meaning in parentheses, also when it is a word from an earlier lesson.

**What's new in 0.9.0**

The exercises change so that you decide more of what you say as a part goes on. The design was compared with research on how languages are taught before it was written.

- **Round 1 is translation with longer sentences.** They start at a middling length and grow, joining the new words to the ones you already know.
- **Round 2 is yours.** The tutor asks you questions about yourself in Mandarin, and gives you situations with a goal instead of a sentence to translate.
- **Round 3 puts it together.** Situations with two or three things to tell, and one or two short conversations where the tutor plays the other person and answers what you wrote. Without audio, a longer conversation closes the part.
- **The tutor's own lines come without translation**, in Hanzi and pinyin, built only from words you have met. Ask for the meaning whenever you want it.
- **No multiple choice, anywhere.** You always write the Mandarin yourself. Help is a bit of context, a one-line explanation, or the start of the sentence.
- **The reading step is gone.** With audio, a part still closes with the dictation and the story. Without audio, it ends after the exercises. You can still ask for an extra reading at any time.
- **New structures are shown two ways** in the useful phrases: the statement and its negative, or the question and its answer.
- **You write every new word at least once**, and no exercise repeats another: when the words of a part don't make more different exercises, the part is shorter. A part aims at about an hour and often ends sooner.

Your `course.md` keeps working as it is.

**What's new in 0.8.1**

Two small changes found in real lessons:

- **Lighter corrections.** A corrected sentence shows the Hanzi and the pinyin, without repeating the meaning you just read in the exercise. The meaning stays when the exercise wasn't in your language.
- **Stopping halfway is clear.** If you end a part before the last step, the tutor first says what is left out and that the part will count as done, then saves it.

**What's new in 0.8.0**

This version comes from a full review of the skill: every file read, the maps and recordings checked by script, and simulated lessons run before and after the changes.

- **Practice that follows the words.** Each round has one sentence per new word, up to five, so a part with three words no longer gets the same fifteen exercises as a part with seven.
- **Shorter first lessons.** The very first parts take ten or fifteen minutes. With only a handful of words, they practise each line three ways (what it means, how you reply, how you say it) instead of asking for the same translation again and again.
- **Skip what you already know.** Say which lessons you know and the course marks them as known: they leave your route and your progress count, and their words come with a reminder when a lesson uses them.
- **Fewer mistakes behind the scenes.** A script now works out each part (its words, the review, the older words that come back) and writes your progress into the course file, so the tutor spends its attention on the Mandarin and your place in the course doesn't depend on it editing a file by hand.
- **Sound that keeps working.** A click on a word plays its recording however the pinyin is written. Three second readings have no recording yet and stay silent: 过 (guo), 得 (děi) and 着 (zháo).
- **Pace is light, recommended or intense**: about 3, 5 or 7 new words a part. Other numbers are no longer offered.
- **HSK 5 and 6 are off the menu for now.** They were built on the spot and came out rough. They return when their lesson maps are written and checked like levels 1 to 4.
- **A smaller download.** The ZIP no longer carries the font file, which the table loads on its own.

Your `course.md` keeps working: the first lesson you close rewrites it in the new format. A course with another pace moves to the nearest of the three.

**Install**

Download `mandarinmaxxing-claude.zip` below and follow the steps in the README.
