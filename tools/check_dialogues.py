"""Check the written dialogues of a level against its map, before they are recorded.
usage: python3 tools/check_dialogues.py 1        (level number)

dialogues/hsk-N.md holds the lessons' dialogues (the guide is docs/guia-conteudo.md). One `## id | scene`
heading per dialogue, the id being level-lesson plus a letter (1-7a, 1-7b, 1-7c); then `Q: question | answer` lines
and one line per spoken line, `A|B | Hanzi with [blocks] | pinyin per block, split by / `.

Fails (exit 1) when
- a line uses a word the learner has not met by the end of the lesson: all lower levels, the jump start (for a
  jump-start lesson, only the lessons before it) and the whole lesson; the worst case, as in check_anchors.py.
  Also allowed: the official proper nouns of the level's band (syllabus/proper-nouns.csv) and the expressions
  of chunks/expressions.md, both shown to the learner with their meaning;
- a new word of the lesson is in none of its dialogues;
- the pinyin does not line up with the Hanzi, a speaker is not A or B, a dialogue has no question,
  or an answer uses a word not met.
Notes, not failures (the template's targets): fewer than 3 dialogues in a lesson of 9 words or more, fewer than
3 questions, a new word heard only once, the estimated length, the useful phrases of the lesson heard as they are.
Whether it sounds natural is for a person to judge, listening."""
import csv, os, re, sys
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SKILL = os.path.join(ROOT, 'skills', 'mandarinmaxxing')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import chunks as ready  # noqa: E402

bare = lambda w: re.sub(r'\d', '', w)
SEP = r'[，。？！、：；“”‘’《》（）\s0-9A-Za-z…—·~～]+'
EXTRA = {'没'}  # in every list only inside 没有, 没事, 没关系
TRANSPARENT = {'这个', '那个', '哪个', '不要', '做饭', '不够'}  # plain sums of words taught earlier


def words(level):
    return {bare(r['word']) for r in csv.DictReader(open(os.path.join(SKILL, 'syllabus', f'hsk-{level}.csv'), encoding='utf-8-sig'))}


def lessons_of(n):
    out, cur = [], None
    for l in open(os.path.join(SKILL, 'maps', f'hsk-{n}.md'), encoding='utf-8'):
        l = l.rstrip('\n')
        if l.startswith('## '):
            cur = {'num': int(l[3:5]), 'jump': 'jump-start' in l, 'blocks': []}; out.append(cur)
        elif l.startswith('- '):
            cur['blocks'].append(l[2:].split())
    return out


def names(n):
    bands = {'basic'} | ({'intermediate'} if n >= 4 else set())
    rows = csv.DictReader(open(os.path.join(SKILL, 'syllabus', 'proper-nouns.csv'), encoding='utf-8'))
    return {r['word'].strip('《》') for r in rows if r['band'] in bands}


def extras():
    path = os.path.join(SKILL, 'chunks', 'expressions.md')
    found = {}
    if os.path.exists(path):
        for l in open(path, encoding='utf-8'):
            if l.count('|') >= 2 and not l.startswith('#'):
                zh, py, meaning = [x.strip() for x in l.split('|')[:3]]
                if re.fullmatch(r'[㐀-鿿]+', zh):  # not the line that explains the format
                    found[zh] = meaning
    return found


def read(n, text=None):
    """{lesson number: [dialogue]}, a dialogue being {id, scene, questions [(q, answer)], lines [(who, zh, py)]}.
    text stands in for dialogues/hsk-N.md (tests)."""
    path = os.path.join(ROOT, 'dialogues', f'hsk-{n}.md')
    out, cur = {}, None
    if text is None:
        if not os.path.exists(path):
            return out
        text = open(path, encoding='utf-8').read()
    for l in text.splitlines():
        l = l.strip()
        m = re.match(r'## (\d+)-(\d+)([a-z]) \| (.*)', l)
        if m:
            cur = {'id': f'{m[1]}-{m[2]}{m[3]}', 'scene': m[4], 'questions': [], 'lines': [], 'level': int(m[1])}
            out.setdefault(int(m[2]), []).append(cur)
        elif cur and l.startswith('Q:'):
            q, _, a = l[2:].partition('|'); cur['questions'].append((q.strip(), a.strip()))
        elif cur and l.count('|') == 2:
            cur['lines'].append(tuple(x.strip() for x in l.split('|')))
    return out


def segment(seg, known):
    """The words of a run of Hanzi, longest known word first; an unknown character stands alone."""
    out, i = [], 0
    while i < len(seg):
        size = next((s for s in range(8, 0, -1) if seg[i:i + s] in known), 1)
        out.append(seg[i:i + size]); i += size
    return out


