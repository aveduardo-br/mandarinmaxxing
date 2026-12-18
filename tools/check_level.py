"""The content of one HSK level, lesson by lesson: the useful phrases (chunks/hsk-N.md) and the audio dialogues
(dialogues/hsk-N.md), written by the guide docs/guia-conteudo.md.
usage: python3 tools/check_level.py 2          scoreboard of the level, and every problem (exit 1 if any)
       python3 tools/check_level.py 2 08       what lesson 08 asks for: its blocks, words, and what the learner has met

The scoreboard runs tools/check_anchors.py N (anchors and chunks) and tools/check_dialogues.py N, and adds:
- one line per lesson: blocks, blocks with phrases, dialogues, questions, estimated seconds, done or not;
- the next lesson to write (the first one, in map order, not done);
- a problem when a lesson has dialogues but its phrases are not written yet (phrases come first: the dialogues
  use them).
A lesson is done when chunks/hsk-N.md has its `## NN` heading and dialogues/hsk-N.md has at least one dialogue
for it. Whether the text sounds natural is for a person to judge."""
import csv, os, re, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import check_dialogues as dia  # noqa: E402
import chunks as ready  # noqa: E402
sys.path.insert(0, ready.SKILL)
import course  # noqa: E402


def themes(n):
    out = {}
    for l in open(os.path.join(ready.SKILL, 'maps', f'hsk-{n}.md'), encoding='utf-8'):
        if l.startswith('## '):
            num, kind, theme = [x.strip() for x in l[3:].split('|')]
            out[int(num)] = (kind, theme)
    return out


def order_problems(chunked, talked):
    """Lessons that have dialogues and no `## NN` in the chunks file."""
    return sorted(set(talked) - set(chunked))


def scoreboard(n, quiet=False):
    say = (lambda *a: None) if quiet else print
    problems = 0
    anchors = subprocess.run([sys.executable, os.path.join(HERE, 'check_anchors.py'), str(n)], capture_output=True, text=True)
    if anchors.returncode:
        problems += 1
        say(anchors.stdout.rstrip())
    talks = dia.check(n, quiet=True)
    if talks:
        problems += talks
        dia.check(n)
    chunked = {int(k): v for k, v in course.read_chunks(n).items()}
    talked = dia.read(n)
    for num in order_problems(chunked, talked):
        problems += 1
        say(f'{n}-{num}: dialogues written before the useful phrases (chunks/hsk-{n}.md has no ## {num:02d})')
    names = themes(n)
    done, todo = 0, []
    say(f'HSK {n}: lesson | blocks | blocks with phrases | dialogues | questions | about s')
    for l in dia.lessons_of(n):
        num, ds = l['num'], talked.get(l['num'], [])
        ok = num in chunked and ds
        done += bool(ok)
        if not ok:
            todo.append(num)
        lit = len(chunked.get(num, {}))
        secs = ' '.join(f"{dia.seconds(d['lines']):.0f}" for d in ds) or '-'
        qs = ' '.join(str(len(d['questions'])) for d in ds) or '-'
        say(f"  {num:02d} {names[num][1][:34]:34} | {len(l['blocks'])} | {lit if num in chunked else '-'} | {len(ds) or '-'} | {qs} | {secs}" + ('' if ok else '  << to write'))
    say(f'HSK {n}: {done} of {len(names)} lessons done; ' + (f'next: lesson {todo[0]:02d}' if todo else 'all lessons written'))
    say(f'HSK {n}: {problems} problems')
    return problems


def brief(n, num):
    """What a lesson asks for, to write its phrases and dialogues."""
    lessons = dia.lessons_of(n)
    l = next((x for x in lessons if x['num'] == num), None)
    if l is None:
        sys.exit(f'HSK {n} has no lesson {num:02d}')
    kind, theme = themes(n)[num]
    py = {}
    for m in range(1, n + 1):
        for r in csv.DictReader(open(os.path.join(ready.SKILL, 'syllabus', f'hsk-{m}.csv'), encoding='utf-8-sig')):
            py.setdefault(dia.bare(r['word']), r['pinyin'])
    print(f'HSK {n} · lesson {num:02d} · {kind} · {theme}')
    print('Blocks (new words, in teaching order):')
    for i, b in enumerate(l['blocks']):
        print(f'  {n}-{num}.{i + 1}: ' + '  '.join(f'{dia.bare(w)} {py.get(dia.bare(w), "?")}' for w in b))
    print('Met by the end of this lesson, worst case (a learner who jumps from the jump start to here):')
    if n > 1:
        print(f'  every word of HSK 1 to {n - 1} (syllabus/hsk-1..{n - 1}.csv)')
    for x in lessons:
        if x['jump'] and (not l['jump'] or x['num'] < num):
            print(f"  lesson {x['num']:02d}: " + ' '.join(dia.bare(w) for b in x['blocks'] for w in b))
    print('  and this lesson\'s words above (a block\'s phrases may use only the blocks up to it).')
    print('Also allowed in dialogues, never in phrases: ' + ' '.join(sorted(dia.names(n))) + ' · ' + ' '.join(dia.extras()))
    have = course.read_chunks(n).get(f'{num:02d}')
    print(f'Phrases already written: {sum(len(v) for v in have.values())}' if have is not None else 'Phrases: not written yet')
    ds = dia.read(n).get(num, [])
    print('Dialogues already written: ' + (' '.join(d['id'] for d in ds) if ds else 'none'))


if __name__ == '__main__':
    if len(sys.argv) == 3:
        brief(int(sys.argv[1]), int(sys.argv[2]))
    else:
        sys.exit(1 if scoreboard(int(sys.argv[1])) else 0)
