import json, re, sys, os
REPO = '/home/user/mandarinmaxxing'
HASH = {1: 'd22006567b0f298bd279b6e2d83dacf2cc21be6c', 2: 'd7170e474ac4ffc196ffa7a882f7cbde053d55f6',
        3: 'e9feaeffc20930a6f517a534abd145b2078f1c8a', 4: '09eea6e25c5bec763dc097446c5c96a6574732b7'}
HEAD = re.compile(r'^## (\S+) \|')
for L in (1, 2, 3, 4):
    man = json.load(open(f'/home/user/work/out/hsk-{L}/manifest.json'))['dialogues']
    dia, cur, qs = {}, None, {}
    for line in open(f'{REPO}/dialogues/hsk-{L}.md', encoding='utf-8'):
        m = HEAD.match(line)
        if m:
            cur = dia[m[1]] = []
        elif cur is not None and line.startswith('Q:'):
            qs.setdefault(list(dia)[-1], []).append(line.rstrip('\n'))
        elif cur is not None and line.count('|') == 2:
            cur.append(line.rstrip('\n'))
    assert set(dia) == set(man), (L, set(dia) ^ set(man))
    out = []
    for did in dia:
        rec, lines = man[did], dia[did]
        assert len(rec['starts']) == len(lines), (did, len(rec['starts']), len(lines))
        for ln, plain in zip(lines, rec['lines']):
            zh = re.sub(r'[\[\]]', '', ln.split('|')[1]).strip()
            assert zh == plain.strip(), (did, zh, plain)
        url = f'https://cdn.jsdelivr.net/gh/aveduardo-br/mandarinmaxxing-audio@{HASH[L]}/{did}.mp3'
        out.append(f'## {did} | {url} | ' + ' '.join(f'{t:g}' for t in rec['starts']) + f' | {rec["end"]:g}\n' + ''.join(q + '\n' for q in qs.get(did, [])) + '\n'.join(lines) + '\n')
    p = f'{REPO}/skills/mandarinmaxxing/listening/hsk-{L}.md'
    if L == 1:
        text = open(p, encoding='utf-8').read().split('\n## 1-1a ')[0].rstrip('\n') + '\n'
    else:
        text = (f'# HSK {L} listening\n\nThe lessons\' dialogues, recorded (format: see listening/hsk-1.md). Each MP3 lives in the '
                f'mandarinmaxxing-audio repository, branch hsk-{L}, served by jsDelivr at the pinned commit.\n')
    open(p, 'w', encoding='utf-8').write(text + '\n' + '\n'.join(out))
    print(L, len(out))
