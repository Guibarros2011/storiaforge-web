const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path')
const files=require('node:child_process').execSync('git ls-files "*.html"',{encoding:'utf8'}).trim().split(/\r?\n/)
const sizes=[[320,568],[390,844],[568,320],[844,390],[768,1024],[1024,768],[1440,900]]
;(async()=>{
 const browser=await chromium.launch({headless:true,...(process.env.CHROME?{channel:'chrome'}:{})})
 let failures=0
 try{
 for(const file of files){
 const root=path.resolve(file.slice(0,file.indexOf('public/')+6))
 const p=await browser.newPage({viewport:{width:320,height:568},isMobile:true,hasTouch:true})
 await p.route('**/*',r=>{
 const url=new URL(r.request().url()),f=path.resolve(root,'.'+decodeURIComponent(url.pathname))
 return url.host==='local.test' && f.startsWith(root+path.sep)&&fs.existsSync(f)&&fs.statSync(f).isFile() ?r.fulfill({path:f}):r.abort()
 })
 await p.goto('https://local.test/'+file.split('public/')[1],{waitUntil:'domcontentloaded',timeout:7000}).catch(()=>{})
 const failed=[]
 for(const [width,height] of sizes){
 await p.setViewportSize({width,height})
 await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))))
 const report=await p.evaluate(w=>{
 const d=document.documentElement
 if(!document.body||d.clientWidth>w+1||d.scrollWidth>w+1){
 return [d.scrollWidth,...[...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().right>w+2).slice(0,3).map(e=>e.localName+'.'+e.getAttribute('class'))]
 }
 },width).catch(()=>['navigation'])
 if(report)failed.push([width,...report])
 }
 if(failed.length){console.log(file,failed.map(x=>x[0]).join(','),failed[0].slice(1).join(' '));failures+=failed.length}
 await p.close()
 }
 }finally{await browser.close()}
 console.log(files.length*sizes.length,'checks',failures,'failures')
 if(failures)process.exitCode=1
})()
