import fs from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import crypto from 'node:crypto';
import { pathToFileURL } from 'node:url';

const dir = 'data/cepreuni/intensivo-2027-1/';
const source = JSON.parse(fs.readFileSync(dir + 'first-practice.json', 'utf8'));
assert.equal(crypto.createHash('sha256').update(fs.readFileSync(dir + source.file)).digest('hex'), source.sha256);
assert.equal(source.count, 209);
assert.equal(source.reviewedRows, 209);
assert.equal(source.publishedAt, '2026-12-19');
const context = { window: {}, document: { getElementById: () => null }, location: { search: '', pathname: '/ranking' }, URLSearchParams };
vm.runInNewContext(fs.readFileSync('ranking/data/intensivo-2027-1.js', 'utf8'), context);
vm.runInNewContext(fs.readFileSync('ranking/assets/ranking.js', 'utf8'), context);
const data = JSON.parse(JSON.stringify(context.window.UNIVERSE_INTENSIVO_2027_1));
const { weighted, tracks } = context.window.UNIVERSE_RANKING_V5;
assert.equal(new Set(data.rows.map(r => r.code)).size, 209);
assert.equal(data.rows.length, 209);
assert.deepEqual(Object.keys(tracks), ['pre', 'juliaca', 'basic', 'intensivo']);
for (const [i, row] of data.rows.entries()) {
  assert.deepEqual([i + 1, row.code, row.pc1], source.rows[i]);
  assert.equal(weighted(row, tracks.intensivo).average, row.pc1);
  assert.equal(weighted(row, tracks.intensivo).dropped, null);
  assert.equal(row.name, undefined);
}
const expected = data.rows.slice().sort((a, b) => b.pc1 - a.pc1 || a.code.localeCompare(b.code));
assert.deepEqual(expected.slice(0, 3).map(r => [r.code, r.pc1]), [['2625244D', 141.85], ['2625149J', 141.17], ['2625017B', 139.92]]);
assert.equal(expected.at(-1).code, '2625138C');
assert.equal(Math.round(data.rows.reduce((s, r) => s + r.pc1, 0) * 100), 1687419);
assert.equal(fs.readFileSync('ranking.html', 'utf8'), fs.readFileSync('ranking/index.html', 'utf8'));
console.log('PASS: source hash, all 209 codes/scores, own roster, published date, score scale and first-practice ranking.');

if (!process.env.PLAYWRIGHT_MODULE) process.exit(0);
const { chromium } = await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE.replace(/\/$/, '') + '/index.mjs'));
const browser = await chromium.launch({ headless: true, ...(process.env.BROWSER_CHANNEL ? { channel: process.env.BROWSER_CHANNEL } : {}) });
const base = process.env.BASE_URL || 'http://127.0.0.1:8765';
try {
  for (const viewport of [{ width: 1440, height: 1000 }, { width: 390, height: 844 }]) {
    const page = await browser.newPage({ viewport });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(base + '/ranking/?sede=intensivo', { waitUntil: 'networkidle' });
    await page.locator('[data-v="intensivo"][aria-pressed="true"]').waitFor();
    assert.equal(await page.locator('#p-c [data-k="track"]').count(), 4);
    assert.match(await page.locator('#p-c .count').innerText(), /209/);
    assert.equal(await page.locator('#p-c .row').first().getAttribute('data-code'), '2625244D');
    assert.equal(await page.locator('#updated').innerText(), '19 dic 2026');
    assert.match(await page.locator('#source').getAttribute('href'), /RESULTADOS-1PC-VERANO-ADM2027-1.pdf$/);
    assert.match(await page.locator('#steps').innerText(), /1 evaluación publicada · Intensivo de Verano 2027-1/);
    assert.equal(await page.locator('#steps li').count(), 1);
    assert.equal(await page.locator('#cd').isHidden(), true);
    assert.equal(await page.locator('#p-c input[type="search"]').getAttribute('placeholder'), 'Busca tu código');
    assert.ok(await page.locator('[data-v="intensivo"]').evaluate(el => {
      const box = el.getBoundingClientRect(), parent = el.parentElement.getBoundingClientRect();
      return box.left >= parent.left - 1 && box.right <= parent.right + 1;
    }), 'The selected Intensivo filter is visible, including on mobile');
    if (process.env.SCREENSHOT_DIR) {
      await page.evaluate(() => scrollTo(0, 0));
      await page.screenshot({ path: process.env.SCREENSHOT_DIR + '/intensivo-overview-' + viewport.width + '.png', fullPage: false });
    }
    const ds = await page.evaluate(() => window.UNIVERSE_RANKING_V5.current('intensivo'));
    assert.deepEqual(ds.rows.map(r => [r.code, r.avg, r.place, r.prevPlace]), expected.map((r, i) => [r.code, r.pc1, i + 1, null]));
    assert.ok(Math.abs(ds.mean - 16874.19 / 209) < 1e-10);
    const pdf = await page.request.get(base + await page.locator('#source').getAttribute('href'));
    assert.equal(pdf.status(), 200);
    assert.equal(crypto.createHash('sha256').update(await pdf.body()).digest('hex'), source.sha256);
    while (await page.locator('#p-c .more').isVisible()) await page.locator('#p-c .more').click();
    assert.equal(await page.locator('#p-c .row').count(), 209);
    const input = page.locator('#p-c input[type="search"]');
    await input.fill('2625001G');
    await page.waitForFunction(() => document.querySelectorAll('#p-c .row').length === 1);
    await page.locator('#p-c .row').click();
    if (viewport.width >= 980 && await page.locator('#res-c').isHidden()) await page.locator('#p-c .row').click();
    await page.locator('#res-c:visible').waitFor();
    assert.match(await page.locator('#res-c').innerText(), /84\.260/);
    assert.equal(await page.locator('#res-c .ex li').count(), 1);
    assert.equal(await page.locator('#res-c [data-s="dropped"]').count(), 0);
    assert.match(await page.locator('#res-c').innerText(), /Intensivo/);
    assert.match(page.url(), /sede=intensivo.*q=2625001G/);
    if (process.env.SCREENSHOT_DIR) await page.screenshot({ path: process.env.SCREENSHOT_DIR + '/intensivo-' + viewport.width + '.png', fullPage: false });
    await page.locator('#res-c [data-close]').click();
    await page.locator('#p-c .clear').click();
    await page.locator('[data-v="basic"]').click();
    assert.match(page.url(), /sede=basico/);
    assert.match(await page.locator('#source').getAttribute('href'), /puntajes\.admision\.uni\.edu\.pe/);
    assert.equal((await page.evaluate(() => window.UNIVERSE_RANKING_V5.current('basic'))).max, 20);
    await page.locator('[data-v="pre"]').click();
    assert.equal(new URL(page.url()).search, '');
    assert.equal(await page.locator('#steps li').count(), 10);
    await page.locator('[data-v="juliaca"]').click();
    assert.match(page.url(), /sede=juliaca/);
    await page.locator('[data-v="intensivo"]').click();
    assert.equal(await page.locator('#p-c .row').first().getAttribute('data-code'), '2625244D');
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'No page overflow');
    assert.deepEqual(errors, []);
    console.log(`PASS: ${viewport.width}px direct link, 209 ranked rows, pagination, lookup/detail, source PDF, track isolation and no browser errors.`);
    await page.close();
  }
} finally {
  await browser.close();
}
