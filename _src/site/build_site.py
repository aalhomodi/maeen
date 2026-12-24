import re, os
IC = '/home/claude/posters/node_modules/lucide-static/icons/'
def ic(n, s=24):
    t = open(IC + n + '.svg').read()
    t = re.sub(r'<!--.*?-->', '', t, flags=re.S)
    t = re.sub(r'width="24"', f'width="{s}"', t); t = re.sub(r'height="24"', f'height="{s}"', t)
    return t.replace('<svg', '<svg aria-hidden="true" focusable="false"').replace('class="lucide', 'class="i lucide').strip()

NAV = [('index.html', 'الرئيسية', 'house'), ('programs.html', 'البرامج الإرشادية', 'presentation'), ('posters.html', 'المنشورات', 'image'), ('library.html', 'مكتبة صوري', 'images'),
       ('forms.html', 'النماذج الإرشادية', 'file-text'), ('reports.html', 'إعداد التقارير', 'file-chart-column'), ('messages.html', 'رسائل توعوية', 'message-square-text'), ('videos.html', 'المنصة الرقمية', 'circle-play'), ('adhkar.html', 'أذكار الصباح', 'sunrise'), ('calendar.html', 'التقويم التدريبي', 'calendar-days'), ('timeline.html', 'الخط الزمني', 'clock'), ('#contact', 'تواصل معنا', 'mail')]

def page(fn, title, body, lead=None, crumb=True, scripts=''):
    MAIN = ['index.html', 'programs.html', 'forms.html', 'calendar.html', 'timeline.html']
    lk = lambda h, t: f'<a href="{h}"{" aria-current=\"page\"" if h == fn else ""}>{t}</a>'
    rest = [x for x in NAV if x[0] not in MAIN]
    nav = ''.join(lk(h, t) for h, t, i in NAV if h in MAIN) + f'<div class="more"><button type="button" class="mbtn{" cur" if fn in [x[0] for x in rest] else ""}" aria-expanded="false" aria-haspopup="true">{ic("menu", 18)}<span>المزيد</span></button><div class="mdrop">' + ''.join(lk(h, t) for h, t, i in rest) + '</div></div>'
    head = '' if not crumb else f'''<div class="phead"><div class="wrap"><nav class="crumb" aria-label="مسار التنقل"><a href="index.html">الرئيسية</a><span>/</span><span>{title}</span></nav><h1>{title}</h1></div></div>'''
    return f'''<!DOCTYPE html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title} | مَعين — وحدة الخدمات الإرشادية</title><link rel="stylesheet" href="assets/site.css?v=65"><link rel="icon" href="assets/icons/icon-192.png"><link rel="manifest" href="manifest.json"><meta name="theme-color" content="#0B3345"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="apple-mobile-web-app-title" content="مَعين"><link rel="apple-touch-icon" href="assets/icons/icon-180.png"><script>if('serviceWorker' in navigator && location.protocol==='https:')addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{{}}));</script><script>(function(){{if(!/(github\\.io|pages\\.dev)$/.test(location.hostname))return;var s=document.createElement('script');s.async=1;s.src='//gc.zgo.at/count.js';s.setAttribute('data-goatcounter','https://maeen-tvtc.goatcounter.com/count');document.head.appendChild(s);document.addEventListener('click',function(e){{var a=e.target.closest&&e.target.closest('a[download]');if(!a)return;var n=a.getAttribute('download')||a.textContent.trim();if(window.goatcounter&&goatcounter.count)goatcounter.count({{path:'تحميل/'+n,title:'تحميل: '+n,event:true}});}},true);}})();</script></head>
<body>
<a class="skip" href="#main">تخطَّ إلى المحتوى</a>
<div class="top"><div class="wrap"><span>منصة مَعين · وحدة الخدمات الإرشادية</span><span class="tr"><span id="hdate"></span><span class="by">© عبدالرحمن الحمودي</span></span></div></div>
<header class="hdr"><div class="wrap">
 <a class="brand" href="index.html"><span class="nm"><b>مَعين</b><small>منصة وحدة الخدمات الإرشادية</small></span></a>
 <button class="burger" aria-label="القائمة" aria-expanded="false" aria-controls="mnav">{ic('menu')}</button>
 <nav class="mnav" id="mnav" aria-label="القائمة الرئيسية">{nav}</nav>
</div></header>
<main id="main">{head}{body}</main>
<footer class="ftr"><div class="wrap">
 <div class="fcol fct" id="contact"><h2>تواصل معنا</h2>
 <a href="https://x.com/ID7_11" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77zm-1.08 16.17h1.7L7.4 4.74H5.58z"/></svg><bdi dir="ltr">@ID7_11</bdi></a>
 <a href="https://t.me/ID7_11" target="_blank" rel="noopener">{ic('send',18)}<bdi dir="ltr">t.me/ID7_11</bdi></a>
 <a href="tel:0552733930">{ic('phone',18)}<bdi dir="ltr">0552733930</bdi></a>
 <a href="mailto:a.alhomodi@tvtc.gov.sa">{ic('mail',18)}<bdi dir="ltr">a.alhomodi@tvtc.gov.sa</bdi></a></div>
 <div class="fcol"><h2>الخصوصية</h2><p>جميع البيانات في خصوصية وسرية تامة، تبقى في جهازك ولا يتم تخزينها أو إرسالها لأي مكان.</p></div>
</div><div class="fbar"><div class="wrap"><span>© عبدالرحمن الحمودي</span><span>جميع الحقوق محفوظة</span></div></div></footer>
<script src="assets/data.js?v=10"></script><script src="assets/slides.js?v=6"></script><script src="assets/site.js?v=46"></script>{scripts}
</body></html>'''

