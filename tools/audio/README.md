# Course audio pipeline (18/12/2026)

How the dialogues and useful phrases were recorded. Kept for reference and for re-recording a few lines;
the scripts use the working folder `/home/user/work` (edit the paths to run elsewhere).

1. `batches.py` reads `dialogues/hsk-N.md` and `skills/mandarinmaxxing/chunks/hsk-N.md` and splits all the text into
   batches (`batches.json`): per level, every line of voice A (Yating Lin `5eoK8NqMBsMdqUmImHNs`) in some batches,
   every line of voice B (Evan Zhao `MI36FIkp9wRP7cpWKPTl`) in others, and every useful phrase in Evan's voice.
   Lines are separated by blank lines in one text, so one generation reads many lines.
2. Each batch is one ElevenLabs generation: model `eleven_v4`, `generations_count` 1 (0.5 credit per character;
   the whole course cost about 31k credits).
3. `fetch.sh N URL` downloads batch N and runs `align2.py`: the recording is cut at its silences, each piece is
   transcribed (sherpa-onnx paraformer zh small) and matched to the lines by pinyin edit distance, so a clip is
   cut at a pause and never in the middle of speech.
4. `assemble.py N` builds the files of level N: each dialogue with its lines in order (0.3 s before, 0.45 s between
   lines, 0.4 s after), each phrase on its own, loudness evened out, MP3 mono 24 kHz 40 kbps; plus
   `manifest.json` with the second each line starts at.

The files are in the repository aveduardo-br/mandarinmaxxing-audio, one orphan branch per level (`hsk-1` to `hsk-4`,
each under jsDelivr's 50 MB limit): `<dialogue id>.mp3` and `frases/<block id>-<k>.mp3`, k counted from 1 in the
order of `chunks/hsk-N.md` (e.g. `frases/4-1.1-1.mp3` is the first phrase of block 4-1.1). The dialogues are listed
in `skills/mandarinmaxxing/listening/hsk-N.md` with their jsDelivr URL pinned to the commit.
