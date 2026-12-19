/* mandarinmaxxing: the one script the lesson's HTML loads, by the version's tag.
   - The vocabulary table: <div data-mmx="vocab" data-blocks="1-13.1 1-13.2" data-cols="Hanzi|Pinyin|Meaning">,
     with the title in an <h2> and one <p> per word, "Hanzi = meaning". The words and their pinyin come from
     web/data/hsk-N.js (written by tools/build_data.py from the maps); the meanings from the <p> lines. It draws
     the table, with its style, the Kaiti font, the stroke order on hover and the word's sound on click.
     After the word lines, an <h3> (the useful-phrases label) and one <p> per chunk, "Hanzi = meaning": each is
     drawn as a block under the table, with the chunk's pinyin from the data when it is one of the ready-made ones.
     Without this file, or without the data, the block still reads: the title and one line per word.
   - The lesson's recorded dialogues, in its last part: <div data-mmx="audio" data-id="1-1a">, see audio() below.
   - A small speaker plays each word of the table and each ready-made useful phrase.
   - The course index: <section data-mmx="index">, printed by course.py index, see courseIndex() below.
   - The setup card: <section id="mandarinmaxxing-setup"> in setup.md, drawn as the Paper design's Pa4. */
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
    var ready = {}, sound = {};
    ids.forEach(function (id) {
      ((data.chunks || {})[id] || []).forEach(function (parts, k) {
        var key = bare(parts.map(function (p) { return typeof p === 'string' ? '' : p[0]; }).join(''));
        ready[key] = parts;
        // its recording: frases/<block>-<k>.mp3, k counted from 1 in the order of chunks/hsk-N.md
        if (PHRASES[id.split('-')[0]]) sound[key] = PHRASES[id.split('-')[0]] + 'frases/' + id + '-' + (k + 1) + '.mp3';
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
      var src = sound[bare(left.join(''))];
      if (src) row.appendChild(phraseButton(src));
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

  // The useful phrases' recordings (Evan Zhao's voice), one orphan branch per level of the mandarinmaxxing-audio
  // repository, pinned to its commit (tools/audio/README.md). When a level is recorded again, update it here.
  var PHRASES = {
    1: 'https://cdn.jsdelivr.net/gh/aveduardo-br/mandarinmaxxing-audio@d22006567b0f298bd279b6e2d83dacf2cc21be6c/',
    2: 'https://cdn.jsdelivr.net/gh/aveduardo-br/mandarinmaxxing-audio@d7170e474ac4ffc196ffa7a882f7cbde053d55f6/',
    3: 'https://cdn.jsdelivr.net/gh/aveduardo-br/mandarinmaxxing-audio@e9feaeffc20930a6f517a534abd145b2078f1c8a/',
    4: 'https://cdn.jsdelivr.net/gh/aveduardo-br/mandarinmaxxing-audio@09eea6e25c5bec763dc097446c5c96a6574732b7/'
  };
  var phraseSound = null, phraseOn = null;
  var SPEAKER = '<svg width="14" height="12" viewBox="0 0 14 12" aria-hidden="true"><path d="M1 4h2.5L7 1v10L3.5 8H1z" fill="currentColor"/><path d="M9.5 3.5a3.5 3.5 0 0 1 0 5M11.5 1.5a6.3 6.3 0 0 1 0 9" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>';
  // a small speaker before the phrase: a click plays it (and pauses any other sound of the page), a second stops it
  function phraseButton(src) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'mm-kplay';
    b.setAttribute('aria-label', 'Play');
    b.innerHTML = SPEAKER;
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      if (typeof Audio === 'undefined') return;
      if (phraseOn === b && phraseSound && !phraseSound.paused) { phraseSound.pause(); return; }
      if (phraseSound) phraseSound.pause();
      players.forEach(function (other) { if (!other.paused) other.pause(); });
      phraseSound = new Audio(src);
      phraseOn = b;
      var done = function () { b.classList.remove('mm-on'); };
      phraseSound.addEventListener('pause', done);
      phraseSound.addEventListener('ended', done);
      phraseSound.addEventListener('error', function () { done(); b.disabled = true; });
      b.classList.add('mm-on');
      var started = phraseSound.play();
      if (started && started.catch) started.catch(done);
    });
    return b;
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
      '#mandarinmaxxing-vocab td span[lang="zh-Hans"]{font-family:"Mandarinmaxxing Kaiti","Kaiti SC","STKaiti","KaiTi",serif;font-size:36px;font-weight:400;line-height:48px;font-synthesis:none;display:inline-flex;gap:4px;cursor:pointer;border-radius:4px;color:var(--strong)}' +
      '#mandarinmaxxing-vocab td span[lang="zh-Hans"]:focus-visible{outline:1px solid var(--soft);outline-offset:2px}' +
      '#mandarinmaxxing-vocab .mm-c{width:40px;height:48px;display:inline-flex;align-items:center;justify-content:center}' +
      '#mandarinmaxxing-vocab .mm-c svg{display:block}' +
      // useful phrases
      '#mandarinmaxxing-vocab .mm-k{margin-top:16px;padding-bottom:12px}' +
      '#mandarinmaxxing-vocab .mm-k h3{font-size:13px;font-weight:500;line-height:16px;color:var(--soft);margin:0;padding:0 0 8px}' +
      '#mandarinmaxxing-vocab .mm-kr{display:flex;flex-wrap:wrap;align-items:flex-start;row-gap:4px;padding:10px 0}' +
      '#mandarinmaxxing-vocab .mm-b{position:relative;display:inline-flex;flex-direction:column;align-items:center;border-radius:6px;padding:0 4px;opacity:.5;outline:0;cursor:default}' +
      '#mandarinmaxxing-vocab .mm-b.mm-lit{opacity:1}' +
      // the phrase's speaker, forced back from the chat's own button look like the player's
      '#mandarinmaxxing-vocab .mm-kplay{all:unset;' + ['width:26px', 'height:26px', 'margin:2px 10px 0 0', 'display:flex', 'align-items:center', 'justify-content:center', 'flex-shrink:0', 'border-radius:50%', 'cursor:pointer', 'color:var(--soft)', 'background:color-mix(in srgb,currentColor 10%,transparent)', 'border:0', 'padding:0', 'box-shadow:none'].map(function (x) { return x + ' !important'; }).join(';') + '}' +
      '#mandarinmaxxing-vocab .mm-wplay{display:inline-flex !important;vertical-align:middle !important;margin:0 12px 0 0 !important}' + '#mandarinmaxxing-vocab .mm-wplay + span[lang]{vertical-align:middle}' +
      '#mandarinmaxxing-vocab .mm-kplay:hover,' + '#mandarinmaxxing-vocab .mm-kplay.mm-on{color:var(--strong) !important}' +
      '#mandarinmaxxing-vocab .mm-kplay:focus-visible{outline:1px solid var(--soft) !important;outline-offset:2px}' +
      '#mandarinmaxxing-vocab .mm-kplay:disabled{opacity:.35 !important;cursor:default !important}' +
      '#mandarinmaxxing-vocab .mm-kplay svg{display:block !important;width:auto !important;height:auto !important;flex-shrink:0}' +
      '#mandarinmaxxing-vocab .mm-kplay svg path[fill="currentColor"]{fill:currentColor !important;stroke:none !important}' +
      '#mandarinmaxxing-vocab .mm-kplay svg path[fill="none"]{fill:none !important;stroke:currentColor !important}' +
      '#mandarinmaxxing-vocab .mm-kr.mm-on .mm-b{opacity:.5}' +
      '#mandarinmaxxing-vocab .mm-kr.mm-on .mm-b.mm-hot{opacity:1;background:var(--hov)}' +
      '#mandarinmaxxing-vocab .mm-kr.mm-on .mm-b.mm-hz{background:var(--hov2)}' +
      '#mandarinmaxxing-vocab .mm-bz,' + '#mandarinmaxxing-vocab .mm-kq,' + '#mandarinmaxxing-vocab .mm-th{font-family:"Mandarinmaxxing Kaiti","Kaiti SC","STKaiti","KaiTi",serif;font-weight:400;font-synthesis:none}' +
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
      // one sound at a time on the page: a phrase or a dialogue that is playing stops
      if (phraseSound && !phraseSound.paused) phraseSound.pause();
      players.forEach(function (other) { if (!other.paused) other.pause(); });
      player = new Audio(AUDIO + encodeURIComponent(word.sound) + '.mp3');
      var button = word.button, done = function () { if (button) button.classList.remove('mm-on'); };
      if (button) {
        button.classList.add('mm-on');
        player.addEventListener('ended', done);
        player.addEventListener('pause', done);
        player.addEventListener('error', done);
      }
      var started = player.play();
      if (started && started.catch) started.catch(done);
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
      // a small speaker before the word plays it too (18/12/2026): clicking the Hanzi isn't obvious to everyone
      if (word.sound && w.parentNode) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'mm-kplay mm-wplay';
        b.setAttribute('aria-label', 'Play ' + text);
        b.innerHTML = SPEAKER;
        b.addEventListener('click', function (e) { e.stopPropagation(); speak(word); });
        w.parentNode.insertBefore(b, w);
        word.button = b;
      }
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
      // a full URL (the course's recordings, on jsDelivr) or a path under the skill's listening/
      sound.src = /^https:\/\//.test(clip.file) ? clip.file : HERE.replace(/web\/mmx\.js.*$/, 'listening/' + clip.file);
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
        if (phraseSound && !phraseSound.paused) phraseSound.pause();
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
    X + ' details[open]>summary{' + imp('color:var(--text-primary,currentColor)') + '}' +
    X + ' details[open]>summary b{' + imp('color:#F07A42') + '}' +
    X + ' details[open]>summary::after{border-color:#F07A42;transform:translateY(3px) rotate(-135deg)}' +
    X + ' details>p{' + imp('display:flex;flex-wrap:wrap;align-items:baseline;column-gap:14px;margin:0 0 8px 36px;padding:0;font-size:13px;line-height:16px;color:' + mix(64)) + '}' +
    X + ' details>p:nth-of-type(1){' + imp('display:block;margin-top:4px;margin-bottom:14px;font-weight:500;color:' + mix(79)) + '}' +
    X + ' details>p:last-child{' + imp('margin-bottom:20px') + '}' +
    X + ' details span[lang]{font-family:"Mandarinmaxxing Kaiti","Kaiti SC","STKaiti","KaiTi",serif;font-size:18px;font-weight:400;line-height:26px;font-synthesis:none;color:' + mix(94) + '}' +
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
        if (d.open) all.forEach(function (o) { if (o !== d && o.open && !o.mmShut) o.open = false; });
      });
    });
    slide(all, true);
  }

  // A <details> that opens or closes slides its height over 200 ms instead of jumping. With `one`, opening
  // one closes the others, sliding too. Without the script, or with reduced motion, they open at once.
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function slide(list, one) {
    list = Array.prototype.slice.call(list);
    if (still) return;
    list.forEach(function (d) {
      var s = d.querySelector('summary');
      if (!s || !d.animate) return;
      if (one) d.removeAttribute('name');  // the browser would close the others at once
      s.addEventListener('click', function (e) {
        e.preventDefault();
        if (d.open && !d.mmShut) { move(d, false); return; }
        if (one) list.forEach(function (o) { if (o !== d && o.open && !o.mmShut) move(o, false); });
        move(d, true);
      });
    });
  }
  function move(d, open) {
    var from = d.mmRun ? d.getBoundingClientRect().height : null;  // a slide under way goes on from where it is
    if (d.mmRun) d.mmRun.cancel();
    d.mmShut = !open;
    d.style.overflow = 'hidden';  // also keeps the last line's margin inside the box while it slides
    d.style.boxSizing = 'border-box';
    if (from === null) from = d.getBoundingClientRect().height;
    d.open = true;
    var full = d.getBoundingClientRect().height;
    var s = d.querySelector('summary'), cs = getComputedStyle(d);
    var closed = s.getBoundingClientRect().height + parseFloat(cs.borderTopWidth) + parseFloat(cs.borderBottomWidth) + parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
    var run = d.mmRun = d.animate([{ height: from + 'px' }, { height: (open ? full : closed) + 'px' }], { duration: 200, easing: 'cubic-bezier(.2,.7,.2,1)' });
    // the end comes from the animation or, where a hidden frame holds its events back, from a timer
    var end = function () {
      if (d.mmRun !== run) return;
      run.cancel();
      if (!open) d.open = false;
      d.mmShut = false;
      d.mmRun = null;
      d.style.overflow = '';
      d.style.boxSizing = '';
    };
    run.onfinish = end;
    setTimeout(end, 260);
  }

  document.querySelectorAll('[data-mmx="vocab"]').forEach(vocab);
  document.querySelectorAll('[data-mmx="index"]').forEach(courseIndex);
  document.querySelectorAll('[data-mmx="audio"]').forEach(audio);

  // ---------- setup card (the Paper design's Pa4) ----------
