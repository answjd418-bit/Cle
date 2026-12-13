
document.documentElement.classList.add('js');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const reveals=[...document.querySelectorAll('.reveal')];
if('IntersectionObserver' in window && !reduced){
 const observer=new IntersectionObserver(items=>items.forEach(item=>{if(item.isIntersecting){item.target.classList.add('visible');observer.unobserve(item.target)}}),{threshold:.12});
 reveals.forEach(x=>observer.observe(x));
}else reveals.forEach(x=>x.classList.add('visible'));
const topButton=document.querySelector('.back-top');
function onScroll(){if(topButton) topButton.hidden=scrollY<350}
addEventListener('scroll',onScroll,{passive:true});onScroll();
topButton?.addEventListener('click',()=>scrollTo({top:0,behavior:reduced?'auto':'smooth'}));
document.querySelectorAll('video').forEach(video=>{
 const btn=video.parentElement.querySelector('[data-video-toggle]');
 function update(){if(!btn)return;btn.textContent=video.paused?'▶':'Ⅱ';btn.setAttribute('aria-label',video.paused?'영상 재생':'영상 일시정지');}
 video.addEventListener('play',update);video.addEventListener('pause',update);
 if(reduced)video.pause();else video.play().catch(()=>{});
 btn?.addEventListener('click',()=>video.paused?video.play().catch(()=>{}):video.pause());update();
});
document.querySelectorAll('.header a, .footer .logo').forEach(link=>link.addEventListener('click',e=>{
 if(reduced||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;
 const dest=new URL(link.href,location.href);if(dest.pathname===location.pathname)return;
 e.preventDefault();document.body.classList.add('leaving');setTimeout(()=>location.href=dest.href,350);
}));
addEventListener('pageshow',()=>document.body.classList.remove('leaving'));
