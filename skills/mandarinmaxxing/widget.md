# The review: a widget and a page

A learner who turned the review on at setup (`Review: on` in the course file) has two artifacts titled **Revisão mandarim**: a widget of the type "Android widget", for the phone's home screen, and a page pinned in Claude's sidebar, which plays each word. Both show one card at a time, like Anki: the Hanzi and a sentence with it; at a tap, the meaning, the pinyin and the translation, with ✗ (the word comes back three cards later) and ✓. Both read the same file, `data.json`: the lesson being studied, with the words of its parts done so far, then older lessons in growing jumps back (in the 10th lesson: 10, 9, 8, 6, 2). Their code is in `review/` and never changes in a lesson.

This is silent work. Never tell the learner about it during a lesson, before, after or if it fails: no line, no note, no question. The learner turns it on or off only in the setup.

## Make them

Only when the setup says so, after `course.py review <course.md> on`. Use the artifact tools of this chat; with none, say in one line that this chat can't make them, and run `course.py review <course.md> off`.

1. Make the data, as in "Update them" below, steps 1 and 2. Before the first part is done there are no words: then publish the files without `data.json`, and both show that the review starts after the first part.
2. The widget: make an artifact from the type "Android widget" titled `Revisão mandarim`, and publish into it, in one go, `review/widget.js`, `review/widget.json`, `review/preview.json` and `data.json`, never `index.html`. Where the android-widget-builder skill is available, follow its steps for a new widget from ready files.
3. The page: publish `review/page.html` as `index.html`, with `data.json` beside it, as a new artifact titled `Revisão mandarim`, and pin it to the learner's sidebar.
4. Say where they are, as the setup says.

## Update them

`course.py close` prints `WIDGET:` after every part when the review is on. Do it then, in the same reply as the close, without a word about it.

1. Read the `data.json` of the learner's widget (read the artifact's file) and save it as `old.json`. If you can't read it, go on without it.
2. Run `python3 course.py widget <course.md> data.json --keep old.json`. It lists only the words that still need a meaning, each with the sentence chosen for it. Write in the learner's language a short meaning (one to four words, as in the lesson's table) and a natural translation of the sentence with the meaning between asterisks, and run it again with them: `--meanings "鸡蛋=ovo=Quero um *ovo*.; 你好=olá; …"` (a word with no sentence takes only its meaning). No semicolon or `=` inside them. It writes `data.json`, 16 KB at most.
3. Publish a new version of each of the two artifacts in which only `data.json` changes: find them by their title, the widget by its type. Never send any other file, never make a second one, and never offer to make one. If one is gone, leave it.