W = {}
# ---------- home
cards = [('programs.html', 'presentation', 'البرامج الإرشادية', '10 عروض تقديمية جاهزة بهوية المؤسسة لبرامج الوحدة خلال العام التدريبي.', '10 برامج'),
         ('posters.html', 'image', 'المنشورات التوعوية', 'منشورات مصمّمة لكل برنامج، جاهزة للطباعة والنشر في الشاشات ومنصات التواصل.', '50 منشور'),
         ('forms.html', 'file-text', 'النماذج الإرشادية', 'نماذج سرية وخاصة، تُعبّأ وتُطبع، ولا تُحفظ إلا في جهازك.', '18 نموذج'),
         ('reports.html', 'file-chart-column', 'إعداد التقارير', 'أدخل بيانات البرنامج وارفع الصور، ويُخرج لك تقريرًا بشرائح احترافية.', 'تلقائي'),
         ('library.html', 'images', 'مكتبة صوري', 'احفظ صور تنفيذ كل برنامج أولاً بأول، وتلقاها جاهزة في التقرير الختامي.', 'في جهازك'),
         ('videos.html', 'circle-play', 'المنصة الرقمية', 'مكتبة مقاطع مرئية توعوية مرتبطة ببرامج الوحدة.', 'مرئيات'),
         ('adhkar.html', 'sunrise', 'أذكار الصباح', 'أذكار الصباح تبدأ بها يومك', 'يومي')]
