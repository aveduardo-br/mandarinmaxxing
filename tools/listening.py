"""The lesson's recordings (skills/mandarinmaxxing/listening/hsk-N.md): read them for tools/build_data.py, and
find when each line starts.

Usage: python3 tools/listening.py 1 1-1   find the pauses in the MP3 of recording 1-1 of HSK 1 and write the
                                         second each line starts at, and the length, into its heading
The recording needs a clear pause between lines (half a second is plenty); the longest pauses are taken as the
breaks, one fewer than the lines. macOS only: the MP3 is decoded with afconvert.
"""
import array
import os
import re
import subprocess
import sys
import tempfile

SKILL = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'skills', 'mandarinmaxxing')
HEAD = re.compile(r'^## (\S+) \| (\S+) \| ([\d. ]+) \| ([\d.]+)\s*$')


def path(level):
    return os.path.join(SKILL, 'listening', f'hsk-{level}.md')


def read(level):
    """{id: {'file', 'times', 'end', 'lines': [(speaker, Hanzi, pinyin)]}}"""
    out, cur = {}, None
    if not os.path.exists(path(level)):
        return out
    for line in open(path(level), encoding='utf-8'):
        m = HEAD.match(line)
        if m:
            cur = out[m[1]] = {'file': m[2], 'times': [float(x) for x in m[3].split()], 'end': float(m[4]), 'lines': []}
        elif cur is not None and line.count('|') == 2:
            cur['lines'].append(tuple(x.strip() for x in line.split('|')))
    return out


def loudness(mp3):
    """Loudness in 10 ms frames, and the frame length in seconds."""
    import aifc  # here, not at the top: Python 3.13 removed aifc, and build_data.py only needs read()
    with tempfile.TemporaryDirectory() as tmp:
        pcm = os.path.join(tmp, 'a.aiff')
        subprocess.run(['afconvert', '-f', 'AIFF', '-d', 'BEI16@16000', '-c', '1', mp3, pcm], check=True)
        with aifc.open(pcm) as w:
            rate, raw = w.getframerate(), w.readframes(w.getnframes())
    samples = array.array('h', raw)
    if sys.byteorder == 'little':
        samples.byteswap()
    step = rate // 100
    return [max((abs(x) for x in samples[i:i + step]), default=0) for i in range(0, len(samples), step)], step / rate


def starts(mp3, lines):
    levels, frame = loudness(mp3)
    floor = max(levels) * 0.03
    quiet = [v < floor for v in levels]
    gaps, i = [], 0
    while i < len(quiet):
        if quiet[i]:
            j = i
            while j < len(quiet) and quiet[j]:
                j += 1
            if i > 0 and j < len(quiet):  # a pause between sounds, not the silence at either end
                gaps.append((j - i, i, j))
            i = j
        else:
            i += 1
    breaks = sorted(sorted(gaps, reverse=True)[:lines - 1], key=lambda g: g[1])
    if len(breaks) < lines - 1:
        sys.exit(f'found {len(breaks)} pauses for {lines} lines')
    # a line starts a little before its sound, inside the pause
    times = [0.0] + [round(max(i * frame, j * frame - 0.15), 2) for _, i, j in breaks]
    return times, round(len(levels) * frame, 2)


def main(level, rid):
    rec = read(level).get(rid)
    if not rec:
        sys.exit(f'no recording {rid} in {path(level)}')
    times, end = starts(os.path.join(SKILL, 'listening', rec['file']), len(rec['lines']))
    text = open(path(level), encoding='utf-8').read()
    text = re.sub(rf'^## {re.escape(rid)} \| .*$', f"## {rid} | {rec['file']} | {' '.join(str(t) for t in times)} | {end}",
                  text, count=1, flags=re.M)
    open(path(level), 'w', encoding='utf-8').write(text)
    print(f'{rid}: lines start at {times}, {end} s in all')


if __name__ == '__main__':
    main(int(sys.argv[1]), sys.argv[2])
