const dlg=document.querySelector('dialog'),vid=dlg.querySelector('video')
document.querySelectorAll('[data-film]').forEach(a=>a.addEventListener('click',e=>{
 if(e.ctrlKey||e.metaKey||!dlg.showModal)return
 e.preventDefault()
 vid.src=a.href.split('#')[0];vid.currentTime=Number(a.dataset.time||0)
 vid.setAttribute('aria-label',a.getAttribute('aria-label')||a.textContent.trim())
 dlg.showModal()
 vid.play().catch(()=>{})
}))
dlg.querySelector('button').onclick=()=>dlg.close()
dlg.onclick=e=>{if(e.target===dlg)dlg.close()}
dlg.onclose=()=>{vid.pause();vid.removeAttribute('src');vid.load()}
const symbols=document.querySelectorAll('[data-img]')
symbols.forEach(d=>d.addEventListener('toggle',()=>{
 if(!d.open)return
 symbols.forEach(b=>{if(b!==d)b.open=false})
 const photo=document.querySelector('.symbol')
 photo.src='arte/'+d.dataset.img+'.jpg'
 photo.alt=({1:'A marca da pata de Caleb no chão',3:'O carneirinho de barro no presépio',7:'Caleb bebe na tigelinha',9:'Caleb repousa no pé do Oleiro'})[d.dataset.img]
}))

if(location.protocol.startsWith('http'))document.querySelectorAll('a[href*="index.html"]').forEach(a=>a.setAttribute('href',a.getAttribute('href').replace('index.html','')))
/* responsive */
;(()=>{
 const nav=document.querySelector('header nav')
 nav.id='nav-site'
 const button=document.createElement('button')
 button.className='navtoggle'
 button.type='button'
 button.setAttribute('aria-controls',nav.id)
 nav.before(button)
 function menu(on){
   button.setAttribute('aria-expanded',String(on))
   button.textContent=on?'Fechar  ×':'Menu  ☰'
   nav.classList.toggle('shown',on)
 }
 menu(false)
 button.onclick=()=>menu(!nav.classList.contains('shown'))
 document.addEventListener('click',e=>{if(!button.contains(e.target)&&nav.classList.contains('shown'))menu(false)})
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('shown')){menu(false);button.focus()}})
 nav.addEventListener('focusout',e=>{if(!nav.contains(e.relatedTarget)&&e.relatedTarget!==button)menu(false)})
})()
