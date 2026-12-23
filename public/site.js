(()=>{const $=s=>document.querySelector(s),A=s=>[...document.querySelectorAll(s)];
const q=$('#q');if(q){const norm=s=>s.toLowerCase().replace(/[\u0591-\u05c7"'׳״.,:!?]/g,'').replace(/[-־]/g,' ').replace(/\s+/g,' ').trim();
const rows=A('.dub').map(el=>({el,t:norm(el.querySelector('h3').textContent+' '+(el.querySelector('.role')?.lastChild.textContent||'')),k:el.dataset.k.split(' ')}));let f='',tm;
const run=()=>{const w=norm(q.value).split(' ').filter(Boolean);let n=0;for(const r of rows){const ok=(!f||r.k.includes(f))&&w.every(x=>r.t.includes(x));r.el.hidden=!ok;n+=ok}
A('.year').forEach(y=>y.hidden=!y.querySelector('.dub:not([hidden])'));clearTimeout(tm);tm=setTimeout(()=>$('#count').textContent=n===0?'לא נמצא דיבוב כזה. אפשר לנסות שם אחר.':n===1?'נמצאה תוצאה אחת':n===rows.length?n+' סרטים וסדרות':n+' תוצאות',250)};
q.addEventListener('input',run);A('.ch button').forEach(b=>b.addEventListener('click',()=>{f=b.dataset.f;A('.ch button').forEach(x=>x.setAttribute('aria-pressed',x===b));run()}))}
A('.yt').forEach(b=>b.addEventListener('click',()=>{const i=document.createElement('iframe');i.src='https://www.youtube-nocookie.com/embed/'+b.dataset.v+'?autoplay=1&rel=0&hl=he';i.title='טריילר: '+b.dataset.t;i.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';i.allowFullscreen=true;i.referrerPolicy='strict-origin-when-cross-origin';const p=document.createElement('p');p.textContent=b.dataset.t;b.replaceWith(i,p);i.focus()}));
const vs=A('video');vs.forEach(v=>v.addEventListener('play',()=>vs.forEach(o=>o!==v&&o.pause())))})();