home = f'''<section class="hero"><div class="wrap">
 <div class="htxt"><div class="greet" id="greet" hidden><span class="sun" aria-hidden="true"></span><b></b><span class="gt"></span></div><div class="shift" id="shift" hidden><div class="sh-t"><span class="sh-l">المتبقي على الانصراف</span><span class="sh-c" dir="ltr"><span><b id="shH">00</b><i>ساعة</i></span><em>:</em><span><b id="shM">00</b><i>دقيقة</i></span><em>:</em><span><b id="shS">00</b><i>ثانية</i></span></span></div><div class="sh-b"><span id="shB"></span></div></div><h1>منصة مَعين</h1>
 <p>دليل شامل لمشرف وحدة الخدمات الإرشادية</p>
 <div class="hbtns"><a class="b pri" href="programs.html">استعرض البرامج</a><a class="b ghost" href="forms.html">النماذج الإرشادية</a></div>
 <div class="pushbox" id="pushbox"><button type="button">فعّل الإشعارات</button><p hidden></p></div>
 <ul class="hnums"><li><b>10</b>برامج إرشادية</li><li><b>18</b>نموذج</li><li><b>50</b>منشور</li><li><b>40</b>رسالة توعوية</li></ul></div>
 <div class="hlogo" aria-hidden="true"><svg viewBox="0 0 320 320">
  <defs><linearGradient id="gp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6FD6E1"/><stop offset="1" stop-color="#1A93A3"/></linearGradient>
  <linearGradient id="gg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F0D08F"/><stop offset="1" stop-color="#C8963E"/></linearGradient></defs>
  <circle cx="160" cy="160" r="150" fill="#ffffff08" stroke="#ffffff1f"/>
  <circle cx="160" cy="160" r="124" fill="none" stroke="#1A93A3" stroke-opacity=".5" stroke-width="2" stroke-dasharray="3 9" stroke-linecap="round"/>
  <circle cx="160" cy="112" r="26" fill="url(#gp)"/>
  <path d="M118 196 c0-28 18-46 42-46 s42 18 42 46 q0 8-8 8 h-68 q-8 0-8-8z" fill="url(#gp)"/>
  <path d="M74 136 C 70 214 118 250 160 250" fill="none" stroke="url(#gg)" stroke-width="16" stroke-linecap="round"/>
  <path d="M246 136 C 250 214 202 250 160 250" fill="none" stroke="#E8C27A" stroke-width="16" stroke-linecap="round"/>
 </svg><div class="hwm"><b>مَعين</b><span>وحدة الخدمات الإرشادية</span></div></div>
</div></section><section class="wk3" id="word" hidden><div class="in"><span class="t"><span class="wt">همسة إرشادية</span><em class="wn" hidden></em></span><p class="wx"></p><span class="s"><i class="wi"></i><span><b class="wa"></b><small class="wr"></small><small class="wo"></small></span></span><div class="ar">هل لديك كلمة لزملائك؟ <button type="button" class="lnk" id="shareW">شارك كلمتك</button></div></div></section>
<div class="wdlg" id="wdlg" hidden><form class="wf" id="wform"><div class="wtop"><h3>شارك كلمة مع زملائك</h3><button type="button" class="wx2" id="wx2" aria-label="إغلاق">✕</button></div><p class="wh">تصل كلمتك إلى مشرف المنصة، وقد تُنشر في الصفحة الرئيسية باسمك.</p>
<label>كلمتك<textarea name="text" rows="4" maxlength="600" required placeholder="نصيحة مهنية، تجربة، أو كلمة تحفيزية للزملاء المشرفين"></textarea></label>
<div class="w2"><label>الاسم<input name="name" maxlength="60" required></label><label>الصفة<input name="role" maxlength="80" value="مشرف وحدة الخدمات الإرشادية"></label></div>
<label>المنشأة<input name="org" maxlength="100"></label><div class="wph"><span class="pv" id="wpv"></span><label class="pb">صورتك (اختياري)<input type="file" accept="image/*" id="wpf" hidden></label><button type="button" class="lnk" id="wpx" hidden>إزالة</button></div><label>للتواصل (اختياري)<input name="contact" maxlength="80" placeholder="جوال أو بريد"></label>
<input name="website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
<p class="wn2">بإرسالك توافق على نشر كلمتك واسمك وصفتك ومنشأتك وصورتك (إن أرفقتها) في المنصة. تُحفظ مؤقتًا حتى تُنشر أو تُحذف، ولا يُنشر رقم التواصل.</p>
<div class="wb"><button type="submit" class="b pri">إرسال</button><button type="button" class="b ghost2" id="wclose">إلغاء</button></div><p class="wm" role="status"></p></form></div>
<section class="sec"><div class="wrap"><div class="shead"><h2>خدمات المنصة</h2><p>اختر الخدمة للانتقال إلى صفحتها.</p></div>
<div class="svc">{''.join(f'<a class="card" href="{h}"><span class="ico">{ic(i, 28)}</span><h3>{t}</h3><p>{d}</p><span class="more"><em>{m}</em>الدخول {ic("arrow-left", 18)}</span></a>' for h, i, t, d, m in cards)}</div></div></section>
<section class="sec alt"><div class="wrap about">
 <div><h2>عن المنصة</h2><p>أُعدّت «مَعين» لتكون حقيبة عمل مشتركة لوحدات الخدمات الإرشادية في المعاهد والكليات التقنية، بمحتوى موحّد مبني على أدلة المؤسسة وبرامجها المعتمدة، وبتصميم يلتزم بهويتها البصرية.</p></div>
 <ul class="feat"><li>{ic('shield-check', 22)}<span><b>بياناتك في جهازك</b>لا يُرسل أي مدخل إلى خادم</span></li><li>{ic('printer', 22)}<span><b>جاهزة للطباعة</b>نماذج وتقارير بمقاسات A4</span></li><li>{ic('smartphone', 22)}<span><b>تعمل على كل الأجهزة</b>الحاسب والجوال واللوحي</span></li></ul>
</div></section>'''
W['index.html'] = page('index.html', 'الرئيسية', home, crumb=False)

