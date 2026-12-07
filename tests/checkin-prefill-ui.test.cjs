const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync('index.html','utf8');
const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)]
  .filter(m => !/\bsrc\s*=/.test(m[1]));
assert(scripts.length > 0, 'No inline scripts found');
for (const [i, script] of scripts.entries()) {
  assert.doesNotThrow(() => new vm.Script(script[2], {filename:'inline-script-'+(i+1)+'.js'}));
}
assert(html.includes("action:'roatTestRead'"), 'Existing guest read action must remain');
assert(html.includes("action:'roatTestSave'"), 'Existing guest save action must remain');
assert(html.includes("if(result.prefilled)"), 'Owner prefill notice missing');
assert(html.includes("confirm.checked=false;updateSaveState()"), 'Guest confirmation reset missing');
assert(html.includes("drafts.delete(slot)"), 'Stale confirmed draft must be cleared');
console.log('PASS: '+scripts.length+' inline scripts parse; check-in prefill and confirmation guards present');
