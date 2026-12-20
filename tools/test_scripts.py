"""Regression tests for course.py and check_plan.py.

Usage: python3 tools/test_scripts.py

Each case is a small course file or plan with the result it must give: the exit code and
a piece of the output. Most come from defects found in the reviews of November 2026.
"""
import os
import re
import shutil
import subprocess
import sys
import tempfile

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SKILL = os.path.join(ROOT, 'skills', 'mandarinmaxxing')
HEAD = '# mandarinmaxxing course\n- Syllabus: HSK 3.0 (2025-11), level {level}\n- Pace: about {pace} words per part\n- Route: {route}\n{next}- To reinforce: none\n\n## Lessons\n{lessons}\n## Done\n{done}\n'
WORDS = 4175  # SKILL.md and lesson-format.md together on 13/12/2026, after the chunks pilot; lower it when they shrink
L1P1 = '1-01.1 | 你好 再见 谢谢 不客气 对不起 没关系'


def course(next='Lesson 01, part 1 of 2', done='', route='01–22', lessons='', pace=5, level=1):
    return HEAD.format(level=level, pace=pace, route=route, next=f'- Next: {next}\n' if next is not None else '', lessons=lessons, done=done)


def plan(body, head='LEVEL 1\nNEW 你好\nDONE\nPLAN\n'):
    return head + body + '\n'


