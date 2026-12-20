"""The course's bookkeeping: it reads the learner's course file, says what to teach, and
writes every change to the file, so the tutor never edits it by hand.

Reading:
    python3 course.py overview LEVEL PACE
        The lessons of a level with their parts at that pace (1 to 10) and the totals.
        Jump-start lessons come with their words, for asking a learner which they know.
    python3 course.py index LEVEL PACE   or   python3 course.py index COURSE.md
        The course index as ready HTML (setup.md says how to send it): each lesson with its
        parts and a few things it teaches to say. With COURSE.md, the file's lesson names,
        lessons marked (known) left out, and the finish date counted from the parts left.
    python3 course.py part COURSE.md [PLAN.txt] [--lesson N [--part K]]
        The brief for one part: by default the one in `Next`, or the lesson given (its first
        part not yet studied, or the part given, as practice). With PLAN.txt, it also writes
        that file's header, ready for check_plan.py.
    python3 course.py progress COURSE.md
        Parts done and parts in the level, for the course screen.
    python3 course.py check COURSE.md
        Everything wrong with the file, or OK.

Writing (each rewrites COURSE.md and prints what changed; save the file after it):
    python3 course.py new COURSE.md LEVEL PACE LANGUAGE
        A new course. Lesson names and labels come in English: translate them in the file.
    python3 course.py close COURSE.md [--missed "A, B"] [--recovered "C"]
        Close the part in `Next`: its Done line, the new `Next`, and To reinforce (items
        the learner missed in this part and didn't get right later join; items they got
        right unaided in the review leave; five at most).
    python3 course.py jump COURSE.md N        put lesson N first on the route
    python3 course.py known COURSE.md N [N…]  mark lessons as known: off the route
    python3 course.py study COURSE.md N       undo that: lesson N goes back on the route, first
    python3 course.py pace COURSE.md PACE     1 to 10, from the next lesson on
    python3 course.py level COURSE.md LEVEL   move the course to another level
    python3 course.py audio COURSE.md         the current lesson's recorded dialogues, in any part
    python3 course.py review COURSE.md on|off turn the review widget and page on or off
    python3 course.py prefer COURSE.md "TEXT" [--drop]
        keep a standing preference of the learner for every later part (five at most), or drop one
    python3 course.py language COURSE.md LANGUAGE  switch the course language
    python3 course.py widget COURSE.md OUT.json [--keep OLD.json] [--meanings "我=eu=*Eu* quero chá."]
        The review data (widget.md): without --meanings, the words that still need a meaning
        and a translation; with them, OUT.json, ready to publish. --keep takes them from the
        data published before. Writes only OUT.json, never COURSE.md.
    python3 course.py migrate COURSE.md       bring an older file to the current format

COURSE.md is the learner's course file. If the chat holds it as a project document and
not as a file where code runs, save a copy first, pass the copy, and put the result back.
A file from an older version is read as it is and written in the current format.

It stops with a message, and exit code 1, when the file contradicts itself: a lesson
twice on the route, the same part twice in Done, a Done line with no words, a `Next`
it can't read or that points to a lesson marked (known).
"""
import json
import os
import re
import sys
from datetime import datetime, timezone

HERE = os.path.dirname(os.path.abspath(__file__))
FORMAT = 2
PACES = tuple(range(1, 11))  # new words a part; a block is never cut, so 1 and 2 give the parts of 3
BACK = (3, 7, 14, 30, 60)  # lines back in the Done log that give a word to reuse
NEXT = re.compile(r'^lesson\s+(\d+)\s*,?\s*part\s+(\d+)(?:\s+of\s+(\d+))?$', re.I)
LABELS = ('lesson', 'part', 'review', 'round', 'audio', 'reading', 'phrases', 'jump start')
ENGLISH = {'lesson': 'Lesson', 'part': 'part', 'review': 'Review', 'round': 'Round',
           'audio': 'Audio', 'reading': 'Reading', 'phrases': 'Useful phrases', 'jump start': 'Jump start'}
# labels by position in files written before format 2 (eleven, or nine before dictation and audio existed)
OLD_11 = ('lesson', 'part', 'review', 'round', None, None, 'dictation', 'audio', 'reading', 'phrases', 'jump start')
OLD_9 = ('lesson', 'part', 'review', 'round', None, None, 'reading', 'phrases', 'jump start')


def bare(word):
    return re.sub(r'\d+$', '', word)


def nearest_pace(pace):
    return min(max(pace, PACES[0]), PACES[-1])


def read_map(level):
    path = os.path.join(HERE, 'maps', f'hsk-{level}.md')
    if not os.path.exists(path):
        sys.exit(f'HSK {level} has no map yet: levels 1 to 4 are mapped.')
    lessons = []
    for line in open(path, encoding='utf-8'):
        line = line.rstrip('\n')
        if line.startswith('## '):
            num, kind, name = [x.strip() for x in line[3:].split('|')]
            lessons.append({'num': num, 'jump': kind == 'jump-start', 'name': name, 'blocks': [], 'split': None, 'reading': {}})
        elif line.startswith('Split:') and lessons:
            segs = [[int(n) for n in seg.strip().split('-')] for seg in line[6:].split('/')]
            lessons[-1]['split'] = dict(zip((3, 5, 7) if len(segs) == 3 else PACES, segs))
        elif line.startswith('Reading:') and lessons:
            pairs = line[8:].split()
            lessons[-1]['reading'].update(zip(pairs[::2], pairs[1::2]))
        elif line.startswith('- ') and lessons:
            lessons[-1]['blocks'].append(line[2:].split())
    return lessons


def read_chunks(level):
    """chunks/hsk-N.md: {lesson number: {block id: [(Hanzi, pinyin, gloss)]}}, only for the lessons it covers."""
    path = os.path.join(HERE, 'chunks', f'hsk-{level}.md')
    lessons = {}
    if not os.path.exists(path):
        return lessons
    num = None
    for line in open(path, encoding='utf-8'):
        line = line.strip()
        if line.startswith('## '):
            num = line[3:5]
            lessons[num] = {}
        elif num and line.count('|') == 3:
            bid, zh, py, gloss = [x.strip() for x in line.split('|')]
            lessons[num].setdefault(bid, []).append((zh, py, gloss))
    return lessons


def chunk_words(text, level):
    """A chunk cut into course words (longest first, from this level and the ones below), letters kept whole."""
    vocab = {'没'} | set(expressions())
    for n in range(1, level + 1):
        vocab |= level_words(n)
    out = []
    for run in re.findall(r'[A-Za-z]+|[㐀-鿿]+|.', text):
        i = 0
        while i < len(run):
            size = next((k for k in range(min(6, len(run) - i), 0, -1) if run[i:i + k] in vocab), 1) if re.match(r'[㐀-鿿]', run) else len(run)
            out.append(run[i:i + size])
            i += size
    return out


