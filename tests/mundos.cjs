const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
const [world,story]=process.argv.slice(2)
const b=await chromium.launch({channel:'chrome',headless:true})
try{
for (const w of [360,1280]){
 const p=await b.newPage({viewport:{width:w,height:800}})
 await p.route('**/*',r=>r.request().method()==='POST'?r.abort():r.continue())
 for(const url of [world,story]){
 assert.equal((await p.goto(url,{waitUntil:'domcontentloaded'})).status(),200)
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 if(url===world){
 await p.locator('summary').click()
 assert(await p.locator('details a').isVisible())
 await p.evaluate(()=>Promise.all([...document.images].map(i=>i.decode())))
 await p.locator('.button').click()
 await p.waitForURL('https://aco.storiaforge.com/')
 } else {
 assert.equal(await p.locator('nav a').first().getAttribute('href'),'https://akvon.storiaforge.com/')
 await p.locator('.hero-cta').click()
 assert(await p.locator('#embarque-form').isVisible())
 }
 console.log(w,url,'OK')
 }
 await p.goto(world+'/#receber',{waitUntil:'commit'})
 await p.waitForURL('https://aco.storiaforge.com/#receber')
 await p.close()
}
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
