#!/usr/bin/env node
/* Browser tests for the v4 expanded study analytics (Nov 29 2026). Needs Playwright with Chromium.   node scripts/test-usage-analytics.js
   1. Client (app/app.js USG module), on a copy of the app with a small test hook added: nothing is counted or sent without consent; the
      expanded counters need the person's own Share choice; DrugBugLifecycle "inactive"/"background" bank the time and pause the clock,
      "active"/"foreground" resume without counting the gap; opting out drops everything.
   2. Dashboard (instructor/index.html): the four new sections draw from daily rows and the struggle report, with no overflow at 390 px. */
"use strict";
const fs = require("fs"), path = require("path"), os = require("os");
let pw; try { pw = require("playwright"); } catch (e) { pw = require("/opt/node-tools/node_modules/playwright"); }
const { chromium } = pw;
const ROOT = path.resolve(__dirname, ".."), TMP = fs.mkdtempSync(path.join(os.tmpdir(), "usage-test-"));
fs.cpSync(path.join(ROOT, "app"), path.join(TMP, "app"), { recursive: true });
fs.cpSync(path.join(ROOT, "instructor"), path.join(TMP, "instructor"), { recursive: true });
{ const f = path.join(TMP, "app", "app.js"); let s = fs.readFileSync(f, "utf8"); const e = s.lastIndexOf("\n})();");
  s = s.slice(0, e) + "\nwindow.__u={USG:USG,usgFlush:usgFlush,usgActCredit:usgActCredit,usgX:usgX,xSet:xSet,xRec:xRec,usgXOn:usgXOn,usgOn:usgOn,store:store,myX:myX,evTimed:evTimed,xAskCard:xAskCard,xAnalyticsView:xAnalyticsView};" + s.slice(e); fs.writeFileSync(f, s); }
{ const f = path.join(TMP, "instructor", "index.html"); let h = fs.readFileSync(f, "utf8"); const e = h.lastIndexOf("\n})();");
  h = h.slice(0, e) + "\nwindow.__ins={drawX:drawX,drawStruggle:drawStruggle,setS:function(r,e){STRUG=r;STRUG_ERR=e||''},setQB:function(q){QB=q}};" + h.slice(e); fs.writeFileSync(f, h); }