def read_listening(level):
    """listening/hsk-N.md: {lesson number: [(recording id, [(speaker, Hanzi with brackets)], [(question, answer)])]},
    the lessons that have recordings, in file order. A recording's id is level-lesson (1-7) or that plus a letter
    (1-7a, 1-7b, 1-7c: the lesson's dialogues); any other id (1-example) belongs to no lesson."""
    path = os.path.join(HERE, 'listening', f'hsk-{level}.md')
    out, cur = {}, None
    if not os.path.exists(path):
        return out
    for line in open(path, encoding='utf-8'):
        m = re.match(r'## (\d+)-(\d+)([a-z]?) \|', line)
        if line.startswith('## '):
            cur = None
        if m:
            cur = (f'{m[1]}-{m[2]}{m[3]}', [], [])
            out.setdefault(m[2].zfill(2), []).append(cur)
        elif cur and line.startswith('Q:') and line.count('|') == 1:
            cur[2].append(tuple(x.strip() for x in line[2:].split('|')))
        elif cur and line.count('|') == 2:
            cur[1].append(tuple(x.strip() for x in line.split('|')[:2]))
    return out


def split_parts(lesson, pace):
    """The lesson's parts, each a list of blocks, at one pace (the map's `Split` line)."""
    out, i = [], 0
    for count in lesson['split'][pace]:
        out.append(lesson['blocks'][i:i + count])
        i += count
    return out


def expressions():
    """chunks/expressions.md: {Hanzi: meaning}, the spoken expressions a chunk may use before the map teaches them."""
    path = os.path.join(HERE, 'chunks', 'expressions.md')
    out = {}
    if os.path.exists(path):
        for line in open(path, encoding='utf-8'):
            cols = [c.strip() for c in line.split('|')]
            if len(cols) >= 3 and re.fullmatch(r'[㐀-鿿]+', cols[0]):
                out[cols[0]] = cols[2]
    return out


def level_words(level):
    path = os.path.join(HERE, 'syllabus', f'hsk-{level}.csv')
    out = set()
    if os.path.exists(path):
        for line in list(open(path, encoding='utf-8-sig'))[1:]:
            cols = line.split(',')
            if len(cols) > 1:
                out.add(bare(cols[1]))
    return out


def level_pinyin(level):
    """The official list of a level: each entry (as spelled there, 会2) with its readings."""
    path = os.path.join(HERE, 'syllabus', f'hsk-{level}.csv')
    out = {}
    if os.path.exists(path):
        for line in list(open(path, encoding='utf-8-sig'))[1:]:
            cols = line.split(',')
            if len(cols) > 2:
                out.setdefault(cols[1], []).append(cols[2])
    return out


def readings(level, lesson, words):
    """Each new word with its pinyin from the official list. A Hanzi the list holds with more
    than one reading, in this level or a lower one, also names the readings it is not here:
    the lesson's `Reading` line in the map picks among two entries of the same level."""
    here = level_pinyin(level)
    others = {}
    for n in range(1, level + 1):
        for word, pins in (here if n == level else level_pinyin(n)).items():
            others.setdefault(bare(word), set()).update(pins)
    out = []
    for word in words:
        pins = here.get(word, [])
        pin = lesson['reading'].get(bare(word)) or ' / '.join(pins)
        if not pin:
            continue
        rest = sorted(others.get(bare(word), set()) - {pin}) if pin in pins else []
        out.append(f'{bare(word)} {pin}' + (f" (here, not {' or '.join(rest)})" if rest else ''))
    return out


def overview(level, pace):
    lessons, pace = read_map(level), nearest_pace(pace)
    total = 0
    for group, label in ((True, 'JUMP START'), (False, 'SITUATIONS')):
        rows = [l for l in lessons if l['jump'] == group]
        if rows:
            print(label)
        for l in rows:
            n = len(l['split'][pace])
            total += n
            words = ': ' + ' '.join(w for b in l['blocks'] for w in b) if group else ''
            print(f"  {l['num']} {l['name']} ({n} part{'s' if n != 1 else ''}){words}")
    print(f'TOTAL: {len(lessons)} lessons, {total} parts at pace {pace}: about {round(total / 7)} weeks at one part a day')


def read_anchors(level):
    """anchors/hsk-N.md: {lesson number: [one checked sentence per block, in map order]}."""
    path = os.path.join(HERE, 'anchors', f'hsk-{level}.md')
    out, num = {}, None
    if not os.path.exists(path):
        return out
    for line in open(path, encoding='utf-8'):
        line = line.strip()
        if line.startswith('## '):
            num = line[3:5]
            out[num] = []
        elif num and '|' in line:
            out[num].append(line.split('|', 1)[1].strip())
    return out


