import assert from 'node:assert/strict';
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import {EXAMS, grade} from '../simulacrosuni/exams.js';
import KEYS from '../functions/sim-keys.js';
import P from '../simulacrosuni/data/intensivo-2027-1/pc1-p.js';
import Q from '../simulacrosuni/data/intensivo-2027-1/pc1-q.js';

const e=EXAMS.find(e=>e.id==='intensivo-2027-1');
const prepare=d=>({...d,answers:[...atob(d.key)].reverse(),sectionOf:i=>d.sections.find(s=>i+1>=s[1]&&i+1<=s[2])});
const source={P:prepare(P),Q:prepare(Q)};
for(const [v,d] of Object.entries(source)){
  const t=e.tests.find(t=>t.type===v);
  assert.equal(t.count,52);assert.equal(t.minutes,180);
  assert.equal(d.questions.length,52);assert.equal(d.answers.length,52);
  assert.deepEqual(KEYS[e.id+'/'+t.id].sections,d.sections);
  assert.equal(KEYS[e.id+'/'+t.id].key,d.key,'API and page use the same answer key');
  assert.equal(grade(d,t,{answers:{}}).score,18.2);
  assert.equal(grade(d,t,{answers:Object.fromEntries(d.answers.map((a,i)=>[i,a]))}).score,150);
  assert.equal(grade(d,t,{answers:Object.fromEntries(d.answers.map((a,i)=>[i,a==='A'?'B':'A']))}).score,0);
  assert.equal(grade(d,t,{answers:{0:d.answers[0],4:d.answers[4]}}).score,22.54);
  for(const [i,q] of d.questions.entries()){
    assert.equal(d.answers[i],source.P.answers[q.sourceQuestionP-1],'P/Q key follows the same original question');
    assert.equal(q.o.length,5);
    assert.ok(!q.solution&&!q.development&&!q.explanation);
    assert.ok(q.q.trim().length>15&&!q.scan,'Native text rather than a whole-question scan');
    assert.ok(q.o.every(o=>typeof o==='string'&&o.trim()),'Five transcribed alternatives');
    for(const [,id] of q.q.matchAll(/\[\[fig:(\w+)\]\]/g))assert.ok(d.svgs[id]?.includes('<svg'),'Separate diagram exists');
  }
}
assert.equal(source.P.answers[3],'E');assert.equal(source.Q.answers[1],'E');
assert.equal(Object.keys(P.svgs).length,10);
console.log('PASS: 52 native questions in P/Q order, 260 alternatives, 10 separate diagrams, keys-only data, grading and API keys.');
if(!process.env.PLAYWRIGHT_MODULE)process.exit(0);
const {chromium}=await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE.replace(/\/$/,'')+'/index.mjs'));
const base=process.env.UNIVERSE_TEST_URL||'http://127.0.0.1:8766';
const browser=await chromium.launch({headless:true,channel:'msedge'});
const context=await browser.newContext({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
await context.route('**/*',r=>{
  const u=new URL(r.request().url());
  if(u.origin!==base)return u.hostname==='cdn.jsdelivr.net'&&u.pathname.startsWith('/npm/katex@0.16.11/dist/')?r.continue():r.abort();
  if(u.pathname.startsWith('/api/'))return r.fulfill({contentType:'application/json',body:'{"top":[],"attempts":[]}'});
  return r.continue();
});
const page=await context.newPage(),errors=[],missing=[];
page.on('pageerror',e=>errors.push(e.message));
page.on('response',r=>{if(r.status()===404&&r.url().startsWith(base)&&!r.url().includes('/api/'))missing.push(r.url())});
fs.mkdirSync(new URL('../tmp/',import.meta.url),{recursive:true});
try{
  await page.goto(base+'/simulacrosuni/');
  const group=page.locator('.sx-group').filter({has:page.locator('#g-intensivo-2027-1')});
  assert.equal(await group.locator('[data-act=start]').count(),2);
  assert.equal(await group.locator('[data-font=peace]').count(),2,'Uses the current Intensivo cover style');
  await group.scrollIntoViewIfNeeded();
  await page.waitForFunction(()=>[...document.querySelectorAll('[data-exam="intensivo-2027-1"]')].every(el=>getComputedStyle(el.closest('.sx-card')).opacity==='1'));
  await group.screenshot({path:new URL('../tmp/pc1-current-list.png',import.meta.url).pathname.replace(/^\/([A-Z]:)/,'$1')});
  await page.locator('[data-exam=intensivo-2027-1][data-test=pc1-p]').click();
  await page.locator('dialog [value=yes]').click();
  await page.waitForSelector('[data-card]');
  assert.match(page.url(),/#intensivo-2027-1\/pc1-p/);
  await page.locator('[data-letter=B]').click();
  await page.locator('[data-act=next]').click();
  await page.locator('[data-letter=E]').click();
  await page.reload();await page.waitForSelector('[data-card]');
  assert.equal(await page.locator('[data-letter=E]').getAttribute('aria-checked'),'true','Saved P attempt resumes');
  for(let i=0;i<52;i++){
    await page.locator('[data-go="'+i+'"]').click();
    assert.equal(await page.locator('[data-card] .sx-otext').count(),5);
    assert.equal(await page.locator('[data-card] img').count(),0,'Only diagrams are extracted, not whole questions');
    assert.equal(await page.locator('[data-card] .katex-error').count(),0);
  }
  await page.locator('[data-act=finish]').first().click();
  assert.match(await page.locator('dialog').innerText(),/17,5 puntos en blanco/);
  await page.locator('dialog [value=yes]').click();
  await page.waitForSelector('.sx-score');
  assert.equal(await page.locator('.sx-big b').innerText(),'20,96');
  assert.equal(await page.locator('.sx-card--review').count(),52);
  assert.equal(await page.locator('#sx-q4 [data-letter=E].is-key').count(),1);
  await page.locator('.sx-again a').click();
  await page.locator('[data-exam=intensivo-2027-1][data-test=pc1-q]').click();
  await page.locator('dialog [value=yes]').click();await page.waitForSelector('[data-card]');
  assert.equal(await page.locator('#sx [data-count]').innerText(),'0/52','Q starts independently of P');
  for(let i=0;i<52;i++){
    await page.locator('[data-go="'+i+'"]').click();
    assert.equal(await page.locator('[data-card] .sx-otext').count(),5);
    assert.equal(await page.locator('[data-card] .katex-error').count(),0);
  }
  await page.locator('[data-go="19"]').click();
  await page.screenshot({path:new URL('../tmp/pc1-current-desktop.png',import.meta.url).pathname.replace(/^\/([A-Z]:)/,'$1'),fullPage:true});
  await page.setViewportSize({width:390,height:844});
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'No mobile horizontal overflow');
  assert.equal(await page.locator('.sx-opts [role=radio]').count(),5);
  assert.ok(await page.locator('.sx-stem .katex').count()>0,'Math uses the same renderer as the other tests');
  await page.screenshot({path:new URL('../tmp/pc1-current-mobile.png',import.meta.url).pathname.replace(/^\/([A-Z]:)/,'$1'),fullPage:true});
  await page.evaluate(()=>{const k='universe-admission-exams-v1',s=JSON.parse(localStorage.getItem(k));s['intensivo-2027-1']['pc1-q'].start=Date.now()-10801000;localStorage.setItem(k,JSON.stringify(s));});
  await page.reload();await page.waitForSelector('.sx-score');
  assert.match(await page.locator('.sx-when').innerText(),/Se acabó el tiempo/);
  assert.equal(await page.locator('.sx-big b').innerText(),'18,2');
  await page.locator('[data-act=retake]').click();await page.locator('dialog [value=yes]').click();
  await page.locator('[data-exam=intensivo-2027-1][data-test=pc1-q][data-act=start]').waitFor();
  await page.goto(base+'/simulacrosuni.html');
  await page.locator('#g-intensivo-2027-1').waitFor();
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Mobile catalog fits');
  assert.equal(await page.locator('[data-exam=intensivo-2026-1][data-test=pc1]').count(),1,'Existing Intensivo retained');
  assert.deepEqual(errors,[]);assert.deepEqual([...new Set(missing)],[]);
  console.log('PASS: current /simulacrosuni UI, P/Q cards, native text/options/math, separate figures, persistence, keys-only review, mobile, expiry, retake and prior exams.');
}finally{await browser.close();}
