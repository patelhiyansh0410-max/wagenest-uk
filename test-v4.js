const assert=require('node:assert/strict'),C=require('./core.js');
const base={id:'a',date:'2026-03-28',start:'22:00',end:'06:00',breakMinutes:0,rate:12.5,overtimeMinutes:0,multiplier:1.5};
// Explicit wall-clock convention, not elapsed time across UK DST.
for(const date of ['2026-03-28','2026-10-24']){const s=C.segments({...base,date});assert.equal(s.paidMinutes,480);assert.equal(s.payCents,10000);}
assert.equal(C.segments({...base,overtimeMinutes:480}).payCents,15000);
assert.throws(()=>C.segments({...base,overtimeMinutes:481}));
assert.equal(C.restore(C.backup([base],{})).shifts.length,1);
console.log('PASS: DST wall-clock convention (2), overtime boundary (2), backup roundtrip');
