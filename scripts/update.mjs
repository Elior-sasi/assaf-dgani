// Pulls Assaf's dubbing credits from echodub.org into content/dubs.json, and small local copies of the posters.
import fs from 'node:fs'; import crypto from 'node:crypto'; import sharp from 'sharp';
const SRC=process.env.ECHODUB||'https://www.echodub.org', NAME='אסף דגני';
const cfg=JSON.parse(fs.readFileSync('content/site.json','utf8')).dubs;
const get=async u=>{const r=await fetch(u);if(!r.ok)throw new Error(r.status+' '+u);return r.json()};
const D=await get(SRC+'/data.json'), OV=await get(SRC+'/overrides.json');
const me=D.names.indexOf(NAME), today=new Date().toISOString().slice(0,10);
const url=s=>!s?'':s[0]==='/'?SRC+s:/^https?:/.test(s)?s:s[0]==='t'?'https://image.tmdb.org/t/p/w342'+s.slice(1):s[0]==='w'?'https://static.wikia.nocookie.net/'+s.slice(1):'';
const clean=r=>[...new Set(r.replace(/\([^)]*\)/g,'').split('/').map(x=>x.trim()).filter(x=>x&&/[א-ת]/.test(x)&&x!=='דמויות שונות'))];
const out=[];
for(const p of D.prods){
  const o=OV[`${p.base}|${p.y1||''}`]||OV[`${p.title}|${p.y1||''}`]||{};
  let cr=p.cr.filter(c=>c[0]===me).map(c=>[D.kinds[c[1]],c[2]||'']);
  for(const [n,k,r] of o.del||[]) if(n===NAME) cr=cr.filter(c=>!(c[0]===k&&c[1]===(r||'')));
  for(const [n,k,r] of o.add||[]) if(n===NAME) cr.push([k,r||'']);
  cr=cr.filter(c=>c[0]==='cast'||c[0]==='guest');
  if(!cr.length) continue;
  const base=o.title||p.title; if(cfg.exclude.includes(base)) continue;
  const x=cfg.extra[base]||{}, cy=((OV._cryear||{})[`${p.base}|${p.y1||''}`]||{});
  const year=+(cy[NAME+'|cast']||cy[NAME]||p.y1||0)||null, premiere=o.premiere||p.premiere||'';
  out.push({title:x.title||base,roles:x.roles||[...new Set(cr.flatMap(c=>clean(c[1])))],year,kind:(o.kind||p.kind)==='סדרה'?'סדרה':'סרט',
    where:((o.platform||p.platform||'').split(',')[0]||'').trim(),soon:premiere>today,sing:cfg.singing.includes(base),src:o.noposter&&!o.poster?'':url(o.poster||(o.tposter?'t'+o.tposter:p.poster)),
    trailer:(typeof o.trailer==='string'?o.trailer:p.trailer?.id)||''});
}
// a sudden drop means echodub is broken, not that he lost his credits: keep what is on the site
const old=fs.existsSync('content/dubs.json')?JSON.parse(fs.readFileSync('content/dubs.json','utf8')):[];
if(out.length<old.length*0.8) throw new Error(`only ${out.length} titles, had ${old.length}`);
for(const t of out){
  t.poster='';
  if(t.src){ const f=crypto.createHash('sha1').update(t.src).digest('hex').slice(0,12)+'.webp';
    if(!fs.existsSync('public/posters/'+f)) try{ const r=await fetch(t.src); if(!r.ok) throw new Error(r.status);
      await sharp(Buffer.from(await r.arrayBuffer())).resize(240,350,{fit:'cover'}).webp({quality:78}).toFile('public/posters/'+f)}catch(e){console.log('no poster',t.title,e.message);continue}
    t.poster=f } }
for(const t of out) delete t.src;
out.sort((a,b)=>(b.year||0)-(a.year||0)||a.title.localeCompare(b.title,'he'));
const keep=new Set(out.map(t=>t.poster)); for(const f of fs.readdirSync('public/posters')) if(!keep.has(f)) fs.unlinkSync('public/posters/'+f);
fs.writeFileSync('content/dubs.json','[\n'+out.map(t=>JSON.stringify(t)).join(',\n')+'\n]\n');
console.log(out.length,'titles,',out.filter(t=>!t.poster).length,'without poster');
