const assert=require('node:assert/strict');
const fs=require('node:fs');
const test=require('node:test');
const html=fs.readFileSync('index.html','utf8');
const sw=fs.readFileSync('sw.js','utf8');
test('loads optional activity only via deferred isolated loader',()=>{
 assert.match(html,/<script defer src="\.\/guest-activity-loader\.js"><\/script>/);
 assert.doesNotMatch(html,/<script src="\.\/guest-activity\.js"><\/script>/);
});
test('optional activity is not in mandatory precache',()=>{
 const core=sw.match(/const CORE=\[([^;]+)\];/)?.[1]||'';
 assert.doesNotMatch(core,/guest-activity/);
});
test('PWA keeps navigation fallback',()=>{
 assert.match(sw,/e\.request\.mode==='navigate'/);
 assert.match(sw,/caches\.match\('\.\/index\.html'\)/);
});
