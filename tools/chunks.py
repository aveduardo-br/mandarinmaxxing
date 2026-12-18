"""The ready-made chunks of skills/mandarinmaxxing/chunks/hsk-N.md, split into blocks of meaning, with each
Hanzi's pinyin syllable, for tools/build_data.py (web/data/hsk-N.js) and tools/check_anchors.py."""
import os
import re
import sys
import unicodedata

SKILL = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'skills', 'mandarinmaxxing')
sys.path.insert(0, SKILL)
import course  # noqa: E402

HAN = re.compile(r'[㐀-鿿]')
SYLLABLE = re.compile(r'(?:zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?[aeiouv]+(?:ng|n|r)?$')


def plain(s):
    """Tone marks off, ü as v, lower case: what SYLLABLE matches."""
    s = unicodedata.normalize('NFD', s.lower()).replace('̈', '\u0001')
    return ''.join(c for c in s if not unicodedata.combining(c)).replace('u\u0001', 'v')


def splits(word, first=True):
    """Every way to cut one pinyin word into syllables (a syllable after the first starts with a consonant)."""
    if not word:
        return [[]]
    out = [[word]] if first and plain(word) in ('ng', 'n', 'm', 'hm') else []  # 嗯, 呣, 哼: a whole word only
    for i in range(1, len(word) + 1):
        piece = word[:i]
        if SYLLABLE.match(plain(piece)) and (first or plain(piece)[0] not in 'aeiouv') and len(re.findall('[\u0300\u0301\u0304\u030c]', unicodedata.normalize('NFD', piece))) <= 1:
            out += [[piece] + rest for rest in splits(word[i:], False)]
    return out


def syllables(zh, py):
    """One syllable per Hanzi of a block of meaning ('' for an r-ending 儿 and for letters), or None if they
    don't line up."""
    units = re.findall(r'[A-Za-z]+|.', zh)
    words = [w for w in re.split(r"[\s,.?!'’]+", py) if w]
    need = sum(1 for u in units if HAN.match(u))  # an upper bound: 儿 is an r-ending or a syllable (儿子)

    def walk(ws, us, left):
        if not ws:
            return [] if not us or all(u == '儿' for u in us) else None
        w = ws[0]
        if us and not HAN.match(us[0]):  # a name in letters is written the same in both
            if w.lower() != us[0].lower():
                return None
            rest = walk(ws[1:], us[1:], left)
            return None if rest is None else [''] + rest
        for cut in splits(w):
            if len(cut) > left:
                continue
            got, k = [], 0
            for s in cut:
                if k >= len(us) or not HAN.match(us[k]):
                    break
                got.append(s); k += 1
                if k < len(us) and us[k] == '儿' and s.endswith('r') and plain(s) != 'er':
                    got.append(''); k += 1
            else:
                rest = walk(ws[1:], us[k:], left - len(cut))
                if rest is not None:
                    return got + rest
        return None
    return walk(words, units, need)


def parse(zh, py, gloss):
    """The chunk as a list of parts: punctuation as a string, a block of meaning as [Hanzi, pinyin, syllables].
    Returns (parts, problems)."""
    pys, glosses = [p.strip() for p in py.split('/')], [g.strip() for g in gloss.split('/')]
    parts, problems, k = [], [], 0
    for piece in re.split(r'(\[[^\]]*\])', zh):
        if not piece:
            continue
        if piece.startswith('['):
            block = piece[1:-1]
            p = pys[k] if k < len(pys) else ''
            s = syllables(block, p)
            if s is None:
                problems.append(f'pinyin "{p}" does not line up with {block}')
            parts.append([block, p, s or []])
            k += 1
        else:
            parts.append(piece)
    if k != len(pys) or k != len(glosses):
        problems.append(f'{k} blocks of meaning, {len(pys)} pinyin entries, {len(glosses)} glosses')
    return parts, problems


def text(zh):
    return zh.replace('[', '').replace(']', '')


def by_block(level):
    """{block id: [(Hanzi with brackets, pinyin, gloss)]} for the lessons the chunks file covers."""
    return {bid: cs for lesson in course.read_chunks(level).values() for bid, cs in lesson.items()}
