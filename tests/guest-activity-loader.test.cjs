const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const test=require('node:test');
const src=fs.readFileSync('guest-activity-loader.js','utf8');
function simulate({readyState='complete',failAppend=false}={}){
 const events={};const appended=[];
 const body={appendChild(s){if(failAppend)throw Error('offline');appended.push(s)}};
 const doc={readyState,body,createElement(){return {remove(){this.removed=true}}},addEventListener(n,f){events[n]=f}};
 const ctx={document:doc};ctx.globalThis=ctx;
 assert.doesNotThrow(()=>vm.runInNewContext(src,ctx,{timeout:1000}));
 return {appended,events};
}
test('loads asynchronously after DOM ready',()=>{const {appended}=simulate();assert.equal(appended.length,1);assert.equal(appended[0].async,true)});
test('waits for DOMContentLoaded',()=>{const x=simulate({readyState:'loading'});assert.equal(x.appended.length,0);x.events.DOMContentLoaded();assert.equal(x.appended.length,1)});
test('network failure does not throw or block',()=>{const x=simulate();assert.doesNotThrow(()=>x.appended[0].onerror());assert.equal(x.appended[0].removed,true)});
test('DOM append failure does not throw',()=>assert.doesNotThrow(()=>simulate({failAppend:true})));
