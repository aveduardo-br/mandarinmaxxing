// Revisão mandarinmaxxing: one word at a time, the hanzi first; Revisar shows its pinyin and meaning, Próxima goes on.
// The lessons come from data.json, which the course publishes at the end of each lesson: the current lesson and the
// words of the lessons it reviews. The queue is the current lesson, then back in growing jumps (10: 10, 9, 8, 6, 2),
// and it starts again when it ends. The home screen plays no sound.
const M = Modifier, P = ColorProvider, { Normal, Medium, SemiBold } = FontWeight;
const K = { ground: P("#F7F3EE", "#14110F"), ink: P("#1F1A17", "#F2ECE6"), soft: P("#6B6159", "#ABA199"), box: P("#FFFFFF", "#221D1A"), accent: P("#C2410C", "#F28A4B"), onAccent: P("#FFFFFF", "#14110F"), track: P("#EDE3D9", "#3A302A"), line: P("#D3C6BA", "#4A3F38") };

const edge = ctx => (ctx.width < 150 || ctx.height < 130 ? 16 : 20);
const say = (text, size, weight, color, m = M, more) => Text(String(text), m, { fontSize: size, fontWeight: weight, color, letterSpacing: 0, maxLines: 1, overflow: TextOverflow.Ellipsis, ...(more?.maxLines > 1 && size < 20 ? { lineHeight: size * 1.3 } : {}), ...more });
const well = (K, m, ...kids) => Column(m.background(K.box, RoundedCornerShape(16)).padding({ horizontal: 14, vertical: 12 }), ...kids);
const pill = (text, onClick, fill, ink, m = M, high = 40, icon, enabled = true) => Button(m.height(high), { onClick, enabled, shape: CircleShape, colors: ButtonDefaults.buttonColors({ containerColor: fill, contentColor: ink }), contentPadding: PaddingValues({ start: icon ? 12 : 14, end: icon ? 16 : 14 }) }, icon ? [Icon(icon, M.size(20), { bold: true }), Spacer(M.width(6))] : null, say(text, 15, SemiBold));
const dice = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