# ---------- programs
W['programs.html'] = page('programs.html', 'البرامج الإرشادية', '''<section class="sec"><div class="wrap">
<div class="tools"><p class="count" id="dcount"></p><p class="note" id="dlnote" role="status"></p></div>
<div class="decks" id="decks"></div></div></section>''', 'عروض تقديمية بمقاس 4:3 وبهوية المؤسسة، جاهزة للتعديل والعرض. حمّل العرض وعدّل عليه بما يناسب منشأتك.')

# ---------- posters
W['posters.html'] = page('posters.html', 'المنشورات التوعوية', '''<section class="sec"><div class="wrap side">
<a class="qk qpost" href="post.html">''' + ic('image-plus', 34) + '''<span><b>إعداد منشور</b><small>صمّم إعلانًا أو تنبيهًا أو دعوة أو تهنئة بقالب جاهز للنشر</small></span>''' + ic('arrow-left', 22) + '''</a>
<details class="cust" id="cust"><summary>تخصيص المنشورات باسم منشأتك (اختياري)</summary>
<p>يُضاف شريط أسفل كل منشور فيه اسم المنشأة واسم المشرف، ويُطبّق على العرض والتحميل. يُحفظ في جهازك فقط.</p>
<div class="cg"><label><span>اسم المنشأة</span><input id="cOrg" placeholder="مثال: الكلية التقنية بـ…"></label>
<label><span>اسم المشرف / المشرفة</span><input id="cName" placeholder="الاسم"></label>
<fieldset><legend>الصفة</legend><label><input type="radio" name="cG" value="m" checked> مشرف</label><label><input type="radio" name="cG" value="f"> مشرفة</label></fieldset>
<button type="button" class="b ghost2" id="cClr">إزالة التخصيص</button></div></details>
<aside class="filter"><h2>البرامج</h2><div id="ptabs" role="tablist" aria-label="البرامج"></div></aside>
<div><div class="tools"><p class="count" id="pcount"></p><div class="acts"><a class="b pri" id="pzip" download>تحميل منشورات البرنامج</a><a class="b ghost2" id="pall" href="zips/all.zip" download="المنشورات التوعوية - جميع البرامج.zip">تحميل الكل لجميع البرامج</a></div></div><p class="note" id="pnote" role="status"></p><div class="pgrid" id="pgrid"></div></div></div></section>
<div class="lb" id="lb" hidden><div class="lbin" role="dialog" aria-modal="true" aria-label="عرض المنشور"><img id="lbimg" alt=""><div class="lbbar"><button class="b pri" id="lbdl">تحميل المنشور</button><span id="lbmsg" role="status"></span><button class="b ghost2" id="lbx">إغلاق</button></div></div></div>''',
 'منشورات بمقاس 1600×1200 لكل برنامج من برامج الوحدة. اختر البرنامج، ثم اضغط على المنشور لعرضه وتحميله.')