COURSE = [
    # name, file, command and arguments (the file's path is added after the command), exit code, text the output must hold (with !, must not)
    ('first part', course(), ['part'], 0, 'NEW WORDS, in blocks that work together: 你好 再见 谢谢 | 不客气 对不起 没关系'),
    ('a lesson with ready-made chunks gives them in the brief', course(), ['part'], 0, '[谢谢]！— [不客气]。 (thank you / you\'re welcome)'),
    ('a part gives at most 4 chunks, the first of each block before a second', course('Lesson 01, part 1 of 1', pace=7), ['part'], 0, '![对不起]！— [没事]。'),
    ('a part whose blocks make no chunk says to show none',
     course('Lesson 06, part 3 of 4', '1-06.1 | 岁 几 一 十\n1-06.2 | 二 三 四 五', route='06', pace=3), ['part'], 0, 'CHUNKS: none'),
    ('the example recording is tied to no lesson',
     course('Lesson 01, part 2 of 2', '1-01.1 | 你好 再见 谢谢 不客气 对不起 没关系', route='01–22'), ['part'], 0, '!1-example'),
    ('closing the first part', course(), ['close'], 0, 'Next is `Lesson 01, part 2 of 2`'),
    ('with the review on, every close asks for the widget, inside a lesson too', course('Lesson 01, part 1 of 2\n- Review: on'), ['close'], 0, 'WIDGET: the part is over'),
    ('with the review off, a close says nothing of the widget', course(), ['close'], 0, '!WIDGET'),
    ('the setup turns the review on', course(), ['review', 'on'], 0, 'REVIEW ON: make the widget and the review page'),
    ('a standing preference is kept', course(), ['prefer', 'shorter parts'], 0, 'LEARNER PREFERS: shorter parts.'),
    ('every part shows the standing preferences', course().replace('- To reinforce: none', '- To reinforce: none\n- Learner prefers: shorter parts; no role-play'), ['part'], 0, 'LEARNER PREFERS, keep to it in this part: shorter parts; no role-play'),
    ('a preference can be dropped', course().replace('- To reinforce: none', '- To reinforce: none\n- Learner prefers: shorter parts; no role-play'), ['prefer', 'no role-play', '--drop'], 0, 'LEARNER PREFERS: shorter parts.'),
    ('dropping a preference the file lacks fails', course(), ['prefer', 'no role-play', '--drop'], 1, 'No such preference'),
    ('the close names the next part with the labels', course().replace('- Route:', '- Labels: lesson=Aula, part=parte\n- Route:'), ['close'], 0, 'NEXT, as the learner reads it: HSK 1 · Aula 1 · parte 2'),
    ('switching the language asks for the names again', course(), ['language', 'Português'], 0, 'translate them in the file into Português'),
    ('the widget holds the parts done of the lesson in progress',
     course('Lesson 02, part 2 of 2', L1P1 + '\n1-01.2 | 您 好 没事\n1-02.1 | 我 要 水 茶 你 吗 不', route='01–22'),
     ['widget', os.path.join(tempfile.gettempdir(), 'mmx-widget-test.json')], 0, '  我 wǒ | 我要茶。 | I want / tea (can be swapped)\n'),
    ('the widget reviews the last lesson, then back 1, 2, 4',
     course('Lesson 06, part 1 of 2', L1P1 + '\n1-01.2 | 您 好 没事\n1-02.1 | 我 要 水 茶 你 吗 不\n1-02.2 | 喝 吃 饭 请 想 喜欢 做\n1-03.1 | 叫 什么 名字 请问 是 他 她 谁 也\n1-04.1 | 中国 人 在 哪 国 去 哪儿 今天 说 明天 会1 中文 昨天 汉语\n1-05.1 | 这 那 朋友 的 认识 很 高兴 先生 女士 呢 我们 你们 们 他们 她们 都', pace=10),
     ['widget', os.path.join(tempfile.gettempdir(), 'mmx-widget-test.json')], 0, 'WIDGET DATA, HSK 1: lesson 5, then 4, 3, 1'),
    ('the widget wants a meaning for every word', course('Lesson 02, part 1 of 2', L1P1 + '\n1-01.2 | 您 好 没事'),
     ['widget', os.path.join(tempfile.gettempdir(), 'mmx-widget-test.json'), '--meanings', '你好=olá'], 1, 'still need a meaning (and a translation of their sentence): 再见'),
    ('the brief gives each new word its pinyin', course(), ['part'], 0, 'their pinyin in the official list: 你好 nǐ hǎo'),
    ('a word the list holds with two readings says which one the lesson teaches',
     course('Lesson 35, part 1 of 2', level=3, route='01–37'), ['part'], 0, '得 dé (here, not de or děi)'),
    ('a reading met in a lower level is named apart', course('Lesson 15, part 2 of 3', '4-15.1 | 早晨 醒 困', level=4, route='01–56'), ['part'], 0, '着 zháo (here, not zhe)'),
    ('a lesson begun at pace 3 keeps its split after the pace changes',
     course('Lesson 02, part 2 of 2', '1-02.1 | 我 要 水 茶\n' + L1P1 + '\n1-01.2 | 您 好 没事', route='01,02'), ['part'], 0, 'NEW WORDS, in blocks that work together: 你 吗 不'),
    ('the close points at the next part of a lesson begun at another pace',
     course('Lesson 01, part 2 of 2', '1-02.1 | 我 要 水 茶\n' + L1P1, route='01,02'), ['close'], 0, 'Next is `Lesson 02, part 2 of 4`'),
    ('a lesson twice on the route', course('Lesson 01, part 2 of 2', L1P1, route='01,01,02'), ['part'], 1, 'more than once'),
    ('the level is not complete while an earlier lesson of the route is open',
     course('Lesson 02, part 2 of 2', '1-02.1 | 我 要 水 茶 你 吗 不', route='01,02'), ['close'], 0, 'Next is `Lesson 01, part 1 of 2`'),
    ('the last part of the route completes the level',
     course('Lesson 01, part 2 of 2', L1P1, route='01'), ['close'], 0, 'Next is `level complete`'),
    ('the same part twice in Done', course('Lesson 01, part 2 of 2', L1P1 + '\n' + L1P1), ['part'], 1, 'twice'),
    ('a Done line with no words', course('Lesson 02, part 1 of 2', '1-01.1 |'), ['part'], 1, 'no words'),
    ('no Next line', course(None), ['part'], 1, 'no `Next` line'),
    ('an empty Next is not a finished level', course(''), ['part'], 1, 'Lesson 01, part 1 of 2'),
    ('a Next it cannot read', course('HSK 1 Lesson 02 part 1 of 2'), ['part'], 1, "Can't read the Next line"),
    ('a wrong total in Next is noted', course('Lesson 01, part 1 of 99'), ['part'], 0, 'NOTE: Next said "of 99"'),
    ('Next on a lesson marked known', course(lessons='01 Say hello (known)\n'), ['part'], 1, 'marked (known)'),
    ('Done and known words are counted once', course('Lesson 02, part 1 of 2', L1P1, lessons='01 Say hello (known)\n'), ['part'], 0, '(9 words met before this part)'),
    ('Next says complete with lessons left', course('level complete', L1P1), ['part'], 1, 'still has Lesson 01, part 2 of 2'),
    ('any pace from 1 to 10 is kept', course(pace=4), ['part'], 0, '!NOTE: Pace'),
    ('a pace above 10 is read as 10', course(pace=12), ['part'], 0, 'NOTE: Pace is 12: using 10'),
    ('a pace change takes any pace from 1 to 10', course(), ['pace', '9'], 0, 'PACE 9'),
    ('a pace change refuses a pace above 10', course(), ['pace', '11'], 1, 'from 1 to 10'),
    ('a lesson begun at pace 4 keeps its split at pace 9',
     course('Lesson 03, part 2 of 2', '1-03.1 | 叫 什么 名字 请问', route='03', pace=9), ['part'], 0, 'NEW WORDS, in blocks that work together: 是 他 她 | 谁 也'),
    ('practice of a part already studied changes nothing', course('Lesson 01, part 2 of 2', L1P1), ['part', '--lesson', '1', '--part', '1'], 0, 'AT THE CLOSE: nothing to save'),
    ('--lesson alone gives the first part not yet studied', course('Lesson 02, part 1 of 2', L1P1), ['part', '--lesson', '1'], 0, 'part 2 of 2'),
    ('the old Known line still works', course('Lesson 08, part 1 of 1', lessons='').replace('- To reinforce', '- Known: jump start\n- To reinforce'), ['part'], 0, 'KNOWN LESSONS (never shown by the course): 01 02 03 04 05 06 07'),
    ('To reinforce: missed items join, recovered ones leave, five at most',
     course('Lesson 01, part 2 of 2', L1P1).replace('To reinforce: none', 'To reinforce: 一, 二, 三, 四, 五'), ['close', '--recovered', '二', '--missed', '六, 七'], 0, None),
    ('a jump puts the lesson first and lists the jump start not studied', course(), ['jump', '12'], 0, 'JUMP-START LESSONS NOT STUDIED: 01 02 03 04 05 06 07'),
    ('a jump to a finished lesson is practice', course('Lesson 02, part 1 of 2', L1P1 + '\n1-01.2 | 您 好 没事'), ['jump', '1'], 1, 'as practice'),
    ('marking the lesson in Next as known moves Next', course(), ['known', '1'], 0, 'Next is `Lesson 02, part 1 of 2`'),
    ('studying a known lesson half done goes to its open part',
     course('Lesson 02, part 1 of 2', L1P1, lessons='01 Say hello (known)\n', route='02–22'), ['study', '1'], 0, 'Next is `Lesson 01, part 2 of 2`'),
    ('a pace change keeps a lesson begun at its old pace',
     course('Lesson 02, part 2 of 2', L1P1 + '\n1-01.2 | 您 好 没事\n1-02.1 | 我 要 水 茶 你 吗 不'), ['pace', '3'], 0, 'Next is `Lesson 02, part 2 of 2`'),
    ('a level change starts the new level and keeps Done', course('level complete', L1P1), ['level', '2'], 0, 'Next is `Lesson 01, part 1 of 2`'),
    ('an old file is written in the current format', course(), ['migrate'], 0, 'SAVED'),
    ('a chunk with a full-width comma stays one item to reinforce', course('Lesson 01, part 2 of 2', L1P1), ['close', '--missed', '没事, 不要，谢谢'], 0, 'TO REINFORCE: 没事, 不要，谢谢'),
    ('a pace change does not re-split a lesson whose first part is the same at two paces',
     course('Lesson 18, part 2 of 2', '3-18.1 | 丢 卡 以为', level=3, route='18–37'), ['pace', '7'], 0, 'Next is `Lesson 18, part 2 of 2`'),
    ('marking lessons known reminds of jump-start lessons still to study',
     course('Lesson 12, part 1 of 3', '', route='12, 01–11, 13–22'), ['known', '1', '2'], 0, 'JUMP-START LESSONS STILL TO STUDY: 03 04 05 06 07'),
    ('check flags labels left in English in another language',
     course().replace('- Route', '- Language: Português\n- Labels: lesson=Aula, part=parte, review=Revisão, round=Bateria, audio=Áudio, reading=Reading, phrases=Frases úteis, jump start=Largada\n- Route'), ['check'], 1, 'still in English (Reading)'),
    ('check finds a Next that disagrees with Done', course('Lesson 01, part 1 of 2', L1P1), ['check'], 1, 'Done says `Lesson 01, part 2 of 2`'),
    ('the brief gives the three rounds their sizes', course('Lesson 04, part 1 of 3', lessons='01 Say hello (known)\n02 Say what you want (known)\n03 Say who you are (known)\n', route='04–22'), ['part'], 0, 'round 1, 3 translations, with every new word in one of them; round 2, 3 questions and situations; round 3, 3 exercises, one of them a conversation'),
    ('a part without recordings ends after round 3', course('Lesson 04, part 1 of 3', lessons='01 Say hello (known)\n02 Say what you want (known)\n03 Say who you are (known)\n', route='04–22'), ['part'], 0, 'otherwise the part ends after round 3'),
    ('the audio command gives the current lesson\'s dialogues in any part', course(), ['audio'], 0, 'recording 3 of 3: data-id="1-1c"'),
    ('the dialogues go one at a time, each corrected before the next', course(), ['audio'], 0, 'ONE AT A TIME'),
    ('the audio command no longer sets a provider', course(), ['audio', 'ElevenLabs'], 0, 'recording 1 of 3'),
    ('lesson names left in English are noted in the brief',
     course().replace('- Route', '- Language: Português\n- Route'), ['part'], 0, 'NOTE: the lesson names in the file are still in English'),
    ('a part of five words or more gets five exercises in round 3, two of them conversations',
     course('Lesson 05, part 1 of 1', L1P1, pace=7, level=2, route='05–19').replace(L1P1, '2-01.1 | 帮'), ['part'], 0, 'round 3, 5 exercises, one or two of them conversations'),
    ('the brief says its numbers are a ceiling', course('Lesson 05, part 1 of 1', L1P1, pace=7, level=2, route='05–19').replace(L1P1, '2-01.1 | 帮'), ['part'], 0, 'ROUNDS, at most, and fewer when exercises would repeat a move'),
    ('a large part gets seven translations',
     course('Lesson 05, part 1 of 1', L1P1, pace=7, level=2, route='05–19').replace(L1P1, '2-01.1 | 帮'), ['part'], 0, 'round 1, 7 translations'),
    ('the brief gives the opening line of the vocabulary table, with the blocks of the part',
     course('Lesson 01, part 2 of 2', L1P1), ['part'], 0, 'TABLE: <div data-mmx="vocab" data-blocks="1-1.3" data-cols="Hanzi|Pinyin|Meaning">'),
    ('a part of two blocks names both', course(), ['part'], 0, 'data-blocks="1-1.1 1-1.2"'),
    ('the Rounds line of a file written before 0.9 is read and dropped',
     course().replace('- Route', '- Rounds: Chunks, Ações completas, Sequências\n- Route'), ['migrate'], 0, 'SAVED'),
]