// the lessons to review, from the current one back in growing jumps, keeping those the data has
// (the course sends this queue as "fila", counted in the order the lessons were studied; without it, by number)
const queueOf = d => { let q = Array.isArray(d.fila) && d.fila.length ? d.fila : [d.aula]; if (q.length === 1) for (let k = 1; d.aula - k >= 1; k *= 2) q = [...q, d.aula - k]; return q.filter(n => d.aulas?.[n]?.palavras?.length); };
// the words of a lesson in a shuffled order that stays the same for this round
const orderOf = (n, len, round) => { const r = dice(round * 1009 + n * 31 + 7), a = Array.from({ length: len }, (_, i) => i); for (let i = len - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const where = s => { const d = s.d, q = queueOf(d), li = Math.min(s.li, q.length - 1), n = q[li], words = d.aulas[n].palavras, ci = Math.min(s.ci, words.length - 1); return { q, li, n, words, ci, w: words[orderOf(n, words.length, s.round)[ci]] }; };

widget = {
  initialState: { d: null, at: null, li: 0, ci: 0, open: false, round: 1 },
  refreshMinutes: 60,
  load(ctx) {
    const d = storage.get("data", null), s = ctx.state;
    if (!d || !d.aulas || !(d.aula > 0)) { s.d = null; return; }
    if (d.at !== s.at) { s.at = d.at; s.li = 0; s.ci = 0; s.open = false; s.round = 1; }   // a new lesson starts the queue again
    s.d = { aula: d.aula, nivel: d.nivel, fila: d.fila, aulas: d.aulas };
  },
  actions: {
    go(ctx) {
      const s = ctx.state;
      if (!s.d || !queueOf(s.d).length) return;
      if (!s.open) { s.open = true; return; }
      const { q, li, words, ci } = where(s);
      s.open = false;
      if (ci + 1 < words.length) { s.ci = ci + 1; return; }
      s.ci = 0;
      if (li + 1 < q.length) s.li = li + 1; else { s.li = 0; s.round += 1; }
    },
  },
  render(ctx) {
    const s = ctx.state, W = ctx.width, H = ctx.height, f = ctx.size, E = edge(ctx), fs = ctx.fontScale;
    const ready = s.d && queueOf(s.d).length > 0, at = ready ? where(s) : null, open = ready && s.open;
    const root = (...parts) => Surface({ color: K.ground, contentColor: K.ink }, parts.length === 1 ? parts[0] : Column(M.fillMaxSize().padding(E), parts));
    const main = m => pill(s.open ? "Próxima" : "Revisar", action("go"), K.accent, K.onAccent, m, f === "large" ? 44 : 40, null, !!ready);
    const label = m => say(ready ? (W < 170 ? "Aula " : "HSK " + s.d.nivel + " · aula ") + s.d.aula : "Revisão", 15, Normal, K.soft, m);
    const count = ready ? "Aula " + at.n + " · " + (at.ci + 1) + " de " + at.words.length : "";
    const hz = ready ? at.w[0] : "";
    // the hanzi as large as the width and the height allow
    const hzSize = (room, high) => [48, 34, 28, 20, 17].find(z => [...hz].length * z <= room * 0.95 && z * 1.25 * fs <= high) ?? 15;
    // the back: the pinyin and the meaning, with a fixed room, also when hidden, so nothing moves at a tap
    const backH = (size, lines) => Math.ceil(((size + 2) * 1.25 + 2 + size * 1.35 * lines) * fs) + 2;
    const back = (size, lines, align = Alignment.CenterHorizontally, ta = TextAlign.Center) => Column(M.fillMaxWidth().height(backH(size, lines)).alpha(open ? 1 : 0), { horizontalAlignment: align, verticalArrangement: Arrangement.spacedBy(2) },
      say(ready ? at.w[1] : "", size + 2, SemiBold, K.accent, M, { textAlign: ta }),
      say(ready ? at.w[2] : "", size, Normal, K.soft, M, { textAlign: ta, maxLines: lines, lineHeight: size * 1.3 }));
    const empty = m => say("Sem aulas ainda", 17, Medium, K.soft, m, { maxLines: 2 });
    // the queue of lessons as tiles, the one being reviewed lit
    const lane = m => ready && at.q.length > 1 ? Row(m.height(32), { horizontalArrangement: Arrangement.spacedBy(6) }, at.q.slice(0, 6).map((n, i) => Box(M.weight(1).fillMaxHeight().background(i === at.li ? K.accent : K.track, RoundedCornerShape(12)), { contentAlignment: Alignment.Center }, say(n, 13, SemiBold, i === at.li ? K.onAccent : K.ink)))) : null;
    // closed: the hanzi alone, as large as it fits; open: the hanzi gives the back its room (the button stays in place)
    const center = (room, high, size, lines) => ready ? Column(M.fillMaxWidth(), { horizontalAlignment: Alignment.CenterHorizontally }, say(hz, hzSize(room, open ? high - backH(size, lines) : high), Normal, K.ink), open ? back(size, lines) : null) : empty(M);

    // a wide cell on its side: 1 row, the back of the card in the place of the hanzi
    if (f === "wide" && H < 160) return root(Row(M.fillMaxSize().padding({ horizontal: E, vertical: 8 }), { verticalAlignment: Alignment.CenterVertically, horizontalArrangement: Arrangement.spacedBy(12) },
      Box(M.weight(1).fillMaxHeight(), { contentAlignment: Alignment.CenterStart }, !ready ? empty(M) : open ? back(13, 2, Alignment.Start, TextAlign.Start) : say(hz, hzSize(W - 2 * E - 108 * fs, H - 16), Normal, K.ink)),
      main(M.width(96 * fs))));
    if (f === "small") {
      const short = H < 190 * fs, high = H - 2 * E - 48 * fs - (short ? 0 : 26 * fs);
      return root(short ? null : label(M), Spacer(M.weight(1)), center(W - 2 * E, high, 13, 2), Spacer(M.weight(1)), main(M.fillMaxWidth()));
    }
    if (f === "wide") return root(Row(M.fillMaxSize().padding(E), { horizontalArrangement: Arrangement.spacedBy(16) },
      Column(M.weight(1).fillMaxHeight(), label(M), Spacer(M.weight(1)), ready ? say(hz, hzSize((W - 2 * E - 16) / 2, H - 2 * E - 26 * fs), Normal, K.ink) : empty(M), Spacer(M.weight(1))),
      Column(M.weight(1).fillMaxHeight(), H >= 200 * fs ? say(count, 13, Normal, K.soft) : null, Spacer(M.weight(1)), ready ? back(13, 2, Alignment.Start, TextAlign.Start) : null, Spacer(M.height(8)), main(M.fillMaxWidth()))));
    // tall and large: the label, the queue, the word in the middle, the count and the button
    const roomy = H >= 360 * fs, title = ready && roomy ? [Spacer(M.height(4)), say(s.d.aulas[at.n].titulo ?? "", 17, SemiBold, K.ink, M, { maxLines: 2 })] : null;
    const dots = ready && roomy ? [Spacer(M.height(12)), Dots(M.fillMaxWidth(), { data: at.words.map((_, i) => (i < at.ci ? 1 : i === at.ci ? 0.5 : 0)), columns: at.words.length, gap: 0.3, color: K.accent, today: at.ci })] : null;
    const fixed = (18 + 8 + 32 + 8 + 16 + 8 + 44 + (roomy ? 48 : 0)) * fs + (dots ? 40 : 0);
    return root(label(M), title, Spacer(M.height(8)), lane(M.fillMaxWidth()), dots, Spacer(M.weight(1)),
      center(W - 2 * E, H - 2 * E - fixed, f === "large" ? 15 : 13, 2), Spacer(M.weight(1)),
      say(count, 13, Normal, K.soft), Spacer(M.height(8)), main(M.fillMaxWidth()));
  },
};