# ---------- forms
W['forms.html'] = page('forms.html', 'النماذج الإرشادية', '''<section class="sec"><div class="wrap">
<div class="tools"><label class="search">''' + ic('search', 18) + '''<input id="fq" type="search" placeholder="ابحث باسم النموذج أو رقمه"></label><p class="note" id="fnote" role="status"></p></div>
<div id="groups"></div></div></section>''', 'النموذج الإلكتروني يُعبّأ في المتصفح ويُطبع مباشرة، ونسخة ⁨Word⁩ للتعديل والحفظ. بياناتك لا تغادر جهازك.')

# ---------- reports
steps = [('pencil-line', 'اختر نوع التقرير والقالب', 'تقرير برنامج أو تقرير ختامي للفصل، بثلاثة قوالب: كلاسيكي ومتدرّج وإطارات.'),
         ('images', 'أدخل البيانات وارفع الصور', 'محتوى جاهز لكل برنامج، وحتى 40 صورة لكل برنامج في التقرير الختامي مع تعليقاتها.'),
         ('printer', 'اطبع أو احفظ PDF', 'يُخرج تقريرًا بشرائح أفقية بهوية المؤسسة، جاهزًا للرفع للإدارة.')]
W['reports.html'] = page('reports.html', 'إعداد التقارير', f'''<section class="sec"><div class="wrap">
<div class="quick"><a class="qk" href="report.html">{ic('file-chart-column', 34)}<span><b>تقرير برنامج</b><small>تقرير عرضي لبرنامج واحد بعد تنفيذه</small></span>{ic('arrow-left', 22)}</a>
<a class="qk" href="report.html?m=f">{ic('files', 34)}<span><b>تقرير ختامي للفصل</b><small>كل برامج الفصل وإحصائياته وصوره في تقرير واحد</small></span>{ic('arrow-left', 22)}</a></div>
<ol class="steps">{''.join(f'<li><span class="n">{i+1}</span><span class="ico">{ic(c, 26)}</span><h3>{t}</h3><p>{d}</p></li>' for i, (c, t, d) in enumerate(steps))}</ol>
''', 'أداة تحوّل بيانات البرامج وصورها إلى تقرير برنامج أو تقرير ختامي للفصل، بشرائح احترافية خلال دقائق. احفظ المسودة وأكمل لاحقًا.')

# ---------- videos
W['messages.html'] = page('messages.html', 'رسائل توعوية', '''<section class="sec"><div class="wrap"><div class="mchips" id="mchips"></div><div id="msgs"></div><p class="note" id="mnote" role="status"></p></div></section>''',
 'رسائل قصيرة جاهزة لكل برنامج توعوي، انسخها بضغطة وانشرها في منصة إكس وغيرها.')
W['videos.html'] = page('videos.html', 'المنصة الرقمية', '''<section class="sec"><div class="wrap"><p class="note" id="vnote" role="status"></p><div id="vids"></div></div></section>''',
 'مقاطع توعوية قصيرة لبرامج الوحدة، بنسخة عرضية للشاشات ونسخة طولية للجوال. شغّل المقطع أو حمّله مباشرة.')

