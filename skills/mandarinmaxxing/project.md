# A course in a Claude project with threads

Read this in a Claude project where you talk with the learner in a project conversation and the work runs in threads (each thread has the project's shared files folder, `/mnt/project-files/` in a cloud thread). The project conversation is the course's home page; each part is taught in a thread of its own, so the lessons stay in order in the project's thread list.

## Where the course is kept

`mandarinmaxxing/course.md` in the project's shared files folder. Every chat of the project reads and writes that same file, and the last write wins: only one thread teaches at a time. After the first save of a new course, wait a few seconds and read it again to confirm it is there. Never keep the course in project memory, and never in a thread's own working folder, which is lost.

## The project conversation

Do these here yourself, never in a thread: the setup (welcome card, index, `course.py new`, the review), the course screen ("setup"), changing the pace or the level, skipping or reordering lessons, flashcards, and questions about the course. Draw the cards and the index with the widget tool that shows HTML, as `setup.md` says.

For anything that teaches (the next part, practising a lesson, a role-play, an extra reading), open a thread:

- Title it with the course's labels, in the learner's language: `HSK 1 · Aula 3 · parte 1`, or for practice `HSK 1 · Aula 3 · Revisão`.
- Its task, in one line: teach that part of the learner's mandarinmaxxing course, in the course language, with the course at `mandarinmaxxing/course.md` in the project files.
- Tell the learner in one line that the part is in that thread, with its link, and that they answer there.

## A thread

Teach the part as `SKILL.md` says, and write to the learner in the thread. The inline HTML tool is the widget tool that shows HTML (in a project thread, `post_widget` with `show_widget`): draw the table and each recording with it, and put one plain line in its text field, such as the part's title. One exercise per message, as always.

At the close: run `course.py close`, save, update the review if it prints `WIDGET:`, and send the closing message. Its offer of the next part is answered with a new thread: when the learner says yes, ask the project conversation to open it, and say so in one line. Then mark the thread done.
