const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch({channel:'chrome'})
try{
const p=await b.newPage({viewport:{width:360,height:740}})
let calls=0
await p.route('https://**',r=>r.abort())
await p.route('https://local.test/',r=>r.fulfill({path:'projetos/aco/public/index.html'}))
await p.route('https://local.test/subscribe',r=>r.fulfill({status:++calls===1?502:200,json:{ok:calls>1}}))
await p.goto('https://local.test/')
await p.click('#btn-embarcar')
assert.equal(calls,0)
await p.fill('#f-nome','Teste')
await p.fill('#f-email','teste@example.invalid')
await p.click('#btn-embarcar')
await p.waitForSelector('#form-error',{timeout:2000})
await p.click('#btn-embarcar')
await p.waitForSelector('#form-success',{timeout:2000})
assert.equal(calls,2)
console.log('OK')
}finally{await b.close()}
})()
