/* Draw the same tables and setup cards with the 0.9.2 scripts (web/vocab.js, web/setup.js, read from the
   v0.9.2 tag) and with web/mmx.js, in a headless Chrome, and compare the screen, the DOM and the sound each word
   asks for. Every cdn.jsdelivr.net address is answered from local files, so it runs offline.
   Setup, once:  cd qa/render && npm i puppeteer-core@23 hanzi-writer@3.5.0 hanzi-writer-data@2
                 npx @puppeteer/browsers install chrome-headless-shell@131.0.6778.204
   Run:          CHROME=<path to chrome-headless-shell> node qa/render/compare.js
   Made for the move to mmx.js (13/12/2026): every case printed "igual". */
const { execSync } = require('child_process');
const ROOT = require('path').join(__dirname, '..', '..');
const OLD = require('os').tmpdir() + '/mmx-old/';
require('fs').mkdirSync(OLD, { recursive: true });
for (const f of ['web/vocab.js', 'web/setup.js', 'setup.md'])
  require('fs').writeFileSync(OLD + require('path').basename(f), execSync(`git -C "${ROOT}" show v0.9.2:skills/mandarinmaxxing/${f}`));
const MODS = __dirname + '/node_modules/';
const puppeteer = require('puppeteer-core'); const fs = require('fs'); const path = require('path');
const REPO = ROOT + '/skills/mandarinmaxxing/';
const CDN = 'https://cdn.jsdelivr.net/gh/aveduardo-br/mandarinmaxxing@v0.9.2/skills/mandarinmaxxing/';
const exe = process.env.CHROME;
function local(url) {
  if (url.startsWith(CDN)) { const p = url.slice(CDN.length);
    if (p === 'web/vocab.js' || p === 'web/setup.js') return OLD + path.basename(p);
    return REPO + p; }
  let m = url.match(/npm\/hanzi-writer@3\.5\.0\/dist\/(.*)$/); if (m) return MODS + 'hanzi-writer/dist/' + m[1];
  m = url.match(/npm\/hanzi-writer-data@[^/]+\/(.*)$/); if (m) return MODS + 'hanzi-writer-data/' + decodeURIComponent(m[1]);
  return null;
}
async function render(browser, html, opts = {}) {
  const page = await browser.newPage(); await page.setViewport({ width: 800, height: 900 });
  const audio = []; await page.setRequestInterception(true);
  page.on('request', r => { const u = r.url();
    if (u.startsWith('about:') || u.startsWith('data:')) return r.continue();
    if (u.includes('mandarinmaxxing-audio')) { audio.push(decodeURIComponent(u.split('/audio/')[1])); return r.respond({ status: 404, body: '' }); }
    if (opts.block && u.includes(opts.block)) return r.respond({ status: 404, body: '' });
    const f = local(u); if (f && fs.existsSync(f)) return r.respond({ status: 200, headers: {'Access-Control-Allow-Origin':'*'}, body: fs.readFileSync(f), contentType: f.endsWith('.js') ? 'application/javascript' : f.endsWith('.json') ? 'application/json' : 'font/woff' });
    console.log('UNMAPPED', u); r.respond({ status: 404, body: '' }); });
  page.on('console', m => { if (m.type() === 'warning' || m.type() === 'error') console.log('  console:', m.text()); });
  await page.setContent('<!doctype html><html><body style="font-family:sans-serif;color:#222">' + html + '</body></html>', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 1500));
  await page.mouse.move(790, 890);
  const shot = await page.screenshot({ fullPage: true });
  for (const el of await page.$$('span[lang="zh-Hans"]')) await el.click();
  await new Promise(r => setTimeout(r, 300));
  const text = await page.evaluate(() => document.body.innerText);
  const dom = await page.evaluate(() => { const s = document.getElementById('mandarinmaxxing-vocab') || document.getElementById('mandarinmaxxing-setup'); if (!s) return '';
    const c = s.cloneNode(true); c.querySelectorAll('svg').forEach(x => x.replaceWith('SVG')); c.querySelectorAll('style').forEach(x => x.remove()); return c.innerHTML.replace(/>\s+</g, '><'); });
  await page.close(); return { shot, text, dom, audio };
}
const rowsOld = (title, rows) => `<section id="mandarinmaxxing-vocab"><h2>${title}</h2><table><thead><tr><th scope="col">Hanzi</th><th scope="col">Pinyin</th><th scope="col">Significado</th></tr></thead><tbody>${rows.map(r => `<tr><td><span lang="zh-Hans">${r[0]}</span></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table></section><script src="${CDN}web/vocab.js"></script>`;
const newBlock = (ids, title, rows) => `<div data-mmx="vocab" data-blocks="${ids}" data-cols="Hanzi|Pinyin|Significado">\n<h2>${title}</h2>\n${rows.map(r => `<p>${r[0]} = ${r[2]}</p>`).join('\n')}\n</div>\n<script src="${CDN}web/mmx.js"></script>`;
const cases = [
  ['HSK 1 aula 13 parte 1', '1-13.1', 'HSK 1 · Aula 13 · Compras e pagamento · parte 1 de 4', [['买','mǎi','comprar'],['东西','dōngxi','coisa'],['店','diàn','loja']]],
  ['HSK 1 aula 1, dois blocos', '1-1.1 1-1.2', 'HSK 1 · Aula 1 · Dizer olá e obrigado · parte 1 de 2', [['你好','nǐ hǎo','olá'],['再见','zàijiàn','tchau'],['谢谢','xièxie','obrigado'],['不客气','bú kèqi','de nada'],['对不起','duìbuqǐ','desculpa'],['没关系','méi guānxi','tudo bem']]],
];
(async () => {
  const browser = await puppeteer.launch({ executablePath: exe, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
  // find HSK 3 lesson with 得 dé (polyphone) and HSK 4 重 for a reading case
  const d3 = {}; eval(fs.readFileSync(REPO + 'web/data/hsk-4.js', 'utf8').replace('window.MMX_DATA', 'globalThis.X').replace('window.MMX_DATA', 'globalThis.X'));
  for (const [ln, blocks] of Object.entries(globalThis.X[4])) blocks.forEach((b, i) => { if (b.some(w => w[0] === '重' || w[0] === '空')) cases.push([`HSK 4 aula ${ln} bloco ${i+1} (leitura)`, `4-${ln}.${i+1}`, `HSK 4 · Aula ${ln}`, b.map(w => [w[0], w[1], 'x'])]); });
  let same = 0;
  for (const [name, ids, title, rows] of cases) {
    const a = await render(browser, rowsOld(title, rows)), b = await render(browser, newBlock(ids, title, rows));
    const eq = Buffer.compare(a.shot, b.shot) === 0, domEq = a.dom === b.dom, audEq = JSON.stringify(a.audio) === JSON.stringify(b.audio);
    if (eq && domEq && audEq) same++;
    console.log(`${name}: tela ${eq ? 'igual' : 'DIFERENTE'}, DOM ${domEq ? 'igual' : 'DIFERENTE'}, áudio ${audEq ? 'igual' : 'DIFERENTE'} ${JSON.stringify(b.audio)}`);
    if (!domEq) { console.log(' old', a.dom.slice(0, 400)); console.log(' new', b.dom.slice(0, 400)); }
  }
  console.log(`${same} de ${cases.length} iguais`);
  // fallback: script loads but data is blocked, and no script at all
  const c = cases[0];
  let f = await render(browser, newBlock(c[1], c[2], c[3]), { block: 'web/data/' }); console.log('sem dados ->', JSON.stringify(f.text)); 
  f = await render(browser, newBlock(c[1], c[2], c[3]), { block: 'web/mmx.js' }); console.log('sem script ->', JSON.stringify(f.text));
  // a line for a word outside the blocks, and a missing line
  f = await render(browser, newBlock('1-13.1', 'T', [['买','','comprar'],['东西','','coisa'],['钱','','dinheiro']])); console.log('linha fora do bloco ->', JSON.stringify(f.text));
  // setup card: old setup.js vs mmx.js
  const md = fs.readFileSync(OLD + 'setup.md', 'utf8'); const blocks = [...md.matchAll(/```html\n([\s\S]*?)```/g)].map(m => m[1]);
  for (const [i, h] of blocks.entries()) {
    const a = await render(browser, h), b = await render(browser, h.replace('web/setup.js', 'web/mmx.js'));
    console.log(`setup modelo ${i+1}: tela ${Buffer.compare(a.shot, b.shot) === 0 ? 'igual' : 'DIFERENTE'}, DOM ${a.dom === b.dom ? 'igual' : 'DIFERENTE'}`);
  }
  await browser.close();
})();
