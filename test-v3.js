const assert=require('node:assert/strict');const C=require('./core.js');
const base={id:'a',date:'2026-11-30',start:'22:00',end:'06:00',breakMinutes:60,breakStart:120,rate:12,overtimeMinutes:120,multiplier:1.5,note:'=SUM(1,2)'};
const s=C.segments(base);assert.equal(s.paidMinutes,420);assert.equal(s.payCents,9600);assert.equal(s.pieces.reduce((n,p)=>n+p.payCents,0),9600);assert.equal(s.pieces[0].payCents,2400);assert.equal(s.pieces[1].payCents,7200);
assert.equal(C.period([base],'2026-11-30','2026-11-30').payCents,2400);assert.equal(C.period([base],'2026-12-01','2026-12-01').payCents,7200);
assert.throws(()=>C.normalize({...base,breakStart:500}),/Break start/);
assert.ok(C.csvSafe('=SUM(1,2)').startsWith('"\'='));
const old=JSON.stringify({app:'WageNest UK',version:2,shifts:[base],settings:{rate:12,breakMinutes:0,multiplier:1.5}});assert.equal(C.restore(old).shifts.length,1);
const other={...base,rate:15};assert.equal(C.restorePlan([base],[other],'skip').shifts[0].rate,12);assert.equal(C.restorePlan([base],[other],'replace').shifts[0].rate,15);assert.equal(C.restorePlan([base],[other],'duplicate').shifts.length,2);
for(let i=0;i<100;i++){const r={...base,id:String(i),rate:11.11,breakMinutes:i%40,breakStart:null,overtimeMinutes:i%100};const seg=C.segments(r);assert.equal(seg.pieces.reduce((n,p)=>n+p.payCents,0),seg.payCents);}
console.log('PASS: precise midnight overtime allocation, break placement, reporting, V2 restore, conflict policies, CSV safety, 100 rounding cases');