PLAN = [
    ('a good early plan', plan('chunk: 你好！\nround1: 你好！\nprompt: Olá!\nround2: 你好！', 'LEVEL 1\nEARLY\nNEW 你好\nDONE\nPLAN\n'), 0, 'OK'),
    ('a character nobody taught', plan('round1: 龘\nround2: 你好\nround3: 你好！你好'), 1, 'NOT MET'),
    ('the review cannot use the new words', plan('review: 你好\nround1: 你好\nround2: 你好。\nround3: 你好！你好'), 1, 'in review: 你好'),
    ('a label it does not know', plan('revisao: 你好\nround1: 你好\nround2: 你好。\nround3: 你好！'), 1, 'no label this script knows'),
    ('a prompt in Chinese needs its label', plan('round1: 你好\n请翻译下面的句子'), 1, 'no label this script knows'),
    ('a labelled prompt is skipped', plan('round1: 你好\nprompt: 请翻译\nround2: 你好。你好\nround3: 你好！你好。你好'), 0, 'OK'),
    ('an answer written only in pinyin', plan('round1: ni hao\nround2: 你好\nround3: 你好。'), 1, 'has no Hanzi'),
    ('a round with no line', plan('round1: 你好\nround1: 你好。你好\nround1: 你好！你好！你好'), 1, 'No round2 line'),
    ('the same sentence twice', plan('round1: 你好\nround2: 你好\nround3: 你好。你好'), 1, 'comes twice'),
    ('a word only inside a longer word is counted, with advice', plan('round1: 你好\nround2: 你好，你好\nround3: 你好。你好。你好', 'LEVEL 1\nNEW 好 你好\nDONE\nPLAN\n'), 0, '好 never stands on its own'),
    ('a separable word said apart', plan('round1: 我洗了澡\nround2: 我洗过澡\nround3: 我想洗个澡', 'LEVEL 3\nNEW 洗澡\nDONE\nPLAN\n'), 0, 'OK'),
    ('a three-character separable word', plan('round1: 我每周给妈妈打两次电话\nround2: 我打了电话\nround3: 你打个电话吧', 'LEVEL 2\nNEW 次\nDONE\nPLAN\n'), 1, 'NEW WORDS IN FEWER'),
    ('two words are not joined into a separable one', plan('round1: 超市场\nround2: 你好\nround3: 你好。你好', 'LEVEL 1\nNEW 你好\nDONE\n1-01.1 | 超市 市场\nPLAN\n'), 1, 'NOT MET'),
    ('more than two support words', plan('round1: 你好\nround2: 你好。你好\nround3: 你好！你好。', 'LEVEL 1\nNEW 你好\nSUPPORT 一 二 三\nDONE\nPLAN\n'), 1, 'two extra words at most'),
    ('KNOWN with no numbers', plan('round1: 你好\nround2: 你好。你好\nround3: 你好！你好。', 'LEVEL 1\nKNOWN\nNEW 你好\nDONE\nPLAN\n'), 1, 'KNOWN has no lesson numbers'),
    ('CHECK is advice and does not fail', plan('round1: 要是\nround2: 是，要\nround3: 是，要。要是', 'LEVEL 1\nNEW 要 是\nDONE\nPLAN\n'), 0, 'advice only'),
    ('没 alone and a missing final 儿 are met', plan('round1: 我没吃面条\nround2: 面条儿，我没吃\nround3: 我吃面条儿。我没吃', 'LEVEL 1\nNEW 面条儿\nDONE\n1-02.1 | 我 吃\nPLAN\n'), 0, 'OK'),
    ('a prompt that starts with a keyword is not a command', plan('round1: 你好\nprompt: Level 3 is hard.\nround2: 因为\nround3: 你好。你好'), 1, 'NOT MET'),
    ('a met word this level teaches again later', plan('round1: 丢了，我还书\nround2: 丢了吗\nround3: 我丢了。你丢了', 'LEVEL 3\nNEW 丢\nDONE\nPLAN\n'), 0, 'another reading or sense'),
    ('a part of eight words gets advice, not a failure, for a word in fewer than three lines',
     plan('round1: 你好，谢谢，不客气，再见\nround1: 对不起，没关系，您好\nround2: 好。再见\nround3: 您好，谢谢', 'LEVEL 1\nNEW 你好 再见 谢谢 不客气 对不起 没关系 您 好\nDONE\nPLAN\n'), 0, 'advice: this part has eight new words or more'),
    ('a new word the learner never writes in round 1',
     plan('round1: 你好\nround2: 再见，你好，再见\nround3: 你好。再见！再见', 'LEVEL 1\nNEW 你好 再见\nDONE\nPLAN\n'), 1, 'NEW WORDS IN NO ROUND 1 LINE'),
    ('a part of seven words still fails on it',
     plan('round1: 你好，谢谢，不客气\nround2: 对不起，没关系，您好\nround3: 再见', 'LEVEL 1\nNEW 你好 再见 谢谢 不客气 对不起 没关系 您\nDONE\nPLAN\n'), 1, 'NEW WORDS IN FEWER THAN THREE ROUND LINES:'),
]


