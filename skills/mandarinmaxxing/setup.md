# Setup: starting a course, and the course screen

Read this when there is no `course.md` yet, or when the learner writes "setup" (or "/setup") in a course that exists: then go to "The course screen" at the end.

## Is there a place to save?

If this chat can save a file where later chats will find it, go to the welcome card. That is the project conversation of a Claude project with threads (`project.md` says where the course goes and what runs where), a project that keeps documents, or a working folder in a coding agent. In a thread of a project, the setup belongs to the project conversation: say so in one line and stop. After the first save of a new course, read the saved file again: if the course isn't there, say plainly that this chat can't keep the course, and offer the trial lesson.

If it can't, for example a chat outside any project, send the message below in the learner's language and wait. Describe the steps without naming menus or buttons, since the app changes.

> Before we start, let's give your course a place to live. It takes a minute:
>
> 1. In Claude, create a new project, for example "Mandarin".
> 2. In the project's instructions, paste: `Use the mandarinmaxxing skill. Do the setup and the course screen here in the project conversation, and teach each part in its own thread, with no progress checklist. My course is saved in mandarinmaxxing/course.md in the project files.`
> 3. In the project's conversation, write "start mandarinmaxxing".
>
> The project keeps your progress and lists your lessons in order, one per thread, on any device. If you'd like to try it first, I can give you a trial lesson right here, without saving.

For the trial lesson, teach HSK 1, Lesson 1, part 1, without saving: its words are 你好 再见 谢谢 | 不客气 对不起 没关系, and `first-parts.md` says how. Say at the end that the course starts once the project is set up.

## The welcome card

Write to the learner in the language they ask for, or the one they are writing in. "start mandarinmaxxing" and the pasted project instructions say nothing about their language. With too little text to tell, use the language of the interface, of the project's name, or of what you know about the learner, and ask in one short line only if none of these tells. Don't offer to switch.

Send the card below as the whole setup message, drawn with the chat's inline HTML or widget tool, in the conversation, never as an artifact or a file. Copy it character for character, including the `<script>` line, and change only the text: translate every visible text into the learner's language, and the `data-ends`, `data-note`, `data-total`, `data-manual` and `data-sent` texts with it (keep `{lessons}`, `{parts}` and `{date}` as they are). Set `lang` to the learner's language code. Keep `for Claude`, the name mandarinmaxxing, and every tag and attribute as they are. Add no `<style>` and no other script: the script line loads the card's look, the name in pixel letters, and what the buttons do. If the rendering tool has its own design guidance, this template still wins.

```html
<section id="mandarinmaxxing-setup" lang="en" data-manual="Send this line in the chat:" data-sent="If the line is waiting in the message box, just send it.">
  <div data-wordmark>for Claude</div>
  <p>The same HSK words, reorganized around everyday conversations. You learn one situation at a time (saying hello, ordering food, shopping), you answer in Mandarin from the first lesson, and your progress is saved from one chat to the next.</p>
  <div>
  <h3>Before you start</h3>
  <details><summary>What does a lesson look like?</summary>
    <p>A review of last time, new words inside ready-to-use phrases, and three rounds of exercises with feedback right away. The very first lessons are short, ten or fifteen minutes, and warm you up: what a phrase means, how you reply, how you say it. After that you translate into Mandarin, then answer questions about yourself, then handle a situation and a short conversation. Each lesson ends with three recorded dialogues to listen to and answer. A lesson takes from half an hour to an hour.</p>
  </details>
  <details><summary>How do I type Chinese?</summary>
    <p>You answer in Mandarin from the first lesson. You can start in pinyin and, when you want, turn on the Chinese keyboard (Pinyin, Simplified): you type the sound and pick the character.</p>
  </details>
  </div>
  <div>
  <h3>Review between lessons <small>Optional</small></h3>
  <details><summary>How does it work?</summary>
    <p>Flashcards, like Anki, with the words you have already learned: the Hanzi and a sentence on the front; tap it to see the meaning, the pinyin and the translation, then mark ✗ or ✓. A word you miss comes back three cards later. You get a widget for your Android phone's home screen (without sound) and a page with sound, pinned in Claude's sidebar. Both update by themselves at the end of every part: the newest lesson first, then older ones every so often.</p>
  </details>
  <fieldset><legend>Review<small>widget and page</small></legend>
    <button data-value="on">Yes, I want it</button><button data-on data-value="off">Not now</button>
  </fieldset>
  </div>
  <div>
  <h3>Your course <small>You can change it anytime with /setup</small></h3>
  <fieldset><legend>Level</legend>
    <button data-on>HSK 1</button><button>HSK 2</button><button>HSK 3</button><button>HSK 4</button><button data-off data-note="HSK 5 isn't ready yet: levels 1 to 4 are.">HSK 5</button><button data-off data-note="HSK 6 isn't ready yet: levels 1 to 4 are.">HSK 6</button>
  </fieldset>
  <fieldset data-ends="Light|Intense"><legend>Pace<small>new words per part</small></legend>
    <button>1</button><button>2</button><button>3</button><button>4</button><button data-on>5</button><button>6</button><button>7</button><button>8</button><button>9</button><button>10</button>
  </fieldset>
  <p data-total="{lessons} lessons · {parts} parts|Finishes around {date}, doing one part a day.">22 lessons · 58 parts</p>
  <button data-start>See my lessons</button>
  </div>
  <p>Prefer typing? Write, for example: HSK 1, about 5 words per part.</p>
</section>
<script src="https://cdn.jsdelivr.net/gh/aveduardo-br/mandarinmaxxing@v0.11.0/skills/mandarinmaxxing/web/mmx.js"></script>
```