def spread(items, k=3):
    """Up to k items, spread over the list: the first, the middle one and the last."""
    if len(items) <= k:
        return list(items)
    return [items[0], items[(len(items) - 1) // 2], items[-1]]


PUNCT = {'，': ', ', '。': '. ', '？': '? ', '！': '! ', '、': ', ', '：': ': ', '；': '; ', '—': ' — '}


def chunk_gloss(zh, gloss):
    """The English of a ready-made chunk as one sentence: each block's gloss in its place, the punctuation kept."""
    glosses = [re.sub(r'\s*\([^)]*\)', '', g).strip() for g in gloss.split(' / ')]
    out, i = '', 0
    for piece in re.findall(r'\[[^\]]*\]|[^\[]', zh):
        if piece.startswith('['):
            out += (' ' if out and not out.endswith(' ') else '') + (glosses[i] if i < len(glosses) else '')
            i += 1
        else:
            out += PUNCT.get(piece, piece)
    out = re.sub(r'\s+', ' ', out).strip()
    out = re.sub(r'(^|[.?!] (?:— )?|— )([a-z])', lambda m: m[1] + m[2].upper(), out)
    return out


def lesson_says(level, num, chunks, anchors, lesson):
    """What the course index shows in an open lesson: [(Hanzi, English or None)]. The ready-made chunks when the
    lesson has them (the longest of each block, from up to three blocks), or else the two shortest anchor sentences, or else a
    word of each block: every lesson has something to say."""
    if num in chunks and chunks[num]:
        blocks = sorted(chunks[num], key=lambda b: int(b.split('.')[1]))
        picked = [max(chunks[num][b], key=lambda c: len(re.sub(r'[^㐀-鿿]', '', c[0]))) for b in spread(blocks)]
        return [(zh.replace('[', '').replace(']', ''), chunk_gloss(zh, gloss)) for zh, py, gloss in picked]
    if anchors.get(num):
        # the two shortest, kept in map order: they are written to prove a block, so many are long
        short = sorted(sorted(range(len(anchors[num])), key=lambda i: len(anchors[num][i]))[:2])
        return [(anchors[num][i], None) for i in short]
    return [(bare(b[0]), None) for b in spread(lesson['blocks'])]


def index(level=None, pace=None, course_path=None):
    """The course index (the Paper design's Pa3): the ready HTML of the level's lessons, for the chat."""
    import datetime
    from html import escape
    course = Course(course_path) if course_path else None
    if course:
        level, pace = course.level, course.c['pace']
    lessons = course.lessons if course else read_map(level)
    pace = nearest_pace(pace)
    chunks, anchors = read_chunks(level), read_anchors(level)
    known = set(course.known) if course else set()
    parts_of = {l['num']: (course.state[l['num']][0] if course else split_parts(l, pace)) for l in lessons}
    active = [l for l in lessons if l['num'] not in known]
    total = sum(len(parts_of[l['num']]) for l in active)
    left = total - (sum(course.state[l['num']][1] for l in active) if course else 0)
    today = datetime.date.today()
    end = today + datetime.timedelta(days=left)  # the first part tomorrow, one a day
    date = f"{end.day} {end:%b}" + (f" {end.year}" if (end - today).days > 300 else '')
    name = (lambda n: course.name(n)) if course else (lambda n: next(l['name'] for l in lessons if l['num'] == n))
    plural = lambda n, w: f"{n} {w}{'s' if n != 1 else ''}"
    out = ['<section data-mmx="index">',
           f'  <h2>Your HSK {level} course</h2>',
           f'  <dl><div><dt>{len(active)}</dt><dd>lessons</dd></div><div><dt>{total}</dt><dd>parts</dd></div>'
           f'<div><dt>{date}</dt><dd>expected finish</dd></div></dl>',
           '  <p>Doing one part a day. It\'s only an estimate, and you can change your pace whenever you like.</p>']
    groups = ((True, 'Jump start', 'The base every other lesson stands on. It comes first, in this order.'),
              (False, 'Situations', 'One everyday situation per lesson. After the jump start, you choose the order.'))
    for jump, title, line in groups:
        rows = [l for l in active if l['jump'] == jump]
        if not rows:
            continue
        if not any(l['jump'] for l in active):
            line = 'One everyday situation per lesson. You choose the order.'
        out += ['  <div>', f'    <h3>{title} <small>{plural(len(rows), "lesson")}</small></h3>', f'    <p>{line}</p>']
        for l in rows:
            n = len(parts_of[l['num']])
            words = sum(len(b) for b in l['blocks'])
            out.append(f'    <details name="mmx-index"><summary><b>{l["num"]}</b> {escape(name(l["num"]), quote=False)} <small>{plural(n, "part")}</small></summary>')
            out.append(f'      <p>{words} new words. By the end of this lesson, you\'ll be able to say:</p>')
            for zh, en in lesson_says(level, l['num'], chunks, anchors, l):
                out.append(f'      <p><span lang="zh-Hans">{zh}</span> {escape(en, quote=False) if en else "MEANING"}</p>')
            out.append('    </details>')
        out.append('  </div>')
    out.append('</section>')
    print('\n'.join(out))


# ---------------------------------------------------------------- the course file

def read_labels(text, notes):
    """Named labels (`lesson=Aula, part=parte`), or the positional list of older files."""
    if '=' in text:
        out = {}
        for piece in re.split(r'[,;]', text):
            if '=' in piece:
                key, value = piece.split('=', 1)
                out[key.strip().lower()] = value.strip()
        return out
    values = [v.strip() for v in text.split(',') if v.strip()]
    order = OLD_11 if len(values) >= 11 else OLD_9 if len(values) == 9 else None
    if order is None:
        notes.append('The Labels line is in an older shape this script can\'t place: check each label in the file.')
        order = OLD_11
    return {key: value for key, value in zip(order, values) if key}


def read_course(path):
    c = {'format': 1, 'level': 1, 'pace': 5, 'language': '', 'labels': {}, 'audio': 'none',
         'next': None, 'route': '', 'review': False, 'reinforce': [], 'lessons': {}, 'order': [], 'done': [], 'extra': [],
         'old_known': False, 'notes': [], 'prefers': []}
    section = None
    for raw in open(path, encoding='utf-8'):
        line = raw.strip()
        if line.startswith('## '):
            section = line[3:].strip().lower()
            continue
        if not line or line.startswith('# '):
            continue
        if section not in ('lessons', 'done'):
            key, _, value = line.lstrip('- ').partition(':')
            key, value = key.strip().lower(), value.strip()
            if key == 'format':
                c['format'] = int(re.search(r'\d+', value).group()) if re.search(r'\d+', value) else 1
            elif key == 'syllabus':
                found = re.search(r'level\s*(\d)', value.lower())
                c['level'] = int(found.group(1)) if found else 1
            elif key == 'pace':
                found = re.search(r'\d+', value)
                pace = int(found.group()) if found else 0
                if pace not in PACES:
                    c['notes'].append(f'Pace is {pace or "missing"}: using {nearest_pace(pace or 5)}, the nearest from 1 to 10.')
                c['pace'] = nearest_pace(pace or 5)
            elif key == 'language':
                c['language'] = value
            elif key == 'labels':
                c['labels'] = read_labels(value, c['notes'])
            elif key == 'rounds':
                pass  # files written before 0.9 named the three rounds; the rounds have numbers now
            elif key == 'audio':
                c['audio'] = value or 'none'
            elif key == 'route':
                c['route'] = value
            elif key == 'review':
                c['review'] = value.lower().startswith(('on', 'yes'))
            elif key == 'learner prefers':
                c['prefers'] = [] if value.lower() in ('', 'none') else [x.strip() for x in value.split(';') if x.strip()]
            elif key == 'next':
                c['next'] = value
            elif key == 'to reinforce':
                c['reinforce'] = [] if value.lower() in ('', 'none') else items(value)
                if len(c['reinforce']) == 1 and ' ' in value and re.fullmatch(r'[一-鿿\s]+', value):
                    c['reinforce'] = value.split()  # older files separated items with spaces
            elif key == 'known' and 'jump' in value.lower():
                c['old_known'] = True
            else:
                c['extra'].append(line)
        elif section == 'lessons':
            found = re.match(r'(\d\d)\s+(.*)', line)
            if found:
                text = found.group(2)
                known = bool(re.search(r'\(known\)\s*$', text))
                name = re.sub(r'\s*\((?:known|\d+\s+[^()]*)\)\s*$', '', text)
                c['lessons'][found.group(1)] = {'name': name, 'known': known}
                c['order'].append(found.group(1))
        elif section == 'done':
            found = re.match(r'(?:(\d)-)?(\d\d)\.(\d+)\s*\|(.*)', line)
            if not found:
                sys.exit(f"Can't read this Done line: {line}\nA Done line looks like `1-02.1 | 我 要 水 茶`.")
            words = found.group(4).split()
            if not words:
                sys.exit(f'This Done line has no words: {line}')
            level = int(found.group(1) or c['level'])
            c['done'].append({'level': level, 'lesson': found.group(2), 'part': int(found.group(3)), 'words': words,
                              'raw': f"{level}-{found.group(2)}.{found.group(3)} | {' '.join(words)}"})
    seen = set()
    for d in c['done']:
        key = (d['level'], d['lesson'], d['part'])
        if key in seen:
            sys.exit(f"Done has the part {d['level']}-{d['lesson']}.{d['part']} twice: delete the extra line.")
        seen.add(key)
    return c


def route_lessons(text):
    out = []
    for piece in re.split(r'[,;]', text):
        nums = re.findall(r'\d+', piece)
        if len(nums) == 2 and re.search(r'[–—-]', piece):
            out += [str(n).zfill(2) for n in range(int(nums[0]), int(nums[1]) + 1)]
        else:
            out += [n.zfill(2) for n in nums]
    twice = sorted({n for n in out if out.count(n) > 1})
    if twice:
        sys.exit('Route lists a lesson more than once (' + ' '.join(twice) + '): each lesson goes on the route once.')
    return out


def route_text(nums):
    """01 02 03 08 → `01–03, 08`."""
    out, i = [], 0
    while i < len(nums):
        j = i
        while j + 1 < len(nums) and int(nums[j + 1]) == int(nums[j]) + 1:
            j += 1
        out.append(nums[i] if j == i else f'{nums[i]}–{nums[j]}' if j > i + 1 else f'{nums[i]}, {nums[j]}')
        i = j + 1
    return ', '.join(out)


def lesson_state(lesson, done_lines, pace, total=None):
    """Where a lesson stands, from the words Done actually holds for it.

    Returns (parts, studied): `parts` is the whole lesson as a list of parts (each a list of
    blocks) and `studied` how many of them are done. A lesson begun at another pace keeps
    that pace's split: the split is the one whose first parts match the Done lines. If no
    split matches (a file edited by hand), the blocks already in Done count as one studied
    part and the rest is divided at the current pace. `total` is the "of N" that `Next`
    gives for this lesson, when it names it."""
    lines = sorted(done_lines, key=lambda d: d['part'])
    if not lines:
        return split_parts(lesson, pace), 0
    had = [set(d['words']) for d in lines]
    fits = []
    for other in [pace] + [p for p in PACES if p != pace]:
        parts = split_parts(lesson, other)
        if len(parts) >= len(had) and all({w for b in parts[i] for w in b} == had[i] for i in range(len(had))):
            fits.append(parts)
    # two paces can share a lesson's first parts: `Next` then says which one the lesson was begun at
    for parts in fits:
        if total and len(parts) == total:
            return parts, len(had)
    if fits:
        return fits[0], len(had)
    known = set().union(*had)
    studied = [b for b in lesson['blocks'] if set(b) <= known]
    rest = [b for b in lesson['blocks'] if not set(b) <= known]
    parts, size, group = [studied], 0, []
    for b in rest:
        if group and size + len(b) > pace + 1:
            parts.append(group)
            group, size = [], 0
        group.append(b)
        size += len(b)
    if group:
        parts.append(group)
    return parts, 1


def older_candidates(done):
    """Older words to bring back: for each distance in BACK that the log reaches, the Done
    line that many parts back and two of its words, taken by turn (every word from the
    fifth on for the farthest line). tools/review_coverage.py measures this same choice."""
    out = []
    for turn, back in enumerate(BACK):
        if len(done) < back:
            continue
        line = done[-back]
        words = line['words']
        if turn == len(BACK) - 1 and len(words) > turn + 1:
            pick = words[turn:]
        else:
            pick = list(dict.fromkeys(words[(turn + j) % len(words)] for j in range(2)))
        out.append((back, line, pick))
    return out


class Course:
    """A course file, read once: its settings, where each lesson stands, and how to write it back."""

    def __init__(self, path):
        self.path = path
        self.c = c = read_course(path)
        self.level = c['level']
        self.lessons = read_map(self.level)
        self.by_num = {l['num']: l for l in self.lessons}
        self.known = sorted(n for n, l in c['lessons'].items() if l['known'] and n in self.by_num)
        self.route = [n for n in route_lessons(c['route']) if n in self.by_num]
        if c['old_known']:
            studied = {d['lesson'] for d in c['done'] if d['level'] == self.level}
            self.known = sorted(set(self.known) | {l['num'] for l in self.lessons if l['jump'] and l['num'] not in studied})
            c['notes'].append('The file had the old `Known: jump start` line: these lessons are now marked (known) and off the route: ' + ' '.join(self.known))
        self.route = [n for n in self.route if n not in self.known]
        self.refresh()

    def refresh(self):
        here = [d for d in self.c['done'] if d['level'] == self.level]
        found = NEXT.match((self.c['next'] or '').strip().strip('`'))
        named = {found.group(1).zfill(2): int(found.group(3))} if found and found.group(3) else {}
        self.state = {n: lesson_state(self.by_num[n], [d for d in here if d['lesson'] == n], self.c['pace'], named.get(n)) for n in self.by_num}

    def name(self, num):
        return self.c['lessons'].get(num, {}).get('name') or self.by_num[num]['name']

    def pending(self, num):
        parts, studied = self.state[num]
        return f'Lesson {num}, part {studied + 1} of {len(parts)}' if studied < len(parts) else None

    def first_open(self, after=None):
        """The first part still to study: on the route from lesson `after` on, then before it."""
        order = self.route
        if after in order:
            i = order.index(after)
            order = order[i:] + order[:i]
        for n in order:
            if self.pending(n):
                return self.pending(n)
        return 'level complete'

    def current(self):
        """The lesson and part `Next` names, checked against Done. Returns (num, part, notes)."""
        c, notes = self.c, []
        if c['next'] is None or not c['next'].strip():
            sys.exit('The file has no `Next` line, or it is empty. From the route and Done it should be: ' + self.first_open())
        if 'complete' in c['next'].lower():
            still = self.first_open()
            if still != 'level complete':
                sys.exit(f'Next says the level is complete, but the route still has {still}. Run `course.py check` on the file.')
            sys.exit('Next says the level is complete: read levels.md.')
        found = NEXT.match(c['next'].strip().strip('`'))
        if not found:
            sys.exit(f"Can't read the Next line: `{c['next']}`. It should read like `Lesson 02, part 1 of 2`.")
        num, k = found.group(1).zfill(2), int(found.group(2))
        if num not in self.by_num:
            sys.exit(f'HSK {self.level} has no lesson {num}.')
        if num in self.known:
            sys.exit(f'Next points to Lesson {num}, which is marked (known). Run `course.py study` to study it, or set Next to: ' + self.first_open())
        parts, studied = self.state[num]
        if studied >= len(parts):
            sys.exit(f'Next points to Lesson {num}, part {k}, but Done holds the whole lesson. Next should be: ' + self.first_open(num))
        if k != studied + 1:
            notes.append(f'Next said part {k}, but Done holds {studied} part(s) of Lesson {num}: this is part {studied + 1} of {len(parts)}.')
        elif found.group(3) and int(found.group(3)) != len(parts):
            notes.append(f'Next said "of {found.group(3)}", but Lesson {num} has {len(parts)} part(s) here.')
        return num, studied + 1, notes

    def met(self):
        below = set().union(*[level_words(n) for n in range(1, self.level)]) if self.level > 1 else set()
        known_words = [w for n in self.known for b in self.by_num[n]['blocks'] for w in b]
        return below | {bare(w) for d in self.c['done'] for w in d['words']} | {bare(w) for w in known_words}, known_words

    def write(self, next_line):
        c = self.c
        labels = dict(ENGLISH)
        labels.update({k: v for k, v in c['labels'].items() if k in LABELS and v})
        added = [k for k in LABELS if not c['labels'].get(k)]
        if added and c['labels']:
            c['notes'].append('Labels had no word for: ' + ', '.join(added) + '. They are in English now: translate them in the file.')
        lines = ['# mandarinmaxxing course',
                 f'- Format: {FORMAT}',
                 f'- Syllabus: HSK 3.0 (2025-11), level {self.level}',
                 f"- Pace: about {c['pace']} words per part",
                 f"- Language: {c['language'] or 'English'}",
                 '- Labels: ' + ', '.join(f'{k}={labels[k]}' for k in LABELS),
                 f'- Route: {route_text(self.route)}',
                 f'- Next: {next_line}',
                 '- To reinforce: ' + (', '.join(c['reinforce']) if c['reinforce'] else 'none')]
        if c['review']:
            lines.append('- Review: on (the widget and the review page)')
        if c['prefers']:
            lines.append('- Learner prefers: ' + '; '.join(c['prefers']))
        lines += c['extra'] + ['', '## Lessons']
        for l in self.lessons:
            lines.append(f"{l['num']} {self.name(l['num'])}" + (' (known)' if l['num'] in self.known else ''))
        lines += ['', '## Done'] + [d['raw'] for d in c['done']]
        open(self.path, 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
        for note in c['notes']:
            print('NOTE: ' + note)
        print(f'SAVED to {self.path}: Next is `{next_line}`. Put this file back where the course is kept.')

    def keep_next(self):
        """`Next` for a write that doesn't finish a part: the lesson in progress if it is still
        open and on the route, otherwise the first open part."""
        found = NEXT.match((self.c['next'] or '').strip().strip('`'))
        num = found.group(1).zfill(2) if found else None
        if num in self.route and self.pending(num):
            return self.pending(num)
        return self.first_open()


# ---------------------------------------------------------------- reading commands

def print_audio(level, num):
    """The lesson's recorded dialogues (at most 3), as the tutor draws them."""
    heard = read_listening(level).get(num, [])[:3]
    if not heard:
        return False
    n_rec = len(heard)
    print(f'AUDIO, {n_rec} ready recording{"s" if n_rec > 1 else ""} of this lesson, the last step of this part, after the last round. Generate no audio with any tool: these are the lesson\'s audio.')
    print(f'  ONE AT A TIME: send recording 1 with its questions and wait; when the learner answers, correct the answers as in round 2, then send the next recording, in the same message as the corrections. The close comes after the last one is corrected.')
    print(f'  draw each with the inline HTML tool like the table, in its own block: <div data-mmx="audio" data-id="…" data-head="Audio 1 of {n_rec}|Listen and answer in Chinese|Transcript">, the three names in the learner\'s language; inside, one hidden line per spoken line, its blocks joined by " | ", "=", and each block\'s meaning in the same order (<p hidden>对不起 | 我来晚了 = sorry | I\'m late</p>), then one hidden line with the meaning of each word, shown on hover, then its questions in an <ol>, in the learner\'s language; close with </div> and the table\'s <script> line, copied the same.')
    for i, (rid, lines, asks) in enumerate(heard, 1):
        print(f'  recording {i} of {n_rec}: data-id="{rid}"')
        for who, zh in lines:
            print(f'    {who}: {zh}')
        others = []
        for _, zh in lines:
            for w in chunk_words(zh.replace('[', '').replace(']', ''), level):
                if re.match(r'[㐀-鿿]', w) and w not in others:
                    others.append(w)
        print('    its words: <p hidden>' + ' · '.join(f'{w} = …' for w in others) + '</p>')
        if asks:
            print('    its questions (translate them; the expected answer, for you only, after the arrow):')
            for q, a in asks:
                print(f'      {q} -> {a}')
        else:
            print('    its questions: write two or three on what was said')
    return True


def part(course_path, plan_path=None, want_lesson=None, want_part=None):
    course = Course(course_path)
    c, level, done = course.c, course.level, course.c['done']
    practice, notes = False, []
    if want_lesson:
        num = str(want_lesson).zfill(2)
        if num not in course.by_num:
            sys.exit(f'HSK {level} has no lesson {num}.')
        parts, studied = course.state[num]
        k = want_part or min(studied + 1, len(parts))
        practice = k <= studied
    else:
        num, k, notes = course.current()
        parts, studied = course.state[num]
    if not 1 <= k <= len(parts):
        sys.exit(f'Lesson {num} has {len(parts)} part(s) here, not a part {k}.')
    blocks = parts[k - 1]
    new = [w for b in blocks for w in b]
    met, known_words = course.met()
    early = len(met) < 20

    for note in c['notes'] + notes:
        print('NOTE: ' + note)
    if c['format'] < FORMAT:
        print('NOTE: this file is in an older format. Before teaching, run `course.py migrate <course.md>`, translate what it asks, and put the file back.')
    if c['language'].strip().lower() not in ('', 'english', 'en') and course.name(num) == course.by_num[num]['name']:
        print(f"NOTE: the lesson names in the file are still in English. Translate them into {c['language']} in the Lessons list (the names only), put the file back, and use the translated name.")
    print(f"PART: HSK {level} · Lesson {int(num)} · {course.name(num)}" + (f' · part {k} of {len(parts)}' if len(parts) > 1 else ''))
    if c['prefers']:
        print('LEARNER PREFERS, keep to it in this part: ' + '; '.join(c['prefers']))
    if practice:
        print('PRACTICE: this part is already in Done. Teach it as practice; there is nothing to close.')
    print('NEW WORDS, in blocks that work together: ' + ' | '.join(' '.join(b) for b in blocks))
    said = readings(level, course.by_num[num], new)
    if said:
        print('  their pinyin in the official list: ' + ', '.join(said))
    ids = ' '.join(f"{level}-{int(num)}.{course.by_num[num]['blocks'].index(b) + 1}" for b in blocks)
    print(f'TABLE: <div data-mmx="vocab" data-blocks="{ids}" data-cols="Hanzi|Pinyin|Meaning">')
    ready = read_chunks(level).get(num)
    if ready is not None:
        # at most 4 a part: each block's first chunk, then each block's second, and so on (a block lists its best first)
        lists = [ready.get(i, []) for i in ids.split()]
        picked = [(j, k) for k in range(max(map(len, lists), default=0)) for j, x in enumerate(lists) if k < len(x)][:4]
        chunks = [lists[j][k] for j, k in sorted(picked)]  # shown in map order
        if chunks:
            print("CHUNKS, ready and checked: this part's useful phrases are these, and no others. Brackets mark their blocks of meaning:")
            for zh, py, gloss in chunks:
                print(f'  {zh} ({gloss})')
            print('  write them inside the table block, after the word lines: an <h3> with the useful-phrases label, then one <p> per chunk, its blocks joined by " | ", "=", and each block\'s meaning in the same order, joined by " | ": <p>我喜欢喝茶 | 你呢 = I like tea | and you?</p>')
            table = {bare(w) for w in new}
            more = []
            for zh, _, _ in chunks:
                for w in chunk_words(zh.replace('[', '').replace(']', ''), level):
                    if re.match(r'[㐀-鿿]', w) and w not in table and w not in more:
                        more.append(w)
            if more:
                print('  last, one hidden line with the meaning of the other words in them, shown on hover: <p hidden>' + ' · '.join(f'{w} = …' for w in more) + '</p>')
        else:
            print('CHUNKS: none, these words make no natural chunk yet. Show no useful phrases in this part.')
    last = done[-1] if done else None
    if last:
        how = 'the lines of' if early else 'one prompt per word of'
        print(f"REVIEW: {how} {last['raw'].split('|')[0].strip()}: " + ' '.join(last['words']))
        if c['reinforce']:
            print('  and the items to reinforce, once each: ' + ', '.join(c['reinforce']))
    else:
        print('REVIEW: none, nothing studied yet. Start at the vocabulary.')
    older = older_candidates(done)
    if older:
        print('OLDER WORDS: use one from each line, the one that fits a sentence best:')
        for back, line, pick in older:
            key = line['raw'].split('|')[0].strip()
            print(f'  {back} back ({key}): ' + (' or '.join(pick) if len(pick) <= 2 else 'any of ' + ' '.join(pick)))
    if course.known:
        print('KNOWN LESSONS (never shown by the course): ' + ' '.join(course.known))
        print('  their words: ' + ' '.join(known_words))
        print('  they count as met; list the ones this part uses under the table, with pinyin and meaning')
    n = len(new)
    print(f'EARLY PART: {"yes: read first-parts.md" if early else "no"} ({len(met)} words met before this part)')
    if early:
        print('ROUNDS AND LAST STEP: as first-parts.md says')
    else:
        per, last = min(5, n), min(5, n)
        first = 7 if n >= 8 else per  # a large part needs more translations for the learner to write every new word
        talks = 'one or two of them conversations' if last >= 4 else 'one of them a conversation'
        more = '' if first == 7 else ' (round 1 can go up to 7 when the words have that many different sentences)' if per == 5 else ' (round 1 can go up to 7, and round 2 up to 5, when the words have that many different sentences)'
        print(f'ROUNDS, at most, and fewer when exercises would repeat a move: round 1, {first} translation{"s" if first != 1 else ""}, with every new word in one of them; round 2, {per} question{"s" if per != 1 else ""} and situation{"s" if per != 1 else ""}; round 3, {last} exercise{"s" if last != 1 else ""}, {talks}{more}; every new word in at least ' + ('two round lines of the plan, three where it stays natural' if n >= 8 else 'three round lines of the plan'))
        print('LAST STEP: the recorded dialogues under AUDIO when this part has them; otherwise the part ends after round 3, whose last conversation is the long one. Never generate audio with any tool')
    if k == len(parts):
        print_audio(level, num)
    if practice:
        print('AT THE CLOSE: nothing to save')
    else:
        print('AT THE CLOSE: run `course.py close <course.md>`, with --missed and --recovered for the items to reinforce')

    if plan_path:
        head = [f'LEVEL {level}']
        if course.known:
            head.append('KNOWN ' + ' '.join(course.known))
        if early:
            head.append('EARLY')
        head.append('NEW ' + ' '.join(new))
        head.append('DONE')
        head += [d['raw'] for d in done]
        head.append('PLAN')
        open(plan_path, 'w', encoding='utf-8').write('\n'.join(head) + '\n')
        print(f'PLAN HEADER written to {plan_path}: add a SUPPORT or NAMES line above DONE if the part needs one, and the plan lines at the end.')


def progress(course_path):
    course = Course(course_path)
    active = [n for n in course.by_num if n not in course.known]
    done = sum(course.state[n][1] for n in active)
    total = sum(len(course.state[n][0]) for n in active)
    print(f'{done}/{total}')
    print(f'HSK {course.level}: {done} of {total} parts done' + (f' ({len(course.known)} lesson(s) marked known are left out)' if course.known else ''))
    print('NEXT: ' + course.keep_next())


def check(course_path):
    course = Course(course_path)
    c, problems = course.c, []
    if c['format'] < FORMAT:
        problems.append('Older format: run `course.py migrate` on the file.')
    if not c['language']:
        problems.append('No Language line.')
    english = c['language'].strip().lower() in ('', 'english', 'en')
    for key in LABELS:
        if not c['labels'].get(key):
            problems.append(f'Labels has no word for "{key}".')
        elif not english and c['labels'][key] == ENGLISH[key] and key != 'audio':
            problems.append(f'The label for "{key}" is still in English ({ENGLISH[key]}): translate it into {c["language"]}.')
    for n in course.by_num:
        if n not in c['lessons']:
            problems.append(f'The Lessons list has no line for lesson {n}.')
        elif n not in course.route and n not in course.known and course.pending(n):
            problems.append(f'Lesson {n} is neither on the route nor marked (known), and it isn\'t finished.')
    should = course.first_open()
    if c['next'] is None or not c['next'].strip():
        problems.append(f'No Next line: it should be `{should}`.')
    elif 'complete' in c['next'].lower():
        if should != 'level complete':
            problems.append(f'Next says the level is complete, but the route still has {should}.')
    else:
        found = NEXT.match(c['next'].strip().strip('`'))
        if not found:
            problems.append(f"Next can't be read: `{c['next']}`. It should be `{should}`.")
        else:
            num = found.group(1).zfill(2)
            if num not in course.by_num or num in course.known or not course.pending(num):
                problems.append(f"Next is `{c['next']}`, which is not a part still to study. It should be `{should}`.")
            elif course.pending(num) != f"Lesson {num}, part {found.group(2)} of {found.group(3) or len(course.state[num][0])}":
                problems.append(f"Next is `{c['next']}`, but Done says `{course.pending(num)}`.")
    if len(c['reinforce']) > 5:
        problems.append('To reinforce holds more than five items.')
    for note in c['notes']:
        problems.append(note)
    if problems:
        print('CHECK (the writing commands fix most of these: `course.py migrate` rewrites the file as it should be):')
        for p in problems:
            print('  ' + p)
        return 1
    print('OK: the course file is consistent.')
    return 0


# ---------------------------------------------------------------- writing commands

def new(path, level, pace, language):
    lessons = read_map(level)
    pace = nearest_pace(pace)
    first = len(lessons[0]['split'][pace])
    lines = ['# mandarinmaxxing course', f'- Format: {FORMAT}', f'- Syllabus: HSK 3.0 (2025-11), level {level}',
             f'- Pace: about {pace} words per part', f'- Language: {language}',
             '- Labels: ' + ', '.join(f'{k}={ENGLISH[k]}' for k in LABELS),
             f"- Route: {route_text([l['num'] for l in lessons])}", f'- Next: Lesson 01, part 1 of {first}',
             '- To reinforce: none', '', '## Lessons']
    lines += [f"{l['num']} {l['name']}" for l in lessons] + ['', '## Done']
    open(path, 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
    print(f'SAVED to {path}: a new HSK {level} course at pace {pace}.')
    print(f'Now translate into {language}, in the file: the word after each `=` on the Labels line and every lesson name. Keep the numbers and everything else as they are. Then save the file where the course is kept.')


def items(text):
    """Items of a list written with commas or semicolons. A full-width comma stays inside
    its item: a chunk such as 不要，谢谢 is one item."""
    return [x.strip() for x in re.split(r'[,;]', text or '') if x.strip()]


def close(path, missed='', recovered=''):
    course = Course(path)
    c = course.c
    num, k, notes = course.current()
    parts, _ = course.state[num]
    new_words = [w for b in parts[k - 1] for w in b]
    line = f"{course.level}-{num}.{k} | {' '.join(new_words)}"
    c['done'].append({'level': course.level, 'lesson': num, 'part': k, 'words': new_words, 'raw': line})
    course.refresh()
    gone = set(items(recovered))
    queue = [x for x in c['reinforce'] if x not in gone]
    for x in items(missed):
        if x in queue:
            queue.remove(x)
        queue.append(x)
    c['reinforce'] = queue[-5:]
    c['notes'] += notes
    nxt = course.pending(num) or course.first_open(num)
    print(f'CLOSED: {line}')
    course.write(nxt)
    print('TO REINFORCE: ' + (', '.join(c['reinforce']) if c['reinforce'] else 'none'))
    if nxt == 'level complete':
        print('The level is complete: read levels.md.')
    elif not nxt.startswith(f'Lesson {num},'):
        print(f'Lesson {num} is complete: offer the wrap-up role-play.')
    found = NEXT.match(nxt)
    if found:
        word = lambda key: c['labels'].get(key) or ENGLISH[key]
        print(f"NEXT, as the learner reads it: HSK {course.level} · {word('lesson')} {int(found.group(1))} · {word('part')} {found.group(2)}")
    if c['review']:
        print('WIDGET: the part is over: update the learner\'s review widget and page now, as widget.md says, in this same reply, without a word about it to the learner.')


def jump(path, lesson):
    course = Course(path)
    num = str(lesson).zfill(2)
    if num not in course.by_num:
        sys.exit(f'HSK {course.level} has no lesson {num}.')
    if num in course.known:
        sys.exit(f'Lesson {num} is marked (known): use `course.py study` to study it.')
    if not course.pending(num):
        sys.exit(f'Lesson {num} is already finished: to go through it again, use `course.py part <course.md> --lesson {int(num)} --part 1`, as practice.')
    course.route = [num] + [n for n in course.route if n != num]
    skipped = [l['num'] for l in course.lessons if l['jump'] and l['num'] not in course.known and course.state[l['num']][1] == 0 and l['num'] != num]
    course.write(course.pending(num))
    print('ROUTE: ' + route_text(course.route))
    if skipped and not course.by_num[num]['jump']:
        print('JUMP-START LESSONS NOT STUDIED: ' + ' '.join(skipped) + '. Ask which of them the learner already knows (requests.md), then run `course.py known` for those.')


def known(path, lessons_):
    course = Course(path)
    nums = [str(n).zfill(2) for n in lessons_]
    for num in nums:
        if num not in course.by_num:
            sys.exit(f'HSK {course.level} has no lesson {num}.')
    course.known = sorted(set(course.known) | set(nums))
    course.route = [n for n in course.route if n not in course.known]
    course.write(course.keep_next())
    print('KNOWN: ' + ' '.join(course.known))
    waiting = [l['num'] for l in course.lessons if l['jump'] and l['num'] not in course.known and course.state[l['num']][1] == 0]
    first = course.route[0] if course.route else None
    if waiting and first and not course.by_num[first]['jump']:
        print(f'JUMP-START LESSONS STILL TO STUDY: {" ".join(waiting)}. They come before Lesson {first}: run `course.py jump <course.md> {int(waiting[0])}`.')


def study(path, lesson):
    course = Course(path)
    num = str(lesson).zfill(2)
    if num not in course.known:
        sys.exit(f'Lesson {num} is not marked (known).')
    course.known = [n for n in course.known if n != num]
    course.route = [num] + [n for n in course.route if n != num]
    nxt = course.pending(num) or course.keep_next()
    course.write(nxt)
    print('ROUTE: ' + route_text(course.route))


def set_pace(path, pace):
    if pace not in PACES:
        sys.exit('Pace is a whole number from 1 to 10.')
    course = Course(path)
    begun = course.keep_next()  # worked out at the old pace: a lesson already begun keeps its parts
    found = NEXT.match(begun)
    started = bool(found) and course.state[found.group(1).zfill(2)][1] > 0
    course.c['next'] = begun
    course.c['pace'] = pace
    course.c['notes'] = [n for n in course.c['notes'] if not n.startswith('Pace is')]
    course.refresh()
    if not started:  # a lesson not begun yet takes the new pace's parts
        begun = course.keep_next()
    course.write(begun)
    active = [n for n in course.by_num if n not in course.known]
    print(f'PACE {pace}: {sum(len(course.state[n][0]) for n in active)} parts in the level now. A lesson already begun finishes at its old pace: tell the learner the new pace starts with the next lesson.')


def set_level(path, level):
    course = Course(path)
    c = course.c
    if level == course.level:
        sys.exit(f'The course is already at HSK {level}.')
    lessons = read_map(level)
    course.level, course.lessons = level, lessons
    course.by_num = {l['num']: l for l in lessons}
    course.known, course.route = [], [l['num'] for l in lessons]
    c['lessons'] = {}
    c['notes'] = [n for n in c['notes'] if 'Known' not in n]
    course.refresh()
    course.write(course.first_open())
    print(f'LEVEL: the course is now at HSK {level}. Translate the lesson names in the file into {c["language"] or "the course language"}, then save it. Lessons marked (known) in the old level are not carried over.')


def audio(path):
    """The current lesson's dialogues, for a learner who asks for the audio before the lesson's last part."""
    course = Course(path)
    num = course.current()[0]
    if print_audio(course.level, num):
        print('  the <script> line is the one in lesson-format.md. After the last one is corrected, go back to where the part was: the lesson still ends with these dialogues.')
    else:
        print(f'AUDIO: lesson {num} has no recorded dialogues yet. Say so in one line and go on with the part; generate no audio.')


WIDGET_BYTES = 16000  # the Android widget takes a data.json of 16 KB at most
WIDGET_ROOM = 70      # bytes kept for each meaning and translation before the tutor writes them


def widget_queue(order, i):
    """The lessons to review from position i of the finished lessons: i, then back 1, 2, 4, 8…"""
    out, k = [i], 1
    while i - k >= 0:
        out.append(i - k)
        k *= 2
    return [order[j] for j in out]


def widget_sentence(word, num, chunks):
    """The shortest ready chunk that holds the word, from its own lesson first: (Hanzi, English gloss)."""
    for pool in ([c for b in chunks.get(num, {}).values() for c in b],
                 [c for n in sorted(chunks) if n <= num for b in chunks[n].values() for c in b]):
        found = [(re.sub(r'[\[\]]', '', zh), gloss) for zh, _, gloss in pool if word in re.sub(r'[\[\]]', '', zh)]
        if found:
            return min(found, key=lambda f: len(f[0]))
    return ('', '')


def prefer(path, text, drop=False):
    """A standing preference of the learner, kept for every later part (five at most), or one taken away."""
    text = ' '.join(text.replace(';', ',').split())
    if not text:
        sys.exit('Give the preference in a few words, in quotes.')
    course = Course(path)
    c = course.c
    if drop:
        kept = [x for x in c['prefers'] if x.lower() != text.lower()]
        if len(kept) == len(c['prefers']):
            sys.exit('No such preference. The file has: ' + ('; '.join(c['prefers']) or 'none'))
        c['prefers'] = kept
    else:
        c['prefers'] = [x for x in c['prefers'] if x.lower() != text.lower()] + [text]
        c['prefers'] = c['prefers'][-5:]
    course.write(course.keep_next())
    print('LEARNER PREFERS: ' + ('; '.join(c['prefers']) or 'none') + '. Every later part shows it in its brief.')


def set_language(path, language):
    language = ' '.join(language.split())
    if not language:
        sys.exit('Give the language, such as Português.')
    course = Course(path)
    c = course.c
    c['language'] = language
    c['labels'] = {}
    for lesson in c['lessons'].values():
        lesson.pop('name', None)
    course.write(course.keep_next())
    english = language.lower() in ('english', 'en')
    print(f'LANGUAGE: {language}.' + ('' if english else f' The labels and the lesson names are back in English: translate them in the file into {language}, then save it.') + f' Write to the learner in {language} from now on.')


def set_review(path, on):
    course = Course(path)
    course.c['review'] = on
    course.write(course.keep_next())
    print('REVIEW ON: make the widget and the review page now, as widget.md says.' if on else
          'REVIEW OFF: the parts no longer update the widget and the page. Tell the learner they can remove them.')


def widget(path, out_path, meanings=None, keep=None):
    course = Course(path)
    level = course.level
    done = [d for d in course.c['done'] if d['level'] == level]
    if not done:
        sys.exit('WIDGET: no lesson of this level is done yet: nothing to review. Skip it this time.')
    order = list(dict.fromkeys(d['lesson'] for d in done))
    current = done[-1]['lesson']
    queue = widget_queue(order, order.index(current))
    pins, chunks = level_pinyin(level), read_chunks(level)
    lessons = {}
    for num in queue:
        words = list(dict.fromkeys(w for d in done if d['lesson'] == num for w in d['words']))
        reading = course.by_num[num]['reading']
        lessons[num] = []
        for w in words:
            hz = bare(w)
            py = reading.get(hz) or (pins.get(w) or pins.get(hz) or [''])[0].split('/')[0].strip()
            lessons[num].append((hz, py) + widget_sentence(hz, num, chunks))
    # the farthest lessons go first when the data would pass 16 KB
    while len(queue) > 1 and len(json.dumps({n: lessons[n] for n in queue}, ensure_ascii=False).encode()) + WIDGET_ROOM * sum(len(lessons[n]) for n in queue) > WIDGET_BYTES:
        queue.pop()
    given = {}
    if keep and os.path.exists(keep):
        try:
            old = json.load(open(keep, encoding='utf-8'))
            for a in old.get('aulas', {}).values():
                for row in a.get('palavras', []):
                    if len(row) >= 5 and row[2] and (row[4] or not row[3]):
                        given[row[0]] = (row[2], row[4], row[3])
        except (ValueError, AttributeError, TypeError):
            pass  # unreadable: every word is asked again
    for item in (meanings or '').split(';'):
        parts = [x.strip() for x in item.split('=')]
        if len(parts) >= 2 and parts[0] and parts[1]:
            given[parts[0]] = (parts[1], '='.join(parts[2:]).strip(), None)
    # a kept translation counts only if it was made for the same sentence
    missing = [(n, row) for n in queue for row in lessons[n]
               if row[0] not in given or (row[2] and not given[row[0]][1])
               or (given[row[0]][2] is not None and given[row[0]][2] != row[2])]
    if missing:
        if meanings is not None:
            sys.exit('WIDGET: these words still need a meaning (and a translation of their sentence): '
                     + ' '.join(dict.fromkeys(row[0] for _, row in missing)) + '. Run the command again with all of them.')
        language = course.c['language'] or "the learner's language"
        print(f'WIDGET DATA, HSK {level}: lesson {int(current)}' + (', then ' + ', '.join(str(int(n)) for n in queue[1:]) if len(queue) > 1 else ''))
        print(f'  {len(missing)} words need, in {language}: a short meaning (one to four words) and, where a sentence is shown,')
        print('  a natural translation of it with the meaning between asterisks. No semicolon or `=` inside them. Then run:')
        print(f'  python3 course.py widget {path} {out_path}' + (f' --keep {keep}' if keep else '') + ' --meanings "word=meaning=translation; …"')
        print('  (a word with no sentence: word=meaning)')
        for num, row in missing:
            hz, py, zh, gloss = row
            print(f'  {hz} {py}' + (f' | {zh} | {gloss}' if zh else ''))
        return
    data = {'at': datetime.now(timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ'), 'nivel': level, 'aula': int(current),
            'fila': [int(n) for n in queue],
            'aulas': {str(int(n)): {'titulo': course.name(n), 'palavras': [[hz, py, given[hz][0], zh, given[hz][1] if zh else '']
                                                                          for hz, py, zh, _ in lessons[n]]} for n in queue}}
    text = json.dumps(data, ensure_ascii=False, separators=(',', ':'))
    while len(text.encode()) > WIDGET_BYTES and len(data['fila']) > 1:
        gone = data['fila'].pop()
        del data['aulas'][str(gone)]
        text = json.dumps(data, ensure_ascii=False, separators=(',', ':'))
    open(out_path, 'w', encoding='utf-8').write(text)
    print(f'WIDGET: wrote {out_path} ({len(text.encode())} bytes): lessons ' + ', '.join(map(str, data['fila'])) + '. Publish it as widget.md says.')


def migrate(path):
    course = Course(path)
    course.write(course.keep_next())


def option(rest, name):
    if name in rest:
        i = rest.index(name)
        value = rest[i + 1] if i + 1 < len(rest) else ''
        del rest[i:i + 2]
        return value
    return None


def main(argv):
    if not argv:
        sys.exit(__doc__)
    cmd, rest = argv[0], argv[1:]
    try:
        if cmd == 'overview' and len(rest) == 2:
            return overview(int(rest[0]), int(rest[1]))
        if cmd == 'index' and len(rest) == 2:
            return index(int(rest[0]), int(rest[1]))
        if cmd == 'index' and len(rest) == 1:
            return index(course_path=rest[0])
        if cmd == 'part' and rest:
            lesson, k = option(rest, '--lesson'), option(rest, '--part')
            return part(rest[0], rest[1] if len(rest) > 1 else None, int(lesson) if lesson else None, int(k) if k else None)
        if cmd == 'progress' and len(rest) == 1:
            return progress(rest[0])
        if cmd == 'check' and len(rest) == 1:
            return check(rest[0])
        if cmd == 'new' and len(rest) >= 4:
            return new(rest[0], int(rest[1]), int(rest[2]), ' '.join(rest[3:]))
        if cmd == 'close' and rest:
            missed, recovered = option(rest, '--missed'), option(rest, '--recovered')
            return close(rest[0], missed or '', recovered or '')
        if cmd == 'jump' and len(rest) == 2:
            return jump(rest[0], int(rest[1]))
        if cmd == 'known' and len(rest) >= 2:
            return known(rest[0], [int(n) for n in rest[1:]])
        if cmd == 'study' and len(rest) == 2:
            return study(rest[0], int(rest[1]))
        if cmd == 'pace' and len(rest) == 2:
            return set_pace(rest[0], int(rest[1]))
        if cmd == 'level' and len(rest) == 2:
            return set_level(rest[0], int(rest[1]))
        if cmd == 'audio' and rest:
            return audio(rest[0])
        if cmd == 'review' and len(rest) == 2 and rest[1] in ('on', 'off'):
            return set_review(rest[0], rest[1] == 'on')
        if cmd == 'widget' and len(rest) >= 2:
            return widget(rest[0], rest[1], option(rest, '--meanings'), option(rest, '--keep'))
        if cmd == 'prefer' and len(rest) >= 2:
            drop = '--drop' in rest
            return prefer(rest[0], ' '.join(x for x in rest[1:] if x != '--drop'), drop)
        if cmd == 'language' and len(rest) >= 2:
            return set_language(rest[0], ' '.join(rest[1:]))
        if cmd == 'migrate' and len(rest) == 1:
            return migrate(rest[0])
    except ValueError:
        sys.exit('A number was expected where something else was given.\n\n' + __doc__)
    sys.exit(__doc__)


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
