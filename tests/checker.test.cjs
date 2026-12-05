'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {inspect}=require('../docs/checker.js');

test('strict JSON syntax',()=>{
  assert.equal(inspect('{')[0].code,'SYNTAX');
});
test('synthetic sample has two errors and one warning',()=>{
  const results=inspect(JSON.stringify({mcpServers:{local:{command:'example-tool',args:['--demo']},incomplete:{args:[42],env:[]}}}));
  assert.equal(results.filter(f=>f.level==='error').length,2);
  assert.equal(results.filter(f=>f.level==='warning').length,1);
});
test('valid command configuration',()=>{
  assert.deepEqual(inspect('{"mcpServers":{"x":{"command":"demo"}}}'),[]);
});
test('credential redaction',()=>{
  const synthetic='ghp_'+'Z'.repeat(30);
  const findings=inspect(JSON.stringify({mcpServers:{x:{command:'demo',env:{KEY:synthetic}}}}));
  assert(findings.some(f=>f.code==='SECRET'));
  assert(!JSON.stringify(findings).includes(synthetic));
});
