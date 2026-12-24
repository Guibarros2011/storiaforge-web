const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
const path=require('node:path')
const url=process.argv[2] || pathToFileURL(path.resolve(__dirname,'../public/index.html')).href
;(async()=>{
 const b=await chromium.launch({...(process.env.CHROME?{channel:'chrome'}:{})})
 try{
 const p=await b.newPage({hasTouch:true,isMobile:true})
 await p.route('**/*',r=>['document','stylesheet','font'].includes(r.request().resourceType())?r.continue():r.abort())
 await p.goto(url,{waitUntil:'domcontentloaded'})
 const cards=p.locator('.projects-grid > .project-card')
 await cards.nth(3).scrollIntoViewIfNeeded({timeout:5000})
 await p.evaluate(()=>document.fonts.ready)
 assert.deepEqual(await cards.evaluateAll(els=>els.map(e=>e.hostname?.split('.')[0]||e.id)),['viacrucis','edmundpuzzle','aco','bvl','caleb','cordel','boanova','pedrorocha'])
 const links=cards.nth(3).locator('a')
 assert.deepEqual(await links.evaluateAll(els=>els.map(e=>e.href)),['https://brilha-vossa-luz2.web.app/','https://plataforma-pi-sfbs.web.app/','https://bvl-plataforma-v1.web.app/'])
 assert.equal(await links.last().locator('small').textContent(),'Projeto Base')
 for(const [width,height] of [[320,568],[390,844],[568,320],[844,390],[768,1024],[1024,768],[1280,900]]){
 await p.setViewportSize({width,height})
 await p.waitForTimeout(150)
 const boxes=await cards.evaluateAll(els=>els.map(e=>[e.offsetLeft,e.offsetTop,e.offsetWidth,e.offsetHeight]))
 const cols=new Set(boxes.map(v=>v[0])).size
 assert.equal(cols,width>1100?4:width>640?2:1)
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&[...document.querySelectorAll('.luz a')].every(a=>a.offsetHeight>=44&&a.scrollWidth<=a.clientWidth+1)&&document.querySelector('.luz').scrollHeight<=document.querySelector('.luz').clientHeight+1))
 console.log(width,cols,'OK')
 }
 }finally{await b.close()}
})()
