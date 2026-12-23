const rail=document.querySelector('.slides'), slides=rail.querySelectorAll('.hero')
function changeSlide(){
 const isBook=slides[1].hidden
 slides[0].hidden=isBook;slides[1].hidden=!isBook
 rail.querySelector('.slidebar span').textContent=isBook?'02 / 02':'01 / 02'
 rail.querySelector('.switch').textContent=isBook?'Especial de Natal':'Caleb, o cão'
}
rail.querySelectorAll('button').forEach(b=>b.onclick=changeSlide)
rail.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();changeSlide()}}
let point
rail.addEventListener('touchstart',e=>{point=e.touches[0]},{passive:true})
rail.addEventListener('touchend',e=>{const p=e.changedTouches[0];if(point&&Math.abs(p.clientX-point.clientX)>70&&Math.abs(p.clientY-point.clientY)<55)changeSlide()},{passive:true})
function openBook(){if(location.hash==='#caleb'&&slides[1].hidden)changeSlide()}
openBook()
window.addEventListener('hashchange',openBook)
if(location.protocol.startsWith('http'))document.querySelectorAll('a[href="natal/index.html"]').forEach(a=>a.setAttribute('href','natal/'))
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
