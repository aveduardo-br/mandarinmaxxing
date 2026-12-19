// Revisão mandarim: a card a time, like Anki. The front shows the hanzi and a sentence with it; a tap on the card
// turns it: meaning and pinyin, the sentence again and its translation, with ✗ (the word comes back 3 cards later)
// and ✓ (the next word). The words come from data.json, which the course publishes at the end of every part:
// the current lesson first, then the lessons it reviews (10: 10, 9, 8, 6, 2), and it starts again when it ends.
// The home screen plays no sound.
const M = Modifier, P = ColorProvider, { Normal, Medium, Bold } = FontWeight;
const K = { ground: P("#F7F3EE", "#14110F"), ink: P("#1F1A17", "#F2ECE6"), soft: P("#6B6159", "#ABA199"), accent: P("#C2410C", "#F28A4B"), onAccent: P("#FFFFFF", "#14110F"), track: P("#E4D5C6", "#3A302A"), line: P("#E2D6CA", "#3A302A") };

const say = (text, size, weight, color, m = M, more) => Text(String(text), m, { fontSize: size, fontWeight: weight, color, letterSpacing: 0, maxLines: 1, overflow: TextOverflow.Ellipsis, ...more });
const dice = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const cjk = ch => ch.charCodeAt(0) >= 0x2000;   // hanzi, full-width punctuation and dashes
// how wide a text draws: a hanzi is as wide as the type, a letter about half
const wide = (t, size) => [...t].reduce((w, ch) => w + (cjk(ch) ? 1 : ch === " " ? 0.3 : 0.56) * size, 0);

