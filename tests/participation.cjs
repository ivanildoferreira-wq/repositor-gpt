const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const context=vm.createContext({});
vm.runInContext(fs.readFileSync('apps-script/Code.gs','utf8'),context);
const fn=context.calculateParticipation_;
const t=1700000000000, make=n=>Array.from({length:n},(_,i)=>({id:'P'+i,time:t+i*1000}));
assert.equal(fn(make(0),t,5,10).remaining,5);
assert.equal(fn(make(4),t+4000,5,10).remaining,1);
assert.equal(fn(make(5),t+4000,5,10).waitMs,600000);
assert.equal(fn(make(5),t+604000,5,10).waitMs,0);
assert.equal(fn(make(5),t+604000,5,10).remaining,5);
assert.equal(fn([...make(5),{id:'P0',time:t+5000}],t+5000,5,10).total,5);
assert.equal(fn([...make(5),{id:'P5',time:t+604001}],t+604001,5,10).remaining,4);
assert.equal(fn(make(10),t+9000,5,10).waitMs,600000);
console.log('8 verificações de regras de participação aprovadas');

// As notas antigas permanecem intactas; os resultados passam a usar as quatro notas originais.
const mean=context.mediaAritmetica_;
assert.equal(mean([4,5,4,3]),4);
assert.equal(mean([1,2,3,4]),2.5);
assert.equal(mean([4,5,5,5]),4.75);
assert.throws(()=>mean([1,2,3,6]));
assert.throws(()=>mean([1,2,3]));
vm.runInContext(`getSpreadsheet_=()=>({getSheetByName:()=>({getLastRow:()=>6,getRange:()=>({getValues:()=>Array.from({length:5},()=>['req','digest','EXT-001',4,5,4,3,4.15,new Date()])})})}); configValue_=()=> '5'; publicProjects_=()=>[{id:'EXT-001',titulo:'Teste',modalidade:'Mostra de Extensão'}];`,context);
assert.equal(context.publicRanking_()[0].media,4);
assert.equal(context.publicRanking_()[0].avaliacoes,5);
console.log('Média aritmética e ranking histórico aprovados');
