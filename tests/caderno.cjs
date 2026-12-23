const {chromium}=require('playwright'),assert=require('assert'),fs=require('fs');
const url=process.argv[2]||'http://127.0.0.1:8000/atelierliterario/figurinhas2026/';
(async()=>{
const b=await chromium.launch({...(process.env.CHROME?{channel:'chrome'}:{}),headless:true})
try{
for(const width of [360,1280,768,320]){
const p=await b.newPage({viewport:{width,height:780},isMobile:width<600,hasTouch:width<600})
p.setDefaultTimeout(6000)
const errors=[];p.on('pageerror',e=>errors.push(e.message))
const check=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow '+width+' '+p.url())
await p.goto(url);await check();assert(await p.isVisible('#cena-1'));assert(!await p.isVisible('#book'))
await p.click('.hero .btn');await p.click('.active nav a:last-child');await p.waitForSelector('#cena-2.active')
await p.click('#study');await p.waitForSelector('#reveal')
assert(!await p.isVisible('.technical'));assert(!await p.isVisible('#cena-2'))
await p.click('.canvas summary');assert.equal(await p.locator('.steps li').count(),6)
await p.click('#reveal');await p.click('.technical summary');await p.click('.localnotes summary');await check()
await p.click('#more');await p.click('#mode');await p.click('#less');await p.click('#mode')
await p.click('.fullLog>summary');await p.locator('.fullLog>.inside>details>summary').nth(1).click();await p.locator('.fullLog>.inside>details>summary').nth(2).click()
assert.equal(await p.locator('.fullLog .annotation').count(),14);assert.equal(await p.locator('.session').count(),11)
await p.locator('.session summary').last().click();await check()
await p.click('#read');await p.waitForSelector('#cena-2.active')
await p.goto(url+'#caderno-1');await p.waitForSelector('#reveal')
const data=await p.evaluate(()=>window.canvasFigurinhas)
for(let i=1;i<=26;i++){
 await p.evaluate(n=>{location.hash='caderno-'+n},i)
 await p.waitForFunction(i=>document.querySelector('#book .leaf>small')?.textContent==='Folha '+String(i).padStart(2,'0'),i)
 const result=await p.evaluate(()=>{
 const q=s=>document.querySelector(s)
 const locked=q('#workshop').hidden&&!q('.fullLog').open
 q('#reveal').click()
 const changes=q('#pairs').querySelectorAll('ins,del').length
 const texts=Array.from(document.querySelectorAll('.choices button')).slice(1).map(b=>{b.click();return q('.whole').textContent})
 q('.choices button').click();q('#filter input').click()
 document.querySelectorAll('#workshop details').forEach(d=>d.open=true)
 return {locked,changes,texts,notes:Array.from(document.querySelectorAll('.localnotes [data-note]'),a=>+a.dataset.note),obs:Array.from(document.querySelectorAll('.technical p'),a=>a.textContent),width:document.documentElement.scrollWidth}
 })
 const c=data.items[i-1];assert(result.locked);assert.equal(result.changes>0,i!==26)
 assert.deepEqual(result.obs,c.obs);assert.deepEqual(result.notes,c.links.map(l=>l[0]))
 assert(result.width<=width,'scene '+i+' overflow '+width)
 for(let j=0;j<2;j++)assert.equal(result.texts[j],c.rows.map(r=>r.map(x=>typeof x==='string'?x:x[j]).join('')).filter(Boolean).join('\n\n'))
}
await p.selectOption('#list','21');await p.waitForFunction(()=>document.querySelector('.leaf>small').textContent==='Folha 21')
await p.click('#read');await p.waitForSelector('#cena-21.active');await p.goto(url);await p.reload();assert((await p.innerText('#resume')).includes('21'))
assert.deepEqual(errors,[]);console.log(width,'OK');await p.close()
}
}finally{await b.close()}
})()
