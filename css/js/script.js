
const $=(q,ctx=document)=>ctx.querySelector(q), $$=(q,ctx=document)=>[...ctx.querySelectorAll(q)];
$('.menu')?.addEventListener('click',()=>$('.links').classList.toggle('open'));
$$('.filter').forEach(btn=>btn.addEventListener('click',()=>{ $$('.filter').forEach(b=>b.classList.remove('active')); btn.classList.add('active'); const type=btn.dataset.filter; $$('.package-card').forEach(c=>c.style.display=(type==='all'||c.dataset.type===type)?'block':'none'); }));
let slide=0; const slides=$$('.testimonial'); if(slides.length){setInterval(()=>{slides[slide].classList.remove('active'); slide=(slide+1)%slides.length; slides[slide].classList.add('active')},4200)}
$$('.faq-q').forEach(q=>q.addEventListener('click',()=>q.parentElement.classList.toggle('open')));
function tick(){const target=new Date(); target.setDate(target.getDate()+5); target.setHours(23,59,59,0); const ms=target-new Date(); const d=Math.max(0,Math.floor(ms/864e5)),h=Math.floor(ms/36e5)%24,m=Math.floor(ms/6e4)%60,s=Math.floor(ms/1e3)%60; ['days','hours','mins','secs'].forEach((id,i)=>{const v=[d,h,m,s][i]; const el=document.getElementById(id); if(el)el.textContent=String(v).padStart(2,'0')})} setInterval(tick,1000); tick();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.12}); $$('.reveal').forEach(el=>io.observe(el));
$('#siteSearch')?.addEventListener('submit',e=>{e.preventDefault(); alert('Great choice! A Japan deal specialist would now show matching offers in a live booking system.');});
