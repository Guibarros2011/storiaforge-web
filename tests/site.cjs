const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../public');
const base = new URL(process.argv[2] || 'http://127.0.0.1:8000/');
const allowed=new Set([base.origin,...['caleb','boanova','viacrucis','ateliers'].map(h=>'https://'+h+'.storiaforge.com')]);
const pages = fs.readdirSync(root, { recursive:true }).filter(x => x.endsWith('index.html'));
(async()=>{
 const browser = await chromium.launch({headless:true,...(process.env.CHROME?{channel:'chrome'}:{})});
 try {
  for(const width of [375,1280]){
   const p = await browser.newPage({viewport:{width,height:820},isMobile:width<600,hasTouch:width<600});
   p.setDefaultTimeout(10000);
   let errors=[];
   p.on('pageerror', e=>errors.push([p.url(),e.message]));
   p.on('response', r=>{if(allowed.has(new URL(r.url()).origin) && r.status()>=400 && !r.url().includes('/cdn-cgi/')) errors.push([r.status(),r.url()])});
   await p.route('**/*',route=>allowed.has(new URL(route.request().url()).origin) ? route.continue():route.abort());
   for(const file of pages){
    const url=new URL(file.replaceAll('\\','/').slice(0,-10),base);
    const response=await p.goto(url.href,{waitUntil:'domcontentloaded'});
    assert(response.ok(),url.href);
    assert.equal((await p.title()).replace("Atelier do Cineasta","AtelierCinema"),fs.readFileSync(path.join(root,file),'utf8').match(/<title>(.*?)<\/title>/i)[1].replaceAll('&amp;','&'));
    const missing=await p.evaluate(async()=>{
     const imgs=Array.from(document.images).filter(i=>i.getAttribute('src')&&i.src.startsWith(location.origin+'/'));
     await Promise.all(imgs.map(i=>{i.loading='eager';return i.decode().catch(()=>{})}));
     return imgs.filter(i=>!i.naturalWidth).map(i=>i.src)
    });
    assert.deepEqual(missing,[],url.href);
    if(url.pathname==='/caleb/natal/'){
     await p.locator('[data-film]').first().click();
     await p.waitForSelector('dialog[open] video');
     await p.waitForFunction(()=>document.querySelector('dialog video').duration>0);
     await p.keyboard.press('Escape');
    }
    if(url.pathname==='/ateliers/ateliercinema/'){
     const [dl]=await Promise.all([p.waitForEvent('download'),p.locator('a[download]').first().click()]);
     assert(fs.readFileSync(await dl.path()).equals(fs.readFileSync(path.join(root,'ateliers/ateliercinema/ateliercinema.zip'))));
    }
   }
   if(width===1280){
    const clips=fs.readdirSync(root,{recursive:true}).filter(x=>/\.mp[34]$/.test(x));
    for(const file of clips){
     const src=new URL(file.replaceAll('\\','/'),base).href;
     const duration=await p.evaluate(src=>new Promise((resolve,reject)=>{
      const media=document.createElement(src.endsWith('.mp3')?'audio':'video');
      const timeout=setTimeout(()=>reject(Error('Timeout '+src)),30000);
      media.onloadedmetadata=()=>{clearTimeout(timeout);resolve(media.duration)};
      media.onerror=()=>{clearTimeout(timeout);reject(Error(src))};
      media.preload='metadata';media.src=src;
     }),src);
     assert(duration>0 && isFinite(duration),file);
    }
    console.log(clips.length,'arquivos de áudio e vídeo OK');
   }
   assert.deepEqual(errors,[]);
   console.log(width,pages.length,'páginas OK');
   await p.close()
  }
 }finally{await browser.close()}
})()