W['view.html'] = page('view.html', 'عرض البرنامج', '''<section class="sec vw"><div class="wrap">
<div class="vtop"><div><nav class="crumb"><a href="index.html">الرئيسية</a><span>/</span><a href="programs.html">البرامج الإرشادية</a></nav><h1 id="vt"></h1></div>
<div class="vdl"><a class="b ghost2" id="vpdf" download>PDF</a><a class="b ghost2" id="vppt" download>PowerPoint</a><button class="b pri" id="vfs">ملء الشاشة</button></div></div>
<div class="stage" id="stage"><img id="vimg" alt=""><button class="nv nx" id="vnext" aria-label="الشريحة التالية">''' + ic('chevron-left', 30) + '''</button><button class="nv pv" id="vprev" aria-label="الشريحة السابقة">''' + ic('chevron-right', 30) + '''</button><span class="vc" id="vc"></span></div>
<div class="thumbs" id="vth"></div><p class="note" id="vnote" role="status"></p></div></section>''', crumb=False)
W['calendar.html'] = page('calendar.html', 'التقويم التدريبي', '''<section class="sec"><div class="wrap">
<div class="cimgs">
<div class="cc"><button class="cimg" data-src="calendar/p-1.jpg" data-t="الفصل التدريبي الأول"><img src="calendar/p-1.jpg" alt="توزيع أسابيع الفصل التدريبي الأول"><span>الفصل التدريبي الأول</span></button><a class="cdl" href="calendar/p-1.jpg" download="الفصل التدريبي الأول 1448.jpg"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg>تحميل</a></div>
<div class="cc"><button class="cimg" data-src="calendar/p-2.jpg" data-t="الفصل التدريبي الثاني"><img src="calendar/p-2.jpg" alt="توزيع أسابيع الفصل التدريبي الثاني"><span>الفصل التدريبي الثاني</span></button><a class="cdl" href="calendar/p-2.jpg" download="الفصل التدريبي الثاني 1448.jpg"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg>تحميل</a></div>
<div class="cc"><button class="cimg" data-src="calendar/tvtc-1448.jpg" data-t="تقويم المؤسسة الرسمي"><img src="calendar/tvtc-1448.jpg" alt="التقويم التدريبي الرسمي للعام 1448/1449هـ"><span>تقويم المؤسسة الرسمي</span></button><a class="cdl" href="calendar/tvtc-1448.jpg" download="التقويم التدريبي الرسمي 1448.jpg"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg>تحميل</a></div>
</div>
<p class="chint">اضغط على أي تقويم لعرضه كاملاً. <a href="calendar/1448.pdf" download="توزيع أسابيع العام التدريبي 1448.pdf">تحميل توزيع الأسابيع كاملاً PDF</a></p>
<nav class="cjump"><a href="#s1">الفصل التدريبي الأول</a><a href="#s2">الفصل التدريبي الثاني</a><a href="#s3">تقويم المؤسسة الرسمي</a></nav>
<div id="calNow" class="calnow"></div><div id="cal"></div>
<p class="calnote">* تُعتمد ضمن هذا التقويم الإجازات الإضافية التي تصدر من وزارة التعليم.</p></div></section>
<div class="lb" id="lb" hidden><div class="lbin" role="dialog" aria-modal="true" aria-label="التقويم"><img id="lbimg" alt=""><div class="lbbar"><span></span><button class="b ghost2" id="lbx">إغلاق</button></div></div></div>''',
 'التقويم التدريبي للمنشآت التدريبية بالمؤسسة العامة للتدريب التقني والمهني للعام التدريبي 1448/1449هـ (2026–2027م).')
