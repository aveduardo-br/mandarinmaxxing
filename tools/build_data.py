"""Write the data the lesson's HTML reads: each lesson's blocks with the official pinyin of every word.

Usage: python3 tools/build_data.py          rewrite skills/mandarinmaxxing/web/data/hsk-N.js
       python3 tools/build_data.py --check  exit 1 if a data file is out of step with the maps

web/mmx.js loads web/data/hsk-N.js from the same version and draws the vocabulary table from a
block id such as 1-13.2 (HSK 1, lesson 13, second block). The pinyin is the one course.py gives
in the brief: the lesson's `Reading` line where the map has one, else the official list's.
The chunks come from chunks/hsk-N.md, where a level has one.
The recordings come from listening/hsk-N.md.
It also writes, in web/mmx.js, the line the setup card counts from: each level's lessons and its parts at paces 1 to 10.
Run it after any change to a map, a chunks file, a listening file or a syllabus file; the tests fail while a file is stale.
"""
import json
import os
import re
import sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SKILL = os.path.join(ROOT, 'skills', 'mandarinmaxxing')
sys.path.insert(0, SKILL)
import course  # noqa: E402
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import chunks as ready  # noqa: E402
import listening  # noqa: E402

LEVELS = (1, 2, 3, 4)


def data(level):
    pins = course.level_pinyin(level)
    lessons = {}
    for lesson in course.read_map(level):
        lessons[str(int(lesson['num']))] = [
            [[course.bare(w), lesson['reading'].get(course.bare(w)) or ' / '.join(pins.get(w, []))] for w in block]
            for block in lesson['blocks']]
    chunks = {}
    for bid, cs in ready.by_block(level).items():
        lesson, block = bid.split('-')[1].split('.')
        words = {course.bare(w) for w in course.read_map(level)[int(lesson) - 1]['blocks'][int(block) - 1]}
        # a block of meaning: [Hanzi, pinyin, one syllable per Hanzi, 1 if it holds a word of the map block,
        # and the length of each course word in it, in characters (a name in letters counts as one)
        chunks[bid] = [[p if isinstance(p, str) else p + [int(any(w in p[0] for w in words)), [1 if re.match(r'[A-Za-z]', w) else len(w) for w in course.chunk_words(p[0], level)]]
                        for p in ready.parse(*c)[0]] for c in cs]
    if chunks:
        lessons['chunks'] = chunks
    # the lesson's recordings: each line as [speaker, its parts as a chunk's, every block lit]
    heard = {}
    for rid, rec in listening.read(level).items():
        lines = []
        for who, zh, py in rec['lines']:
            parts = ready.parse(zh, py, ' / '.join('-' * (zh.count('[') or 1)))[0]
            lines.append([who] + [p if isinstance(p, str) else p + [1, [1 if re.match(r'[A-Za-z]', w) else len(w) for w in course.chunk_words(p[0], level)]]
                                  for p in parts])
        heard[rid] = {'file': rec['file'], 'times': rec['times'], 'end': rec['end'], 'lines': lines}
    if heard:
        lessons['listening'] = heard
    body = json.dumps(lessons, ensure_ascii=False, separators=(',', ':'))
    return (f'/* mandarinmaxxing HSK {level}: each lesson\'s blocks, as [word, pinyin]. Written by tools/build_data.py from the map; do not edit. */\n'
            f'(window.MMX_DATA = window.MMX_DATA || {{}})[{level}] = {body};\n')


TOTALS = re.compile(r'^  var TOTALS = .*$', re.M)


def totals():
    levels = {}
    for level in LEVELS:
        lessons = course.read_map(level)
        levels[level] = [len(lessons), [sum(len(l['split'][p]) for l in lessons) for p in course.PACES]]
    return '  var TOTALS = ' + json.dumps(levels, separators=(',', ':')) + ';  // lessons and parts at paces 1 to 10, written by tools/build_data.py'


def main(check=False):
    stale = []
    script = os.path.join(SKILL, 'web', 'mmx.js')
    old = open(script, encoding='utf-8').read()
    new = TOTALS.sub(lambda m: totals(), old, count=1)
    if new != old:
        stale.append(script)
        if not check:
            open(script, 'w', encoding='utf-8').write(new)
    for level in LEVELS:
        path = os.path.join(SKILL, 'web', 'data', f'hsk-{level}.js')
        text = data(level)
        old = open(path, encoding='utf-8').read() if os.path.exists(path) else None
        if old != text:
            stale.append(path)
            if not check:
                open(path, 'w', encoding='utf-8').write(text)
    if check and stale:
        print('Out of step with the maps, run `python3 tools/build_data.py`: ' + ', '.join(os.path.relpath(p, ROOT) for p in stale))
        return 1
    print(('wrote ' + ', '.join(os.path.relpath(p, ROOT) for p in stale)) if stale and not check else 'data files up to date')
    return 0


if __name__ == '__main__':
    sys.exit(main('--check' in sys.argv))