let failed = 0;
const ok = (c, m) => { console.log((c ? "PASS " : "FAIL ") + m); if (!c) failed++; };
async function boot(b,{agree=true,xs=null}={}){
  const p=await (await b.newContext({viewport:{width:430,height:932}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(({agree,xs})=>{window.__DRUGBUG_SKIP_DISC=true;window.__sent=[];
    const of=window.fetch;window.fetch=function(u,o){const s=String(u);if(/usagePing|qTally|assentLog|usageForget|sitePing/.test(s)){window.__sent.push([s.split('/').pop(),o&&o.body?JSON.parse(o.body):null]);return Promise.resolve(new Response(JSON.stringify({result:{ok:true}}),{status:200,headers:{'Content-Type':'application/json'}}))}if(/^https?:/.test(s)&&!/127\.0\.0\.1/.test(s))return Promise.reject(new TypeError('Failed to fetch'));return of.apply(this,arguments)};
    try{new MutationObserver(()=>{document.querySelectorAll('#otanews,#accdlg,#secwin,.secwin,#hvintro,#sbdlg').forEach(x=>x.remove())}).observe(document,{childList:true,subtree:true})}catch(e){}
    if(sessionStorage.getItem('s'))return;sessionStorage.setItem('s','1');const set=(k,v)=>localStorage.setItem('drugbug:'+k,JSON.stringify(v));
    if(agree){set('agree',{v:'2026-11-20',age:'adult',ts:1800000000001});set('statsOpt',{on:true,v:4,ts:Date.now()});}
    set('welcome',1);set('tourV',999);set('sbIntro',1);set('hive',1);set('theme','dark');set('lastLevel','paramedic');set('hvIntro',{home:1,learn:1,practice:1,rush:1});
    if(xs)set('xstats',xs);
    set('progress',{earned:0,spent:0,owned:[],avatar:'emperor-dragonfly',drugs:{},xp:100,days:{},streak:0,role:'paramedic',startLevel:'paramedic'});
  },{agree,xs});
  await p.route('https://drugbugapp.com/**',async r=>{const u=new URL(r.request().url());let f=TMP+'/app'+u.pathname.replace(/^\/app/,'');if(f.endsWith('/'))f+='index.html';const fs=require('fs');if(!fs.existsSync(f))return r.fulfill({status:404,body:''});const ext=f.split('.').pop();r.fulfill({body:fs.readFileSync(f),contentType:{html:'text/html',js:'text/javascript',css:'text/css',json:'application/json',png:'image/png'}[ext]||'application/octet-stream'})});
  await p.goto('https://drugbugapp.com/app/index.html');await p.waitForTimeout(3500);return {p,errs};
}
(async()=>{const b=await chromium.launch();

 // 1. no consent: nothing counted or queued
 {const {p,errs}=await boot(b,{agree:false});
  const r=await p.evaluate(()=>{const u=window.__u;u.usgX('ax','print');u.USG.lastAct=Date.now()-60000;document.dispatchEvent(new Event('pointerdown'));u.usgFlush(true);return {on:u.usgOn(),xon:u.usgXOn(),pend:u.store('usgPend'),myX:u.store('myX'),sent:window.__sent.filter(x=>x[0]==='usagePing').length}});
  ok(!r.on&&!r.xon&&!r.pend&&!r.myX&&r.sent===0,'no consent (usgOn false): nothing queued, counted or sent '+JSON.stringify(r));ok(!errs.length,'no page errors '+errs[0]);await p.close();}
 // 2. basic consent only: prompt shown, payload has no x
 {const {p}=await boot(b);
  const card=await p.evaluate(()=>window.__u.xAskCard());ok(/Share/.test(card)&&/Don’t share/.test(card),'the one-time choice card is offered with equal buttons');
  await p.evaluate(()=>{const u=window.__u;u.usgX('ax','print');u.USG.lastAct=Date.now()-30000;document.dispatchEvent(new Event('pointerdown'));u.USG.sentAt=0;u.usgFlush(true)});await p.waitForTimeout(300);
  const sent=await p.evaluate(()=>window.__sent.filter(x=>x[0]==='usagePing').map(x=>x[1]));
  ok(sent.length>=1&&sent.every(d=>!d.data.x&&d.data.optin.x===0),'basic only: reports carry no expanded fields (optin.x = 0)');await p.close();}
 // 3. Share: dwell by screen, pause on inactive/background, resume on active/foreground
 {const {p}=await boot(b,{xs:{on:true,v:4,ts:Date.now(),src:'test'}});
  const r=await p.evaluate(()=>{const u=window.__u,U=u.USG;const out={};
    out.xon=u.usgXOn();const key=(function(){return 'home'})();
    const poke=()=>document.dispatchEvent(new Event('pointerdown'));
    U.lastAct=Date.now()-40000;poke();out.d1=Math.round(U.dwMs.home/1000);
    U.lastAct=Date.now()-10000;window.DrugBugLifecycle('inactive');out.pausedA=U.paused;out.d2=Math.round(U.dwMs.home/1000);   // banks 10 s then pauses
    U.lastAct=Date.now()-170000;poke();out.d3=Math.round(U.dwMs.home/1000);                                                   // paused: no credit
    out.evt=u.evTimed();
    window.DrugBugLifecycle('active');out.pausedB=U.paused;out.lastActFresh=Date.now()-U.lastAct<500;poke();out.d4=Math.round(U.dwMs.home/1000);
    U.lastAct=Date.now()-5000;window.DrugBugLifecycle('background');out.bgPaused=U.paused;out.d5=Math.round(U.dwMs.home/1000);
    out.bgSent=(window.__sent.filter(x=>x[0]==='usagePing').map(x=>x[1].data.x&&x[1].data.x.dw&&x[1].data.x.dw.home).filter(Boolean).pop());window.DrugBugLifecycle('foreground');out.fgPaused=U.paused;
    return out});
  ok(r.xon,'Share chosen: expanded analytics on');
  ok(r.d1===40,'active time is credited to the screen in use ('+r.d1+'s)');
  ok(r.pausedA===true&&r.d2===50,'inactive banks the time so far, then pauses ('+r.d2+'s)');
  ok(r.d3===50,'while paused, nothing is credited even after a long idle gap');
  ok(r.evt===false,'evTimed is false while paused');
  ok(r.pausedB===false&&r.lastActFresh&&r.d4===50,'active clears the pause and resets lastAct, so the gap is never counted');
  ok(r.bgPaused===true&&r.bgSent===55&&r.fgPaused===false,'background banks the last seconds, sends the report, pauses; foreground resumes ('+r.bgSent+'s sent)');
  // feature counters + flush payload
  const pay=await p.evaluate(async()=>{const u=window.__u;u.usgX('ax','print');u.usgX('ax','share');u.usgX('qz','s_practice');u.usgX('qz','c_practice');u.usgX('er','net_fail');u.usgX('ds','cardio',2);
    u.store('usgPend',null);u.USG.busy=false;u.USG.sentAt=0;u.usgFlush(true);await new Promise(r=>setTimeout(r,400));return window.__sent.filter(x=>x[0]==='usagePing').map(x=>x[1].data).pop()});
  ok(pay&&pay.x&&pay.x.ax.print===1&&pay.x.ax.share===1&&pay.x.qz.s_practice===1&&pay.x.er.net_fail===1&&pay.x.ds.cardio===2&&pay.optin.x===4,'the report carries the expanded counters and optin.x = 4 '+JSON.stringify(pay&&pay.x));
  const txt=JSON.stringify(pay.x);ok(!/[A-Z]/.test(txt.replace(/"/g,'')),'only lowercase keys and numbers in the expanded payload');
  const view=await p.evaluate(()=>window.__u.xAnalyticsView());ok(/Time on each screen/.test(view)&&/Print \/ share \/ export/.test(view),'"Your analytics" lists every new counter');
  // 4. opt out: counters dropped and nothing sent
  await p.evaluate(()=>{const u=window.__u;u.usgX('ax','print');u.xSet(false,'test');u.store('usgPend',null);u.USG.busy=false});
  const after=await p.evaluate(async()=>{const u=window.__u;const n0=window.__sent.filter(x=>x[0]==='usagePing').length;u.usgX('ax','print');u.USG.lastAct=Date.now()-20000;document.dispatchEvent(new Event('pointerdown'));u.USG.sentAt=0;u.usgFlush(true);await new Promise(r=>setTimeout(r,400));const all=window.__sent.filter(x=>x[0]==='usagePing').map(x=>x[1].data);return {xon:u.usgXOn(),myX:u.store('myX').ax,fresh:all.slice(n0),n0}});
  ok(!after.xon&&after.fresh.every(d=>!d.x&&d.optin.x===0)&&after.myX.print===2,'after Don’t share: no expanded fields are sent');await p.close();}

 // ---- dashboard ----

 for(const [w,h,name] of [[1440,1000,'d'],[390,900,'m']]){
 const p=await (await b.newContext({viewport:{width:w,height:h}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.route(/^https?:\/\/(?!127)/,r=>r.abort());
 await p.goto('file://'+TMP+'/instructor/index.html');await p.waitForTimeout(1500);
 /* qbank.json is no longer on the public site (Sprint 1): two stand-in questions are enough for these charts */ const QBJ={qeepgl6:['A 58-year-old man has crushing chest pain. Which medication should the EMT give first?','Chewable aspirin',['a','b','c'],'','aspirin','emt'],qjg1txw:['The primary reason aspirin is given in suspected ACS is to:','Prevent platelets from clumping',['a','b','c'],'','aspirin','emt']};const r=await p.evaluate((QBJ)=>{
  document.getElementById('vApp').classList.remove('hide');['vSign','vNo'].forEach(i=>{const e=document.getElementById(i);if(e)e.classList.add('hide')});
  const rows=[];const sys=['cardio','airway','neuro','pain','resp','shock'];
  for(let i=0;i<30;i++){const heat={};for(let d=0;d<7;d++)for(let h=7;h<23;h++)heat[d+('0'+h).slice(-2)]=Math.round((h>=19&&h<=22?900:h>=12&&h<=14?500:150)*(d===0||d===6?0.6:1)*(1+Math.sin(i+h)/4));
   rows.push({day:'2026-11-'+('0'+(i%28+1)).slice(-2),dau:40+i,plat:{web:20+i%5,ios:30},cl:{sec:8000+i*50,sess:90,dau:30,heat,x:{n:25,dau:12,dw:{registry:900,rush:700,session:500,home:300,stats:120},ds:{cardio:30,airway:22,neuro:14,pain:9,other:3},ax:{print:2,share:1,export:1},qz:{s_practice:20,c_practice:14,s_exam:6,c_exam:3},rs:{runs:6,done:11},er:{signin_fail:1,net_fail:2,net_timeout:1}}}});}
  const q=document.createElement('div');
  window.__ins.setS({ranked:3,slowest:[{id:'qeepgl6',n:120,avgSec:62,slowPct:55.2},{id:'qjg1txw',n:90,avgSec:48,slowPct:40}],mostMissed:[{id:'qeepgl6',n:120,missPct:71.4}],hardestFirstTry:[{id:'qjg1txw',n:80,firstMissPct:66.7}]});
  return Promise.resolve(QBJ).then(j=>{window.__ins.setQB(j);window.__ins.drawX({totals:{active7:120,active30:340}},rows,30);
   return {kpis:document.getElementById('xKpis').innerText.replace(/\n/g,' | '),heat:document.querySelectorAll('#xHeat .xhr span').length,dw:document.getElementById('xDw').innerText.slice(0,80),ds:document.getElementById('xDs').innerText.slice(0,60),qz:document.getElementById('xQz').innerText.replace(/\n/g,' ').slice(0,120),err:document.getElementById('xErr').innerText.replace(/\n/g,' | ').slice(0,200),slow:document.getElementById('xSlow').innerText,sw:[...document.querySelectorAll('#vApp *')].filter(e=>e.closest('.tblwrap')?false:e.getBoundingClientRect().right>innerWidth+2).length}})},QBJ);
  console.log(name,JSON.stringify(r));
  ok(r.heat===168,'heat map has 7 x 24 cells');ok(/Average session/.test(r.kpis)&&/min/.test(r.kpis),'KPIs render');ok(/Registry|Medications/i.test(r.dw)||/rush/i.test(r.dw),'screen time ranks render');ok(/Cardiology/.test(r.ds),'drug sheets are grouped by body system names');
  ok(/practice/i.test(r.qz)&&/not finished/.test(r.qz),'quiz drop-off renders');ok(/Sign-in failures/.test(r.err),'health tiles render');ok(/62 s/.test(r.slow),'struggle table renders');ok(!errs.length,'no page errors '+(errs[0]||''));
  if(name==='m')ok(r.sw===0,'nothing in the dashboard sections runs past the 390 px screen ('+r.sw+' elements)');
  const box=await p.$('#xKpis');await box.scrollIntoViewIfNeeded();
  await p.evaluate(()=>{document.getElementById('xKey').scrollIntoView()});await p.screenshot({path:path.join(TMP,'dash-'+name+'.png'),fullPage:false});
  await p.close();}

 await b.close();
 process.exit(failed ? 1 : 0); })().catch((e) => { console.error(e); process.exit(1); });