- `data-on` marks the choice that starts selected: HSK 1 and pace 5. If the learner already named a level or a pace, move `data-on` to what they said.
- The script counts the lessons, the parts and the finish date for the level and pace chosen, and fills `data-total` with them.
- The button sends the choices as a message, such as `Review: on. Level: HSK 1. Pace: 5 new words per part.` A learner can also just type them: take either, and go on once level and pace are clear, with pace 5 for a pace they leave open and the review off unless they ask for it.
- With `Review: on`, set it up once the course file is saved: "The review" below.
- Save the pace as a **Pace** from 1 to 10. A block of words is never cut, so paces 1, 2 and 3 give the same parts (one block each, two to four words): if the learner picks 1 or 2, say so in one line. Light is 3, intense is 7 or more. A number above 10 is saved as 10.
- HSK 5 and 6 aren't mapped yet. If the learner asks for one, say so and offer HSK 4.
- The card doesn't ask about audio: it is always on, as the recorded dialogues at the end of each lesson ("The audio" in `requests.md`).

**Where the chat can't show HTML**, send the same content as plain text, in this order: the opening paragraph, the two questions and their answers, the review in two lines and whether they want it, then two numbered questions (level, from HSK 1 to 4, and pace, from 1 to 10 new words per part) and the line on typing.

## Show the level and agree on the route

Run `python3 course.py index <level> <pace>`: it prints the course index as ready HTML, the level's lessons in two groups (the jump start, taught first and in order, and the situations, in any order after it), each with its parts at that pace, its number of new words and two or three things it teaches to say. Send it drawn with the chat's inline HTML or widget tool, followed by this script line and nothing else:

```html
<script src="https://cdn.jsdelivr.net/gh/aveduardo-br/mandarinmaxxing@v0.11.0/skills/mandarinmaxxing/web/mmx.js"></script>
```

Copy the HTML as printed and change only the text: translate every visible text into the learner's language (the title, the labels, the lesson names, the date) and write each phrase's meaning as one natural sentence in that language, replacing the English after the Hanzi, or `MEANING` where the command gives none. Keep the Hanzi, the numbers and every tag and attribute. Add no `<style>`. This list is the source of truth for the whole course: never renumber it.

**Where the chat can't show HTML**, send the same content as text: the totals in one line, then each group as bullets, one lesson per line, with the map's two-digit number in bold, the name and its parts, such as `- **08** Phone calls (1 part)`.

Then:

