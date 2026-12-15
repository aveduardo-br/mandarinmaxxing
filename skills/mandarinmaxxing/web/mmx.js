/* mandarinmaxxing: the one script the lesson's HTML loads, by the version's tag.
   - The vocabulary table: <div data-mmx="vocab" data-blocks="1-13.1 1-13.2" data-cols="Hanzi|Pinyin|Meaning">,
     with the title in an <h2> and one <p> per word, "Hanzi = meaning". The words and their pinyin come from
     web/data/hsk-N.js (written by tools/build_data.py from the maps); the meanings from the <p> lines. It draws
     the table, with its style, the Kaiti font, the stroke order on hover and the word's sound on click.
     After the word lines, an <h3> (the useful-phrases label) and one <p> per chunk, "Hanzi = meaning": each is
     drawn as a block under the table, with the chunk's pinyin from the data when it is one of the ready-made ones.
     Without this file, or without the data, the block still reads: the title and one line per word.
   - The lesson's audio (prototype, not yet in the lessons): <div data-mmx="audio" data-id="1-1">, see audio() below.
   - The course index: <section data-mmx="index">, printed by course.py index, see courseIndex() below.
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
    return Array.prototype.filter.call(block.querySelectorAll('p:not([hidden])'), function (p) {
      // a chunk line comes after the <h3>; one whose Hanzi has " | " is a chunk even if the <h3> was forgotten
      var at = p.textContent.search(/[=＝]/);
      var after = (!!h3 && !!(h3.compareDocumentPosition(p) & 4)) || p.textContent.slice(0, at < 0 ? undefined : at).indexOf('|') > -1;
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
    var card = document.createElement('div');
    card.className = 'mm-card';
    card.appendChild(t);
    root.appendChild(card);
    phrases(block, root, ids, data, said.of);
    block.textContent = '';
    block.appendChild(root);
    dress(root);
  }

  // The chunks, as drawn in the Paper design (13/12/2026): each chunk in its blocks of meaning, the pinyin centred
  // under each block. The block that holds a word of the lesson is lit and the others are faded. Hovering (or
  // tapping) a block lights it alone and shows its meaning in a balloon; a Hanzi inside it turns orange with its
  // syllable, and the balloon gives the Hanzi (with its meaning when it is a word of the table) over the block's.
  function phrases(block, root, ids, data, words) {
    var said = lines(block, true);
    if (!said.length) return;
    var bare = function (t) { return t.replace(/[\s，。？！、,.?!—\-\[\]|]/g, ''); };
    var ready = {};
    ids.forEach(function (id) {
      ((data.chunks || {})[id] || []).forEach(function (parts) {
        ready[bare(parts.map(function (p) { return typeof p === 'string' ? '' : p[0]; }).join(''))] = parts;
      });
    });
    // the hidden line: the meaning of the other words in the chunks, "你 = you · 在 = at"
    var known = {};
    Object.keys(words).forEach(function (w) { known[w] = words[w]; });
    block.querySelectorAll('p[hidden]').forEach(function (p) {
      p.textContent.split(/[·•]/).forEach(function (pair) {
        var at = pair.search(/[=＝]/);
        if (at > 0) known[pair.slice(0, at).trim()] = pair.slice(at + 1).trim();
      });
    });
    var box = document.createElement('div');
    box.className = 'mm-card mm-k';
    var label = block.querySelector('h3');
    if (label && label.textContent.trim()) {
      var h3 = document.createElement('h3');
      h3.textContent = label.textContent.trim();
      box.appendChild(h3);
    }
    said.forEach(function (p) {
      var text = p.textContent, at = text.search(/[=＝]/);
      var left = (at < 0 ? text : text.slice(0, at)).split('|').map(function (x) { return x.trim(); }).filter(Boolean);
      var means = at < 0 ? [] : text.slice(at + 1).split('|').map(function (x) { return x.trim(); });
      var parts = ready[bare(left.join(''))] ||
        left.map(function (x) { return [x, '', [], 1]; });
      var row = document.createElement('div');
      row.className = 'mm-kr';
      var k = 0, count = parts.filter(function (x) { return typeof x !== 'string'; }).length;
      parts.forEach(function (part) {
        if (typeof part === 'string') {
          var punct = document.createElement('span');
          punct.className = 'mm-kq';
          punct.textContent = part;
          row.appendChild(punct);
          return;
        }
        var mean = means.length === count ? means[k] : means.join(' | ');
        k++;
        row.appendChild(chunkBlock(part, mean, known));
      });
      box.appendChild(row);
    });
    root.appendChild(box);
    var off = function (e) { if (!e.target.closest || !e.target.closest('.mm-b')) clear(box); };
    document.addEventListener('click', off);
  }

  function clear(box) {
    box.querySelectorAll('.mm-tip').forEach(function (t) { t.remove(); });
    box.querySelectorAll('.mm-hot,.mm-hz').forEach(function (e) { e.classList.remove('mm-hot', 'mm-hz'); });
    box.querySelectorAll('.mm-kr.mm-on').forEach(function (r) { r.classList.remove('mm-on'); });
  }

  function tip(at, top, sub) {
    var t = document.createElement('span');
    t.className = 'mm-tip';
    var a = document.createElement('span');
    a.className = 'mm-ta';
    top.forEach(function (x, i) {
      if (!x) return;
      var s = document.createElement('span');
      s.textContent = x;
      if (i === 0 && top.length > 1) { s.lang = 'zh-Hans'; s.className = 'mm-th'; }
      a.appendChild(s);
    });
    t.appendChild(a);
    if (sub) {
      var b = document.createElement('span');
      b.className = 'mm-ts';
      [].concat(sub).forEach(function (x, i) {
        var s = document.createElement('span');
        s.textContent = x;
        if (i === 0 && typeof sub !== 'string') { s.lang = 'zh-Hans'; s.className = 'mm-tz'; }
        b.appendChild(s);
      });
      t.appendChild(b);
    }
    at.appendChild(t);
    // keep the balloon on screen: slide it sideways and leave its arrow over the word
    var r = t.getBoundingClientRect(), room = document.documentElement.clientWidth - 4, dx = 0;
    if (r.right > room) dx = room - r.right;
    if (r.left + dx < 4) dx = 4 - r.left;
    if (dx) t.style.setProperty('--dx', Math.round(dx) + 'px');
  }

  function chunkBlock(part, mean, words) {
    var el = document.createElement('span');
    el.className = 'mm-b' + (part[3] ? ' mm-lit' : '');
    el.tabIndex = 0;
    var zh = document.createElement('span');
    zh.className = 'mm-bz';
    zh.lang = 'zh-Hans';
    var py = document.createElement('span');
    py.className = 'mm-bp';
    var units = part[0].match(/[A-Za-z]+|./g) || [], syl = part[2] || [], rest = part[1], cut = 0;
    var sizes = part[4] || units.map(function () { return 1; }), at = 0, list = [];
    // one span per course word (its length in characters comes from the data), its syllables lit together
    sizes.forEach(function (n) {
      var w = { el: document.createElement('span'), text: '', syl: [], said: [] };
      w.el.className = 'mm-w';
      for (var i = at; i < at + n && i < units.length; i++) {
        var c = document.createElement('span');
        c.className = 'mm-u';
        c.textContent = units[i];
        w.el.appendChild(c);
        w.text += units[i];
        var s = syl[i], pos = s ? rest.toLowerCase().indexOf(s.toLowerCase(), cut) : -1;
        if (pos > -1) {
          py.appendChild(document.createTextNode(rest.slice(cut, pos)));
          var sp = document.createElement('span');
          sp.textContent = rest.substr(pos, s.length);
          py.appendChild(sp);
          w.syl.push(sp);
          w.said.push(sp.textContent);
          cut = pos + s.length;
        }
      }
      at += n;
      zh.appendChild(w.el);
      if (/[㐀-鿿]/.test(w.text)) list.push(w);
    });
    py.appendChild(document.createTextNode(rest.slice(cut)));
    el.appendChild(zh);
    if (rest) el.appendChild(py);
    var row = function () { return el.closest('.mm-kr'); };
    function lightBlock() {
      clear(el.closest('.mm-k'));
      row().classList.add('mm-on');
      el.classList.add('mm-hot');
      if (mean) tip(el, [mean]);
    }
    // a word: the word and its syllables in orange; the balloon gives the word with its meaning, and its pinyin
    function lightChar(w) {
      clear(el.closest('.mm-k'));
      row().classList.add('mm-on');
      el.classList.add('mm-hot', 'mm-hz');
      w.el.classList.add('mm-hot');
      w.syl.forEach(function (s) { s.classList.add('mm-hot'); });
      var said = w.said.join('').toLowerCase();
      // the meaning on top; the word and its pinyin under it, smaller
      if (words[w.text]) tip(w.el, [words[w.text]], [w.text, said]);
      else tip(w.el, [w.text, said]);
    }
    var chars = list;
    var mouse = function (e) { return !e.pointerType || e.pointerType === 'mouse'; };
    el.addEventListener('pointerenter', function (e) { if (mouse(e)) lightBlock(); });
    el.addEventListener('pointerleave', function (e) { if (mouse(e)) clear(el.closest('.mm-k')); });
    el.addEventListener('focus', lightBlock);
    el.addEventListener('blur', function () { clear(el.closest('.mm-k')); });
    chars.forEach(function (c) {
      c.el.addEventListener('pointerenter', function (e) { if (mouse(e)) lightChar(c); });
      c.el.addEventListener('pointerleave', function (e) { if (mouse(e)) lightBlock(); });
      // a tap: the first on a block opens it, the next on a Hanzi of the open block opens the Hanzi
      c.el.addEventListener('click', function (e) {
        if (mouse(e)) return;
        if (el.classList.contains('mm-hot') && !c.el.classList.contains('mm-hot')) lightChar(c); else lightBlock();
      });
    });
    return el;
  }

  // The look, the font, the stroke order and the sound, as the 0.9.2 table had them (web/vocab.js).
  function dress(root) {
    look(root);
    dressTable(root);
  }

  // The shared look: the font, the card, the chunk blocks and the balloon. The table's rules and the audio player's
  // are written for #mandarinmaxxing-vocab and serve the player's .mmx-audio too.
  function look(root, more) {
    var font = HERE.replace(/web\/mmx\.js.*$/, 'fonts/kaiti-hsk-1-6.woff');
    var css =
      '@font-face{font-family:"Mandarinmaxxing Kaiti";src:local("LXGW WenKai GB"),local("LXGW WenKai GB Lite"),url("' + font + '") format("woff");font-display:swap}' +
      // colours from the chat's own text colour, so the light theme works too; in the dark one they come out as the Paper design's
      '#mandarinmaxxing-vocab{--strong:var(--text-primary,currentColor);--soft:color-mix(in srgb,currentColor 62%,transparent);--card:color-mix(in srgb,currentColor 4%,transparent);--line:color-mix(in srgb,currentColor 9%,transparent);--py:color-mix(in srgb,currentColor 68%,transparent);--punct:color-mix(in srgb,currentColor 38%,transparent);--hov:color-mix(in srgb,currentColor 9%,transparent);--hov2:color-mix(in srgb,currentColor 6%,transparent);--orange:#F07A42;padding:4px 0 24px}' +
      '#mandarinmaxxing-vocab h2{font-size:16px;font-weight:500;line-height:20px;margin:0 0 20px}' +
      '#mandarinmaxxing-vocab .mm-card{background:var(--card);border-radius:12px;padding:20px 24px 8px}' +
      '#mandarinmaxxing-vocab table{width:100%;border-collapse:collapse}' +
      '#mandarinmaxxing-vocab th,' + '#mandarinmaxxing-vocab td{text-align:left;font-weight:400;font-size:16px;line-height:20px;padding:12px 24px 12px 0;border-bottom:1px solid var(--line);vertical-align:middle;user-select:text}' +
      '#mandarinmaxxing-vocab tr:last-child td{border-bottom:0}' +
      '#mandarinmaxxing-vocab th{font-size:13px;font-weight:500;line-height:16px;color:var(--soft);padding-top:0}' +
      '#mandarinmaxxing-vocab th:nth-child(-n+2),' + '#mandarinmaxxing-vocab td:nth-child(-n+2){width:1%;white-space:nowrap}' +
      '@media (min-width:600px){' + '#mandarinmaxxing-vocab th:nth-child(1){width:210px;min-width:210px}' + '#mandarinmaxxing-vocab th:nth-child(2){width:170px;min-width:170px}}' +
      '#mandarinmaxxing-vocab td:nth-child(2){color:var(--soft)}' +
      '#mandarinmaxxing-vocab td span[lang="zh-Hans"]{font-family:"Mandarinmaxxing Kaiti","Kaiti SC","STKaiti","KaiTi",serif;font-size:36px;font-weight:700;line-height:48px;font-synthesis:weight;display:inline-flex;gap:4px;cursor:pointer;border-radius:4px;color:var(--strong)}' +
      '#mandarinmaxxing-vocab td span[lang="zh-Hans"]:focus-visible{outline:1px solid var(--soft);outline-offset:2px}' +
      '#mandarinmaxxing-vocab .mm-c{width:40px;height:48px;display:inline-flex;align-items:center;justify-content:center}' +
      '#mandarinmaxxing-vocab .mm-c svg{display:block}' +
      // useful phrases
      '#mandarinmaxxing-vocab .mm-k{margin-top:16px;padding-bottom:12px}' +
      '#mandarinmaxxing-vocab .mm-k h3{font-size:13px;font-weight:500;line-height:16px;color:var(--soft);margin:0;padding:0 0 8px}' +
      '#mandarinmaxxing-vocab .mm-kr{display:flex;flex-wrap:wrap;align-items:flex-start;row-gap:4px;padding:10px 0}' +
      '#mandarinmaxxing-vocab .mm-b{position:relative;display:inline-flex;flex-direction:column;align-items:center;border-radius:6px;padding:0 4px;opacity:.5;outline:0;cursor:default}' +
      '#mandarinmaxxing-vocab .mm-b.mm-lit{opacity:1}' +
      '#mandarinmaxxing-vocab .mm-kr.mm-on .mm-b{opacity:.5}' +
      '#mandarinmaxxing-vocab .mm-kr.mm-on .mm-b.mm-hot{opacity:1;background:var(--hov)}' +
      '#mandarinmaxxing-vocab .mm-kr.mm-on .mm-b.mm-hz{background:var(--hov2)}' +
      '#mandarinmaxxing-vocab .mm-bz,' + '#mandarinmaxxing-vocab .mm-kq,' + '#mandarinmaxxing-vocab .mm-th{font-family:"Mandarinmaxxing Kaiti","Kaiti SC","STKaiti","KaiTi",serif;font-weight:700;font-synthesis:weight}' +
      '#mandarinmaxxing-vocab .mm-bz{font-size:21px;line-height:30px;color:var(--strong);display:flex}' +
      '#mandarinmaxxing-vocab .mm-w{position:relative;display:inline-flex}' +
      '#mandarinmaxxing-vocab .mm-kq{font-size:21px;line-height:30px;color:var(--punct);white-space:pre}' +
      '#mandarinmaxxing-vocab .mm-bp{font-size:12px;line-height:16px;color:var(--py);white-space:nowrap}' +
      '#mandarinmaxxing-vocab .mm-hot>.mm-bp{color:color-mix(in srgb,currentColor 80%,transparent)}' +
      '#mandarinmaxxing-vocab .mm-w.mm-hot,' + '#mandarinmaxxing-vocab .mm-bp .mm-hot{color:var(--orange)}' +
      // the balloon: the chat's text colour as its background
      '#mandarinmaxxing-vocab .mm-tip{position:absolute;left:50%;bottom:calc(100% + 12px);transform:translateX(calc(-50% + var(--dx,0px)));z-index:5;display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 12px;border-radius:8px;background:var(--tipbg);color:var(--tipfg);width:max-content;max-width:min(320px,calc(100vw - 16px));text-align:center;white-space:normal;pointer-events:none;font-family:system-ui,-apple-system,"Segoe UI",Inter,sans-serif;font-weight:400}' +
      '#mandarinmaxxing-vocab .mm-w .mm-tip{bottom:calc(100% + 8px)}' +
      '#mandarinmaxxing-vocab .mm-tip::after{content:"";position:absolute;left:calc(50% - var(--dx,0px));bottom:-4px;width:10px;height:10px;background:inherit;transform:translateX(-50%) rotate(45deg)}' +
      // a phone: smaller Hanzi and tighter columns, so the table fits
      '@media (max-width:480px){#mandarinmaxxing-vocab .mm-card{padding:16px 14px 6px}#mandarinmaxxing-vocab th,#mandarinmaxxing-vocab td{padding-right:12px;font-size:15px}#mandarinmaxxing-vocab td span[lang="zh-Hans"]{font-size:28px;line-height:36px;gap:2px}#mandarinmaxxing-vocab .mm-c{width:30px;height:36px}#mandarinmaxxing-vocab td:nth-child(3){white-space:normal}}' +
      '#mandarinmaxxing-vocab .mm-ta{display:flex;align-items:baseline;gap:6px;font-size:14px;font-weight:600;line-height:18px}' +
      '#mandarinmaxxing-vocab .mm-th{font-size:18px;line-height:22px}' +
      '#mandarinmaxxing-vocab .mm-ts{display:flex;align-items:baseline;gap:5px;font-size:12px;line-height:16px;font-weight:400;opacity:.6}' +
      '#mandarinmaxxing-vocab .mm-tz{font-family:"Mandarinmaxxing Kaiti","Kaiti SC","STKaiti","KaiTi",serif;font-size:14px}';
    var style = document.createElement('style');
    style.textContent = css.split('#mandarinmaxxing-vocab').join(':is(#mandarinmaxxing-vocab,.mmx-audio)') + (more || '');
    root.appendChild(style);
    var rgb = (getComputedStyle(root).color.match(/\d+(\.\d+)?/g) || [0, 0, 0]).map(Number);
    var dark = rgb[0] * .3 + rgb[1] * .59 + rgb[2] * .11 > 128;  // light text: a dark chat
    root.style.setProperty('--tipbg', dark ? '#F2F2F2' : '#1E1E1E');
    root.style.setProperty('--tipfg', dark ? '#1E1E1E' : '#F2F2F2');
    // the audio player's well: darker than the card in a dark chat, a light tint in a light one
    root.style.setProperty('--well', dark ? 'color-mix(in srgb,#000 22%,transparent)' : 'color-mix(in srgb,currentColor 5%,transparent)');
  }

  function dressTable(root) {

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
    root.querySelectorAll('td span[lang="zh-Hans"]').forEach(function (w) {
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

  // ---------- the lesson's audio (Paper design, page Pa2, 14/12/2026) ----------
  // <div data-mmx="audio" data-id="1-1" data-head="Áudio 1 de 2|Ouça e responda em chinês|Transcrição">, with one
  // hidden line of meanings per spoken line ("对不起 | 我来晚了 = desculpa | cheguei atrasado"), one hidden line with
  // the other words ("早 = cedo · 点 = um pouco") and the questions in an <ol>. The recording, who says each line, its
  // blocks with their pinyin and when each line starts come from web/data/hsk-N.js (listening/hsk-N.md).
  function audio(block) {
    if (block.dataset.mm) return;
    block.dataset.mm = '1';
    var id = block.dataset.id || '';
    var level = id.split('-')[0];
    if (!level) return;
    withData(level, function (data) {
      var clip = (data.listening || {})[id];
      if (!clip) { if (window.console) console.warn('mandarinmaxxing: no audio ' + id); return; }
      player(block, clip);
    });
  }

  var players = [];
  function clock(t) {
    t = Math.max(0, Math.floor(t || 0));
    return Math.floor(t / 60) + ':' + ('0' + t % 60).slice(-2);
  }

  function player(block, clip) {
    var bare = function (t) { return t.replace(/[\s，。？！、,.?!—\-\[\]|]/g, ''); };
    var head = (block.dataset.head || '||Transcript').split('|').map(function (x) { return x.trim(); });
    // the hidden lines: a spoken line's meanings (its Hanzi is the line's), or "word = meaning" pairs
    var said = {}, words = {};
    var spoken = clip.lines.map(function (l) {
      return bare(l.slice(1).map(function (p) { return typeof p === 'string' ? '' : p[0]; }).join(''));
    });
    block.querySelectorAll('p').forEach(function (p) {
      var text = p.textContent, at = text.search(/[=＝]/);
      if (at < 0) return;
      var left = text.slice(0, at);
      // a line of words ("好 = bom · 我 = eu") may start with a word that is also a whole spoken line
      if (!/[·•]/.test(text) && spoken.indexOf(bare(left)) > -1) {
        said[bare(left)] = text.slice(at + 1).split('|').map(function (x) { return x.trim(); });
        return;
      }
      text.split(/[·•]/).forEach(function (pair) {
        var k = pair.search(/[=＝]/);
        if (k > 0) words[pair.slice(0, k).trim()] = pair.slice(k + 1).trim();
      });
    });
    var asks = Array.prototype.map.call(block.querySelectorAll('li'), function (li) { return li.textContent.trim(); });

    var root = document.createElement('section');
    root.className = 'mmx-audio';
    var card = document.createElement('div');
    card.className = 'mm-card mm-ac';
    root.appendChild(card);
    if (head[0] || head[1]) {
      var top = document.createElement('div');
      top.className = 'mm-ah';
      [head[0], head[1]].forEach(function (x, i) {
        var s = document.createElement('span');
        s.className = i ? 'mm-ahint' : 'mm-alabel';
        s.textContent = x || '';
        top.appendChild(s);
      });
      card.appendChild(top);
    }
    var box = document.createElement('div');
    box.className = 'mm-ap';
    card.appendChild(box);
    var bar = document.createElement('div');
    bar.className = 'mm-abar';
    box.appendChild(bar);

    var play = document.createElement('button');
    play.type = 'button';
    play.className = 'mm-aplay';
    var PLAY = '<svg width="9" height="11" viewBox="0 0 10 12" aria-hidden="true"><path d="M1 1l8 5-8 5z" fill="currentColor"/></svg>';
    var PAUSE = '<svg width="9" height="11" viewBox="0 0 10 12" aria-hidden="true"><rect x="1" y="1" width="3" height="10" fill="currentColor"/><rect x="6" y="1" width="3" height="10" fill="currentColor"/></svg>';
    bar.appendChild(play);

    var starts = clip.times, end = clip.end;
    var track = document.createElement('div');
    track.className = 'mm-atrack';
    var segs = starts.map(function (s, i) {
      var seg = document.createElement('span');
      seg.className = 'mm-aseg';
      seg.style.flexGrow = String(Math.max(.1, (starts[i + 1] || end) - s));
      var fill = document.createElement('span');
      seg.appendChild(fill);
      track.appendChild(seg);
      return fill;
    });
    bar.appendChild(track);
    var time = document.createElement('span');
    time.className = 'mm-atime';
    bar.appendChild(time);
    var open = document.createElement('button');
    open.type = 'button';
    open.className = 'mm-aopen';
    open.setAttribute('aria-expanded', 'false');
    open.innerHTML = '<span></span><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M2 3.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>';
    open.firstChild.textContent = head[2] || 'Transcript';
    bar.appendChild(open);

    // the transcript: every line drawn, three shown (the one before, the one playing, the one after)
    var list = document.createElement('div');
    list.className = 'mm-k mm-at';
    list.hidden = true;
    var rows = clip.lines.map(function (l, i) {
      var row = document.createElement('div');
      row.className = 'mm-al';
      var who = document.createElement('span');
      who.className = 'mm-as';
      who.textContent = l[0];
      row.appendChild(who);
      var line = document.createElement('div');
      line.className = 'mm-kr';
      var parts = l.slice(1), means = said[spoken[i]] || [], k = 0;
      var count = parts.filter(function (x) { return typeof x !== 'string'; }).length;
      parts.forEach(function (part) {
        if (typeof part === 'string') {
          var punct = document.createElement('span');
          punct.className = 'mm-kq';
          punct.textContent = part;
          // the punctuation stays with the block before it, so a long line never starts with a comma
          (line.lastChild && line.lastChild.className === 'mm-ag' ? line.lastChild : line).appendChild(punct);
          return;
        }
        var mean = means.length === count ? means[k] : means.join(' | ');
        k++;
        var group = document.createElement('span');
        group.className = 'mm-ag';
        group.appendChild(chunkBlock(part, mean, words));
        line.appendChild(group);
      });
      row.appendChild(line);
      // a click on the line (not a tap that opens a block) goes back to its start
      row.addEventListener('click', function (e) {
        if (e.pointerType && e.pointerType !== 'mouse' && e.target.closest('.mm-b')) return;
        seek(starts[i] + .01);
      });
      list.appendChild(row);
      return row;
    });
    box.appendChild(list);

    if (asks.length) {
      var ol = document.createElement('ol');
      ol.className = 'mm-aq';
      asks.forEach(function (q) {
        var li = document.createElement('li');
        li.textContent = q;
        ol.appendChild(li);
      });
      card.appendChild(ol);
    }

    var sound = typeof Audio === 'undefined' ? null : new Audio();
    if (sound) {
      sound.preload = 'metadata';
      sound.src = HERE.replace(/web\/mmx\.js.*$/, 'listening/' + clip.file);
    }
    var current = -1, ticking = false;
    function lineAt(t) {
      var at = 0;
      starts.forEach(function (s, i) { if (t >= s) at = i; });
      return at;
    }
    function paint() {
      var t = sound ? sound.currentTime : 0;
      var total = (sound && isFinite(sound.duration) && sound.duration) || end;
      if (!root.classList.contains('mm-aoff')) time.innerHTML = clock(t) + '<span class="mm-atotal"> / ' + clock(total) + '</span>';
      segs.forEach(function (fill, i) {
        var a = starts[i], b = starts[i + 1] || end;
        fill.style.width = Math.max(0, Math.min(1, (t - a) / (b - a))) * 100 + '%';
      });
      var at = lineAt(t);
      if (at !== current) {
        current = at;
        var from = Math.max(0, Math.min(at - 1, rows.length - 3));
        rows.forEach(function (r, i) {
          r.hidden = i < from || i > from + 2;
          r.classList.toggle('mm-anow', i === at);
        });
        clear(list);
      }
    }
    function tick() {
      paint();
      if (sound && !sound.paused) requestAnimationFrame(tick); else ticking = false;
    }
    function seek(t) {
      if (!sound) return;
      sound.currentTime = t;
      paint();
    }
    function icon() {
      var on = sound && !sound.paused;
      play.innerHTML = on ? PAUSE : PLAY;
      play.setAttribute('aria-label', on ? 'Pause' : 'Play');
    }
    play.addEventListener('click', function () {
      if (!sound) return;
      if (sound.paused) {
        if (sound.ended) sound.currentTime = 0;
        var started = sound.play();
        if (started && started.catch) started.catch(function () {});
      } else sound.pause();
    });
    if (sound) {
      // one recording at a time: starting this one pauses any other player on the page
      players.push(sound);
      sound.addEventListener('play', function () {
        players.forEach(function (other) { if (other !== sound && !other.paused) other.pause(); });
        icon();
        if (!ticking) { ticking = true; tick(); }
      });
      // a recording that can't be loaded: the play button goes quiet and the time says so, the rest still reads
      sound.addEventListener('error', function () {
        root.classList.add('mm-aoff');
        play.disabled = true;
        time.textContent = '-:-- / -:--';
      });
      sound.addEventListener('pause', icon);
      sound.addEventListener('ended', function () { icon(); paint(); });
      sound.addEventListener('loadedmetadata', paint);
      sound.addEventListener('timeupdate', function () { if (!ticking) paint(); });
    }
    track.addEventListener('click', function (e) {
      var r = track.getBoundingClientRect();
      var x = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      // the bar is drawn in segments with gaps; map the click back to the time inside its segment
      var cells = track.children, t = 0;
      for (var i = 0; i < cells.length; i++) {
        var c = cells[i].getBoundingClientRect();
        if (e.clientX <= c.right || i === cells.length - 1) {
          var f = Math.max(0, Math.min(1, (e.clientX - c.left) / c.width));
          t = starts[i] + f * ((starts[i + 1] || end) - starts[i]);
          break;
        }
      }
      seek(isFinite(t) ? t : x * end);
    });
    open.addEventListener('click', function () {
      list.hidden = !list.hidden;
      open.setAttribute('aria-expanded', String(!list.hidden));
      clear(list);
    });
    document.addEventListener('click', function (e) { if (!e.target.closest || !e.target.closest('.mm-b')) clear(list); });

    icon();
    paint();
    block.textContent = '';
    block.appendChild(root);
    look(root, AUDIO_CSS);
  }

  function imp(d) { return d.split(';').join(' !important;') + ' !important'; }
  // the shared rules carry the table's id in their weight, so the player's own rules carry it too
  var A = '.mmx-audio:is(#mandarinmaxxing-vocab,.mmx-audio) ';
  var AUDIO_CSS =
    '.mmx-audio{--strong:var(--text-primary,currentColor);--soft:color-mix(in srgb,currentColor 62%,transparent);--card:color-mix(in srgb,currentColor 4%,transparent);--py:color-mix(in srgb,currentColor 68%,transparent);--punct:color-mix(in srgb,currentColor 38%,transparent);--hov:color-mix(in srgb,currentColor 9%,transparent);--hov2:color-mix(in srgb,currentColor 6%,transparent);--orange:#F07A42;padding:4px 0 24px;font-family:system-ui,-apple-system,"Segoe UI",Inter,sans-serif}' +
    A + '.mm-ac{display:flex;flex-direction:column;gap:16px;padding:20px 24px 24px}' +
    A + '.mm-ah{display:flex;justify-content:space-between;align-items:baseline;gap:12px}' +
    A + '.mm-alabel{font-size:13px;font-weight:500;line-height:16px;color:color-mix(in srgb,currentColor 62%,transparent)}' +
    A + '.mm-ahint{font-size:12px;line-height:16px;color:color-mix(in srgb,currentColor 50%,transparent);text-align:right}' +
    A + '.mm-ap{background:var(--well);border-radius:8px}' +
    A + '.mm-abar{display:flex;align-items:center;gap:14px;padding:12px 14px}' +
    // the chat's own look styles every button and svg (a border, a size, no fill), so the player's are forced back
    A + 'button{' + imp('box-sizing:border-box;font:inherit;color:inherit;background:none;border:0;border-radius:0;box-shadow:none;margin:0;padding:0;min-width:0;min-height:0;width:auto;height:auto;transform:none;cursor:pointer') + '}' +
    A + 'button svg{' + imp('display:block;flex-shrink:0;width:auto;height:auto') + '}' +
    A + '.mm-aplay svg *{' + imp('fill:currentColor;stroke:none') + '}' +
    A + '.mm-aopen svg *{' + imp('fill:none;stroke:currentColor') + '}' +
    A + '.mm-aplay{' + imp('width:28px;height:28px;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,currentColor 12%,transparent);color:var(--strong)') + ';flex-shrink:0}' +
    A + '.mm-aplay:focus-visible,' + A + '.mm-aopen:focus-visible{outline:1px solid var(--soft);outline-offset:2px}' +
    A + '.mm-atrack{flex:1;display:flex;gap:3px;align-items:center;padding:10px 0;cursor:pointer;min-width:60px}' +
    A + '.mm-aseg{flex-basis:0;height:3px;background:color-mix(in srgb,currentColor 18%,transparent);overflow:hidden}' +
    A + '.mm-aseg>span{display:block;height:100%;width:0;background:color-mix(in srgb,currentColor 82%,transparent)}' +
    A + '.mm-atime{flex-shrink:0;font-size:12px;line-height:16px;color:color-mix(in srgb,currentColor 55%,transparent);font-variant-numeric:tabular-nums}' +
    A + '.mm-aopen{' + imp('display:flex;align-items:center;gap:4px;padding:0 0 0 4px;font-size:12px;line-height:16px;color:color-mix(in srgb,currentColor 82%,transparent)') + ';flex-shrink:0}' +
    A + '.mm-aopen[aria-expanded="true"] svg{transform:rotate(180deg)}' +
    A + '.mm-at{margin:0;border-top:1px solid color-mix(in srgb,currentColor 5%,transparent);padding:16px 14px;display:flex;flex-direction:column;gap:12px}' +
    A + '.mm-at[hidden],' + A + '.mm-al[hidden]{display:none}' +
    A + '.mm-al{display:flex;align-items:flex-start;gap:14px;opacity:.35;cursor:pointer;transition:opacity .2s}' +
    A + '.mm-al.mm-anow,' + A + '.mm-al:has(.mm-hot){opacity:1}' +
    A + '.mm-as{width:28px;flex-shrink:0;text-align:center;font-size:12px;line-height:30px;color:color-mix(in srgb,currentColor 55%,transparent)}' +
    A + '.mm-anow .mm-as{font-weight:600;color:color-mix(in srgb,currentColor 84%,transparent)}' +
    A + '.mm-kr{padding:0}' +
    A + '.mm-ag{display:inline-flex;align-items:flex-start}' +
    A + '.mm-aq{margin:0;padding:0 2px;list-style:none;counter-reset:q;display:flex;flex-direction:column;gap:6px}' +
    A + '.mm-aq li{counter-increment:q;display:flex;font-size:15px;line-height:24px;color:var(--strong)}' +
    A + '.mm-aq li::before{content:counter(q);width:20px;flex-shrink:0;color:color-mix(in srgb,currentColor 42%,transparent)}' +
    A + '.mm-aplay:disabled{' + imp('opacity:.35;cursor:default') + '}' +
    '@media (max-width:480px){' + A + '.mm-atotal{display:none}' + A + '.mm-ac{padding:16px 14px 18px}' + A + '.mm-abar{gap:10px;padding:10px}' + A + '.mm-at{padding:14px 10px}' + A + '.mm-al{gap:8px}' + A + '.mm-as{width:18px}}';

  // ---------- the course index (Paper, page Pa3) ----------
  // <section data-mmx="index">, printed by `course.py index`: a title, three numbers in a <dl>, a note, then one
  // <div> per group (Jump start, Situations) with an <h3>, a line and one <details> per lesson. The HTML is the
  // whole content and works without this script: a native accordion. The script gives it the look, and closes
  // the open lesson when another opens where the browser doesn't know <details name>.
  var X = '.mmx-index';
  // every shade is the chat's text colour, read once on the section: currentColor would be the parent's shade
  var mix = function (p) { return 'color-mix(in srgb,var(--ink,currentColor) ' + p + '%,transparent)'; };
  var INDEX_CSS =
    X + '{display:block;padding:4px 0 24px;font-family:system-ui,-apple-system,"Segoe UI",Inter,sans-serif;font-size:13px;line-height:16px}' +
    X + ' h2{' + imp('margin:0 0 14px;padding:0;font-size:16px;font-weight:500;line-height:20px;letter-spacing:0;color:var(--text-primary,currentColor)') + '}' +
    X + ' dl{' + imp('display:flex;flex-wrap:wrap;align-items:flex-end;gap:8px 36px;margin:0 0 14px;padding:0') + '}' +
    X + ' dl>div{display:flex;flex-direction:column;gap:2px}' +
    X + ' dt{' + imp('margin:0;font-size:28px;font-weight:600;line-height:34px;letter-spacing:-.02em;color:var(--text-primary,currentColor)') + '}' +
    X + ' dd{' + imp('margin:0;padding:0;font-size:12px;line-height:16px;color:' + mix(49)) + '}' +
    X + '>p{' + imp('margin:0 0 8px;font-size:12px;line-height:16px;color:' + mix(41)) + '}' +
    X + '>div{margin-top:16px;background:' + mix(4) + ';border-radius:12px;padding:20px 24px 12px}' +
    X + ' h3{' + imp('display:flex;justify-content:space-between;align-items:baseline;gap:12px;margin:0;padding:0 0 4px;font-size:15px;font-weight:600;line-height:18px;letter-spacing:0;text-transform:none;color:var(--text-primary,currentColor)') + '}' +
    X + ' h3 small{' + imp('font-size:12px;font-weight:400;line-height:16px;color:' + mix(41)) + '}' +
    X + '>div>p{' + imp('margin:0;padding:0 0 10px;font-size:13px;line-height:20px;color:' + mix(57)) + '}' +
    X + ' details{' + imp('margin:0;padding:0;border:0;border-top:1px solid ' + mix(9) + ';background:none') + '}' +
    X + ' summary{' + imp('list-style:none;display:flex;align-items:center;gap:12px;margin:0;padding:10px 0;cursor:pointer;font-size:15px;font-weight:400;line-height:18px;color:' + mix(94)) + ';user-select:none}' +
    X + ' summary::-webkit-details-marker{display:none}' +
    X + ' summary::marker{content:""}' +
    X + ' summary:focus-visible{outline:1px dashed #F07A42;outline-offset:-1px}' +
    X + ' summary b{' + imp('flex-shrink:0;width:24px;font-size:13px;font-weight:400;line-height:16px;color:' + mix(33)) + ';font-variant-numeric:tabular-nums}' +
    X + ' summary small{' + imp('flex:1 1 0;min-width:max-content;padding-left:2px;font-size:12px;line-height:16px;color:' + mix(41)) + ';white-space:nowrap}' +
    // the arrow is a border, not an svg: the chat's own look styles every svg
    X + ' summary::after{content:"";flex-shrink:0;box-sizing:border-box;width:7px;height:7px;margin:0 7px 4px auto;border-right:1.4px solid ' + mix(41) + ';border-bottom:1.4px solid ' + mix(41) + ';transform:rotate(45deg)}' +
    X + ' summary:hover{' + imp('color:var(--text-primary,currentColor)') + '}' +
    X + ' details[open]>summary{' + imp('font-weight:500;color:var(--text-primary,currentColor)') + '}' +
    X + ' details[open]>summary b{' + imp('font-weight:600;color:#F07A42') + '}' +
    X + ' details[open]>summary::after{border-color:#F07A42;transform:translateY(3px) rotate(-135deg)}' +
    X + ' details>p{' + imp('display:flex;flex-wrap:wrap;align-items:baseline;column-gap:14px;margin:0 0 8px 36px;padding:0;font-size:13px;line-height:16px;color:' + mix(64)) + '}' +
    X + ' details>p:nth-of-type(1){' + imp('display:block;margin-top:4px;margin-bottom:14px;font-weight:500;color:' + mix(79)) + '}' +
    X + ' details>p:last-child{' + imp('margin-bottom:20px') + '}' +
    X + ' details span[lang]{font-family:"Mandarinmaxxing Kaiti","Kaiti SC","STKaiti","KaiTi",serif;font-size:18px;font-weight:700;line-height:26px;font-synthesis:weight;color:' + mix(94) + '}' +
    '@media (max-width:480px){' + X + '>div{padding:16px 14px 8px}' + X + ' dl{' + imp('column-gap:24px') + '}' + X + ' details>p{' + imp('margin-left:0') + '}}';

  function courseIndex(sec) {
    if (sec.dataset.mm) return;
    sec.dataset.mm = '1';
    sec.classList.add('mmx-index');
    sec.style.setProperty('--ink', getComputedStyle(sec).color);
    var font = HERE.replace(/web\/mmx\.js.*$/, 'fonts/kaiti-hsk-1-6.woff');
    var style = document.createElement('style');
    style.textContent = '@font-face{font-family:"Mandarinmaxxing Kaiti";src:local("LXGW WenKai GB"),local("LXGW WenKai GB Lite"),url("' + font + '") format("woff");font-display:swap}' + INDEX_CSS;
    sec.appendChild(style);
    var all = sec.querySelectorAll('details');
    all.forEach(function (d) {
      d.addEventListener('toggle', function () {
        if (d.open) all.forEach(function (o) { if (o !== d && o.open) o.open = false; });
      });
    });
  }

  document.querySelectorAll('[data-mmx="vocab"]').forEach(vocab);
  document.querySelectorAll('[data-mmx="index"]').forEach(courseIndex);
  document.querySelectorAll('[data-mmx="audio"]').forEach(audio);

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