def run(script, text, args=()):
    with tempfile.NamedTemporaryFile('w', suffix='.txt', delete=False, encoding='utf-8') as f:
        f.write(text)
    args = list(args)
    cmd = [sys.executable, os.path.join(SKILL, script)] + (args[:1] + [f.name] + args[1:] if script == 'course.py' else [f.name])
    out = subprocess.run(cmd, capture_output=True, text=True)
    after = open(f.name, encoding='utf-8').read()
    os.unlink(f.name)
    return out.returncode, out.stdout + out.stderr, after


def main():
    failed = 0
    for name, text, args, code, want in COURSE:
        got, out, after = run('course.py', text, args)
        ok = got == code and ((want[1:] not in out if want.startswith('!') else want in out) if want else '- To reinforce: 三, 四, 五, 六, 七' in after)
        if ok and got == 0 and args[0] not in ('part', 'check'):
            again, report, _ = run('course.py', after, ['check'])
            # the test files carry no labels and some have a short route: only a wrong Next or Done fails here
            ok = again == 0 or not any(w in report for w in ('Next', 'Done says', 'twice'))
        if not ok:
            failed += 1
            print(f'FAIL course.py: {name}\n  wanted exit {code} and "{want}"\n  got exit {got}:\n    ' + out.strip().replace('\n', '\n    '))
    for name, text, code, want in PLAN:
        got, out, _ = run('check_plan.py', text)
        if got != code or want not in out:
            failed += 1
            print(f'FAIL check_plan.py: {name}\n  wanted exit {code} and "{want}"\n  got exit {got}:\n    ' + out.strip().replace('\n', '\n    '))
    # in a copy of the skill whose HSK 4 chunks stop before lesson 56:
    # a recorded lesson gets its dialogues in its last part only, and a lesson with no chunks leaves them to the tutor
    with tempfile.TemporaryDirectory() as tmp:
        copy = os.path.join(tmp, 'skill')
        shutil.copytree(SKILL, copy, ignore=shutil.ignore_patterns('*.mp3', '*.woff', 'web'))
        ready = os.path.join(copy, 'chunks', 'hsk-4.md')
        if os.path.exists(ready):
            text = open(ready, encoding='utf-8').read()
            open(ready, 'w', encoding='utf-8').write(text.split('\n## 56')[0] + '\n')
        for name, text, want in (('a recorded lesson gives no audio before its last part', course(), '!AUDIO'),
                                 ('the last part of a recorded lesson gives its three dialogues',
                                  course('Lesson 01, part 2 of 2', '1-01.1 | 你好 再见 谢谢 不客气 对不起 没关系', route='01–22'), 'recording 3 of 3: data-id="1-1c"'),
                                 ('a recorded dialogue comes with its questions',
                                  course('Lesson 01, part 2 of 2', '1-01.1 | 你好 再见 谢谢 不客气 对不起 没关系', route='01–22'), 'Who did she bump into? -> 王老师'),
                                 ('a lesson the chunks file does not cover leaves the chunks to the tutor',
                                  course('Lesson 56, part 1 of 2', level=4, route='01–56'), '!CHUNKS')):
            with tempfile.NamedTemporaryFile('w', suffix='.md', delete=False, encoding='utf-8') as f:
                f.write(text)
            out = subprocess.run([sys.executable, os.path.join(copy, 'course.py'), 'part', f.name], capture_output=True, text=True).stdout
            os.unlink(f.name)
            if (want[1:] in out) if want.startswith('!') else (want not in out):
                failed += 1
                print(f'FAIL course.py: {name}\n  wanted "{want}"')
    # the widget's data stays under the 16 KB an Android widget takes, also with the long lessons of HSK 4
    lessons4 = re.findall(r'^## (\d\d) .*\n(?:[A-Z][a-z]+:.*\n)*((?:- .*\n)+)', open(os.path.join(SKILL, 'maps', 'hsk-4.md'), encoding='utf-8').read() + '\n', re.M)
    done4 = '\n'.join(f"4-{n}.1 | {' '.join(blocks.replace('- ', '').split())}" for n, blocks in lessons4[:40])
    with tempfile.TemporaryDirectory() as tmp:
        path, out_json = os.path.join(tmp, 'c.md'), os.path.join(tmp, 'w.json')
        open(path, 'w', encoding='utf-8').write(course('Lesson 41, part 1 of 2', done4, level=4, route='01–56'))
        listed = subprocess.run([sys.executable, os.path.join(SKILL, 'course.py'), 'widget', path, out_json], capture_output=True, text=True).stdout
        words = re.findall(r'^  (\S+) \S', listed, re.M)
        subprocess.run([sys.executable, os.path.join(SKILL, 'course.py'), 'widget', path, out_json, '--meanings', '; '.join(f'{w}=significado longo=Uma frase de exemplo com o *significado longo* traduzida.' for w in words)], capture_output=True, text=True)
        data = open(out_json, encoding='utf-8').read() if os.path.exists(out_json) else ''
        if not data or len(data.encode()) > 16000 or '"fila":[40,' not in data:
            failed += 1
            print(f'FAIL course.py widget: HSK 4 data of {len(data.encode())} bytes, wanted at most 16000 and lesson 40 first')
    # the course index: every lesson of every level is there, with its parts and something to say
    for level, pace, lessons, parts in ((1, 7, 22, 41), (2, 5, 19, 38), (3, 3, 37, 168), (4, 5, 56, 173)):
        out = subprocess.run([sys.executable, os.path.join(SKILL, 'course.py'), 'index', str(level), str(pace)], capture_output=True, text=True).stdout
        blocks = out.split('<details')[1:]
        if len(blocks) != lessons or f'<dt>{parts}</dt>' not in out or any('lang="zh-Hans"' not in b for b in blocks):
            failed += 1
            print(f'FAIL course.py index {level} {pace}: wanted {lessons} lessons, {parts} parts and a phrase in each')
    # every pace of every level: the parts course.py counts are the totals the map's header gives
    for level in (1, 2, 3, 4):
        head = open(os.path.join(SKILL, 'maps', f'hsk-{level}.md'), encoding='utf-8').read()
        said = head.split('Parts at paces 1 to 10: ')[1].split('.')[0].split(' / ')
        for pace in range(1, 11):
            out = subprocess.run([sys.executable, os.path.join(SKILL, 'course.py'), 'overview', str(level), str(pace)], capture_output=True, text=True).stdout
            if f' {said[pace - 1]} parts at pace {pace}:' not in out:
                failed += 1
                print(f'FAIL course.py overview {level} {pace}: wanted {said[pace - 1]} parts')
    # the data web/mmx.js draws the table from is written from the maps
    stale = subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'build_data.py'), '--check'], capture_output=True, text=True)
    if stale.returncode:
        failed += 1
        print('FAIL web/data: ' + stale.stdout.strip())
    # the written dialogues (dialogues/hsk-N.md) pass, and the checker catches a word not met and a lesson word left out
    sys.path.insert(0, os.path.join(ROOT, 'tools')); import check_dialogues as dia
    import check_level
    for level in range(1, 5):  # anchors, useful phrases and dialogues of each level (docs/guia-conteudo.md)
        if check_level.scoreboard(level, quiet=True):
            failed += 1
            print(f'FAIL level {level}: run python3 tools/check_level.py {level}')
    if check_level.order_problems({1: {}, 2: {}}, {2: [], 3: []}) != [3] or '嗯' not in dia.extras() or any(not re.fullmatch(r'[㐀-鿿]+', e) for e in dia.extras()) \
            or '好的' not in subprocess.run([sys.executable, '-c', 'import course; print(course.chunk_words("好的，谢谢", 1))'], cwd=SKILL, capture_output=True, text=True).stdout:
        failed += 1
        print('FAIL check_level: dialogues before the phrases, or the expressions list, or an expression cut in two by the hover')
    good = '## 1-1a | test\nQ: q | 再见\nA | [你好]！[谢谢]！[不客气]。 | nǐ hǎo / xièxie / bú kèqi\nB | [对不起]，[没关系]，[您好]，[没事]，[再见]。 | duìbuqǐ / méi guānxi / nín hǎo / méishì / zàijiàn\n'
    for name, text, want in (('a dialogue that keeps the rules', good, 0),
                              ('a word the learner has not met', good.replace('[再见]。', '[再见]，[老师]。').replace('zàijiàn\n', 'zàijiàn / lǎoshī\n'), 1),
                              ('a new word of the lesson in no dialogue', good.replace('[没事]，', '').replace('méishì / ', ''), 1),
                              ('pinyin that does not line up', good.replace('bú kèqi', 'bú kè'), 1),
                              ('a dialogue with no question', good.replace('Q: q | 再见\n', ''), 1)):
        if bool(dia.check(1, quiet=True, text=text)) != bool(want):
            failed += 1
            print(f'FAIL check_dialogues: {name}')
    # the text every lesson reads must not grow: a new rule takes the place of an old one
    words = sum(len(open(os.path.join(SKILL, f), encoding='utf-8').read().split()) for f in ('SKILL.md', 'lesson-format.md'))
    if words > WORDS:
        failed += 1
        print(f'FAIL SKILL.md and lesson-format.md: {words} words, more than the {WORDS} of 13/12/2026')
    total = len(COURSE) + len(PLAN) + 48 + 4 + 6 + 1 + 1
    print(f'{total - failed} of {total} tests passed')
    return 1 if failed else 0


if __name__ == '__main__':
    sys.exit(main())
