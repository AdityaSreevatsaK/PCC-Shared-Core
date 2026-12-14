const {test} = require('node:test');
const assert = require('node:assert/strict');
const {parsePageSize,isUtcInstant} = require('../.build/src/contracts.js');
const {semanticTokens} = require('../.build/src/tokens.js');
test('default size',()=>assert.equal(parsePageSize(undefined),25));
test('bounded valid size',()=>{assert.equal(parsePageSize('1'),1);assert.equal(parsePageSize('100'),100)});
test('reject invalid or ambiguous sizes',()=>{for(const x of ['0','101','01','1e2','-1','2.0',' 2','2\n',null,25,[], '999999'])assert.equal(parsePageSize(x),null)});
test('canonical UTC instant',()=>assert.equal(isUtcInstant('2024-02-29T12:00:00.000Z'),true));
test('invalid UTC instants',()=>{for(const x of ['2025-02-29T00:00:00.000Z','2024-02-30T00:00:00.000Z','2024-02-29T00:00:00Z','2024-02-29T24:00:00.000Z','2024-02-29T00:00:00.000+00:00',null])assert.equal(isUtcInstant(x),false)});
test('semantic tokens unique',()=>assert.equal(new Set(semanticTokens).size,semanticTokens.length));
const {occurrenceKey,parseIfMatch,revisionHeader,HTTP_STATUS}=require('../.build/src/contracts.js');
const occurrence={ownerScope:'o',recipientScope:'r',domain:'tasks',type:'due',sourceId:'s',ruleId:'rule',logicalOccurrenceId:'logical',generation:0,channel:'in_app'};
test('occurrence identity stable across revision and transport metadata',()=>assert.equal(occurrenceKey(occurrence),occurrenceKey({...occurrence,revision:2,notBeforeUtc:'later'})));
test('generation, channel and scope distinguish delivery',()=>{for(const changed of [{generation:1},{channel:'email'},{ownerScope:'other'}])assert.notEqual(occurrenceKey(occurrence),occurrenceKey({...occurrence,...changed}))});
test('invalid occurrence identity rejected',()=>{for(const changed of [{generation:-1},{generation:0.2},{ownerScope:''},{channel:'sms'}])assert.throws(()=>occurrenceKey({...occurrence,...changed}))});
test('strong revision semantics',()=>{assert.deepEqual(parseIfMatch(null),{ok:false,code:'PRECONDITION_REQUIRED'});assert.deepEqual(parseIfMatch('"2"'),{ok:true,revision:2});for(const x of ['*','W/"2"','"0"','"01"','"9007199254740992"','"1", "2"'])assert.equal(parseIfMatch(x).ok,false);assert.equal(revisionHeader(2),'"2"');assert.equal(HTTP_STATUS.PRECONDITION_FAILED,412);assert.equal(HTTP_STATUS.CONFLICT,409)});

test('IR-01 semantic rules preserve canonical identity without changing opaque scope',()=>{for(const ruleId of ['task.due','goal.due','appointment.start','festival.event','task_due','rule']){const x={...occurrence,ruleId};assert.equal(JSON.parse(occurrenceKey(x))[5],ruleId);assert.notEqual(occurrenceKey(x),occurrenceKey({...x,generation:1}));assert.notEqual(occurrenceKey(x),occurrenceKey({...x,channel:'email'}));assert.notEqual(occurrenceKey(x),occurrenceKey({...x,ownerScope:'other'}))}assert.notEqual(occurrenceKey({...occurrence,ruleId:'task.due'}),occurrenceKey({...occurrence,ruleId:'task_due'}));for(const ruleId of ['',null,'Task.due','a..b','.a','a.','a:b','a/b','a b','a\n','a.1','a'.repeat(129)])assert.throws(()=>occurrenceKey({...occurrence,ruleId}));for(const ownerScope of ['o.r','o\n',''])assert.throws(()=>occurrenceKey({...occurrence,ownerScope}));assert.doesNotThrow(()=>occurrenceKey({...occurrence,ruleId:'a'.repeat(128)}))});
