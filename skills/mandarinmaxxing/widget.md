# The review widget

Some learners keep a review widget on their Android phone's Home screen: an artifact of the type "Android widget" titled **Revisão mandarim**. It shows one word at a time (the Hanzi, then its pinyin and meaning at a tap) from the lesson being studied, with the words of its parts done so far, and from older lessons in growing jumps back: in the 10th lesson, the 10th, 9th, 8th, 6th and 2nd. It reads all of this from one file, `data.json`, which you publish at the end of each part. Its code never changes here.

**When.** `course.py close` prints `WIDGET:` after every part. Update the widget then, in the same reply as the part's close, without being asked, so the words just learned are on it. At no other time, unless the learner asks.

1. Run `python3 course.py widget <course.md> data.json`. It lists the words of each lesson in the queue, with their pinyin.
2. Write each word's meaning in the learner's language, as short as in the lesson's table (one to four words, no semicolon), and run it again with them: `python3 course.py widget <course.md> data.json --meanings "你好=olá; 再见=tchau; …"`. It writes `data.json` (16 KB at most: it drops the farthest lessons first) and says which lessons it holds.
3. Find the learner's widget: their artifact titled "Revisão mandarim", of the type Android widget. If they have none, or this chat has no tool that lists or publishes artifacts, stop here and say nothing about it.
4. Publish a new version of that artifact in which only `data.json` changes. Where the android-widget-builder skill is available, follow its steps for new content alone with this file. Never send `widget.js`, `widget.json`, `preview.json` or `index.html`, never make a second widget, and never offer to make one.
5. Say it in one line at the end of the reply, in the learner's language, with the lesson numbers: "Widget de revisão atualizado: aula 10, depois 9, 8, 6 e 2." If the publish fails, say once that the widget wasn't updated; the part and its progress are saved all the same.
