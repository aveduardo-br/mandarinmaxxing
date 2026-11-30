"""Measure how often older words come back, with the same choice the lessons use.

Usage: python3 tools/review_coverage.py LEVEL [PACE]

Walks a level part by part at a pace (3, 5 or 7, default 5), in map order, and asks
skills/mandarinmaxxing/course.py for the older words each part brings back
(`older_candidates`: from the lines 3, 7, 14, 30 and 60 back, the words whose turn it is).
It reports the share of words that come back at least once, and how many older words a
part carries. The review of the previous part is not counted. The tutor may skip a word
that fits no sentence, so these are upper bounds, and distances are counted in parts, not
in days. LEVEL can be several levels studied in a row, such as 1-4.
"""
import importlib.util
import os
import sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
spec = importlib.util.spec_from_file_location('course', os.path.join(ROOT, 'skills', 'mandarinmaxxing', 'course.py'))
course = importlib.util.module_from_spec(spec)
spec.loader.exec_module(course)


def main(levels, pace=5):
    idx = course.PACES.index(pace)
    done, back_again, loads = [], set(), []
    for level in levels:
        for lesson in course.read_map(level):
            for k, blocks in enumerate(course.split_parts(lesson, idx), 1):
                picks = course.older_candidates(done)
                loads.append(sum(len(pick) for back, line, pick in picks))
                back_again.update((line['raw'], w) for back, line, pick in picks for w in pick)
                words = [w for b in blocks for w in b]
                done.append({'words': words, 'raw': f"{level}-{lesson['num']}.{k}", 'level': level})
    for level in levels:
        mine = [(d['raw'], w) for d in done if d['level'] == level for w in d['words']]
        print(f'HSK {level}, pace {pace}: {len(mine)} words, {sum(x in back_again for x in mine) / len(mine):.0%} come back at least once')
    print(f'  older words per part: {sum(loads) / len(loads):.1f} on average, {max(loads)} at most')


if __name__ == '__main__':
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    first, _, last = sys.argv[1].partition('-')
    main(list(range(int(first), int(last or first) + 1)), int(sys.argv[2]) if len(sys.argv) > 2 else 5)
