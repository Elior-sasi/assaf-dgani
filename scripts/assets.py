# Run by hand after changing content/site.json: share image, icon and the CV PDF.
import json,base64,pathlib
from playwright.sync_api import sync_playwright
R=pathlib.Path(__file__).resolve().parent.parent; S=json.loads((R/'content/site.json').read_text()); D=json.loads((R/'content/dubs.json').read_text())
b=lambda p:base64.b64encode((R/'public'/p).read_bytes()).decode()
ff=''.join(f"@font-face{{font-family:{f};font-weight:{w};src:url(data:font/woff2;base64,{b(f'fonts/{n}-{s}-{w}-normal.woff2')});unicode-range:{r}}}" for f,n,ws in(('K','karantina',(700,)),('A','assistant',(400,700))) for w in ws for s,r in(('hebrew','U+0590-05FF'),('latin','U+0000-00FF')))
img='data:image/webp;base64,'+b('img/assaf-1400.webp'); N=(len(D)-1)//10*10
og=f'''<style>{ff}*{{margin:0;box-sizing:border-box}}body{{width:1200px;height:630px;background:#3f465c;color:#fff;overflow:hidden;position:relative}}div{{direction:rtl}}img{{position:absolute;left:-70px;top:0;width:640px;height:630px;object-fit:cover;object-position:50% 8%;mask:linear-gradient(to right,#000 80%,transparent)}}div{{position:absolute;right:64px;top:150px}}h1{{font:700 212px/1 K}}p{{font:700 42px/1.3 A;color:#f3bd5c}}</style><img src="{img}"><div><h1>אסף דגני</h1><p>שחקן תיאטרון, מדבב וזמר</p></div>'''
ico=f'''<style>{ff}body{{margin:0;width:180px;height:180px;background:#3f465c;color:#f3bd5c;display:grid;place-items:center;font:700 190px/1 K}}</style><span>א</span>'''
C=S['contact']; con=' | '.join(x for x in(C['phone'],C['email'],C['agent']) if x)
grp=lambda L:''.join(f'''<h3>{g['name']}</h3><ul>{''.join(f"<li><b>{s['title']}</b>{', '+s['role'] if s['role'] else ''}{' (בקרוב)' if s.get('soon') else ''}{'. '+s['award'] if s.get('award') else ''}</li>" for s in g['shows'])}</ul>''' for g in L)
w=[('בזיל הבלש הגדול','ראטיגן'),('בובספוג הסרט: מחפשים את מכנסמרובע','ההולנדי המעופף'),('הקס: עולם מכושף','הירונימוס'),('קופצים בראש','ראש העיר'),('ציידות השדים של הקיי פופ','גי-מה'),('נאקלס','הקונה'),("טרזן וג'יין",'טרזן'),('התיבה של נוח','נוח'),('סיפור הברווזים','גוגו'),('רובוטריקים: ניצוץ כדור הארץ',"ווילג'ק"),('דרגון בול סופר','מקיטה'),('דרגון בול Z קאי','זארבון'),('לגו מארוול הנוקמים: קוד אדום','הפנתר השחור'),('פרנקי והמפלצות','פולברט')]
cv=f'''<!doctype html><html lang=he dir=rtl><title>אסף דגני - קורות חיים</title><style>{ff}@page{{size:A4;margin:16mm 17mm}}*{{margin:0;padding:0;box-sizing:border-box}}body{{font:400 11.5pt/1.45 A;color:#1f2230}}header{{display:flex;justify-content:space-between;align-items:end;border-bottom:3px solid #f3bd5c;padding-bottom:10px;margin-bottom:12px}}header img{{width:92px;height:112px;object-fit:cover;object-position:60% 0;border-radius:4px}}h1{{font:700 58pt/1 K}}h2{{font:700 25pt/1.1 K;color:#3f465c;margin:12px 0 2px}}h3{{font-size:11.5pt;margin-top:6px;color:#4a5064}}ul{{list-style:none}}.c{{display:grid;grid-template-columns:1fr 1fr;gap:0 28px}}</style><header><div><h1>אסף דגני</h1><p><b>שחקן תיאטרון, מדבב וזמר</b></p><p>{con}</p></div><img src="{img}" alt="אסף דגני"></header>
<h2>פרסים</h2><p><b>שחקן השנה בתפקיד משנה, 2025</b>, פרסי הבמה לילדים ולנוער (אסיטז'), על "חיים וניסים"</p><p>מועמדויות: "איפה הים?" (שחקן ראשי), "המסע אל ארץ המילים", "זרעים של אמת", "עלילות הנסיך ככה"</p>
<div class=c><section><h2>תיאטרון</h2>{grp(S['theatres'])}</section><section><h2>ילדים ונוער</h2>{grp(S['kids'])}</section></div>
<h2>דיבוב</h2><p>יותר מ-{N} סרטים וסדרות, בהם:</p><ul class=c>{''.join(f'<li><b>{a}</b>, {r}</li>' for a,r in w)}</ul></html>'''
with sync_playwright() as p:
    br=p.chromium.launch(); g=br.new_page(viewport={'width':1200,'height':630}); g.set_content(og); g.wait_for_timeout(500); g.screenshot(path=str(R/'public/og.jpg'),type='jpeg',quality=86)
    g.set_viewport_size({'width':180,'height':180}); g.set_content(ico); g.wait_for_timeout(300); g.screenshot(path=str(R/'public/apple-touch-icon.png'))
    g.set_content(cv); g.wait_for_timeout(500); g.pdf(path=str(R/'public/assaf-dgani-cv.pdf'),prefer_css_page_size=True,print_background=True,tagged=True)
(R/'public/icon.svg').write_text('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180"><image width="180" height="180" href="data:image/png;base64,'+b('apple-touch-icon.png')+'"/></svg>')
