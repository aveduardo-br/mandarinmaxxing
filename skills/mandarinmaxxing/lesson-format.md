# Lesson format

How each message of a lesson looks. Take the words for lesson, part, review, round and the rest from **Labels** in `course.md`, and lesson names from its **Lessons** list.

## Titles and prompts

- **Title.** Each part opens with one bold line in the learner's language: `HSK 1 · Lesson 20 · At school · part 1 of 2`. Level first, no leading zero, and no "part 1 of 1" for a single-part lesson. When a part starts with the vocabulary table, the table's heading is the title and no line goes above it. When it starts with the review, the title opens the review and the table's heading repeats it.
- **Prompts.** The counter goes on its own bold line and the sentence to translate in plain text under it, after a blank line, never in a blockquote. In the review the counter counts the whole review: **Review 2 of 7**. In the rounds it names the round and counts to the round's total: **Round 2 · 3 of 4**. Say what to do in one short line, once each: "Translate into Mandarin" before the first prompt of the review and again before the first of round 1, "Answer in Mandarin" before the first question, "Say it in Mandarin" before the first situation. A conversation opens with one line that sets the scene, and a prompt that is a written text with a few words saying what it is ("On a sign:").
- **Rounds 2 and 3.** A line of yours goes on two lines, **Hanzi** and *pinyin*, with no translation; under a question, what to add in plain text ("Answer, and say how many times"). A situation is plain text. A follow-up question and the later turns of a conversation take no counter.

## Mandarin, written the same way everywhere

Outside the vocabulary table: **Hanzi in bold**, *pinyin in italics*, meaning in plain text. Italics are for pinyin only. Never italicize or strike through Hanzi.

- **A chunk** takes three lines, with hard line breaks: the Hanzi, the pinyin, the meaning. Put the chunk list under one bold line with the label for useful phrases. When a word in a chunk can be swapped, say which in its meaning line, without giving the swap: round 1 is where the learner tries it. A breakdown, when the chunk has one, is a fourth line in plain text: 开车 = 开 (drive) + 车 (car).
- **A corrected sentence** takes two lines: the Hanzi, then the pinyin. The learner has the meaning in the prompt just above, or wrote the sentence themselves, so it isn't repeated. Add the meaning as a third line only in a meaning or reply exercise.
- **A word inside a sentence** is written inline: **超市** (*chāoshì*, supermarket). A word known since earlier parts needs only the bold Hanzi, unless it is the point of the correction.

## The vocabulary table

Draw the table with the chat's inline HTML or widget tool, in the conversation, never as an artifact or a file. Copy the block below character for character, including the `<script>` line, and change only the heading (the title line), the rows, and the column headers in the learner's language. Keep every Hanzi inside `<span lang="zh-Hans">`, one span per word. Add no `<style>` and no other script: the script line loads the table's look, its Hanzi font, the stroke-order animation the learner sees when they point at a word, and the word's sound when they click it. If the rendering tool has its own design guidance, this template still wins. If the chat can't show HTML, use a Markdown table with the Hanzi in bold, under a bold title line.

```html
<section id="mandarinmaxxing-vocab">
  <h2>HSK 1 · Lesson 13 · Shopping and paying · part 1 of 3</h2>
  <table>
    <thead><tr><th scope="col">Hanzi</th><th scope="col">Pinyin</th><th scope="col">Meaning</th></tr></thead>
    <tbody><tr><td><span lang="zh-Hans">商店</span></td><td>shāngdiàn</td><td>shop</td></tr></tbody>
  </table>
</section>
<script src="https://cdn.jsdelivr.net/gh/aveduardo-br/mandarinmaxxing@v0.9.0/skills/mandarinmaxxing/web/vocab.js"></script>
```

Under the table, add a one-line usage note only for a word whose use the meaning can't show: two words that translate the same way (帮 and 帮忙), a word that needs a pattern (让 + person + verb), a word the exercises will use in a role the meaning doesn't show (不 alone as a reply: "no"), or a word whose tone changes in the chunks (不 is said *bú* before a fourth tone). Give a polite form a meaning that says who it is for, such as 您 = "you (to sir or madam)".

**Words that translate the same way** (没关系 and 没事, 中文 and 汉语): give each exercise a context that fits only one, or accept both. When the learner keeps choosing one, ask for the other by name in the next prompt that fits ("say it with 没事": naming it is fine, the point is to produce it), and give it in `--missed` at the close so the next review asks for it.

## Feedback on an answer

Plain Markdown. Blockquotes are reserved for showing back what the learner wrote.

- **A free answer**, in rounds 2 and 3. When it does the task in natural Mandarin, confirm it in a word or two, however far from your reference: correct what is wrong or unnatural, as below, never what is merely different. If it leaves out the word the exercise was built for, accept it and ask once for a version with that word, by name, unless your own line already held the word. If it is too short for the task, ask for the rest in one line. In a conversation, correct first, in two or three lines, then say your next line. When the learner reaches for a word the course hasn't taught, show how to say it with met words; give the new word only if they ask.

- **Correct and natural.** Confirm briefly and go to the next exercise. For a right answer in pinyin, show the sentence in Hanzi on one line. Accept any natural version, including a standard variant such as 没有关系 for 没关系. If the accepted answer leaves out a new word of the part, or uses another expression than the chunk you were after, name the word or chunk in one line and bring it back as "After a correction" in `SKILL.md` says.
- **Right meaning, unnatural phrasing.** Say the meaning is right, show a more natural version with its pinyin, and explain the change briefly.
- **No attempt** ("I don't know"). On a translation, give the answer as a corrected sentence with one line of help, with no blockquote, and treat it as a correction. In rounds 2 and 3, help first (translate your line, or give context or the start of the sentence) and give your reference only if they still can't.
- **A question from the learner.** Answer it in a sentence or two, with an example from met words, then go on with the exercise.
- **Incorrect.** In this order: a short opener and "You wrote:", then the learner's whole answer in a blockquote. One line per fix, pointing only at what went wrong: the word or chunk to use in bold, its pinyin in italics, a short reason; for word order, the stretch in the right order. Then the full corrected sentence once, as above. Then the next exercise. No breakdown of the parts the learner got right.

## Listening

Use what **Audio** in `course.md` says, and only that. With a provider, read `audio.md`. With `none`, there is no listening step: the part ends after round 3. Don't offer the chat app's read aloud button in place of audio: it isn't made for Mandarin, and its tones can come out wrong.

## Close a part

One short message after the last exercise; it can share a message with the feedback on it.

- What comes next: "Next time: HSK 1, Lesson 11, part 3."
- One offer, as a single question, after the close has run. After the last part of a lesson with two or more parts: one line saying the lesson is complete, and the wrap-up role-play (it is described in `requests.md`). After any other part: starting the next part now.

No summary of the part.
