# HSK 1 listening

Prototype of the lesson's audio (Paper design "Xenodochial dragon", page Pa2), not yet used by the lessons.
One `## id | file | starts | end` heading per recording: the id, the MP3 under `listening/`, the second each line
starts at and the length in seconds (both written by `tools/listening.py` from the pauses in the recording).
Then one line per spoken line: `speaker | Hanzi | pinyin`, the Hanzi with its blocks of meaning in brackets and the
punctuation outside, the pinyin one entry per block split by ` / `, as said. `tools/build_data.py` copies them into
`web/data/hsk-1.js`. The meanings are written by the tutor, in the learner's language, in the lesson's HTML.

## 1-1 | hsk-1/1-1.mp3 | 0.0 2.58 5.48 | 7.16
A | [对不起]，[我来晚了]！ | duìbuqǐ / wǒ lái wǎn le
B | [没关系]，[下次早点来]。 | méi guānxi / xià cì zǎo diǎn lái
A | [好]，[谢谢老师]！ | hǎo / xièxie lǎoshī
