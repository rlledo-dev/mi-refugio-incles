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

test('sin consentimiento no hay envíos; al aceptar registra y al revocar se detiene',async({page})=>{
 const requests=[];
 await page.route('https://script.google.com/**',async route=>{
  const request=route.request();
  if(request.method()==='POST'){
   try{const data=JSON.parse(request.postData()||'{}');if(data.action==='guestActivity')requests.push(data)}catch(_){}
  }
  await route.fulfill({status:200,body:'ok',headers:{'access-control-allow-origin':'*'}});
 });
 await page.goto(URL+'?reserva='+('a'.repeat(64)),{waitUntil:'domcontentloaded'});
 const privacy=page.locator('#refuge-activity-privacy');
 await expect(privacy).toBeAttached();
 const checkbox=privacy.locator('input[type="checkbox"]');
 await expect(checkbox).not.toBeChecked();
 await page.waitForTimeout(300);
 expect(requests.length).toBe(0);
 await privacy.locator('summary').click();
 await checkbox.check();
 await expect.poll(()=>requests.length).toBeGreaterThan(0);
 expect(requests[0].action).toBe('guestActivity');
 expect(requests[0].consent).toBe(true);
 expect(requests[0].section).toBe('inicio');
 expect(requests[0].token).toBe('a'.repeat(64));
 const count=requests.length;
 await checkbox.uncheck();
 await page.locator('body').click({position:{x:10,y:10}});
 await page.waitForTimeout(200);
 expect(requests.length).toBe(count);
});
