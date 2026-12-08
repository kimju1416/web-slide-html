// 웹 슬라이드 덱 점검 — node scripts/check.cjs 덱.html [캡처폴더]
// 콘솔 오류, 남은 {{자리표시자}}, 무대(1280×720) 밖으로 나간 글, 사진·영상 안 뜸, 사진 600KB·영상 4MB 넘음,
// 그리고 «빈 곳»: 위아래로 170px 넘게 비었거나 가로로 400px 넘게 빈 장(표지·파트 표지·엔딩은 제외).
// 캡처폴더를 주면 모든 장을 찍고 한 장짜리 모아 보기(sheet.png)도 만든다 — 반드시 눈으로 본다.
const fs = require('fs'), path = require('path');
function req(name) {
  const tries = [process.env.PW, 'C:/Users/USER/Downloads/teacherdesk2/node_modules/playwright', name].filter(Boolean);
  for (const t of tries) { try { return require(t); } catch (e) {} }
  console.error('playwright를 찾지 못함 — PW 환경변수에 .../node_modules/playwright 경로를 준다'); process.exit(1);
}
const { chromium } = req('playwright');
const [file, out] = process.argv.slice(2);
if (!file) { console.log('사용: node scripts/check.cjs 덱.html [캡처폴더]'); process.exit(1); }
const abs = path.resolve(file), root = path.dirname(abs), issues = [], warns = [];
const html = fs.readFileSync(abs, 'utf8').replace(/<!--[\s\S]*?-->/g, '').replace(/\/\*[\s\S]*?\*\//g, '');
const left = html.replace(/<!--[\s\S]*?-->/g, '').match(/\{\{[A-Z0-9_]+\}\}/g);
if (left) issues.push('남은 자리표시자 ' + [...new Set(left)].slice(0, 8).join(' '));
if (/user-scalable=no|maximum-scale/.test(html)) issues.push('뷰포트에 user-scalable=no/maximum-scale — 핀치 줌이 막힌다');
for (const f of new Set([...html.matchAll(/(?:src|poster)="((?!https?:|data:)[^"]+\.(?:jpe?g|png|webp|gif|mp4|webm))"/gi)].map(m => m[1]))) {
  const p = path.join(root, f);
  if (!fs.existsSync(p)) { issues.push('파일 없음 ' + f); continue; }
  const kb = fs.statSync(p).size / 1024, vid = /\.(mp4|webm)$/i.test(f);
  if (vid ? kb > 4096 : kb > 600) warns.push(`용량 큼 ${f} ${Math.round(kb)}KB (사진 600KB·영상 4MB 아래로 — python scripts/media.py)`);
}
(async () => {
  const b = await chromium.launch(), pg = await b.newPage({ viewport: { width: 1280, height: 720 } });
  const errs = [];
  pg.on('console', m => m.type() === 'error' && errs.push(m.text())); pg.on('pageerror', e => errs.push(String(e)));
  pg.on('response', r => r.status() >= 400 && errs.push(r.status() + ' ' + r.url()));
  await pg.goto('file:///' + abs.replace(/\\/g, '/'), { waitUntil: 'load' }); await pg.waitForTimeout(1200);
  const n = await pg.evaluate(() => document.querySelectorAll('#stage > .slide').length);
  if (out) fs.mkdirSync(out, { recursive: true });
  for (let i = 0; i < n; i++) {
    await pg.evaluate(i => goto(i), i); await pg.waitForTimeout(1400);
    const r = await pg.evaluate(i => {
      const s = document.querySelectorAll('#stage > .slide')[i], res = { over: [], gapV: 0, gapH: 0, free: false, media: [] };
      const sr = s.getBoundingClientRect(), k = sr.width / 1280;
      res.free = i === 0 || s.classList.contains('part-hero') || s.hasAttribute('data-free') || !!s.querySelector('h1');
      const boxes = [];
      s.querySelectorAll('*').forEach(e => {
        if (e.closest('.foot,.pageno,.caption')) return;
        const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden') return;
        const rc = e.getBoundingClientRect(); if (!rc.width || !rc.height) return;
        const x0 = (rc.left - sr.left) / k, y0 = (rc.top - sr.top) / k, x1 = (rc.right - sr.left) / k, y1 = (rc.bottom - sr.top) / k;
        const visual = /^(IMG|VIDEO|SVG|CANVAS)$/i.test(e.tagName) || e.classList.contains('card') || e.classList.contains('bar') || [...e.childNodes].some(c => c.nodeType === 3 && c.textContent.trim());
        if (e.classList.contains('intro-img') || e.classList.contains('shade')) return;   // 배경은 «내용»으로 안 친다
        if ((x1 > 1282 || y1 > 722) && [...e.childNodes].some(c => c.nodeType === 3 && c.textContent.trim())) res.over.push(e.tagName.toLowerCase() + '.' + (String(e.className).split(' ')[0] || '') + ' ' + Math.round(x1) + 'x' + Math.round(y1));
        if (visual && x1 > 0 && y1 > 0 && x0 < 1280 && y0 < 720) boxes.push([Math.max(0, x0), Math.max(0, y0), Math.min(1280, x1), Math.min(720, y1)]);
      });
      s.querySelectorAll('img').forEach(im => { if (!im.complete || !im.naturalWidth) res.media.push('이미지 안 뜸 ' + im.getAttribute('src')); });
      const gap = (iv, lo, hi) => { iv.sort((a, b) => a[0] - b[0]); let g = 0, at = lo; for (const [a, b] of iv) { if (a > at) g = Math.max(g, a - at); at = Math.max(at, b); } return Math.max(g, hi - at); };
      res.gapV = Math.round(gap(boxes.map(b => [b[1], b[3]]), 54, 666));
      const mid = boxes.filter(b => b[3] > 200 && b[1] < 600 && (b[3] - b[1]) > 12);
      res.gapH = Math.round(gap(mid.map(b => [b[0], b[2]]), 64, 1216));
      return res;
    }, i);
    const tag = (i + 1) + '장';
    r.over.forEach(o => issues.push(tag + ' 무대 밖 ' + o));
    r.media.forEach(m => issues.push(tag + ' ' + m));
    if (!r.free && r.gapV > 170) warns.push(`${tag} 빈 곳: 위아래로 ${r.gapV}px 비었음 — 카드를 늘리거나(.split-v) 내용을 더하거나 글을 키운다`);
    if (!r.free && r.gapH > 400) warns.push(`${tag} 빈 곳: 가로로 ${r.gapH}px 비었음 — .gauto로 칸을 나누거나 사진 반쪽(.split)을 쓴다`);
    if (out) await pg.screenshot({ path: path.join(out, 's' + String(i + 1).padStart(2, '0') + '.png') });
  }
  // 동작: 다음 장으로 넘어가는지
  await pg.evaluate(() => goto(0)); await pg.keyboard.press('ArrowRight'); await pg.waitForTimeout(300);
  if (n > 1 && (await pg.evaluate(() => location.hash)) !== '#2') issues.push('→ 키로 다음 장에 안 넘어감');
  errs.forEach(e => issues.push('콘솔 ' + e));
  console.log('장 수 ' + n);
  if (warns.length) console.log('주의 ' + warns.length + '건\n- ' + warns.join('\n- '));
  console.log(issues.length ? '문제 ' + issues.length + '건\n- ' + issues.join('\n- ') : '문제 없음');
  if (out) {
    try {
      const shots = fs.readdirSync(out).filter(f => /^s\d+\.png$/.test(f)).sort();
      const sheet = await b.newPage({ viewport: { width: 1280, height: 400 } });
      const cells = shots.map(f => `<img src="data:image/png;base64,${fs.readFileSync(path.join(out, f)).toString('base64')}" style="width:100%;display:block;border:1px solid #333">`).join('');
      await sheet.setContent(`<body style="margin:0;background:#fff;display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:8px">${cells}</body>`);
      await sheet.waitForTimeout(500); await sheet.screenshot({ path: path.join(out, 'sheet.png'), fullPage: true });
      console.log('캡처 → ' + out + ' (sheet.png = 모아 보기)');
    } catch (e) { console.log('모아 보기 실패: ' + e.message); }
  }
  await b.close(); process.exit(issues.length ? 2 : 0);
})();
