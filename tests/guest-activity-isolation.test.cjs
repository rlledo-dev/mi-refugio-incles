const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const test=require('node:test');
const src=fs.readFileSync('guest-activity.js','utf8');
function boot(cryptoValue){
 const listeners={};let requests=0;
 const context={crypto:cryptoValue,globalThis:null,sessionStorage:{getItem(){return null},setItem(){}},localStorage:{getItem(){return null}},document:{readyState:'loading',addEventListener(n,fn){listeners[n]=fn}},fetch(){requests++;return Promise.resolve()},URLSearchParams};
 context.globalThis=context;
 vm.runInNewContext(src,context,{timeout:1000});
 return {listeners,requests:()=>requests};
}
test('missing crypto does not crash startup or send requests',()=>{const x=boot(undefined);assert.equal(typeof x.listeners.DOMContentLoaded,'function');assert.equal(x.requests(),0)});
test('crypto without randomUUID does not crash startup',()=>{const x=boot({getRandomValues(a){a.fill(7);return a}});assert.equal(typeof x.listeners.DOMContentLoaded,'function')});
test('crypto with randomUUID starts without network',()=>{const x=boot({randomUUID(){return '11111111-1111-4111-8111-111111111111'}});assert.equal(x.requests(),0)});