def uncovered(text, known):
    bad = []
    for seg in re.split(SEP, text):
        ok = [True] + [False] * len(seg)
        for i in range(1, len(seg) + 1):
            ok[i] = any(ok[j] and seg[j:i] in known for j in range(max(0, i - 8), i))
        if seg and not ok[-1]:
            bad += [w for w in segment(seg, known) if w not in known]
    return bad


def hidden(text, known, level_words):
    """Words of this level, not met yet, that the line spells out of shorter known words."""
    found = []
    for seg in re.split(SEP, text):
        cuts, i = [0], 0
        while i < len(seg):
            i += next((s for s in range(8, 0, -1) if seg[i:i + s] in known), 1); cuts.append(i)
        for a in range(len(cuts)):
            for b in range(a + 2, len(cuts)):
                w = seg[cuts[a]:cuts[b]]
                if w in level_words and w not in known and w not in TRANSPARENT: found.append(w)
    return found


def seconds(lines):
    """Rough length of the recording: 0.28 s a syllable, 0.15 s a comma inside a line, 0.6 s between lines
    (fits the 1-example recording)."""
    syl = sum(len(re.findall(r'[㐀-鿿]', zh.replace('儿', ''))) + len(re.findall(r'[A-Za-z]+', zh)) for _, zh, _ in lines)
    commas = sum(len(re.findall(r'[，、：；…—][^\s]', ready.text(zh))) for _, zh, _ in lines)
    return 0.28 * syl + 0.15 * commas + 0.6 * max(0, len(lines) - 1)


def check(n, quiet=False, text=None):
    say = (lambda *a: None) if quiet else print
    lessons = lessons_of(n)
    lower = set(EXTRA)
    for m in range(1, n): lower |= words(m)
    level_words = {w for w in words(n) if len(w) > 1}
    jump = {l['num']: {bare(w) for b in l['blocks'] for w in b} for l in lessons if l['jump']}
    allowed = names(n) | set(extras())
    chunk_lines = {}
    for bid, cs in ready.by_block(n).items():
        chunk_lines.setdefault(int(bid.split('-')[1].split('.')[0]), []).extend(c[0] for c in cs)
    written = read(n, text)
    problems = count = 0
    for l in lessons:
        ds = written.pop(l['num'], [])
        if not ds: continue
        new = [bare(w) for b in l['blocks'] for w in b]
        known = set(lower) | set(new) | allowed
        for num, ws in jump.items():
            if not l['jump'] or num < l['num']: known |= ws
        heard, used = '', set()
        for d in ds:
            count += 1; why = []
            for who, zh, py in d['lines']:
                if who not in ('A', 'B'): why.append(f'speaker "{who}" is not A or B')
                _, bad = ready.parse(zh, py, py)
                why += bad
                text = ready.text(zh); heard += text + '\n'
                miss = uncovered(text, known) + hidden(text, known, level_words)
                if miss: why.append(f'not met yet: {" ".join(miss)} in {text}')
                used |= {w for seg in re.split(SEP, text) for w in segment(seg, known) if w in allowed and w not in lower | set(new)}
            for q, a in d['questions']:
                miss = uncovered(a, known) + hidden(a, known, level_words)
                if not a: why.append(f'question without an answer: {q}')
                if miss: why.append(f'answer uses words not met: {" ".join(miss)} ({q})')
            if not d['questions']: why.append('no question')
            if not d['lines']: why.append('no line')
            if why:
                problems += len(why)
                for w in why: say(f"{d['id']}: {w}")
            notes = []
            if 0 < len(d['questions']) < 3: notes.append(f"{len(d['questions'])} questions (target 3)")
            say(f"{d['id']}: {len(d['lines'])} lines, about {seconds(d['lines']):.0f} s" + (f" ({'; '.join(notes)})" if notes else ''))
        missing = [w for w in new if w not in heard]
        if missing:
            problems += 1; say(f"{n}-{l['num']}: new words in no dialogue: {' '.join(missing)}")
        once = [w for w in new if heard.count(w) == 1]
        if once: say(f"{n}-{l['num']}: note, heard once: {' '.join(once)}")
        if len(ds) < 3 and len(new) >= 9: say(f"{n}-{l['num']}: note, {len(ds)} dialogues for {len(new)} new words (target 3)")
        phrases = [c for c in chunk_lines.get(l['num'], []) if ready.text(c).rstrip('。！？') in heard]
        if chunk_lines.get(l['num']): say(f"{n}-{l['num']}: useful phrases heard as they are: {len(phrases)} of {len(chunk_lines[l['num']])}")
        if used: say(f"{n}-{l['num']}: names and expressions to explain: {' '.join(sorted(used))}")
    for num in written:
        problems += 1; say(f'{n}-{num}: dialogues for a lesson that is not in the map')
    say(f'HSK {n}: {count} dialogues, {problems} problems')
    return problems


if __name__ == '__main__':
    sys.exit(1 if check(int(sys.argv[1])) else 0)