W['timeline.html'] = page('timeline.html', 'الخط الزمني', '''<section class="sec"><div class="wrap"><h2 class="calsec">الخط الزمني لأعمال الفصل التدريبي الثاني 1448هـ</h2><p class="tlsrc">المصدر: الخط الزمني الرسمي للفصل الثاني · <a href="calendar/timeline-2.jpg" target="_blank">عرض الصورة الأصلية</a></p>
<table class="ctbl sm tl"><thead><tr><th>م</th><th>الإجراء</th><th>الجهة</th><th>بداية الفترة</th><th>نهاية الفترة</th></tr></thead><tbody><tr><td>1</td><td style="text-align:right">التسجيل أونلاين للمتدربين المستمرين</td><td><span class="who tr">المتدرب</span></td><td><bdi dir="ltr">1448/06/26</bdi></td><td><bdi dir="ltr">1448/07/17</bdi></td></tr><tr><td>2</td><td style="text-align:right">فترة تقديم المتدربين لإعادة القيد</td><td><span class="who tr">المتدرب</span></td><td><bdi dir="ltr">1448/08/03</bdi></td><td><bdi dir="ltr">1448/08/08</bdi></td></tr><tr><td>3</td><td style="text-align:right">فترة إعادة القيد عن طريق المنشأة التدريبية</td><td><span class="who or">المنشأة</span></td><td><bdi dir="ltr">1448/08/03</bdi></td><td><bdi dir="ltr">1448/08/11</bdi></td></tr><tr><td>4</td><td style="text-align:right">فترة اعتماد طلبات إعادة القيد</td><td><span class="who or">المنشأة</span></td><td class="nd">عند إنشاء الطلب تلقائيًا</td><td><bdi dir="ltr">1448/08/11</bdi></td></tr><tr><td>5</td><td style="text-align:right">فترة تقديم المتدربين لطلبات معادلة المقررات</td><td><span class="who tr">المتدرب</span></td><td><bdi dir="ltr">1448/08/03</bdi></td><td><bdi dir="ltr">1448/08/29</bdi></td></tr><tr><td>6</td><td style="text-align:right">فترة تقديم المتدربين لطلب حذف وإضافة مقرر</td><td><span class="who tr">المتدرب</span></td><td><bdi dir="ltr">1448/08/09</bdi></td><td><bdi dir="ltr">1448/08/15</bdi></td></tr><tr><td>7</td><td style="text-align:right">فترة تقديم المتدربين لطلب تغيير التخصص</td><td><span class="who tr">المتدرب</span></td><td><bdi dir="ltr">1448/08/03</bdi></td><td><bdi dir="ltr">1448/08/08</bdi></td></tr><tr><td>8</td><td style="text-align:right">فترة تقديم المتدربين للتحويل من الفترة الصباحية إلى الفترة المسائية</td><td><span class="who tr">المتدرب</span></td><td><bdi dir="ltr">1448/08/03</bdi></td><td><bdi dir="ltr">1448/08/08</bdi></td></tr><tr><td>9</td><td style="text-align:right">فترة تقديم المتدربين لطلب النقل والزيارة</td><td><span class="who tr">المتدرب</span></td><td><bdi dir="ltr">1448/08/03</bdi></td><td><bdi dir="ltr">1448/08/08</bdi></td></tr><tr><td>10</td><td style="text-align:right">فترة تقديم المتدربين للتأجيل</td><td><span class="who tr">المتدرب</span></td><td><bdi dir="ltr">1448/08/03</bdi></td><td><bdi dir="ltr">1448/08/08</bdi></td></tr><tr><td>11</td><td style="text-align:right">فترة اعتماد طلبات النقل والزيارة من المنشأة الثانية</td><td><span class="who or">المنشأة</span></td><td class="nd">عند قبول الطلب من المنشأة الأولى</td><td><bdi dir="ltr">1448/08/11</bdi></td></tr><tr><td>12</td><td style="text-align:right">فترة تقديم النقل والزيارة من قبل المنشأة (إنشاء الطلب من المنشأة الأولى)</td><td><span class="who or">المنشأة</span></td><td><bdi dir="ltr">1448/08/03</bdi></td><td><bdi dir="ltr">1448/08/11</bdi></td></tr><tr><td>13</td><td style="text-align:right">فترة تنفيذ التأجيل من قبل المنشأة التدريبية</td><td><span class="who or">المنشأة</span></td><td><bdi dir="ltr">1448/08/03</bdi></td><td><bdi dir="ltr">1448/08/11</bdi></td></tr><tr><td>14</td><td style="text-align:right">فترة تغيير التخصص من قبل المنشأة التدريبية</td><td><span class="who or">المنشأة</span></td><td><bdi dir="ltr">1448/08/03</bdi></td><td><bdi dir="ltr">1448/08/11</bdi></td></tr><tr><td>15</td><td style="text-align:right">فترة اعتماد طلبات تغيير التخصص</td><td><span class="who or">المنشأة</span></td><td class="nd">عند إنشاء الطلب تلقائيًا</td><td><bdi dir="ltr">1448/08/11</bdi></td></tr><tr><td>16</td><td style="text-align:right">فترة اعتماد طلبات النقل والزيارة من قبل المنشأة (اعتماد الطلب من قبل المنشأة الثانية)</td><td><span class="who or">المنشأة</span></td><td class="nd">عند إنشاء الطلب تلقائيًا</td><td><bdi dir="ltr">1448/08/11</bdi></td></tr><tr><td>17</td><td style="text-align:right">فترة تقديم المتدربين للانسحاب الفصلي</td><td><span class="who tr">المتدرب</span></td><td><bdi dir="ltr">1448/08/09</bdi></td><td><bdi dir="ltr">1448/10/24</bdi></td></tr><tr><td>18</td><td style="text-align:right">فترة تقديم المتدربين لطلب الانسحاب من مقرر</td><td><span class="who tr">المتدرب</span></td><td><bdi dir="ltr">1448/08/16</bdi></td><td><bdi dir="ltr">1448/09/18</bdi></td></tr><tr><td>19</td><td style="text-align:right">احتساب المعدل وعمليات إنهاء الفصل التدريبي</td><td><span class="who or">المنشأة</span></td><td colspan="2"><bdi dir="ltr">1449/01/17</bdi></td></tr></tbody></table></div></div></section>''')
W['library.html'] = page('library.html', 'مكتبة صوري', """<section class="sec"><div class="wrap">
<p class="libnote">احفظ صور تنفيذ كل برنامج هنا أولاً بأول، وتلقاها جاهزة في التقرير الختامي. الصور تبقى في جهازك فقط.</p>
<div class="mchips" id="lchips"></div>
<div class="libbar"><h2 id="lname"></h2><div class="ladd"><label class="lk">نوع النشاط<select id="lkind"></select></label><label class="b pri lup">+ إضافة صور<input type="file" id="lfile" accept="image/*" multiple hidden></label></div></div>
<div class="lfil" id="lfil"></div>
<div class="libx"><button type="button" class="b ghost2" id="lexp">نقل للكمبيوتر</button><label class="b ghost2 lup">استيراد<input type="file" id="limp" accept=".json,application/json" multiple hidden></label></div>
<p class="libmsg" id="lmsg" role="status"></p>
<div class="lpk" id="lexd" hidden><div><h3>نقل الصور لجهاز آخر</h3><p class="lpx">يتجهّز لك ملف واحد فيه الصور وتعليقاتها. أرسله لنفسك أو لزميلك بالواتساب أو الإيميل، ثم افتح «مكتبة صوري» في الجهاز الآخر واضغط «استيراد». تقدر تستورد ملفات أكثر من مرشد مرة وحدة، وتنضم كلها في مكتبة واحدة بدون تكرار.</p><div class="lpb"><button type="button" class="b pri" data-x="cur">صور هذا البرنامج</button><button type="button" class="b ghost2" data-x="all">كل البرامج</button><button type="button" class="b ghost2" data-x="no">إلغاء</button></div></div></div>
<div class="lgrid" id="lgrid"></div>
<p class="lempty" id="lempty" hidden>ما أضفت صورًا لهذا البرنامج بعد.</p>
</div></section>""", scripts='<script src="assets/lib/photos.js?v=3"></script><script src="assets/library.js?v=3"></script>')

for k, v in W.items():
    open(k if k != 'index.html' else 'index.html', 'w').write(v)
print('ok', list(W))
