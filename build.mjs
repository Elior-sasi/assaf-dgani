// Writes the whole site as plain HTML files into dist/. No dependencies, so Vercel only needs `node build.mjs`.
import fs from 'node:fs';
const S=JSON.parse(fs.readFileSync('content/site.json','utf8')), D=JSON.parse(fs.readFileSync('content/dubs.json','utf8'));
const host=process.env.SITE_URL||process.env.VERCEL_PROJECT_PRODUCTION_URL||'assaf-dgani.vercel.app', URL_='https://'+host.replace(/^https?:\/\//,'').replace(/\/$/,'');
const e=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const N=Math.floor((D.length-1)/10)*10, C=S.contact, hasC=C.phone||C.email||C.agent, V=Date.now().toString(36);
const ic={home:'M3 11 12 4l9 7v9h-6v-6H9v6H3z',shows:'M4 4h16v9a8 8 0 0 1-16 0zM8.5 9v.1M15.5 9v.1M8.5 13c2 2 5 2 7 0',dubbing:'M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0M12 18v3',video:'M3 5h18v14H3zM10 9l5 3-5 3z',about:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0'};
const P=[['home','/','בית'],['shows','/shows','הצגות'],['dubbing','/dubbing','דיבובים'],['video','/video','וידאו'],['about','/about','אודות']];
const person={'@context':'https://schema.org','@type':'Person',name:'אסף דגני',jobTitle:['שחקן תיאטרון','מדבב','זמר'],url:URL_+'/',image:URL_+'/og.jpg',award:'שחקן השנה בתפקיד משנה, פרסי הבמה לילדים ולנוער, 2025'};
const page=(id,title,desc,body,extra='')=>{const path=P.find(p=>p[0]===id)?.[1]??'/'+id;return `<!doctype html>
<html lang="he" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${e(title)}</title><meta name="description" content="${e(desc)}"><meta name="theme-color" content="#3f465c"><meta name="color-scheme" content="dark">
<link rel="canonical" href="${URL_+path}"><link rel="icon" href="/icon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:type" content="website"><meta property="og:locale" content="he_IL"><meta property="og:site_name" content="אסף דגני"><meta property="og:title" content="${e(title)}"><meta property="og:description" content="${e(desc)}"><meta property="og:url" content="${URL_+path}"><meta property="og:image" content="${URL_}/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="אסף דגני, שחקן תיאטרון, מדבב וזמר"><meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="/fonts/karantina-hebrew-700-normal.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/site.css?v=${V}">${extra}</head>
<body class="p-${id}"><a class="skip" href="#main">דילוג לתוכן</a>
<nav class="tabs" aria-label="ניווט ראשי"><ul>${P.map(([k,h,t])=>`<li><a href="${h}"${k===id?' aria-current="page"':''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ic[k]}"/></svg>${t}</a></li>`).join('')}</ul></nav>
<main id="main" tabindex="-1">${body}</main>
<footer><p>אסף דגני, שחקן תיאטרון, מדבב וזמר</p><p>עיצוב ובניית האתר: אליאור מצליח סאסי</p></footer><script src="/site.js?v=${V}" defer></script></body></html>`};
const cv=c=>`<a class="btn ${c}" href="/assaf-dgani-cv.pdf" download="אסף דגני - קורות חיים.pdf">קורות חיים (PDF)</a>`;
// home: every line is title first, then the character
const line=(t,r)=>`<li><strong>${e(t)}</strong>${r?`<span>${e(r)}</span>`:''}</li>`;
const groups=(L,h)=>L.map(g=>`<section class="grp"><${h}>${e(g.name)}</${h}><ul class="lines">${g.shows.map(s=>line(s.title,s.soon?'בקרוב':s.role)).join('')}</ul></section>`).join('');
const home=`<div class="hero"><img src="/img/assaf-1400.webp" srcset="/img/assaf-800.webp 800w,/img/assaf-1400.webp 1400w" sizes="(min-width:860px) 50vw,100vw" width="1400" height="1553" alt="אסף דגני בחולצה בצבע חרדל, מביט למצלמה" fetchpriority="high">
<div class="ht"><h1>אסף דגני</h1><p class="who">שחקן תיאטרון, מדבב וזמר</p><p class="cta"><a class="btn" href="/video#showreel">לצפייה בשואוריל</a>${hasC?'<a class="btn ghost" href="/about#contact">יצירת קשר</a>':cv('ghost')}</p>
<p class="aw"><strong>שחקן השנה בתפקיד משנה, 2025</strong>פרס הבמה לילדים ולנוער, על "חיים וניסים"</p></div></div>
<div class="cols"><section><h2>הצגות</h2>${groups(S.theatres,'h3')}</section><section><h2>הצגות ילדים</h2>${groups(S.kids,'h3')}</section>
<section><h2>דיבובים</h2><ul class="lines">${S.dubs.home.map(x=>line(...x)).join('')}</ul><p><a class="btn ghost" href="/dubbing">לכל הדיבובים</a></p></section></div>`;
const show=s=>`<li class="row"><div><h4>${e(s.title)}</h4>${s.role?`<p class="role"><span class="vh">בתפקיד </span>${e(s.role)}</p>`:''}${s.text?`<p class="meta">${e(s.text)}</p>`:''}${s.award?`<p class="meta award">${e(s.award)}</p>`:''}</div></li>`;
const soon=S.theatres.concat(S.kids).flatMap(g=>g.shows.filter(s=>s.soon).map(s=>({...s,at:g.name})));
const sg=L=>L.map(g=>({...g,shows:g.shows.filter(s=>!s.soon)})).filter(g=>g.shows.length).map(g=>`<section class="grp"><h3>${e(g.name)}</h3><ul class="rows">${g.shows.map(show).join('')}</ul></section>`).join('');
const shows=`<h1>הצגות</h1>${soon.map(s=>`<section class="soon"><p>בקרוב ב${e(s.at)}</p><h2>${e(s.title)}</h2></section>`).join('')}<div class="cols two"><section><h2>תיאטרון</h2>${sg(S.theatres)}</section><section><h2>ילדים ונוער</h2>${sg(S.kids)}</section></div>`;
const years=[...new Set(D.map(d=>d.year))];
const dub=d=>`<li class="row dub" data-k="${d.kind}${d.sing?' שירה':''}"><div><h3>${e(d.title)}</h3>${d.roles.length?`<p class="role"><span class="vh">בתפקיד </span>${e(d.roles.join(', '))}</p>`:''}<p class="meta">${e([d.soon?'בקרוב':'',d.kind,d.where].filter(Boolean).join(', '))}</p></div>${d.poster?`<img src="/posters/${d.poster}" width="240" height="350" alt="" loading="lazy" decoding="async">`:''}</li>`;
const dubbing=`<h1>דיבובים</h1><form class="find" role="search" onsubmit="return false"><label for="q">חיפוש סרט, סדרה או דמות</label><input id="q" type="search" autocomplete="off" enterkeyhint="search">
<div class="ch" role="group" aria-label="סינון">${['הכול','סרט','סדרה','שירה'].map((k,i)=>`<button type="button" data-f="${i?k:''}" aria-pressed="${!i}">${['הכול','סרטים','סדרות','שירה'][i]}</button>`).join('')}</div></form><p id="count" class="meta" role="status">${D.length} סרטים וסדרות</p>
<div id="list">${years.map(y=>`<section class="year"><h2>${y||'ללא שנה'}</h2><ul class="rows">${D.filter(d=>d.year===y).map(dub).join('')}</ul></section>`).join('')}</div>`;
const vid=(id,t,txt,c='')=>`<section class="vid ${c}" id="${id}"><h2>${e(t)}</h2><video controls playsinline preload="none" poster="/img/${id}.webp" aria-label="${e(t)}"><source src="/video/${id}.mp4" type="video/mp4"></video><p>${e(txt)}</p></section>`;
const yt=(id,t,img,h='h3')=>`<li><button class="yt" type="button" data-v="${id}" data-t="${e(t)}"><img src="${img}" alt="" loading="lazy"><span class="pl" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span><span class="yl"><span class="vh">הפעלת הטריילר של </span>${e(t)}</span></button></li>`;
const tr=D.filter(d=>d.trailer).slice(0,12);
const video=`<h1>וידאו</h1>${vid('showreel','שואוריל דיבוב','קטעים מ"גיבורה בהפתעה 2" (לני גליק), "התיבה של נוח" (נוח), "שומרת הדרקונים" (דיאו), "סיפור הברווזים" (גוגו), "דרדסים" (דרדס פרא), "קפטן שן חרב ויהלום הקסמים" (קפטן שן חרב), "תעלול של משלוח 2" (דון הנשר), "לגו מארוול" (הפנתר השחור) ו"דרגון בול סופר" (מקיטה).','main')}
<div class="cols two">${vid('ratigan','בזיל הבלש הגדול','שיר הנבל של ראטיגן. דאבי דאב, בימוי: ענת ניב.')}${vid('reel','עוד קטעי דיבוב','בין היתר מטרזן, סינדרלה, בזיל הבלש הגדול ודרדסים.')}${vid('train','חיות על הרכבת','למעלה הסרט, למטה אסף מדבב אותו ברכבת.','tall')}</div>
<section class="trs"><h2>טריילרים</h2><ul>${yt('f84tEL-ptX8','חנן הגנן','/img/hanan.webp')}${tr.map(d=>yt(d.trailer,d.title,`https://i.ytimg.com/vi/${d.trailer}/hqdefault.jpg`)).join('')}</ul></section>`;
const tel=C.phone.replace(/\D/g,'').replace(/^0/,'972');
const about=`<h1>אודות</h1><div class="cols two"><section class="bio">${S.bio.map(p=>`<p>${e(p.replace('{N}',N))}</p>`).join('')}<p>${cv('')}</p></section>${hasC?`<section id="contact"><h2>יצירת קשר</h2><ul class="con">${C.phone?`<li><a class="btn" href="tel:+${tel}">טלפון: <bdi>${e(C.phone)}</bdi></a></li><li><a class="btn ghost" href="https://wa.me/${tel}">וואטסאפ</a></li>`:''}${C.email?`<li><a class="btn ghost" href="mailto:${e(C.email)}"><bdi>${e(C.email)}</bdi></a></li>`:''}${C.agent?`<li>${e(C.agent)}</li>`:''}</ul></section>`:''}
<figure><img src="/img/hanan.webp" width="960" height="540" alt="אסף דגני בתפקיד חנן הגנן, מתוך הטריילר של ההצגה" loading="lazy"><figcaption>"חנן הגנן", תיאטרון המדיטק</figcaption></figure></div>`;
fs.rmSync('dist',{recursive:true,force:true}); fs.cpSync('public','dist',{recursive:true});
const w=(f,s)=>fs.writeFileSync('dist/'+f,s), who='שחקן תיאטרון, מדבב וזמר';
w('index.html',page('home','אסף דגני - '+who,`אסף דגני, ${who}. הצגות, דיבובים, שואוריל וקורות חיים.`,home,`<script type="application/ld+json">${JSON.stringify(person).replace(/</g,'\\u003c')}</script>`));
w('shows.html',page('shows','הצגות - אסף דגני','ההצגות של אסף דגני: הבימה, תיאטרון חיפה, תיאטרון באר שבע, המדיטק ואורנה פורת.',shows));
w('dubbing.html',page('dubbing','דיבובים - אסף דגני',`יותר מ-${N} סרטים וסדרות בקולו של אסף דגני, עם שמות הדמויות.`,dubbing));
w('video.html',page('video','וידאו - אסף דגני','שואוריל הדיבוב של אסף דגני, קטעי דיבוב וטריילרים.',video));
w('about.html',page('about','אודות - אסף דגני','על אסף דגני, '+who+', וקורות חיים להורדה.',about));
w('404.html',page('404','הדף לא נמצא - אסף דגני','הדף לא נמצא','<h1>הדף לא נמצא</h1><p>ייתכן שהכתובת השתנתה.</p><p><a class="btn" href="/">לעמוד הראשי</a></p>','<meta name="robots" content="noindex">'));
w('robots.txt',`User-agent: *\nAllow: /\nSitemap: ${URL_}/sitemap.xml\n`);
w('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${P.map(p=>`<url><loc>${URL_+p[1]}</loc></url>`).join('')}</urlset>\n`);
console.log('built',URL_,D.length,'titles');
