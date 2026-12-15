"""Write the per-situation lesson splits into a level map, for every pace from 1 to 10.
usage: split_map.py <map.md> [--fresh]   (rewrites the file in place)

A `Split` line already in the map keeps its parts for a pace when they still add up to the
lesson's blocks: splits set by hand survive (with an older three-pace line, read as paces
3 / 5 / 7). --fresh computes every pace again. A block is never cut, so paces 1 and 2 take
the parts of pace 3: one block a part."""
import sys, re
path = sys.argv[1]
fresh = '--fresh' in sys.argv
PACES = range(1, 11)
def most(pace): return max(4, pace * 29 // 20)  # most new words in a part: 4, 7 and 10 at paces 3, 5 and 7
def split(n, hi, max_blocks=None):
    total = sum(n); k = -(-total // hi)
    while True:
        target = total / k; best = {(0, 0): (0, None)}
        for j in range(1, k + 1):
            for i in range(1, len(n) + 1):
                for p in range(i):
                    if (p, j - 1) in best and sum(n[p:i]) <= hi and (not max_blocks or i - p <= max_blocks):
                        c = best[(p, j - 1)][0] + (sum(n[p:i]) - target) ** 2
                        if c < best.get((i, j), (1e9,))[0]: best[(i, j)] = (c, p)
        if (len(n), k) in best: break
        k += 1
    out, i = [], len(n)
    for j in range(k, 0, -1): p = best[(i, j)][1]; out.append(i - p); i = p
    return out[::-1]
lines = open(path, encoding='utf-8').read().split('\n')
sits, cur, kept = [], None, []
for l in lines:
    if not l.startswith('Split:'): kept.append(l)
    if l.startswith('## '): cur = {'head': len(kept) - 1, 'blocks': [], 'old': {}}; sits.append(cur)
    elif l.startswith('Split:') and cur:
        segs = [[int(x) for x in s.strip().split('-')] for s in l[6:].split('/')]
        cur['old'] = dict(zip((3, 5, 7) if len(segs) == 3 else PACES, segs))
    elif l.startswith('- ') and cur: cur['blocks'].append(len(l[2:].split()))
lines = kept
totals = {p: 0 for p in PACES}; inserts = {}
for s_i, s in enumerate(sits):
    parts = {}
    for pace in [3] + [p for p in PACES if p != 3]:
        old = s['old'].get(pace)
        if pace < 3: sp = parts[3]
        elif old and not fresh and sum(old) == len(s['blocks']): sp = old
        else: sp = split(s['blocks'], most(pace), 2 if s_i < 2 else None)
        parts[pace] = sp
    for p in PACES: totals[p] += len(parts[p])
    inserts[s['head']] = 'Split: ' + ' / '.join('-'.join(map(str, parts[p])) for p in PACES)
out = []
for idx, l in enumerate(lines):
    if l.startswith('Source:'):
        l = re.sub(r'below: \d+ lessons\.', f'below: {len(sits)} lessons.', l)
        l = re.sub(r'Parts at paces [^:]*: [\d /]+\.', 'Parts at paces 1 to 10: ' + ' / '.join(str(totals[p]) for p in PACES) + '.', l)
        l = l.replace('number of blocks in each part at paces 3 / 5 / 7', 'number of blocks in each part at paces 1 to 10')
    out.append(l)
    if idx in inserts: out.append(inserts[idx])
open(path, 'w', encoding='utf-8').write('\n'.join(out))
print('parts at paces 1 to 10:', ' / '.join(str(totals[p]) for p in PACES))
