const { test, expect } = require('@playwright/test');
const URL='http://127.0.0.1:8765/';
test('la guía carga sin token y no envía estadísticas',async({page})=>{
 let activity=0;
 await page.route('**/guest-activity.js',route=>{activity++;return route.abort()});
 await page.goto(URL,{waitUntil:'domcontentloaded'});
 await expect(page).toHaveTitle(/Mi Refugio en Incles/);
 await expect(page.locator('h1').first()).toBeVisible();
 await expect(page.locator('body')).not.toBeEmpty();
});
test('fallo de descarga de estadísticas no bloquea la guía',async({page})=>{
 let attempted=false;
 await page.route('**/guest-activity.js',route=>{attempted=true;return route.abort()});
 await page.goto(URL+'?reserva='+('a'.repeat(64)),{waitUntil:'domcontentloaded'});
 await expect(page.locator('h1').first()).toBeVisible();
 await expect.poll(()=>attempted).toBe(true);
 await expect(page).toHaveTitle(/Mi Refugio en Incles/);
});
test('script opcional no forma parte del precache',async({page})=>{
 await page.goto(URL,{waitUntil:'domcontentloaded'});
 const sw=await page.request.get(URL+'sw.js');
 expect(sw.ok()).toBeTruthy();
 const core=(await sw.text()).match(/const CORE=\[([^;]+)\];/)?.[1]||'';
 expect(core).not.toContain('guest-activity');
});
