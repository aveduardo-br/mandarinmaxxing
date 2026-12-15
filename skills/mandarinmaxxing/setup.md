# Setup: starting a course, and the course screen

Read this when there is no `course.md` yet, or when the learner writes "setup" (or "/setup") in a course that exists: then go to "The course screen" at the end.

## Is there a place to save?

If this chat can save a document where later chats will find it (a Claude project, or a working folder in a coding agent), go to the welcome card. After the first save of a new course, read the saved document again: if the course isn't there, say plainly that this chat can't keep the course, and offer the trial lesson.

If it can't, for example a chat outside any project, send the message below in the learner's language and wait. Describe the steps without naming menus or buttons, since the app changes.

> Before we start, let's give your course a place to live. It takes a minute:
>
> 1. In Claude, create a new project, for example "Mandarin".
> 2. In the project's instructions, paste: `Use the mandarinmaxxing skill. My course is saved in course.md.`
> 3. Open a chat inside the project and write "start mandarinmaxxing".
>
> From then on I keep your progress myself, on any device. If you'd like to try it first, I can give you a trial lesson right here, without saving.

For the trial lesson, teach HSK 1, Lesson 1, part 1, without saving: its words are 你好 再见 谢谢 | 不客气 对不起 没关系, and `first-parts.md` says how. Say at the end that the course starts once the project is set up.

## The welcome card

Write to the learner in the language they ask for, or the one they are writing in. "start mandarinmaxxing" and the pasted project line say nothing about their language. With too little text to tell, use the language of the interface, of the project's name, or of what you know about the learner, and ask in one short line only if none of these tells. Don't offer to switch.

Send the card below as the whole setup message, drawn with the chat's inline HTML or widget tool, in the conversation, never as an artifact or a file. Copy it character for character, including the `<script>` line, and change only the text: translate every visible text into the learner's language, and the `data-value`, `data-note` and `data-manual` texts with it. Keep `for Claude`, the name mandarinmaxxing, and every tag and attribute as they are. Add no `<style>` and no other script: the script line loads the card's look, the banner, and what the buttons do. If the rendering tool has its own design guidance, this template still wins.

```html
<section id="mandarinmaxxing-setup" data-manual="Send this line in the chat:">
  <div data-wordmark="ascii">for Claude</div>
  <h2>Welcome to mandarinmaxxing!</h2>
  <p>The same HSK words, reorganized around everyday conversations. You learn one situation at a time (saying hello, ordering food, shopping), you answer in Mandarin from the first lesson, and your progress is saved from one chat to the next.</p>
  <p>Choose your level and pace below. Nothing here is final: type "setup" to come back to this screen.</p>
  <h3>Before you start</h3>
  <details><summary>What does a lesson look like?</summary>
    <p>A review of last time, new words inside ready-to-use phrases, and three rounds of exercises with feedback right away. The very first lessons are short, ten or fifteen minutes, and warm you up: what a phrase means, how you reply, how you say it. After that you translate into Mandarin, then answer questions about yourself, then handle a situation and a short conversation, and a lesson takes from half an hour to an hour.</p>
  </details>
  <details><summary>Do I need audio?</summary>
    <p>No. With audio, you hear a short dictation and a short story in a natural voice, through your own ElevenLabs account, which has a free plan. Without audio, the lesson ends after the exercises and there's nothing to set up.</p>
  </details>
  <details><summary>How do I type Chinese?</summary>
    <p>You answer in Mandarin from the first lesson. You can start in pinyin and, when you want, turn on the Chinese keyboard (Pinyin, Simplified): you type the sound and pick the character.</p>
  </details>
  <h3>Your choices</h3>
  <fieldset><legend>Level<small>HSK</small></legend>
    <button data-on data-value="HSK 1">1</button><button data-value="HSK 2">2</button><button data-value="HSK 3">3</button><button data-value="HSK 4">4</button>
  </fieldset>
  <fieldset><legend>Pace<small>new words a lesson</small></legend>
    <button>Light<small>about 3</small></button><button data-on>Recommended<small>about 5</small></button><button>Intense<small>about 7</small></button>
  </fieldset>
  <fieldset><legend>Audio</legend>
    <button data-on data-value="off">Off</button><button data-value="on, with ElevenLabs">On<small>ElevenLabs</small></button>
  </fieldset>
  <button data-start>See my lessons</button>
  <p>Or just type your choices, such as: HSK 1, recommended, no audio.</p>
</section>
<script src="https://cdn.jsdelivr.net/gh/aveduardo-br/mandarinmaxxing@v0.10.0/skills/mandarinmaxxing/web/mmx.js"></script>
```

- `data-on` marks the choice that starts selected: HSK 1, recommended, audio off. If the learner already named a level, a pace or audio, move `data-on` to what they said.
- Name the learner's own language where the card says "your language".
- The button sends the three choices as a message, such as `Level: HSK 1. Pace: Recommended (about 5). Audio: off.` A learner can also just type them: take either, and go on once level, pace and audio are clear, with recommended and no audio for whatever they leave open.
- Save light, recommended and intense as a **Pace** of 3, 5 and 7. If the learner names another number, take the nearest of the three and say so.
- HSK 5 and 6 aren't mapped yet. If the learner asks for one, say so and offer HSK 4.