(function () {
  var root = document.getElementById('mandarinmaxxing-setup');
  if (!root || root.dataset.mm) return;
  root.dataset.mm = '1';
  var ORANGE = '#F07A42', INK = '#1E1E1E';
  var TOTALS = {"1":[22,[96,96,96,87,58,50,41,37,36,33]],"2":[19,[66,66,66,56,38,34,29,27,23,22]],"3":[37,[168,168,168,151,94,85,68,64,56,52]],"4":[56,[319,319,319,312,173,168,130,129,105,99]]};  // lessons and parts at paces 1 to 10, written by tools/build_data.py
  var S = '#mandarinmaxxing-setup';
  // every shade is the chat's text colour, read once on the section; the oranges follow the theme
  root.style.setProperty('--ink', getComputedStyle(root).color);
  var rgb = (getComputedStyle(root).color.match(/[\d.]+/g) || [0, 0, 0]).map(Number);
  var darkTheme = (rgb[0] * 299 + rgb[1] * 587 + rgb[2] * 114) / 1000 > 128;
  var HOT = darkTheme ? '#FFA97A' : '#D2581F', NEARBAR = darkTheme ? '#B85E36' : '#F2B391', NEARNUM = darkTheme ? '#C2693F' : '#D86F3E';
  var mix = function (p) { return 'color-mix(in srgb,var(--ink,currentColor) ' + p + '%,transparent)'; };
  var strong = 'var(--text-primary,var(--ink,currentColor))';
  var framed = !!getComputedStyle(root).getPropertyValue('--surface-1').trim();
  var css =
    S + '{display:block;container:mmsetup/inline-size;padding:4px 0 20px;font-family:system-ui,-apple-system,"Segoe UI",Inter,sans-serif;font-size:15px;line-height:23px}' +
    S + ' .mm-w{margin:4px 0 0}' +
    S + ' .mm-w svg{display:block;width:100%;max-width:445px;height:auto;fill:' + ORANGE + '}' +
    S + ' .mm-w span{display:block;margin-top:6px;font-size:12px;line-height:16px;color:' + mix(55) + '}' +
    S + '>p{' + imp('margin:20px 0 0;padding:0;font-size:15px;line-height:23px;color:' + mix(84)) + '}' +
    S + '>p:last-of-type{' + imp('margin-top:20px;font-size:13px;line-height:16px;color:' + mix(55)) + '}' +
    // inside a framed widget (a project's show_widget, which defines --surface-1) the frame is the card: no second panel
    (framed ? S + '>div:not(.mm-w){margin-top:16px;padding:8px 0 0}' : S + '>div:not(.mm-w){margin-top:16px;background:' + mix(4) + ';border-radius:12px;padding:20px 24px 8px}') +
    S + '>p+div{margin-top:24px}' +
    S + ' h3{' + imp('display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:4px 16px;margin:0;padding:0 0 10px;font-size:15px;font-weight:600;line-height:18px;letter-spacing:0;text-transform:none;color:' + strong) + '}' +
    S + ' h3 small{' + imp('font-size:12px;font-weight:400;line-height:16px;color:' + mix(48)) + '}' +
    S + ' details{' + imp('margin:0;padding:0;border:0;border-top:1px solid ' + mix(9) + ';background:none') + '}' +
    S + ' summary{' + imp('list-style:none;display:flex;align-items:center;gap:12px;margin:0;padding:12px 0;cursor:pointer;font-size:15px;font-weight:400;line-height:18px;color:' + mix(90)) + ';user-select:none}' +
    S + ' summary::-webkit-details-marker{display:none}' +
    S + ' summary::marker{content:""}' +
    S + ' summary:focus-visible{outline:1px dashed ' + ORANGE + ';outline-offset:-1px}' +
    // the arrow is a border, not an svg: the chat's own look styles every svg
    S + ' summary::after{content:"";flex-shrink:0;box-sizing:border-box;width:7px;height:7px;margin:0 3px 4px auto;border-right:1.4px solid ' + mix(48) + ';border-bottom:1.4px solid ' + mix(48) + ';transform:rotate(45deg)}' +
    S + ' summary:hover,' + S + ' details[open]>summary{' + imp('color:' + strong) + '}' +
    S + ' details[open]>summary::after{transform:translateY(3px) rotate(-135deg)}' +
    S + ' details>:not(summary){' + imp('margin:0 0 14px;padding:0;font-size:14px;line-height:22px;color:' + mix(64)) + '}' +
    // a row: the label on the left, its choices on the right
    S + ' fieldset{' + imp('display:flex;align-items:center;min-width:0;margin:0;padding:18px 0;border:0;border-top:1px solid ' + mix(9)) + '}' +
    S + ' legend{' + imp('float:left;flex:none;width:200px;margin:0;padding:0 16px 0 0;font-size:15px;font-weight:400;line-height:18px;color:' + mix(90)) + '}' +
    S + ' legend small{' + imp('display:block;margin-top:2px;font-size:12px;line-height:16px;color:' + mix(48)) + '}' +
    // the host styles every button (border, radius, background) and wins over plain rules, so these are !important
    S + ' button{' + imp('box-sizing:border-box;cursor:pointer;margin:0;padding:0;width:auto;min-width:0;height:auto;border:0;border-radius:0;box-shadow:none;transform:none;background:transparent;font:inherit;letter-spacing:0;text-transform:none') + '}' +
    S + ' button:focus-visible{outline:1px dashed ' + ORANGE + ';outline-offset:3px}' +
    S + ' .mm-tabs{display:flex;flex-wrap:wrap;gap:8px 26px}' +
    S + ' .mm-tabs button{' + imp('white-space:nowrap;font-size:15px;font-weight:400;line-height:18px;color:' + mix(60)) + '}' +
    S + ' .mm-tabs button:hover{' + imp('color:' + strong) + '}' +
    S + ' .mm-tabs button[aria-pressed="true"]{' + imp('font-weight:600;color:' + HOT) + '}' +
    S + ' .mm-tabs button[data-off]{' + imp('cursor:default;color:' + mix(28)) + '}' +
    S + ' .mm-tabs .mm-note{' + imp('flex-basis:100%;margin:2px 0 0;padding:0;font-size:12px;line-height:16px;color:' + mix(55)) + '}' +
    S + ' .mm-rule{flex:1 1 0;min-width:0;display:flex;flex-direction:column;gap:10px}' +
    S + ' .mm-ends{display:flex;justify-content:space-between}' +
    S + ' .mm-ends span{padding:2px 8px;background:' + mix(9) + ';font-size:11px;font-weight:500;line-height:14px;color:' + mix(66) + '}' +
    S + ' .mm-ticks{display:flex;gap:3px}' +
    S + ' .mm-ticks button{' + imp('flex:1 1 0;display:flex;flex-direction:column;align-items:center;gap:6px;padding:2px 0 0;font-size:12px;font-weight:400;line-height:16px;color:' + mix(42)) + ';font-variant-numeric:tabular-nums}' +
    S + ' .mm-ticks button::before{content:"";display:block;width:100%;height:6px;background:' + mix(10) + '}' +
    S + ' .mm-ticks button:hover{' + imp('color:' + strong) + '}' +
    S + ' .mm-ticks button.mm-near{' + imp('color:' + NEARNUM) + '}' +
    S + ' .mm-ticks button.mm-near::before{background:' + NEARBAR + '}' +
    S + ' .mm-ticks button[aria-pressed="true"]{' + imp('font-weight:600;color:' + HOT) + '}' +
    S + ' .mm-ticks button[aria-pressed="true"]::before{background:' + HOT + '}' +
    // the result row: the totals on the left, the one filled button on the right
    S + ' .mm-end{display:flex;flex-wrap:wrap;align-items:center;gap:12px 16px;padding:16px 0 12px;border-top:1px solid ' + mix(9) + '}' +
    S + ' .mm-sum{flex:1 1 220px;display:flex;flex-direction:column;gap:3px}' +
    S + ' .mm-sum b{font-size:15px;font-weight:500;line-height:18px;color:' + strong + '}' +
    S + ' .mm-sum span{font-size:12px;line-height:16px;color:' + mix(55) + '}' +
    S + ' .mm-go,' + S + ' nav button[data-primary]{' + imp('display:inline-flex;align-items:center;gap:10px;padding:10px 18px;font-size:14px;font-weight:600;line-height:18px;background:' + ORANGE + ';color:' + INK) + '}' +
    S + ' .mm-go::after{content:"\\2192";font-weight:600}' +
    S + ' .mm-go[hidden],' + S + ' .mm-end[hidden]{' + imp('display:none') + '}' +
    S + ' nav{display:flex;flex-wrap:wrap;align-items:center;gap:8px 24px;padding:6px 0 14px}' +
    S + ' nav button{' + imp('font-size:14px;font-weight:500;line-height:18px;color:' + mix(64)) + '}' +
    S + ' nav button:hover{' + imp('color:' + strong) + '}' +
    S + ' nav button[data-primary]:hover{' + imp('color:' + INK) + '}' +
    S + ' div>p{' + imp('margin:0;padding:0 0 12px;font-size:15px;line-height:22px;color:' + mix(84)) + '}' +
    S + ' div>p b{font-weight:500;color:' + strong + '}' +
    S + ' [data-progress]{' + imp('font-size:13px;color:' + mix(60)) + '}' +
    S + ' [data-progress] strong{font-weight:600;color:' + strong + ';margin-right:8px}' +
    S + ' .mm-out{margin:0 0 12px;font-size:13px;color:' + mix(64) + '}' +
    // narrow (a phone, or a narrow chat column): each label goes above its choices
    '@container mmsetup (max-width:520px){' + S + '>div:not(.mm-w){padding:16px 16px 6px}' + S + ' fieldset{' + imp('flex-wrap:wrap;row-gap:12px') + '}' +
    S + ' legend{' + imp('width:100%;flex-basis:100%;padding:0') + '}' + S + ' .mm-tabs{column-gap:20px}' + S + ' .mm-rule{flex-basis:100%}}';
  var style = document.createElement('style');
  style.textContent = css;
  root.appendChild(style);

  // The wordmark: the name in pixel letters, five pixels high, with the element's own text as the caption.
  var GLYPHS = {
    M: ['##...##', '###.###', '##.#.##', '##...##', '##...##'],
    A: ['.#####.', '##...##', '#######', '##...##', '##...##'],
    N: ['##...##', '###..##', '##.#.##', '##..###', '##...##'],
    D: ['######.', '##...##', '##...##', '##...##', '######.'],
    R: ['######.', '##...##', '######.', '##..##.', '##...##'],
    I: ['##', '##', '##', '##', '##'],
    X: ['##...##', '.##.##.', '..###..', '.##.##.', '##...##'],
    G: ['.######', '##.....', '##..###', '##...##', '.#####.']
  };
  var mark = root.querySelector('[data-wordmark]');
  if (mark) {
    var caption = mark.textContent.trim(), out = '', x = 0;
    'MANDARINMAXXING'.split('').forEach(function (ch) {
      var g = GLYPHS[ch];
      g.forEach(function (row, y) {
        for (var i = 0; i < row.length; i++) if (row.charAt(i) === '#') out += '<rect x="' + (x + i) + '" y="' + y + '" width="1.02" height="1.02"/>';
      });
      x += g[0].length + 1;
    });
    mark.className = 'mm-w';
    mark.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + (x - 1) + ' 5" shape-rendering="crispEdges" role="img" aria-label="mandarinmaxxing">' + out + '</svg>' +
      (caption ? '<span></span>' : '');
    if (caption) mark.querySelector('span').textContent = caption;
  }

  slide(root.querySelectorAll('details'), false);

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
  Array.prototype.forEach.call(root.querySelectorAll('button'), function (b) { b.type = 'button'; });

  // The choices. A fieldset whose buttons are numbers is the pace ruler; any other is a row of tabs.
  // State lives on the group, and clicks are delegated from the document, so a choice still works
  // if the host re-renders the block.
  var groups = [];
  function live() { return document.getElementById('mandarinmaxxing-setup') || root; }
  function text(node) {
    var t = '';
    for (var k = 0; k < node.childNodes.length; k++) if (node.childNodes[k].nodeType === 3) t += node.childNodes[k].textContent;
    return t.trim();
  }
  function paint(g) {
    var at = g.at;
    g.buttons().forEach(function (b, i) {
      b.setAttribute('aria-pressed', i === at ? 'true' : 'false');
      b.classList.toggle('mm-near', g.ruler && at > -1 && Math.abs(i - at) === 1);
    });
  }
  function note(g, words) {
    var el = g.el(), box = el.querySelector('.mm-note');
    if (words && !box) { box = document.createElement('p'); box.className = 'mm-note'; (el.querySelector('.mm-tabs') || el).appendChild(box); }
    if (box) { box.textContent = words || ''; box.style.display = words ? '' : 'none'; }
  }
  Array.prototype.forEach.call(root.querySelectorAll('fieldset'), function (f, index) {
    var legend = f.querySelector('legend');
    var first = Array.prototype.slice.call(f.querySelectorAll('button'));
    if (!first.length) return;
    var ruler = first.every(function (b) { return /^\d+$/.test(b.textContent.trim()); });
    var box = document.createElement('div');
    if (ruler) {
      box.className = 'mm-rule';
      var ends = (f.getAttribute('data-ends') || '').split('|');
      if (ends[0]) {
        var row = document.createElement('div');
        row.className = 'mm-ends';
        ends.forEach(function (e) { var s = document.createElement('span'); s.textContent = e.trim(); row.appendChild(s); });
        box.appendChild(row);
      }
      var ticks = document.createElement('div');
      ticks.className = 'mm-ticks';
      first.forEach(function (b) { ticks.appendChild(b); });
      box.appendChild(ticks);
    } else {
      box.className = 'mm-tabs';
      first.forEach(function (b) { box.appendChild(b); });
    }
    f.appendChild(box);
    var g = {
      ruler: ruler,
      name: legend ? text(legend) || legend.textContent.trim() : '',
      unit: legend && legend.querySelector('small') ? legend.querySelector('small').textContent.trim() : '',
      at: first.indexOf(f.querySelector('button[data-on]')),  // -1: nothing marked
      el: function () { return live().querySelectorAll('fieldset')[index] || f; },
      buttons: function () { return Array.prototype.slice.call(g.el().querySelectorAll('button')); },
      current: function () { return g.buttons()[g.at]; },
      value: function () {
        var b = g.current();
        if (!b) return '';
        var v = b.getAttribute('data-value') || (g.ruler ? text(b) + (g.unit ? ' ' + g.unit : '') : text(b));
        return v.replace(/\s+/g, ' ');
      },
      number: function () { var m = (g.current() ? text(g.current()) : '').match(/\d+/); return m ? parseInt(m[0], 10) : 0; }
    };
    groups.push(g);
    paint(g);
  });
  var initial = groups.map(line);
  function line(g) { return g.value() ? g.name + ': ' + g.value() : ''; }
  function groupOf(b) {
    for (var i = 0; i < groups.length; i++) if (groups[i].buttons().indexOf(b) > -1) return groups[i];
    return null;
  }

  // The totals line: lessons and parts at the chosen level and pace, and the day the last part falls on
  var sum = root.querySelector('[data-total]');
  var go = root.querySelector('[data-start]');
  if (go) go.classList.add('mm-go');
  if (go || sum) {
    var end = document.createElement('div');
    end.className = 'mm-end';
    (go || sum).parentNode.insertBefore(end, go || sum);
    if (sum) { end.appendChild(sum); sum.classList.add('mm-sum'); }
    if (go) end.appendChild(go);
  }
  var lang = root.getAttribute('lang') || document.documentElement.lang || navigator.language || 'en';
  function count() {
    var r = live(), p = r.querySelector('[data-total]');
    if (!p) return;
    var level = groups.filter(function (g) { return !g.ruler; })[0], pace = groups.filter(function (g) { return g.ruler; })[0];
    var row = TOTALS[level ? level.number() : 0], n = pace ? pace.number() : 0;
    var words = (p.getAttribute('data-total') || '').split('|');
    if (!row || !n || !words[0]) return;
    var parts = row[1][n - 1], day = new Date();
    day.setDate(day.getDate() + parts);  // the first part tomorrow, one a day
    var opts = { day: 'numeric', month: 'long' };
    if (parts > 300) opts.year = 'numeric';
    var date;
    try { date = day.toLocaleDateString(lang, opts); } catch (e) { date = day.toLocaleDateString('en', opts); }
    var fill = function (t) { return t.replace('{lessons}', row[0]).replace('{parts}', parts).replace('{date}', date); };
    p.innerHTML = '<b></b>' + (words[1] ? '<span></span>' : '');
    p.querySelector('b').textContent = fill(words[0]);
    if (words[1]) p.querySelector('span').textContent = fill(words[1]);
  }
  count();

  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target : null;
    if (!t) return;
    var b = t.closest('#mandarinmaxxing-setup fieldset button');
    if (b) {
      var g = groupOf(b);
      if (!g) return;
      if (b.hasAttribute('data-off')) { note(g, b.getAttribute('data-note')); return; }
      note(g, '');
      g.at = g.buttons().indexOf(b);
      paint(g);
      count();
      showSave();
      return;
    }
    var cut = t.closest('#mandarinmaxxing-setup nav button');
    if (cut) { send(cut.getAttribute('data-send') || cut.textContent.trim()); return; }
    var start = t.closest('#mandarinmaxxing-setup [data-start]');
    if (!start) return;
    var now = groups.map(line);
    // at home only what changed is sent, and nothing is sent when nothing changed
    if (live().hasAttribute('data-home')) {
      now = now.filter(function (l, i) { return l && l !== initial[i]; });
      if (!now.length) { say(start.getAttribute('data-same') || ''); return; }
    }
    var lead = start.getAttribute('data-lead');
    send((lead ? lead + ' ' : '') + now.filter(Boolean).join('. ') + '.');
  });
  function send(words) {
    if (live().hasAttribute('data-preview') || typeof sendPrompt !== 'function') {
      // the chat can't take the click: show the line and ask the learner to send it themselves
      say(((live().getAttribute('data-manual') || '') + ' ' + words).trim());
      return;
    }
    sendPrompt(words);
    // some apps only put the line in the message box: say so, in the card's language
    if (live().getAttribute('data-sent')) say(live().getAttribute('data-sent'));
  }
  function changed() { return groups.some(function (g, i) { return line(g) !== initial[i]; }); }
  function showSave() {
    var r = live(), b = r.querySelector('[data-start]');
    if (b && r.hasAttribute('data-home')) {
      b.hidden = !changed();
      if (b.parentNode.classList.contains('mm-end')) b.parentNode.hidden = b.hidden;
    }
  }
  showSave();
  function say(words) {
    var r = live(), out = r.querySelector('.mm-out');
    if (!out) {
      out = document.createElement('p');
      out.className = 'mm-out';
      var at = r.querySelector('.mm-end');
      if (at) at.parentNode.insertBefore(out, at.nextSibling); else r.appendChild(out);
    }
    out.textContent = words;
  }
})();
})();