// the lessons to review, from the current one back in growing jumps ("fila", in the order the lessons were studied)
const queueOf = d => { let q = Array.isArray(d.fila) && d.fila.length ? d.fila : [d.aula]; if (q.length === 1) for (let k = 1; d.aula - k >= 1; k *= 2) q = [...q, d.aula - k]; return q.filter(n => d.aulas?.[n]?.palavras?.length); };
// a lesson's cards, shuffled in an order that stays the same for this round
const deckOf = (n, len, round) => { const r = dice(round * 1009 + n * 31 + 7), a = Array.from({ length: len }, (_, i) => i); for (let i = len - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const start = (s, li) => { const q = queueOf(s.d); s.li = li; s.deck = deckOf(q[li], s.d.aulas[q[li]].palavras.length, s.round); s.open = false; };
const card = s => { const q = queueOf(s.d), n = q[Math.min(s.li, q.length - 1)], words = s.d.aulas[n].palavras; return { q, n, words, w: words[Math.min(s.deck[0] ?? 0, words.length - 1)] }; };

// a sentence with one part in bold: [before, bold, after], or null when the part isn't in it
const splitOn = (t, part) => { const i = part ? t.indexOf(part) : -1; return i < 0 ? null : [t.slice(0, i), part, t.slice(i + part.length)]; };
const splitStars = t => { const m = /^(.*?)\*(.+?)\*(.*)$/.exec(t || ""); return m ? [m[1], m[2], m[3]] : null; };
// on one line the part stands out in bold ink; a text that needs more lines shows plain, in the soft ink
const linesOf = (t, size, room, fs) => Math.max(1, Math.ceil(wide(t, size) * fs * 1.2 / room));
const rich = (t, parts, size, room, fs, lines, center = true) => {
  const plain = (parts ? parts.join("") : t);
  if (parts && linesOf(plain, size, room, fs) === 1) return Row(M.fillMaxWidth(), { horizontalArrangement: center ? Arrangement.Center : Arrangement.Start },
    parts[0] ? say(parts[0], size, Normal, K.soft) : null, say(parts[1], size, Bold, K.ink), parts[2] ? say(parts[2], size, Normal, K.soft) : null);
  return say(plain, size, Normal, K.soft, M.fillMaxWidth(), { maxLines: lines, textAlign: center ? TextAlign.Center : TextAlign.Start, lineHeight: size * 1.25 });
};
const rule = () => HorizontalDivider({ thickness: 1, color: K.line });
const key = (icon, go, fill, ink, m, word) => Box(m.height(36).clip(CircleShape).background(fill).clickable(action(go)).semantics({ contentDescription: word }), { contentAlignment: Alignment.Center }, Icon(icon, M.size(20), { tint: ink, bold: true }));

widget = {
  initialState: { d: null, at: null, li: 0, deck: [], open: false, round: 1 },
  refreshMinutes: 60,
  load(ctx) {
    const d = storage.get("data", null), s = ctx.state;
    if (!d || !d.aulas || !(d.aula > 0)) { s.d = null; return; }
    s.d = { aula: d.aula, nivel: d.nivel, fila: d.fila, aulas: d.aulas };
    if (!queueOf(s.d).length) { s.d = null; return; }
    if (d.at !== s.at || !Array.isArray(s.deck) || !s.deck.length) { s.at = d.at; s.round = 1; start(s, 0); }   // new data: the queue starts again
  },
  actions: {
    turn(ctx) { const s = ctx.state; if (s.d) s.open = !s.open; },
    // ✓: the card leaves this round; ✗: it comes back 3 cards later (at the end, if fewer are left)
    know(ctx) { next(ctx.state, false); },
    again(ctx) { next(ctx.state, true); },
  },
  render(ctx) {
    const s = ctx.state, W = ctx.width, H = ctx.height, f = ctx.size, fs = ctx.fontScale;
    const E = W < 160 || H < 160 ? 12 : 14, room = W - 2 * E;
    const root = (tap, opts, ...kids) => Surface({ color: K.ground, contentColor: K.ink }, Column((tap ? M.fillMaxSize().clickable(action("turn")) : M.fillMaxSize()).padding(E), opts, ...kids));
    if (!s.d) return root(false, { verticalArrangement: Arrangement.Center }, say("Revisão", 13, Medium, K.soft), Spacer(M.height(6)),
      say("A revisão começa depois da primeira parte do curso.", 15, Normal, K.ink, M, { maxLines: 3, lineHeight: 19 }));
    const { q, n, words, w } = card(s);
    const [hz, py, pt, zh = "", tr = ""] = w;
    const zhParts = splitOn(zh, hz), trParts = splitStars(tr);
    const tag = (s.d.nivel ? "HSK " + s.d.nivel + " · " : "") + "AULA " + n + (W >= 300 ? " · " + (words.length - s.deck.length + 1) + " de " + words.length : "");
    const short = H < 130;
    const plainZh = zh, plainTr = trParts ? trParts.join("") : tr;

    if (!s.open) {
      // the front: the lesson, the hanzi as large as it fits, the sentence with the word in bold
      const lines = Math.min(3, linesOf(plainZh, 13, room, fs)), below = zh ? 8 + 1 + 8 + 17 * lines * fs : 0;
      const high = H - 2 * E - 17 * fs - below - (H >= 300 ? 4 + 42 * fs : 0);
      const size = [48, 34, 28, 20].find(z => wide(hz, z) <= room * 0.95 && z * 1.2 * fs <= high) ?? 17;
      if (short) return Surface({ color: K.ground, contentColor: K.ink }, Row(M.fillMaxSize().clickable(action("turn")).padding({ horizontal: 16, vertical: 8 }), { verticalAlignment: Alignment.CenterVertically, horizontalArrangement: Arrangement.spacedBy(16) },
        say(hz, [34, 28, 20].find(z => z * 1.2 * fs <= H - 16) ?? 17, Medium, K.ink),
        Column(M.weight(1), say(tag, 13, Normal, K.soft), zh ? rich(zh, zhParts, 13, W - 32 - 16 - 3 * 34, fs, 2, false) : null)));
      return root(true, { horizontalAlignment: Alignment.CenterHorizontally },
        say(tag, 13, Normal, K.soft),
        H >= 300 ? [Spacer(M.height(4)), say(s.d.aulas[n].titulo ?? "", 17, Medium, K.ink, M, { maxLines: 2, textAlign: TextAlign.Center, lineHeight: 21 }),
] : null,
        Spacer(M.weight(1)), say(hz, size, Medium, K.ink, M, { textAlign: TextAlign.Center }), Spacer(M.weight(1)),
        zh ? [rule(), Spacer(M.height(8)), rich(zh, zhParts, 13, room, fs, lines)] : null);
    }

    // the back: hanzi beside its meaning and pinyin, the sentence, its translation, and ✗ ✓
    const keys = (m, kw) => Row(m, { horizontalArrangement: Arrangement.SpaceBetween, verticalAlignment: Alignment.CenterVertically },
      key("x", "again", K.track, K.ink, M.width(kw), "Errei"), key("check", "know", K.accent, K.onAccent, M.width(kw), "Acertei"));
    // beside the hanzi when meaning and pinyin fit there, else under it
    const side = size => room - wide(hz, size) - 10 >= Math.max(wide(pt, 15), wide(py, 13)) * fs * 1.2;
    const head = size => side(size) ? Row(M.fillMaxWidth(), { verticalAlignment: Alignment.CenterVertically, horizontalArrangement: Arrangement.spacedBy(10) },
      say(hz, size, Medium, K.ink),
      Column(M.weight(1), { horizontalAlignment: Alignment.End }, say(pt, 15, Bold, K.ink, M, { textAlign: TextAlign.End }), say(py, 13, Normal, K.soft)))
      : Column(M.fillMaxWidth(), say(hz, size, Medium, K.ink),
        say(pt, 15, Bold, K.ink, M.fillMaxWidth(), { maxLines: 2, lineHeight: 19 }), say(py, 13, Normal, K.soft, M.fillMaxWidth(), { maxLines: 2 }));
    const headH = size => side(size) ? Math.max(size * 1.2, 36) * fs : (size * 1.2 + 19 * linesOf(pt, 15, room, fs) + 16 * linesOf(py, 13, room, fs)) * fs;
    if (short) return Surface({ color: K.ground, contentColor: K.ink }, Row(M.fillMaxSize().padding({ horizontal: 16, vertical: 8 }), { verticalAlignment: Alignment.CenterVertically, horizontalArrangement: Arrangement.spacedBy(12) },
      Column(M.weight(1), say(pt, 15, Bold, K.ink, M, { autoSize: TextAutoSize.StepBased({ minFontSize: 11, maxFontSize: 15 }) }), say(py, 13, Normal, K.soft)), keys(M.width(104), 48)));
    const big = f === "tall" || f === "large", hzBack = big ? 48 : wide(hz, 28) <= room * 0.45 ? 28 : 20;
    // what fits between the head and the keys: the translation first, then the sentence, which the front showed
    let left = H - 2 * E - 36 - headH(hzBack) - 16;
    const ts = big ? 15 : 13, lh = ts * 1.3;
    const trLines = linesOf(plainTr, ts, room, fs), zhLines = linesOf(plainZh, ts, room, fs);
    const showTr = zh && tr && trLines <= 3 && left >= 8 + lh * trLines * fs; if (showTr) left -= 8 + lh * trLines * fs;
    const both = showTr && zhLines <= 2 && left >= 8 + lh * zhLines * fs;
    return root(false, { verticalArrangement: Arrangement.SpaceBetween },
      head(hzBack),
      showTr ? Column(M.fillMaxWidth(), { verticalArrangement: Arrangement.spacedBy(6) },
        rule(), both ? [rich(zh, zhParts, ts, room, fs, zhLines), rule()] : null,
        rich(tr, trParts, ts, room, fs, trLines)) : null,
      keys(M.fillMaxWidth(), Math.min(96, (room - 12) / 2)));
  },
};

function next(s, again) {
  if (!s.d) return;
  const q = queueOf(s.d), [top, ...rest] = s.deck;
  s.open = false;
  if (again) { rest.splice(Math.min(3, rest.length), 0, top); s.deck = rest; return; }
  if (rest.length) { s.deck = rest; return; }
  if (s.li + 1 < q.length) start(s, s.li + 1); else { s.round += 1; start(s, 0); }
}
