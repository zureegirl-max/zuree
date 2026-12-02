const b=document.querySelector('.burger'),nv=document.getElementById('nav'),sc=document.querySelector('.scrim');
function tog(o){nv.classList.toggle('on',o);sc.classList.toggle('on',o);b.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''}
b.onclick=()=>tog(true);sc.onclick=nv.querySelector('.x').onclick=()=>tog(false);
nv.querySelectorAll('a').forEach(a=>a.onclick=()=>tog(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape')tog(false)});
const sel=document.getElementById('s'),q=new URLSearchParams(location.search).get('pk');if(sel&&q)sel.value=q;
document.querySelectorAll('[data-pk]').forEach(a=>a.addEventListener('click',()=>{if(sel)sel.value=a.dataset.pk}));
const fm=document.getElementById('f');if(fm)fm.onsubmit=e=>{e.preventDefault();const fb=document.getElementById('fb');
fb.innerHTML='បានទទួលសំណើរបស់អ្នកហើយ។ សម្រាប់ការឆ្លើយតបលឿន សូមផ្ញើសារមក <a href="https://web.facebook.com/profile.php?id=100063949967131" target="_blank" rel="noopener">Facebook Page របស់យើង</a>។';fb.className='on';fm.reset()};

const lb=document.getElementById('lb');
if(lb){const li=lb.querySelector('img'),lp=lb.querySelector('p');
const op=f=>{const i=f.querySelector('img');li.src=i.currentSrc||i.src;li.alt=i.alt;lp.textContent=f.querySelector('figcaption').textContent;lb.hidden=false;document.body.style.overflow='hidden'};
document.querySelectorAll('.gal figure').forEach(f=>{f.tabIndex=0;f.addEventListener('click',()=>op(f));f.addEventListener('keydown',e=>{if(e.key==='Enter')op(f)})});
const cl=()=>{lb.hidden=true;document.body.style.overflow=''};lb.addEventListener('click',e=>{if(e.target!==li)cl()});document.addEventListener('keydown',e=>{if(e.key==='Escape')cl()})}
