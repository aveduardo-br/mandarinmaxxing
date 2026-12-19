# Review widget (Android)

The home-screen widget "Revisão mandarim": one word at a time, the Hanzi, and at a tap its pinyin and meaning; then the next. It reviews the lesson just finished and older lessons in growing jumps back (after the 10th: 10, 9, 8, 6, 2), and starts again at the end. It plays no sound: Android widgets can't.

- `widget.js`, `widget.json`, `look.json`: the code, as published to the learner's artifact of the type "Android widget". Change them only with the android-widget-builder skill, which checks every size (`node check.mjs <folder>`), and publish preview.json with them.
- The data comes from `data.json`, published alone at the end of each lesson by the course (`skills/mandarinmaxxing/widget.md`, `course.py widget`): `{at, nivel, aula, fila, aulas: {"10": {titulo, palavras: [[hanzi, pinyin, meaning]]}}}`, 16 KB at most.
- Limits found on 19/12/2026: a widget can't open claude.ai links (so not an artifact page with sound), and an artifact page can't load remote audio. A page with sound needs a public host (the site, or GitHub Pages).
