/* mandarinmaxxing: the one script the lesson's HTML loads, by the version's tag.
   - The vocabulary table: <div data-mmx="vocab" data-blocks="1-13.1 1-13.2" data-cols="Hanzi|Pinyin|Meaning">,
     with the title in an <h2> and one <p> per word, "Hanzi = meaning". The words and their pinyin come from
     web/data/hsk-N.js (written by tools/build_data.py from the maps); the meanings from the <p> lines. It draws
     the table, with its style, the Kaiti font, the stroke order on hover and the word's sound on click.
     After the word lines, an <h3> (the useful-phrases label) and one <p> per chunk, "Hanzi = meaning": each is
     drawn as a block under the table, with the chunk's pinyin from the data when it is one of the ready-made ones.
     Without this file, or without the data, the block still reads: the title and one line per word.
   - The setup card: <section id="mandarinmaxxing-setup"> in setup.md. */
(function () {
  var HERE = document.currentScript ? document.currentScript.src : '';

  // ---------- vocabulary table ----------
  var waiting = {};
  function withData(level, done) {
    var all = window.MMX_DATA || {};
    if (all[level]) return done(all[level]);
    if (waiting[level]) return waiting[level].push(done);
    waiting[level] = [done];
    var s = document.createElement('script');
    s.src = HERE.replace(/web\/mmx\.js.*$/, 'web/data/hsk-' + level + '.js');
    s.onload = function () {
      var got = (window.MMX_DATA || {})[level];
      waiting[level].forEach(function (f) { if (got) f(got); });
    };
    s.onerror = function () { if (window.console) console.warn('mandarinmaxxing: no data for HSK ' + level); };
    document.head.appendChild(s);
  }

  function vocab(block) {
    if (block.dataset.mm) return;
    block.dataset.mm = '1';
    var ids = (block.dataset.blocks || '').split(/[\s,]+/).filter(Boolean);
    var level = ids.length ? ids[0].split('-')[0] : '';
    if (!level) return;
    withData(level, function (data) { table(block, ids, data); });
  }

  // "商店 = shop" lines, by the word without its sense number (会1 is written 会)
  // the <p> lines after the <h3> are the chunks
  function lines(block, chunks) {
    var h3 = block.querySelector('h3');
    return Array.prototype.filter.call(block.querySelectorAll('p'), function (p) {
      var after = !!h3 && !!(h3.compareDocumentPosition(p) & 4);
      return chunks ? after : !after;
    });
  }

  function meanings(block) {
    var out = {}, order = [];
    lines(block, false).forEach(function (p) {
      var text = p.textContent, at = text.search(/[=＝]/);
      if (at < 0) return;
      var word = text.slice(0, at).trim().replace(/\d+$/, '');
      if (!(word in out)) order.push(word);
      out[word] = text.slice(at + 1).trim();
    });
    return { of: out, order: order };
  }

  function table(block, ids, data) {
    var said = meanings(block), rows = [];
    ids.forEach(function (id) {
      var m = id.match(/^(\d+)-(\d+)\.(\d+)$/);
      var words = m && data[String(+m[2])] && data[String(+m[2])][+m[3] - 1];
      if (!words) { if (window.console) console.warn('mandarinmaxxing: no block ' + id); return; }
      words.forEach(function (w) { rows.push([w[0], w[1]]); });
    });
    if (!rows.length) return;
    var used = {};
    rows.forEach(function (r) { r.push(said.of[r[0]] || ''); used[r[0]] = 1; });
    // a line for a word outside the blocks keeps its place at the end, so nothing the tutor wrote is lost
    said.order.forEach(function (w) { if (!used[w]) rows.push([w, '', said.of[w]]); });
    var cols = (block.dataset.cols || 'Hanzi|Pinyin|Meaning').split('|');
    var title = block.querySelector('h2');
    var root = document.createElement('section');
    root.id = 'mandarinmaxxing-vocab';
    var h2 = document.createElement('h2');
    h2.textContent = title ? title.textContent.trim() : '';
    if (h2.textContent) root.appendChild(h2);
    var t = document.createElement('table'), head = t.createTHead().insertRow(), tbody = t.createTBody();
    [0, 1, 2].forEach(function (i) {
      var th = document.createElement('th');
      th.scope = 'col';
      th.textContent = (cols[i] || ['Hanzi', 'Pinyin', 'Meaning'][i]).trim();
      head.appendChild(th);
    });
    rows.forEach(function (r) {
      var tr = tbody.insertRow();
      var zh = document.createElement('span');
      zh.lang = 'zh-Hans';
      zh.textContent = r[0];
      tr.insertCell().appendChild(zh);
      tr.insertCell().textContent = r[1];
      tr.insertCell().textContent = r[2];
    });
    root.appendChild(t);
    phrases(block, root, ids, data);
    block.textContent = '';
    block.appendChild(root);
    dress(root);
  }

  // One block per chunk: the Hanzi large, in the table's font; the pinyin soft, as in the table; the meaning plain.
  function phrases(block, root, ids, data) {
    var said = lines(block, true);
    if (!said.length) return;
    var plain = function (t) { return t.replace(/[\s，。？！、,.?!—-]/g, ''); };
    var pinyin = {};
    ids.forEach(function (id) {
      ((data.chunks || {})[id] || []).forEach(function (c) { pinyin[plain(c[0])] = c[1]; });
    });
    var box = document.createElement('div');
    box.className = 'mm-k';
    var label = block.querySelector('h3');
    if (label && label.textContent.trim()) {
      var h3 = document.createElement('h3');
      h3.textContent = label.textContent.trim();
      box.appendChild(h3);
    }
    said.forEach(function (p) {
      var text = p.textContent, at = text.search(/[=＝]/);
      var zh = (at < 0 ? text : text.slice(0, at)).trim();
      var row = document.createElement('div');
      row.className = 'mm-kr';
      [[zh, 'mm-kz'], [pinyin[plain(zh)] || '', 'mm-kp'], [at < 0 ? '' : text.slice(at + 1).trim(), 'mm-km']].forEach(function (part) {
        if (!part[0]) return;
        var d = document.createElement('div');
        d.className = part[1];
        if (part[1] === 'mm-kz') d.lang = 'zh-Hans';
        d.textContent = part[0];
        row.appendChild(d);
      });
      box.appendChild(row);
    });
    root.appendChild(box);
  }

  // The look, the font, the stroke order and the sound, as the 0.9.2 table had them (web/vocab.js).
  function dress(root) {
    var font = HERE.replace(/web\/mmx\.js.*$/, 'fonts/kaiti-hsk-1-6.woff');
    var css =
      '@font-face{font-family:"Mandarinmaxxing Kaiti";src:local("LXGW WenKai GB"),local("LXGW WenKai GB Lite"),url("' + font + '") format("woff");font-display:swap}' +
      '#mandarinmaxxing-vocab{--soft:var(--text-secondary,color-mix(in srgb,currentColor 65%,transparent));--line:var(--border,color-mix(in srgb,currentColor 15%,transparent));padding:4px 0 24px}' +
      '#mandarinmaxxing-vocab h2{font-size:16px;font-weight:500;margin:0 0 8px}' +
      '#mandarinmaxxing-vocab table{width:100%;border-collapse:collapse}' +
      '#mandarinmaxxing-vocab th,#mandarinmaxxing-vocab td{text-align:left;font-weight:400;padding:10px 64px 10px 0;border-bottom:1px solid var(--line);vertical-align:middle;user-select:text}' +
      '#mandarinmaxxing-vocab th{font-size:13px;font-weight:500;color:var(--soft)}' +
      '#mandarinmaxxing-vocab th:nth-child(-n+2),#mandarinmaxxing-vocab td:nth-child(-n+2){width:1%;white-space:nowrap}' +
      '#mandarinmaxxing-vocab td:nth-child(2){color:var(--soft)}' +
      '#mandarinmaxxing-vocab span[lang="zh-Hans"]{font-family:"Mandarinmaxxing Kaiti","Kaiti SC","STKaiti","KaiTi",serif;font-size:32px;line-height:1.2;font-synthesis:none;display:inline-flex;cursor:pointer;border-radius:4px}' +
      '#mandarinmaxxing-vocab span[lang="zh-Hans"]:focus-visible{outline:1px solid var(--soft);outline-offset:2px}' +
      '#mandarinmaxxing-vocab .mm-c{width:40px;height:40px;display:inline-flex;align-items:center;justify-content:center}' +
      '#mandarinmaxxing-vocab .mm-c svg{display:block}' +
      '#mandarinmaxxing-vocab .mm-k h3{font-size:13px;font-weight:500;color:var(--soft);margin:28px 0 0;padding:0 0 10px;border-bottom:1px solid var(--line)}' +
      '#mandarinmaxxing-vocab .mm-kr{padding:14px 0;border-bottom:1px solid var(--line)}' +
      '#mandarinmaxxing-vocab .mm-kz{font-family:"Mandarinmaxxing Kaiti","Kaiti SC","STKaiti","KaiTi",serif;font-size:28px;line-height:1.3;font-synthesis:none;user-select:text}' +
      '#mandarinmaxxing-vocab .mm-kp{color:var(--soft);font-size:15px;margin-top:2px}' +
      '#mandarinmaxxing-vocab .mm-km{font-size:15px;margin-top:2px}';
    var style = document.createElement('style');
    style.textContent = css;
    root.appendChild(style);

    // One recording per word lives in the mandarinmaxxing-audio repository, named with the word itself.
    // A click plays it; a word with no recording yet stays silent. When this address changes, update it here.
    var AUDIO = 'https://cdn.jsdelivr.net/gh/aveduardo-br/mandarinmaxxing-audio@ab7d5a5bb4816ebae105ea9c58b1f8d541268f9f/audio/';
    // Words with a second reading. A word's plain file is its first reading; a row whose pinyin is one of the
    // readings listed here plays word_pinyin instead. Any other pinyin plays the plain file, however it is written.
    var OTHER = {"还":["hua2n"],"只":["zhi3"],"啊":["a1"],"地":["di4"],"得":["de2"],"长":["zha3ng"],"干":["ga1n"],"种":["zho4ng"],"重":["zho4ng"],"空":["ko4ng"],"为":["we2i"]};
    // Readings with no recording yet: silent, since the plain file would teach the wrong sound.
    var SILENT = {"过":["guo"],"得":["de3i"],"着":["zha2o"]};
    var TONE = { '\u0304': '1', '\u0301': '2', '\u030c': '3', '\u0300': '4' };
    // huán and huan2 both give hua2n: the tone digit goes after the vowel that carries the mark
    function numbered(syllable, tone) {
      var at = syllable.search(/[ae]/);
      if (at < 0) at = syllable.indexOf('ou');
      if (at < 0) { var m = syllable.match(/[aeiouv](?=[^aeiouv]*$)/); at = m ? m.index : -1; }
      return at < 0 ? syllable : syllable.slice(0, at + 1) + tone + syllable.slice(at + 1);
    }
    function toneAscii(pinyin) {
      var out = [], syllable = '', text = (pinyin || '').split('/')[0].toLowerCase().normalize('NFD');
      for (var i = 0; i < text.length; i++) {
        var ch = text.charAt(i);
        if (TONE[ch]) syllable += TONE[ch];
        else if (ch === '\u0308') syllable = syllable.slice(0, -1) + 'v';
        else if (ch >= 'a' && ch <= 'z') syllable += ch;
        else if (ch >= '1' && ch <= '4' && !/\d/.test(syllable)) { out.push(numbered(syllable, ch)); syllable = ''; }
        else if (ch === '5' || ch === '0') { out.push(syllable); syllable = ''; }
      }
      return out.join('') + syllable;
    }
    var player = null;
    function speak(word) {
      if (!word.sound || typeof Audio === 'undefined') return;
      if (player) { player.pause(); }
      player = new Audio(AUDIO + encodeURIComponent(word.sound) + '.mp3');
      var started = player.play();
      if (started && started.catch) started.catch(function () {});
    }

    var HAN = /[㐀-鿿]/;
    var words = [];
    root.querySelectorAll('span[lang="zh-Hans"]').forEach(function (w) {
      var text = w.textContent.trim().replace(/\d+$/, '');  // 会1 is shown and played as 会
      w.textContent = '';
      w.setAttribute('tabindex', '0');
      w.setAttribute('aria-label', text);
      var cells = [];
      Array.from(text).forEach(function (ch) {
        var c = document.createElement('span');
        c.className = 'mm-c';
        c.textContent = ch;
        c.setAttribute('aria-hidden', 'true');
        w.appendChild(c);
        if (HAN.test(ch)) cells.push({ el: c, ch: ch, writer: null });
      });
      var row = w.closest ? w.closest('tr') : null;
      var said = row && row.children[1] ? toneAscii(row.children[1].textContent) : '';
      var sound = OTHER[text] && OTHER[text].indexOf(said) > -1 ? text + '_' + said : text;
      if (SILENT[text] && SILENT[text].indexOf(said) > -1) sound = '';
      var word = { el: w, cells: cells, busy: false, sound: HAN.test(text) ? sound : '' };
      words.push(word);
      w.addEventListener('click', function () { speak(word); });
      w.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') speak(word); });
    });

    function play(word) {
      var ready = word.cells.filter(function (c) { return c.writer; });
      if (word.busy || !ready.length) return;
      word.busy = true;
      var i = 0;
      (function next() {
        if (i >= ready.length) { word.busy = false; return; }
        var c = ready[i++];
        c.writer.updateColor('strokeColor', getComputedStyle(c.el).color, { duration: 0 });
        c.writer.animateCharacter({ onComplete: next });
      })();
    }

    function enhance() {
      if (typeof HanziWriter === 'undefined') return;
      var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      words.forEach(function (word) {
        word.cells.forEach(function (c) {
          var holder = document.createElement('span');
          holder.style.display = 'none';
          word.el.appendChild(holder);
          var writer = HanziWriter.create(holder, c.ch, {
            width: 40, height: 40, padding: 2, showOutline: false,
            strokeColor: getComputedStyle(c.el).color,
            strokeAnimationSpeed: 2, delayBetweenStrokes: 60,
            onLoadCharDataSuccess: function () {
              c.el.textContent = '';
              c.el.appendChild(holder.firstChild);
              holder.remove();
              c.writer = writer;
            },
            onLoadCharDataError: function () { holder.remove(); }
          });
        });
        if (!calm) word.el.addEventListener('mouseenter', function () { play(word); });
        word.el.addEventListener('click', function () { play(word); });
        word.el.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); play(word); }
        });
      });
    }

    if (typeof HanziWriter !== 'undefined') return enhance();
    var lib = document.createElement('script');
    lib.src = 'https://cdn.jsdelivr.net/npm/hanzi-writer@3.5.0/dist/hanzi-writer.min.js';
    lib.onload = enhance;
    document.head.appendChild(lib);
  }

  document.querySelectorAll('[data-mmx="vocab"]').forEach(vocab);

  // ---------- setup card (web/setup.js in 0.9.2, unchanged) ----------