**Where the chat can't show HTML**, send the same content as plain text, in this order: the title, the two opening paragraphs, then three numbered questions (level, pace, audio) each with its options on the line below, and one line on the keyboard.

**Audio.** If the learner wants audio, they connect a text-to-speech provider to the chat themselves, usually ElevenLabs through its connector. If it isn't connected yet, tell them how, teach without the listening step meanwhile, and switch once it appears. Record the choice with `python3 course.py audio <course.md> <provider and voice>`.

## Show the level and agree on the route

Run `python3 course.py index <level> <pace>`: it prints the course index as ready HTML, the level's lessons in two groups (the jump start, taught first and in order, and the situations, in any order after it), each with its parts at that pace, its number of new words and two or three things it teaches to say. Send it drawn with the chat's inline HTML or widget tool, followed by this script line and nothing else:

```html
<script src="https://cdn.jsdelivr.net/gh/aveduardo-br/mandarinmaxxing@v0.10.0/skills/mandarinmaxxing/web/mmx.js"></script>
```

Copy the HTML as printed and change only the text: translate every visible text into the learner's language (the title, the labels, the lesson names, the date) and write each phrase's meaning as one natural sentence in that language, replacing the English after the Hanzi, or `MEANING` where the command gives none. Keep the Hanzi, the numbers and every tag and attribute. Add no `<style>`. This list is the source of truth for the whole course: never renumber it.

**Where the chat can't show HTML**, send the same content as text: the totals in one line, then each group as bullets, one lesson per line, with the map's two-digit number in bold, the name and its parts, such as `- **08** Phone calls (1 part)`.

Then:

1. Run `python3 course.py new <course.md> <level> <pace> <language>`. It writes the course file. Translate in it what the command asks (the labels and the lesson names), set the audio with `course.py audio` if the learner chose it, and save the file where the course is kept.
2. Add one sentence on what they can ask for at any time: review a lesson, change the pace, an extra reading with only the words they know, or flashcards of a part's words.
3. Ask where they want to start and whether to move any lesson earlier or later. A learner starting from zero starts at Lesson 1. A learner who has studied before reads the list and picks the lesson to start from: "start at 19" puts Lesson 19 first, and it is still called Lesson 19. For that, and for lessons they already know, follow "Another lesson" and "Skip lessons the learner already knows" in `requests.md`.

Start the first part once the learner agrees.

## The course screen

When a learner with a saved course writes "setup" or "/setup", send this card, filled from `course.md`. The same rules as the welcome card: copy it exactly, translate only the text.

```html
<section id="mandarinmaxxing-setup" data-home data-manual="Send this line in the chat:">
  <h2>Your course</h2>
  <p data-progress="10/58">HSK 1 · 10 of 58 parts done</p>
  <h3>Next lesson</h3>
  <p><b>Lesson 5 · Introduce someone</b> · part 2 of 3</p>
  <nav>
    <button data-primary data-send="continue my course">Continue</button><button data-send="I want to review a lesson">Review a lesson</button><button data-send="I want to jump to another lesson">Jump to a lesson</button>
  </nav>
  <h3>Settings</h3>
  <fieldset><legend>Level<small>HSK</small></legend>
    <button data-on data-value="HSK 1">1</button><button data-value="HSK 2">2</button><button data-value="HSK 3">3</button><button data-value="HSK 4">4</button>
  </fieldset>
  <fieldset><legend>Pace<small>new words a lesson</small></legend>
    <button>Light<small>about 3</small></button><button data-on>Recommended<small>about 5</small></button><button>Intense<small>about 7</small></button>
  </fieldset>
  <fieldset><legend>Audio</legend>
    <button data-on data-value="off">Off</button><button data-value="on, with ElevenLabs">On<small>ElevenLabs</small></button>
  </fieldset>
  <button data-start data-lead="Change my course." data-same="Nothing changed yet.">Save changes</button>
  <p>Or just type what you want, such as: continue, or change my pace to light.</p>
</section>
<script src="https://cdn.jsdelivr.net/gh/aveduardo-br/mandarinmaxxing@v0.10.0/skills/mandarinmaxxing/web/mmx.js"></script>
```

- `data-progress` is the parts done and the parts in the level, as two numbers: the first line that `python3 course.py progress <course.md>` prints. Lessons marked `(known)` are out of both: when there are any, say how many in the progress line ("3 lessons you already knew are left out"). The card's script writes the percentage; don't write one yourself.
- The lesson line comes from the `NEXT` line the same command prints and the **Lessons** list. With `level complete`, say so in that line and make the first button offer the next level.
- Put `data-on` on the level, pace and audio the file holds. An older file with a pace other than 3, 5 or 7 gets it on the nearest.
- The three buttons at the top send their `data-send` text, translated: answer each as the request it is. "Continue" asks for the part in **Next**.
- "Save changes" sends only what the learner changed, after the line `Change my course.` Apply each change as `requests.md` says under "Change the pace", "Change the audio" and "Change the level".
- Under the card, in the same HTML and before the script line, put the course index that `python3 course.py index <course.md>` prints, written as "Show the level and agree on the route" says. It takes the lesson names from the file and counts the finish date from the parts left.

Where the chat can't show HTML, send the same content as a short plain-text summary and ask what they want to change.
