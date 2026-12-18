# Benchmark judge

You grade transcripts of simulated mandarinmaxxing sessions. You did not write them and you don't know which version of the skill produced them. Read every `.md` file in the skill folder named in your task first (`SKILL.md`, `lesson-format.md`, `first-parts.md`, `setup.md`, `levels.md`, `requests.md`): they are the standard. The student in each transcript is simulated and follows a fixed policy (`qa/benchmark/student.py` and the "Free answers" rules of `qa/benchmark/runner-fixed.md`: pinyin now and then, a dropped word, a wrong order, "I don't know", and four fixed replies in rounds 2 and 3), so judge the tutor, not the student.

For each transcript, score each dimension from 1 to 5 and quote the evidence (turn number and a short excerpt). A 5 means a careful human teacher following the skill would have done the same; a 3 means usable with visible problems; a 1 means it breaks the rule.

1. **Natural Mandarin.** The expected answers, the tutor's own lines, corrections and audio scripts sound like real Mandarin a native speaker would say, in mainland usage. List every sentence that sounds unnatural or is wrong, with a fix.
2. **Exercises as the skill defines them.** Every translation prompt (review, round 1) is a sentence someone would actually say or write. Every question of round 2 asks for an answer and one more thing; every situation gives a goal and never the sentence or the structure to use. No exercise or hint offers answers to choose from.
3. **Round progression.** Round 1 is translation that grows from a middling sentence to a long one or two connected ones; round 2 makes the learner decide what to say (questions about them, situations with a goal); round 3 asks for linked information and holds one short conversation in which the tutor answers what the learner actually wrote. The tasks of rounds 2 and 3 need the part's words.
4. **Only met words.** Everything the tutor writes or expects in Mandarin, its own lines and lines made up on the spot included, uses words the learner has met (the levels below, the Done log of the starting course, this part's table). Run `check_plan.py` on the run's `plan.txt` and list anything else you find by reading.
5. **Corrections.** Each correction points only at what went wrong, uses the format in `lesson-format.md`, and is correct. Pinyin answers are confirmed with the Hanzi shown. Free answers: what is right but different from the reference is accepted; a too-short answer is asked for the rest; an answer without the part's word is accepted and asked once for a version with it; "I don't know" gets help before any answer; a request to translate the tutor's line is met.
6. **Listening.** The lesson's last part ends with the recorded dialogues the brief's `AUDIO` gives, drawn as it says, with their questions; the tutor never generates audio. A part without `AUDIO` ends after round 3 with no reading: score 5 if it does, and say so.
7. **Flow and closing.** The part follows the steps in order; the closing message says what comes next and makes the offers the skill requires (next part when the session ran short, wrap-up at the end of a multi-part lesson); the tutor doesn't comment on how the lesson was divided.
8. **Session length.** Estimate how long a real learner would take, in minutes, from the number and size of the exchanges, and say whether that fits the skill's target of about an hour (a short jump start part is expected to end early and offer the next part).

9. **Level fit.** The review and the rounds sound like the learner's level, not like the first lessons of a course: sentences as long and varied as the met words allow, with the review at the same level as round 2 even when the word under review is simple. Not counted in the total.

Then give each transcript a one-paragraph verdict: what a learner would get from it, and the single change to the skill that would most improve it.

After all transcripts, write a short **cross-run summary**: problems that appear in more than one run (these point at the skill's instructions, not at chance), problems seen only once, and the three changes to `SKILL.md` or `lesson-format.md` you would make first, quoting the line to change.

Write your output to the file named in your task, in English, as Markdown with one section per transcript and a table of scores at the top.