1. Run `python3 course.py new <course.md> <level> <pace> <language>`. It writes the course file. Translate in it what the command asks (the labels and the lesson names), and save the file where the course is kept.
2. Add one sentence on what they can ask for at any time: review a lesson, change the pace, an extra reading with only the words they know, or flashcards of a part's words.
3. Ask where they want to start and whether to move any lesson earlier or later. A learner starting from zero starts at Lesson 1. A learner who has studied before reads the list and picks the lesson to start from: "start at 19" puts Lesson 19 first, and it is still called Lesson 19. For that, and for lessons they already know, follow "Another lesson" and "Skip lessons the learner already knows" in `requests.md`.

Start the first part once the learner agrees.

## The course screen

When a learner with a saved course writes "setup" or "/setup", send this card, filled from `course.md`. The same rules as the welcome card: copy it exactly, translate only the text.

```html
<section id="mandarinmaxxing-setup" lang="en" data-home data-manual="Send this line in the chat:" data-sent="If the line is waiting in the message box, just send it.">
  <div data-wordmark>for Claude</div>
  <div>
  <h3>Your course</h3>
  <p data-progress="10/58">HSK 1 · 10 of 58 parts done</p>
  <p><b>Next: Lesson 5 · Introduce someone</b> · part 2 of 3</p>
  <nav>
    <button data-primary data-send="continue my course">Continue</button><button data-send="I want to review a lesson">Review a lesson</button><button data-send="I want to jump to another lesson">Jump to a lesson</button>
  </nav>
  </div>
  <div>
  <h3>Settings <small>Choose, then save</small></h3>
  <fieldset><legend>Level</legend>
    <button data-on>HSK 1</button><button>HSK 2</button><button>HSK 3</button><button>HSK 4</button><button data-off data-note="HSK 5 isn't ready yet: levels 1 to 4 are.">HSK 5</button><button data-off data-note="HSK 6 isn't ready yet: levels 1 to 4 are.">HSK 6</button>
  </fieldset>
  <fieldset data-ends="Light|Intense"><legend>Pace<small>new words per part</small></legend>
    <button>1</button><button>2</button><button>3</button><button>4</button><button data-on>5</button><button>6</button><button>7</button><button>8</button><button>9</button><button>10</button>
  </fieldset>
  <fieldset><legend>Review<small>widget and page</small></legend>
    <button data-value="on">On</button><button data-on data-value="off">Off</button>
  </fieldset>
  <button data-start data-lead="Change my course." data-same="Nothing changed yet.">Save changes</button>
  </div>
  <p>Or just type what you want, such as: continue, or change my pace to 7.</p>
</section>
<script src="https://cdn.jsdelivr.net/gh/aveduardo-br/mandarinmaxxing@v0.11.0/skills/mandarinmaxxing/web/mmx.js"></script>
```

- `data-progress` is the parts done and the parts in the level, as two numbers: the first line that `python3 course.py progress <course.md>` prints. Lessons marked `(known)` are out of both: when there are any, say how many in the progress line ("3 lessons you already knew are left out"). The card's script writes the percentage; don't write one yourself.
- The lesson line comes from the `NEXT` line the same command prints and the **Lessons** list. With `level complete`, say so in that line and make the first button offer the next level.
- Put `data-on` on the level and the pace the file holds.
- The three buttons at the top send their `data-send` text, translated: answer each as the request it is. "Continue" asks for the part in **Next**.
- Put `data-on` on `On` when the file has the line `Review: on`.
- "Save changes" appears once the learner changes something, and sends only that, after the line `Change my course.` Apply each change as `requests.md` says under "Change the pace" and "Change the level". `Review: on` or `Review: off`: as "The review" below says.
- Under the card, in the same HTML and before the script line, put the course index that `python3 course.py index <course.md>` prints, written as "Show the level and agree on the route" says. It takes the lesson names from the file and counts the finish date from the parts left.

Where the chat can't show HTML, send the same content as a short plain-text summary and ask what they want to change.

## The review

The widget and the review page are asked for only here: on the welcome card and on the course screen. Never offer them, ask about them or mention them during a lesson.

- **On:** run `python3 course.py review <course.md> on`, then make them as `widget.md` says, under "Make them". In one short message, say where they are: the page is pinned in Claude's sidebar, and on an Android phone, open the widget in the Claude app and add it to the home screen. Say that both fill in after the first part.
- **Off:** run `python3 course.py review <course.md> off`, and say in one line that they stop updating and can be removed (the widget from the home screen, the page from the sidebar).