(function () {
  var root = document.getElementById('mandarinmaxxing-setup');
  if (!root || root.dataset.mm) return;
  root.dataset.mm = '1';
  var ORANGE = '#F07A42', INK = '#161616', DUR = 190;
  var CLOSE = 'cubic-bezier(.6,0,.8,.3)', OPEN = 'cubic-bezier(.2,.7,.2,1)';
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var R = '#mandarinmaxxing-setup';
  function imp(d) { return d.split(';').join(' !important;') + ' !important'; }
  var css =
    R + '{--soft:var(--text-secondary,color-mix(in srgb,currentColor 65%,transparent));--line:var(--border,color-mix(in srgb,currentColor 15%,transparent));--off:color-mix(in srgb,currentColor 10%,transparent);--offfg:color-mix(in srgb,currentColor 55%,transparent);--onoff:color-mix(in srgb,currentColor 88%,transparent);padding:4px 0 20px}' +
    // three levels: the card's title, a small label over each section, and the name of each choice
    R + ' h2{font-size:20px;font-weight:600;line-height:28px;margin:0 0 6px}' +
    R + ' h3{font-size:11px;font-weight:600;line-height:16px;letter-spacing:.08em;text-transform:uppercase;color:var(--offfg);margin:36px 0 14px}' +
    R + ' p b{font-weight:600;color:var(--text-primary,currentColor)}' +
    R + ' p{margin:0 0 12px;font-size:15px;line-height:1.7}' +
    R + ' details:last-of-type{margin-bottom:0}' +
    R + '[data-home] details:first-of-type{margin-top:28px}' +
    R + '[data-home] details:last-of-type{margin-bottom:0}' +
    R + ' summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:12px;padding:6px 0;font-size:14px;font-weight:600;user-select:none}' +
    R + ' summary::-webkit-details-marker{display:none}' +
    R + ' summary:focus-visible{outline:1px dashed ' + ORANGE + ';outline-offset:-2px}' +
    R + ' .mm-t{flex:none;display:grid;place-items:center;width:28px;height:28px;background:var(--off)}' +
    R + ' .mm-t svg{width:14px;height:12px;fill:var(--offfg)}' +
    R + ' summary:hover .mm-t:not(.on) svg{fill:currentColor}' +
    R + ' .mm-t.on{background:' + ORANGE + '}' +
    R + ' .mm-t.on svg{fill:' + INK + ';transform:scaleY(-1)}' +
    R + ' details>:not(summary){margin:0 0 0 40px;color:var(--soft);font-size:14px}' +
    R + ' details>:last-child{padding-bottom:6px}' +
    R + ' fieldset{border:0;padding:0;margin:0 0 22px;display:flex;flex-wrap:wrap;gap:4px 24px;min-width:0}' +
    R + ' legend{padding:0;margin:0 0 4px;font-size:14px;font-weight:600;line-height:22px;color:var(--text-primary,inherit)}' +
    R + ' legend small{font-size:13px;font-weight:400;margin-left:8px;color:var(--soft)}' +
    // the host styles every button (border, radius, background) and wins over plain rules, so these are !important
    // a choice is plain text with a small tile in front of it; the tile of the chosen one is orange
    R + ' fieldset button{' + imp('box-sizing:border-box;cursor:pointer;width:auto;height:28px;margin:0;padding:0;display:inline-flex;align-items:center;gap:8px;white-space:nowrap;font:inherit;font-size:14px;font-weight:500;line-height:28px;border:0;border-radius:0;box-shadow:none;transform:none;background:transparent;color:var(--soft);transition:color .12s ease') + '}' +
    R + ' fieldset button small{font-size:13px;font-weight:400;margin-left:-2px;opacity:.85}' +
    R + ' fieldset button:hover,' + R + ' fieldset button[aria-pressed="true"]{' + imp('color:inherit') + '}' +
    R + ' fieldset button:focus-visible{outline:1px dashed ' + ORANGE + ';outline-offset:3px}' +
    R + ' .mm-m{flex:none;width:10px;height:10px;background:color-mix(in srgb,currentColor 24%,transparent);transition:background-color .12s ease}' +
    R + ' fieldset button:hover .mm-m{background:color-mix(in srgb,' + ORANGE + ' 45%,transparent)}' +
    R + ' fieldset button[data-note] .mm-m,' + R + ' fieldset button[disabled] .mm-m{background:transparent;outline:1px dashed var(--offfg);outline-offset:-1px}' +
    R + ' fieldset button[aria-pressed="true"] .mm-m{background:' + ORANGE + ';outline:0}' +
    R + ' fieldset button[disabled]{' + imp('cursor:default;color:var(--offfg)') + '}' +
    R + ' .mm-note{flex-basis:100%;margin:6px 0 0;font-size:13px;line-height:20px;color:var(--soft)}' +
    // one filled button per card: the main action. The other actions are plain text
    R + ' .mm-go,' + R + ' nav button[data-primary]{' + imp('box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;height:36px;margin:6px 0 0;padding:0 16px;font:inherit;font-size:14px;font-weight:600;line-height:36px;border:0;border-radius:0;box-shadow:none;transform:none;background:' + ORANGE + ';color:' + INK) + '}' +
    R + ' .mm-go:focus-visible,' + R + ' nav button:focus-visible{outline:1px dashed ' + ORANGE + ';outline-offset:3px}' +
    R + ' nav{display:flex;flex-wrap:wrap;align-items:center;gap:8px 24px;margin:16px 0 0}' +
    R + ' nav button{' + imp('box-sizing:border-box;cursor:pointer;height:36px;margin:0;padding:0;display:inline-flex;align-items:center;white-space:nowrap;font:inherit;font-size:14px;font-weight:500;line-height:36px;border:0;border-radius:0;box-shadow:none;transform:none;background:transparent;color:var(--soft);transition:color .12s ease') + '}' +
    R + ' nav button:hover{' + imp('color:inherit') + '}' +
    R + ' nav button[data-primary]{' + imp('margin:0') + '}' +
    R + ' nav button[data-primary]:hover{' + imp('color:' + INK) + '}' +
    R + ' [data-progress]{margin:0;font-size:14px;line-height:22px;color:var(--soft)}' +
    R + ' [data-progress] strong{font-weight:600;color:var(--text-primary,currentColor);margin-right:8px}' +
    R + '[data-home] .mm-go[hidden]{' + imp('display:none') + '}' +
    R + ' .mm-w{margin:4px 0 28px;max-width:440px}' +
    R + ' .mm-w svg{display:block;width:100%;height:auto;overflow:visible}' +
    R + ' .mm-w rect{fill:currentColor;opacity:.3}' +
    R + ' .mm-w .x rect{fill:' + ORANGE + ';opacity:1}' +
    R + ' .mm-w text{fill:' + INK + ';font-size:2px;font-weight:700;text-anchor:middle}' +
    R + ' .mm-w pre{margin:0;padding:0;border:0;background:none;overflow:hidden;font-family:ui-monospace,"SF Mono",Menlo,Consolas,"DejaVu Sans Mono",monospace;font-size:8.6px;line-height:1.18;letter-spacing:0;white-space:pre;color:' + ORANGE + '}' +
    R + ' .mm-w.a{max-width:none}' +
    R + ' .mm-w span{display:block;margin-top:10px;font-size:12px;line-height:16px;letter-spacing:.04em;color:var(--offfg)}' +
    R + ' .mm-out{margin:12px 0 0;font-size:13px;color:var(--soft)}';
  var style = document.createElement('style');
  style.textContent = css;
  root.appendChild(style);

  // The wordmark: MANDARIN in the tiles of the site's hero, MAXXING in seven tiles over its bottom edge.
  // An element with data-wordmark gets it drawn above its own text, which stays as the caption.
  var MARK = [
    '.............................###########......##..............................',
    '.....................####....#############....##....########..................',
    '................#....####....#############...####...#########.###.............',
    '..........##...####..#####...######...####..######..################..........',
    '.........###..######.#####...######....############.###....#########..........',
    '###.....####.#############...######....#######..#######....###########.....###',
    '####...#########.###########.######....######....######....############...####',
    '######.########....#########.######....######....######....############.######',
    '###############....#####.###.######....########..#############################',
    '########..#####...######.##########....######################.######.#########',
    '###.####..##############..#########...##############################..####.###',
    '###..##...##############..###################....######....#########...#...###',
    '###.......##############..###############.###....######....#########.......###',
    '###.......#####....#####....############..###....######....#########.......###',
    '###.......#####....####..............................##....#########.......###',
    '###.......####................................................######.......###',
    '###.......##......................................................##.......###',
    '###........................................................................###',
    '##.........................................................................###'
  ];
  // data-wordmark="ascii" draws the name as a terminal banner instead
  var BANNER = [
    "███╗   ███╗ █████╗ ███╗   ██╗██████╗  █████╗ ██████╗ ██╗███╗   ██╗███╗   ███╗ █████╗ ██╗  ██╗██╗  ██╗██╗███╗   ██╗ ██████╗",
    "████╗ ████║██╔══██╗████╗  ██║██╔══██╗██╔══██╗██╔══██╗██║████╗  ██║████╗ ████║██╔══██╗╚██╗██╔╝╚██╗██╔╝██║████╗  ██║██╔════╝",
    "██╔████╔██║███████║██╔██╗ ██║██║  ██║███████║██████╔╝██║██╔██╗ ██║██╔████╔██║███████║ ╚███╔╝  ╚███╔╝ ██║██╔██╗ ██║██║  ███╗",
    "██║╚██╔╝██║██╔══██║██║╚██╗██║██║  ██║██╔══██║██╔══██╗██║██║╚██╗██║██║╚██╔╝██║██╔══██║ ██╔██╗  ██╔██╗ ██║██║╚██╗██║██║   ██║",
    "██║ ╚═╝ ██║██║  ██║██║ ╚████║██████╔╝██║  ██║██║  ██║██║██║ ╚████║██║ ╚═╝ ██║██║  ██║██╔╝ ██╗██╔╝ ██╗██║██║ ╚████║╚██████╔╝",
    "╚═╝     ╚═╝╚═╝  ╚═╝╚═╝  ╚═══╝╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝╚═╝  ╚═══╝╚═╝     ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝╚═╝  ╚═══╝ ╚═════╝"
  ];
  var mark = root.querySelector('[data-wordmark]');
  if (mark && mark.getAttribute('data-wordmark') === 'ascii') {
    var line = mark.textContent.trim();
    mark.className = 'mm-w a';
    mark.innerHTML = '<pre role="img" aria-label="mandarinmaxxing"></pre>' + (line ? '<span></span>' : '');
    mark.querySelector('pre').textContent = BANNER.join('\n');
    if (line) mark.querySelector('span').textContent = line;
    // the banner is 123 characters wide: its font shrinks until the whole line fits the card
    var pre = mark.querySelector('pre');
    var fit = function () {
      var size = 9;
      pre.style.fontSize = size + 'px';
      while (size > 4 && pre.scrollWidth > pre.clientWidth + 1) { size -= 0.2; pre.style.fontSize = size + 'px'; }
    };
    fit();
    window.addEventListener('resize', fit);
  } else if (mark) {
    var caption = mark.textContent.trim(), out = '', NS = ' xmlns="http://www.w3.org/2000/svg"';
    MARK.forEach(function (row, y) {
      for (var x = 0; x < row.length; x++) if (row.charAt(x) === '#') out += '<rect x="' + x + '" y="' + y + '" width=".84" height=".84"/>';
    });
    var size = 3, gap = 0.3, left = (MARK[0].length - (7 * size + 6 * gap)) / 2, top = MARK.length - 3.4;
    out += '<g class="x">';
    'MAXXING'.split('').forEach(function (ch, i) {
      var x = left + i * (size + gap);
      out += '<rect x="' + x.toFixed(2) + '" y="' + top + '" width="' + size + '" height="' + size + '"/>' +
        '<text x="' + (x + size / 2).toFixed(2) + '" y="' + (top + 2.2).toFixed(2) + '">' + ch + '</text>';
    });
    out += '</g>';
    mark.className = 'mm-w';
    mark.innerHTML = '<svg' + NS + ' viewBox="0 0 ' + MARK[0].length + ' ' + (top + size).toFixed(2) + '" role="img" aria-label="mandarinmaxxing">' + out + '</svg>' +
      (caption ? '<span></span>' : '');
    if (caption) mark.querySelector('span').textContent = caption;
  }

  var ARROW = '<svg viewBox="0 0 7 6" shape-rendering="crispEdges" aria-hidden="true"><path d="M3 0h1v3h-1zM1 3h1v1h-1zM5 3h1v1h-1zM2 4h3v1h-3zM3 3h1v3h-1z"/></svg>';
  function flip(tile, on) {
    if (calm || !tile.animate) { tile.classList.toggle('on', on); return; }
    var a = tile.animate([{ transform: 'scaleY(1)' }, { transform: 'scaleY(0)' }], { duration: DUR, easing: CLOSE, fill: 'forwards' });
    a.onfinish = function () {
      a.cancel();
      tile.classList.toggle('on', on);
      tile.animate([{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }], { duration: DUR, easing: OPEN });
    };
  }
  root.querySelectorAll('details').forEach(function (d) {
    var s = d.querySelector('summary');
    if (!s) return;
    var tile = document.createElement('span');
    tile.className = 'mm-t' + (d.open ? ' on' : '');
    tile.innerHTML = ARROW;
    s.insertBefore(tile, s.firstChild);
    d.addEventListener('toggle', function () { flip(tile, d.open); });
  });

  // "14/57" on a line puts the share done, as a percentage, in front of it
  var prog = root.querySelector('[data-progress]');
  if (prog) {
    var nums = (prog.getAttribute('data-progress') || '').split('/');
    var done = parseInt(nums[0], 10) || 0, total = parseInt(nums[1], 10) || 0;
    if (total) {
      var pct = document.createElement('strong');
      pct.textContent = Math.round(100 * done / total) + '%';
      prog.insertBefore(pct, prog.firstChild);
    }
  }
  Array.prototype.forEach.call(root.querySelectorAll('nav button'), function (b) { b.type = 'button'; });

  // The choices. State lives on the group, events are delegated from the document, and the colours are
  // also set inline, so a choice still works if the host re-renders the block or drops a style rule.
  var groups = [];
  function paint(g) {
    if (g.busy) return;
    g.buttons().forEach(function (b) {
      var on = b === g.current();
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      var m = b.querySelector('.mm-m');
      if (m) m.style.background = on ? ORANGE : '';
    });
    // a choice can carry a note, shown under its group while it is the one chosen
    var el = g.el(), note = el.querySelector('.mm-note'), text = g.current() ? g.current().getAttribute('data-note') : null;
    if (text && !note) { note = document.createElement('p'); note.className = 'mm-note'; el.appendChild(note); }
    if (note) { note.textContent = text || ''; note.style.display = text ? '' : 'none'; }
  }
  // a choice turns like every tile: the old and the new one close, change colour, and open again
  function turn(g, pair) {
    if (calm || !pair[0].animate) { paint(g); return; }
    g.busy = true;
    var left = pair.length;
    pair.forEach(function (button) {
      var b = button.querySelector('.mm-m') || button;
      var a = b.animate([{ transform: 'scaleY(1)' }, { transform: 'scaleY(0)' }], { duration: DUR, easing: CLOSE, fill: 'forwards' });
      a.onfinish = function () {
        a.cancel();
        if (--left === 0) { g.busy = false; paint(g); }
        b.animate([{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }], { duration: DUR, easing: OPEN });
      };
    });
  }
  function live() { return document.getElementById('mandarinmaxxing-setup') || root; }
  Array.prototype.forEach.call(root.querySelectorAll('fieldset'), function (f, index) {
    var legend = f.querySelector('legend');
    var first = Array.prototype.slice.call(f.querySelectorAll('button'));
    if (!first.length) return;
    var start = first.indexOf(f.querySelector('button[data-on]'));
    var g = {
      name: legend ? (legend.firstChild && legend.firstChild.nodeType === 3 ? legend.firstChild.textContent : legend.textContent).trim() : '',
      at: start,  // -1: no choice marked, as with a pace that is none of the three
      el: function () { return live().querySelectorAll('fieldset')[index] || f; },
      buttons: function () { return Array.prototype.slice.call(g.el().querySelectorAll('button')); },
      current: function () { return g.buttons()[g.at]; },
      value: function () {
        var b = g.current();
        if (!b) return '';
        var small = b.querySelector('small');
        var label = '';
        for (var k = 0; k < b.childNodes.length; k++) if (b.childNodes[k].nodeType === 3) label += b.childNodes[k].textContent;
        label = label.trim();
        var text = b.getAttribute('data-value') || (small ? label + ' (' + small.textContent.trim() + ')' : label);
        return text.replace(/\s+/g, ' ');
      }
    };
    first.forEach(function (b) {
      b.type = 'button';
      var m = document.createElement('span');
      m.className = 'mm-m';
      m.setAttribute('aria-hidden', 'true');
      b.insertBefore(m, b.firstChild);
    });
    groups.push(g);
    paint(g);
  });
  var initial = groups.map(function (g) { return g.value() ? g.name + ': ' + g.value() : ''; });
  function groupOf(b) {
    for (var i = 0; i < groups.length; i++) if (groups[i].buttons().indexOf(b) > -1) return groups[i];
    return null;
  }
  function buttonAt(e) {
    var t = e.target && e.target.closest ? e.target.closest('#mandarinmaxxing-setup fieldset button:not([disabled])') : null;
    return t;
  }
  var clicks = 0;
  document.addEventListener('click', function (e) {
    var b = buttonAt(e);
    if (b) {
      var g = groupOf(b);
      if (!g) return;
      clicks++;
      var prev = g.current();
      if (prev === b) return;
      g.at = g.buttons().indexOf(b);
      turn(g, prev ? [prev, b] : [b]);
      showSave();
      report();
      return;
    }
    var cut = e.target && e.target.closest ? e.target.closest('#mandarinmaxxing-setup nav button') : null;
    if (cut) { send(cut.getAttribute('data-send') || cut.textContent.trim()); return; }
    var go = e.target && e.target.closest ? e.target.closest('#mandarinmaxxing-setup [data-start]') : null;
    if (!go) return;
    var now = groups.map(function (g) { return g.value() ? g.name + ': ' + g.value() : ''; });
    // at home only what changed is sent, and nothing is sent when nothing changed
    if (live().hasAttribute('data-home')) {
      now = now.filter(function (line, i) { return line && line !== initial[i]; });
      if (!now.length) { say(go.getAttribute('data-same') || ''); return; }
    }
    var lead = go.getAttribute('data-lead');
    send((lead ? lead + ' ' : '') + now.filter(Boolean).join('. ') + '.');
  });
  function send(text) {
    if (live().hasAttribute('data-preview') || typeof sendPrompt !== 'function') {
      // the chat can't take the click: show the line and ask the learner to send it themselves
      say(((live().getAttribute('data-manual') || '') + ' ' + text).trim());
      return;
    }
    sendPrompt(text);
  }
  var go = root.querySelector('[data-start]');
  if (go) { go.type = 'button'; go.classList.add('mm-go'); }
  function changed() {
    return groups.some(function (g, i) { return (g.value() ? g.name + ': ' + g.value() : '') !== initial[i]; });
  }
  function showSave() {
    var r = live(), b = r.querySelector('[data-start]');
    if (b && r.hasAttribute('data-home')) b.hidden = !changed();
  }
  showSave();
  function say(text) {
    var r = live(), out = r.querySelector('.mm-out');
    if (!out) {
      out = document.createElement('p');
      out.className = 'mm-out';
      var after = r.querySelector('[data-start]');
      if (after) after.parentNode.insertBefore(out, after.nextSibling); else r.appendChild(out);
    }
    out.textContent = text;
  }
  // In a preview, one line under the card says what the script sees, to debug a host that swallows events.
  function report() {
    var r = live();
    if (!r.hasAttribute('data-debug')) return;
    var b = r.querySelector('fieldset button');
    var box = b.getBoundingClientRect();
    var top = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2);
    say('debug · clicks ' + clicks + ' · same block ' + (r === root) + ' · style ' + !!r.querySelector('style') +
      ' · pressed ' + r.querySelectorAll('button[aria-pressed="true"]').length +
      ' · on top ' + (top ? top.tagName.toLowerCase() : 'none') +
      ' · bg ' + getComputedStyle(b).backgroundColor);
  }
  report();
  setTimeout(report, 1500);
})();
})();
