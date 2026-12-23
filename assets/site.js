const $ = id => document.getElementById(id);
try { $('hdate').textContent = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date()); } catch (e) {}
const bg = document.querySelector('.burger'), mn = $('mnav');
bg.addEventListener('click', () => { const o = mn.classList.toggle('open'); bg.setAttribute('aria-expanded', o); });
mn.addEventListener('click', e => { if (e.target.closest('a')) { mn.classList.remove('open'); bg.setAttribute('aria-expanded', false); const m = document.querySelector('.more'); m && m.classList.remove('open'); } });
const mo = document.querySelector('.more');
if (mo) { const mb = mo.querySelector('.mbtn'); mb.addEventListener('click', e => { e.stopPropagation(); const o = mo.classList.toggle('open'); mb.setAttribute('aria-expanded', o); });
  document.addEventListener('click', e => { if (!mo.contains(e.target)) { mo.classList.remove('open'); mb.setAttribute('aria-expanded', false); } });
  addEventListener('keydown', e => { if (e.key === 'Escape') mo.classList.remove('open'); }); }

let dl = null;
(async () => { try { dl = window.claude ? await window.claude.use('downloads') : null; } catch (e) { dl = null; } })();
async function save(url, name, msgEl) {
  if (!dl) return false;
  msgEl && (msgEl.textContent = 'جارٍ التحميل…');
  try { const b = await (await fetch(url)).blob(); await dl.save({ filename: name, data: b }); msgEl && (msgEl.textContent = 'تم التحميل.'); }
  catch (e) { msgEl && (msgEl.textContent = 'لم يكتمل التحميل. حاول مرة أخرى.'); }
  return true;
}

// programs
const acts = (f, t) => `<a class="b pri" href="view.html?d=${f}">عرض</a><a class="b ghost2" href="pdf/${f}.pdf" download="${esc(t)}.pdf" data-t="${esc(t)}" data-x="pdf">PDF</a><a class="b ghost2" href="decks/${f}.pptx" download="${esc(t)}.pptx" data-t="${esc(t)}" data-x="pptx">PowerPoint</a>`;
if ($('decks')) {
  $('dcount').textContent = DECKS.length + ' برامج إرشادية';
  $('decks').innerHTML = DECKS.map(([t, d, f, c, n], i) => `<article class="deck" style="--c:${c}"><div class="cv"><small>البرنامج</small><b>${String(i + 1).padStart(2, '0')}</b></div>
  <div class="bd"><h3>${esc(t)}</h3><p>${esc(d)}</p>${VERS[f] ? `<div class="vers" role="group" aria-label="النسخة">${VERS[f].map((v, k) => `<button type="button" data-f="${v[1]}" data-t="${esc(v[2])}" aria-pressed="${k === 0}">${v[0]}</button>`).join('')}</div>` : ''}<div class="meta"><span>${SLIDES[VERS[f] ? VERS[f][0][1] : f] || n} شريحة</span><div class="acts">${acts(VERS[f] ? VERS[f][0][1] : f, VERS[f] ? VERS[f][0][2] : t)}</div></div></div></article>`).join('');
  $('decks').addEventListener('click', e => { const b = e.target.closest('.vers button'); if (!b) return; const art = b.closest('.deck'); art.querySelectorAll('.vers button').forEach(x => x.setAttribute('aria-pressed', x === b)); art.querySelector('.acts').innerHTML = acts(b.dataset.f, b.dataset.t); art.querySelector('.meta span').textContent = SLIDES[b.dataset.f] + ' شريحة'; });
  $('decks').addEventListener('click', async e => { const a = e.target.closest('a[download]'); if (a && dl) { e.preventDefault(); await save(a.getAttribute('href'), a.dataset.t + '.' + a.dataset.x, $('dlnote')); } });
}

// posters
if ($('pgrid')) {
  const tabs = $('ptabs'), pg = $('pgrid'); let curI = 0;
  const C = { org: '', name: '', g: 'm' };
  try { Object.assign(C, JSON.parse(localStorage.getItem('maeen_cust') || '{}')); } catch (e) {}
  const on = () => !!(C.org.trim() || C.name.trim());
  $('cOrg').value = C.org; $('cName').value = C.name; document.querySelector(`input[name=cG][value=${C.g}]`).checked = true; if (on()) $('cust').open = true;
  const cache = {};
  const loadImg = src => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });
  async function compose(src) {
    if (!on()) return src; const key = src + '|' + C.org + '|' + C.name + '|' + C.g; if (cache[key]) return cache[key];
    await document.fonts.load('500 40px "DIN Next LT Arabic"').catch(() => {});
    const im = await loadImg(src), W = im.width, H = im.height, sh = Math.round(W * .075);
    const c = document.createElement('canvas'); c.width = W; c.height = H + sh; const x = c.getContext('2d');
    x.drawImage(im, 0, 0); const g = x.createLinearGradient(0, 0, W, 0); g.addColorStop(0, '#0B3345'); g.addColorStop(1, '#14506A'); x.fillStyle = g; x.fillRect(0, H, W, sh);
    x.fillStyle = '#C9962E'; x.fillRect(0, H, W, Math.round(sh * .06));
    x.direction = 'rtl'; x.fillStyle = '#fff'; x.textBaseline = 'middle'; const fs = Math.round(sh * .36), pad = Math.round(W * .035), y = H + sh * .53;
    x.font = `700 ${fs}px "DIN Next LT Arabic", Tahoma, sans-serif`; x.textAlign = 'right'; if (C.org.trim()) x.fillText(C.org.trim(), W - pad, y);
    if (C.name.trim()) { x.textAlign = 'left'; x.font = `500 ${Math.round(fs * .82)}px "DIN Next LT Arabic", Tahoma, sans-serif`;
      x.fillText(`${C.g === 'f' ? 'مشرفة' : 'مشرف'} وحدة الخدمات الإرشادية: ${C.name.trim()}`, pad, y); }
    return cache[key] = c.toDataURL('image/jpeg', .9);
  }
  const fname = t => t.replace(/[\\/:*?"<>|«»…؟]/g, '').trim() + '.jpg';
  tabs.innerHTML = POST.map(([p], i) => `<button role="tab" aria-selected="${i === 0}" data-i="${i}">${esc(p)}</button>`).join('');
  const show = async i => { curI = i; tabs.querySelectorAll('button').forEach(b => b.setAttribute('aria-selected', b.dataset.i == i));
    const n = String(i + 1).padStart(2, '0'); $('pcount').textContent = POST[i][0] + ' — ' + POST[i][1].length + ' منشور'; $('pzip').href = `zips/${n}.zip`; $('pzip').download = 'منشورات ' + POST[i][0] + '.zip';
    pg.innerHTML = POST[i][1].map((t, k) => `<button class="pcard" data-src="posters/${n}_${k + 1}.jpg" data-t="${esc(t)}"><img loading="lazy" src="posters/${n}_${k + 1}.jpg" alt="${esc(t)}"><span>${esc(t)}</span></button>`).join('');
    if (on()) for (const im of pg.querySelectorAll('img')) { const s = await compose(im.getAttribute('src')); if (curI === i) im.src = s; } };
  tabs.addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(+b.dataset.i); });
  show(+(location.hash.slice(1)) || 0);
  let tmr; const upd = () => { C.org = $('cOrg').value; C.name = $('cName').value; C.g = document.querySelector('input[name=cG]:checked').value;
    try { localStorage.setItem('maeen_cust', JSON.stringify(C)); } catch (e) {} clearTimeout(tmr); tmr = setTimeout(() => show(curI), 400); };
  $('cust').addEventListener('input', upd); $('cust').addEventListener('change', upd);
  $('cClr').onclick = () => { $('cOrg').value = ''; $('cName').value = ''; upd(); };
  // tiny zip (store)
  const crcT = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  const crc = d => { let c = 0xFFFFFFFF; for (let i = 0; i < d.length; i++) c = crcT[(c ^ d[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
  function zip(files) { const enc = new TextEncoder(), parts = [], cen = []; let off = 0;
    for (const f of files) { const nm = enc.encode(f.name), d = f.data, cr = crc(d), h = new DataView(new ArrayBuffer(30));
      h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint32(14, cr, true); h.setUint32(18, d.length, true); h.setUint32(22, d.length, true); h.setUint16(26, nm.length, true);
      parts.push(h, nm, d); const c = new DataView(new ArrayBuffer(46)); c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true);
      c.setUint32(16, cr, true); c.setUint32(20, d.length, true); c.setUint32(24, d.length, true); c.setUint16(28, nm.length, true); c.setUint32(42, off, true); cen.push(c, nm); off += 30 + nm.length + d.length; }
    const cs = cen.reduce((s, x) => s + x.byteLength, 0), e = new DataView(new ArrayBuffer(22)); e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, cs, true); e.setUint32(16, off, true);
    return new Blob([...parts, ...cen, e], { type: 'application/zip' }); }
  const b64 = u => Uint8Array.from(atob(u.split(',')[1]), ch => ch.charCodeAt(0));
  const giveBlob = async (blob, name) => { if (dl) { $('pnote').textContent = 'جارٍ التحميل…'; await dl.save({ filename: name, data: blob }); $('pnote').textContent = 'تم التحميل.'; return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };
  async function zipCustom(idxs, name) { $('pnote').textContent = 'جارٍ تجهيز المنشورات…'; const files = [];
    for (const i of idxs) { const n = String(i + 1).padStart(2, '0'); for (let k = 0; k < POST[i][1].length; k++) { const s = await compose(`posters/${n}_${k + 1}.jpg`);
      files.push({ name: (idxs.length > 1 ? `${n} ${POST[i][0]}/` : '') + fname(POST[i][1][k]), data: b64(s) }); } }
    await giveBlob(zip(files), name); if (!dl) $('pnote').textContent = 'تم التجهيز.'; }
  $('pzip').addEventListener('click', async e => { if (on()) { e.preventDefault(); await zipCustom([curI], $('pzip').download); } else if (dl) { e.preventDefault(); await save($('pzip').getAttribute('href'), $('pzip').download, $('pnote')); } });
  $('pall').addEventListener('click', async e => { if (on()) { e.preventDefault(); await zipCustom(POST.map((_, i) => i), $('pall').download); } else if (dl) { e.preventDefault(); await save($('pall').getAttribute('href'), $('pall').download, $('pnote')); } });
  const lb = $('lb'); let cur = null;
  pg.addEventListener('click', async e => { const c = e.target.closest('.pcard'); if (!c) return; cur = c; $('lbimg').src = await compose(c.dataset.src); $('lbimg').alt = c.dataset.t; $('lbmsg').textContent = ''; lb.hidden = false; $('lbx').focus(); });
  const close = () => { lb.hidden = true; cur && cur.focus(); };
  $('lbx').addEventListener('click', close); lb.addEventListener('click', e => { if (e.target === lb) close(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !lb.hidden) close(); });
  $('lbdl').addEventListener('click', async () => { const s = await compose(cur.dataset.src), name = fname(cur.dataset.t);
    if (on()) { const blob = new Blob([b64(s)], { type: 'image/jpeg' }); if (dl) { await dl.save({ filename: name, data: blob }); $('lbmsg').textContent = 'تم التحميل.'; } else { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); } return; }
    if (await save(s, name, $('lbmsg'))) return; const a = document.createElement('a'); a.href = s; a.download = name; document.body.appendChild(a); a.click(); a.remove(); });
}

// forms
if ($('groups')) {
  const draw = q => { q = (q || '').trim();
    const html = FORMS.map(([g, list]) => { const L = list.filter(([c, t]) => !q || t.includes(q) || c.includes(q)); if (!L.length) return '';
      return `<section class="grp"><h2>${esc(g)}<small>${L.length} نموذج</small></h2>${L.map(([c, t, u]) => `<div class="frm"><span class="code">${c}</span><a class="nm" href="${u}">${esc(t)}</a><a class="b pri st" href="${u}">نموذج إلكتروني</a><a class="b ghost2 st" href="word/${c}.docx" download data-w data-t="${esc(t)}">نسخة Word</a></div>`).join('')}</section>`; }).join('');
    $('groups').innerHTML = html || '<p class="count">لا توجد نماذج مطابقة.</p>'; };
  draw(); $('fq').addEventListener('input', e => draw(e.target.value));
  $('groups').addEventListener('click', async e => { const a = e.target.closest('[data-w]'); if (a && dl) { e.preventDefault(); await save(a.getAttribute('href'), a.dataset.t + '.docx', $('fnote')); } });
}

// viewer
if ($('stage')) {
  const f = new URLSearchParams(location.search).get('d'), VV = Object.values(VERS).flat().find(x => x[1] === f), D = VV ? [VV[2], '', VV[1]] : (DECKS.find(x => x[2] === f) || DECKS[0]), key = VERS[D[2]] ? VERS[D[2]][0][1] : D[2], N = SLIDES[key];
  const src = i => `slides/${key}/s-${String(i + 1).padStart(2, '0')}.jpg`;
  document.title = D[0] + ' | مَعين'; $('vt').textContent = D[0];
  $('vpdf').href = `pdf/${key}.pdf`; $('vpdf').download = D[0] + '.pdf'; $('vppt').href = `decks/${key}.pptx`; $('vppt').download = D[0] + '.pptx';
  [['vpdf', 'pdf'], ['vppt', 'pptx']].forEach(([id, x]) => $(id).addEventListener('click', async e => { if (dl) { e.preventDefault(); await save($(id).getAttribute('href'), D[0] + '.' + x, $('vnote')); } }));
  $('vth').innerHTML = Array.from({ length: N }, (_, i) => `<button data-i="${i}" aria-label="الشريحة ${i + 1}"><img loading="lazy" src="${src(i)}" alt=""></button>`).join('');
  let cur = 0;
  const go = i => { cur = Math.max(0, Math.min(N - 1, i)); $('vimg').src = src(cur); $('vimg').alt = D[0] + ' — الشريحة ' + (cur + 1); $('vc').textContent = (cur + 1) + ' / ' + N;
    $('vth').querySelectorAll('button').forEach(b => b.setAttribute('aria-current', b.dataset.i == cur)); const t = $('vth'), c = t.children[cur]; t.scrollLeft = c.offsetLeft - t.clientWidth / 2 + c.offsetWidth / 2; };
  $('vnext').onclick = () => go(cur + 1); $('vprev').onclick = () => go(cur - 1);
  $('vth').addEventListener('click', e => { const b = e.target.closest('button'); if (b) go(+b.dataset.i); });
  addEventListener('keydown', e => { if (e.key === 'ArrowLeft' || e.key === ' ') { e.preventDefault(); go(cur + 1); } if (e.key === 'ArrowRight') go(cur - 1); });
  $('vfs').onclick = () => { const s = $('stage'); if (document.fullscreenElement) document.exitFullscreen(); else if (s.requestFullscreen) s.requestFullscreen().catch(() => {}); };
  go(0);
}

// videos
if ($('vids')) {
  const PLAY = '<svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';
  const V = [['برامج الوحدة', [['orient', 'تهيئة المتدرب الجديد', 1], ['integrity', 'نزاهة', 1], ['protect', 'الحماية الفكرية', 1], ['tech', 'التكامل المهني', 1], ['mental', 'الصحة النفسية', 1], ['prevention', 'الوقاية من التدخين والمؤثرات العقلية', 0], ['skills', 'سجل المهارات الشخصية', 1], ['excel', 'البرنامج التحفيزي للتفوق العلمي', 0], ['digital', 'التوعية الرقمية', 0], ['behavior', 'التنمية السلوكية', 0]]],
    ['مقاطع للشاشات', [['day', 'يومين… وش الفرق؟ (متدرب)', 1], ['dayf', 'يومين… وش الفرق؟ (متدربة)', 1]]]];
  $('vids').innerHTML = V.map(([g, L]) => `<section class="vgrp"><h2>${g}</h2><div class="vgrid">${L.map(([k, t, m]) => `<article class="vcard" data-k="${k}" data-t="${esc(t)}" data-s="">
    <div class="vbox"><img loading="lazy" src="videos/th/${k}.jpg" alt=""><button class="vplay" aria-label="تشغيل: ${esc(t)}"><span>${PLAY}</span></button></div>
    <div class="vbd"><h3>${esc(t)}</h3><div class="vrow">${m ? `<div class="seg" role="group" aria-label="اتجاه المقطع"><button aria-pressed="true" data-s="">عرضي</button><button aria-pressed="false" data-s="_m">جوال</button></div>` : '<span class="only">عرضي</span>'}
    <a class="b ghost2" href="videos/${k}.mp4" download="${esc(t)}.mp4">تحميل</a></div></div></article>`).join('')}</div></section>`).join('');
  const reset = c => { const k = c.dataset.k + c.dataset.s; c.querySelector('.vbox').classList.toggle('m', !!c.dataset.s);
    c.querySelector('.vbox').innerHTML = `<img src="videos/th/${k}.jpg" alt=""><button class="vplay" aria-label="تشغيل: ${c.dataset.t}"><span>${PLAY}</span></button>`;
    const a = c.querySelector('a[download]'); a.href = `videos/${k}.mp4`; a.download = c.dataset.t + (c.dataset.s ? ' - جوال' : '') + '.mp4'; };
  $('vids').addEventListener('click', async e => {
    const c = e.target.closest('.vcard'); if (!c) return;
    const sb = e.target.closest('.seg button');
    if (sb) { c.dataset.s = sb.dataset.s; c.querySelectorAll('.seg button').forEach(b => b.setAttribute('aria-pressed', b === sb)); reset(c); return; }
    if (e.target.closest('.vplay')) { document.querySelectorAll('.vcard video').forEach(v => { v.pause(); }); const box = c.querySelector('.vbox');
      box.innerHTML = `<video controls playsinline autoplay src="videos/${c.dataset.k + c.dataset.s}.mp4"></video>`; return; }
    const a = e.target.closest('a[download]'); if (a && dl) { e.preventDefault(); await save(a.getAttribute('href'), a.download, $('vnote')); }
  });
}



// calendar
if ($('cal')) {
  const H = g => { try { return new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date(g + 'T12:00:00Z')).reduce((o, p) => (o[p.type] = p.value, o), {}); } catch (e) { return null; } };
  const hs = g => { const p = H(g); return p ? `${p.year}/${p.month}/${p.day}` : ''; };
  const add = (g, n) => { const d = new Date(g + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  const gs = g => g.replace(/-/g, '/');
  const DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'];
  const ORD = ['الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع', 'الثامن', 'التاسع', 'العاشر', 'الحادي عشر', 'الثاني عشر', 'الثالث عشر', 'الرابع عشر', 'الخامس عشر', 'السادس عشر', 'السابع عشر', 'الثامن عشر', 'التاسع عشر'];
  const NOTE = { '2026-09-23': 'إجازة اليوم الوطني', '2026-09-24': 'إجازة اليوم الوطني', '2026-10-25': 'إجازة إضافية', '2026-11-29': 'إجازة إضافية', '2027-01-07': 'إجازة إضافية',
    '2027-02-21': 'إجازة يوم التأسيس', '2027-02-22': 'إجازة يوم التأسيس', '2027-04-11': 'إجازة إضافية' };
  const build = (start, plan) => { let d = start, n = 0; return plan.map(p => { const w = { start: d, days: DAYS.map((x, i) => ({ day: x, g: add(d, i) })) };
    if (p === 'W' || p === 'X') { w.t = 'الأسبوع ' + ORD[n++]; if (p === 'X') w.tag = 'الاختبارات النهائية'; } else { w.t = p; w.hol = 1; } d = add(d, 7); return w; }); };
  const S = [build('2026-08-23', [...Array(13).fill('W'), 'إجازة الخريف', 'W', 'W', 'W', 'W', 'X', 'X']),
             build('2027-01-17', [...Array(6).fill('W'), 'إجازة عيد الفطر', 'إجازة عيد الفطر', ...Array(8).fill('W'), 'إجازة عيد الأضحى', 'إجازة عيد الأضحى', 'W', 'W', 'W', 'X', 'X'])];
  const today = new Date(Date.now() + 3 * 3600e3).toISOString().slice(0, 10);
  const KEY = [['بداية التدريب للفصل التدريبي الأول', '2026-08-23'], ['إجازة اليوم الوطني', '2026-09-23', '2026-09-26'], ['إجازة الخريف', '2026-11-20'], ['بداية التدريب بعد إجازة الخريف', '2026-11-29'],
    ['بداية اختبارات الفصل التدريبي الأول', '2026-12-27'], ['نهاية الفصل التدريبي الأول', '2027-01-07'], ['بداية إجازة منتصف العام التدريبي', '2027-01-08'], ['بداية الفصل التدريبي الثاني', '2027-01-17'],
    ['إجازة يوم التأسيس', '2027-02-19', '2027-02-22'], ['إجازة عيد الفطر', '2027-02-26'], ['بداية التدريب بعد إجازة عيد الفطر', '2027-03-14'], ['إجازة عيد الأضحى', '2027-05-07'],
    ['بداية التدريب بعد إجازة عيد الأضحى', '2027-05-23'], ['بداية اختبارات الفصل التدريبي الثاني واختبارات الإكمال في المعاهد', '2027-06-13'], ['بداية إجازة نهاية العام التدريبي', '2027-06-24'],
    ['عودة القيادات الإشرافية (عمداء الكليات – مدراء المعاهد – الوكلاء – رؤساء الأقسام)', '2027-08-10'], ['عودة أعضاء هيئة التدريب', '2027-08-15'], ['بداية التدريب للعام التدريبي 1449/1450هـ', '2027-08-22']];
  const EXTRA = [['الأحد', '2026-10-25', 'لكافة مناطق المملكة'], ['الأحد', '2026-11-29', 'لكافة مناطق المملكة باستثناء مكة المكرمة والمدينة المنورة وجدة والطائف'],
    ['الخميس', '2027-01-07', 'لكافة مناطق المملكة باستثناء مكة المكرمة والمدينة المنورة وجدة والطائف'], ['الأحد', '2027-04-11', 'لكافة مناطق المملكة باستثناء مكة المكرمة والمدينة المنورة وجدة والطائف']];
  const rng = (a, b) => b ? `من <bdi>${hs(a)}</bdi> إلى <bdi>${hs(b)}</bdi>` : hs(a);
  const grng = (a, b) => b ? `من <bdi>${gs(a)}</bdi> إلى <bdi>${gs(b)}</bdi>` : gs(a);
  const wkRows = s => s.map(w => { const a = w.days[0].g, e = w.days[4].g, now = w.start <= today && today <= add(w.start, 6);
    const ng = {}; w.days.filter(d => NOTE[d.g]).forEach(d => (ng[NOTE[d.g]] = ng[NOTE[d.g]] || []).push(d.day)); const notes = Object.entries(ng).map(([k, v]) => k + ' (' + v.join(' و') + ')').join('، ');
    return `<tr class="${w.hol ? 'hol' : ''}${now ? ' now' : ''}"><td>${w.t}${now ? ' ← الحالي' : ''}</td><td class="ft">من <bdi>${hs(a)}</bdi><br>إلى <bdi>${hs(e)}</bdi></td><td class="ft">من <bdi>${gs(a)}</bdi><br>إلى <bdi>${gs(e)}</bdi></td><td>${w.tag || notes || '—'}</td></tr>`; }).join('');
  const T = rows => `<table class="ctbl sm"><thead><tr><th>الأسبوع</th><th>هجري</th><th>ميلادي</th><th>ملاحظات</th></tr></thead><tbody>${rows}</tbody></table>`;
  $('cal').innerHTML = `<div class="cpane" id="s1" hidden><h2 class="calsec">الفصل التدريبي الأول</h2>${T(wkRows(S[0]))}</div><div class="cpane" id="s2" hidden><h2 class="calsec">الفصل التدريبي الثاني</h2>${T(wkRows(S[1]))}
    </div><div class="cpane" id="s3" hidden><h2 class="calsec">التقويم التدريبي الرسمي 1448/1449هـ</h2><table class="ctbl sm"><thead><tr><th>الموضوع</th><th>هجري</th><th>ميلادي</th></tr></thead><tbody>${KEY.map(([t, a, b]) => `<tr><td>${t}</td><td>${rng(a, b)}هـ</td><td>${grng(a, b)}م</td></tr>`).join('')}</tbody></table>
    <h2 class="calsec">الإجازات الإضافية</h2><table class="ctbl sm"><thead><tr><th>اليوم</th><th>هجري</th><th>ميلادي</th><th>نطاق الإجازة</th></tr></thead><tbody>${EXTRA.map(([d, g, s]) => `<tr><td>${d}</td><td>${hs(g)}هـ</td><td>${gs(g)}م</td><td style="text-align:right">${s}</td></tr>`).join('')}</tbody></table></div>`;
  let si = 0, cw = null; S.forEach((s, i) => s.forEach(w => { if (w.start <= today && today <= add(w.start, 6)) { si = i; cw = w; } }));
  if (cw) $('calNow').textContent = `اليوم ${hs(today)}هـ — ${si ? 'الفصل التدريبي الثاني' : 'الفصل التدريبي الأول'}: ${cw.t}${cw.tag ? ' (' + cw.tag + ')' : ''}`;
  document.querySelectorAll('.cjump a').forEach(x => x.onclick = ev => { ev.preventDefault(); const id = x.getAttribute('href').slice(1), p = $(id), open = !p.hidden;
    document.querySelectorAll('.cpane').forEach(q => q.hidden = true); document.querySelectorAll('.cjump a').forEach(y => y.classList.remove('on'));
    if (!open) { p.hidden = false; x.classList.add('on'); p.scrollIntoView({behavior:'smooth'}); } });
  const lb = $('lb'); document.querySelectorAll('.cimg').forEach(b => b.onclick = () => { $('lbimg').src = b.dataset.src; $('lbimg').alt = b.dataset.t; lb.hidden = false; $('lbx').focus(); });
  const lclose = () => { lb.hidden = true; }; $('lbx').onclick = lclose; lb.addEventListener('click', e => { if (e.target === lb) lclose(); }); addEventListener('keydown', e => { if (e.key === 'Escape') lclose(); });
  document.querySelectorAll('.cdl, .chint a').forEach(a => a.addEventListener('click', async e => { if (dl) { e.preventDefault(); await save(a.getAttribute('href'), a.getAttribute('download'), $('calNow')); } }));
}

if (document.getElementById('msgs')) {
  const ch = document.getElementById('mchips'), box = document.getElementById('msgs'), note = document.getElementById('mnote');
  const show = slug => { const d = DECKS.find(x => x[2] === slug);
    ch.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.s === slug));
    box.innerHTML = `<h2 class="calsec" style="color:${d[3]}">${d[0]}</h2>` + MSGS[slug].map((m, i) => `<div class="msg" style="border-inline-start-color:${d[3]}"><p>${m}</p><div class="mact"><button class="b pri mcp" data-i="${i}">نسخ</button><a class="b ghost2" target="_blank" rel="noopener" href="https://x.com/intent/post?text=${encodeURIComponent(m)}">نشر في إكس</a></div></div>`).join('');
    box.querySelectorAll('.mcp').forEach(b => b.onclick = async () => { const t = MSGS[slug][+b.dataset.i];
      try { await navigator.clipboard.writeText(t); } catch (e) { const a = document.createElement('textarea'); a.value = t; document.body.append(a); a.select(); document.execCommand('copy'); a.remove(); }
      b.textContent = 'تم النسخ ✓'; setTimeout(() => b.textContent = 'نسخ', 1500); }); };
  ch.innerHTML = DECKS.filter(d => MSGS[d[2]]).map(d => `<button data-s="${d[2]}">${d[0]}</button>`).join('');
  ch.onclick = e => { const b = e.target.closest('button'); if (b) show(b.dataset.s); };
  show(DECKS[0][2]);
}

// ===== حالة إجراءات الخط الزمني (تتحدّث حسب تاريخ اليوم) =====
(function () {
  const tb = document.querySelector('.ctbl.tl tbody'); if (!tb) return;
  let fmt; try { fmt = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { timeZone: 'Asia/Riyadh', year: 'numeric', month: '2-digit', day: '2-digit' }); } catch (e) { return; }
  const hk = d => { const p = {}; fmt.formatToParts(d).forEach(x => p[x.type] = x.value); return `${p.year.replace(/\D/g, '')}/${p.month}/${p.day}`; };
  const now = new Date(), today = hk(now), map = {};
  for (let i = -400; i <= 420; i++) { const d = new Date(now.getTime() + i * 864e5), k = hk(d); if (!(k in map)) map[k] = i; }
  const off = h => { if (!h) return null; if (h in map) return map[h]; const [y, m, d] = h.split('/').map(Number); for (let k = 1; k < 3; k++) { const n = `${y}/${String(m).padStart(2, '0')}/${String(d - k).padStart(2, '0')}`; if (n in map) return map[n] + k; } return null; };
  const days = n => n === 0 ? 'اليوم' : n === 1 ? 'يوم' : n === 2 ? 'يومين' : n <= 10 ? n + ' أيام' : n + ' يوم';
  const bd = td => { const b = td && td.querySelector('bdi'); return b ? b.textContent.trim() : null; };
  const peer = {}; tb.querySelectorAll('tr').forEach(tr => { const td = tr.children; if (td.length < 5) return; const a = bd(td[3]), z = bd(td[4]); if (a && z && (!peer[z] || a < peer[z])) peer[z] = a; });
  const cnt = {}; tb.querySelectorAll('tr').forEach(tr => { const a = bd(tr.children[3]); if (a && !tr.children[3].hasAttribute('colspan')) cnt[a] = (cnt[a] || 0) + 1; });
  const mode = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0];
  tb.querySelectorAll('tr').forEach(tr => { const td = tr.children; if (td.length < 4) return;
    const single = td[3].hasAttribute('colspan'), eh = bd(single ? td[3] : td[4]), sh = single ? null : (bd(td[3]) || peer[eh]), s = off(sh), e = off(eh); if (e == null) return;
    let c, t, sub = '';
    if (single) { if (e > 0) { c = 'soon2'; t = 'بعد ' + days(e); } else if (e === 0) { c = 'run'; t = 'اليوم'; } else { c = 'done'; t = 'تم'; sub = 'منذ ' + days(-e); } }
    else if (s != null && s > 0) { c = sh === mode ? 'soon' : 'soon2'; t = 'بعد ' + days(s); }
    else if (e >= 0) { c = 'run'; t = 'جارية'; sub = e === 0 ? 'اليوم آخر يوم' : 'يتبقى ' + days(e + 1); }
    else { c = 'done'; t = 'انتهت'; sub = 'منذ ' + days(-e); }
    if (c === 'done') tr.classList.add('isdone');
    const x = document.createElement('div'); x.innerHTML = `<span class="tst ts-${c}">${t}${sub ? ` <small>· ${sub}</small>` : ''}</span>`; td[1].appendChild(x.firstChild); });
})();

// ===== تنبيه «جديد» منذ آخر زيارة (يُحفظ في جهاز المستخدم فقط) =====
(function () {
  if (typeof UPDATES === 'undefined' || !UPDATES.length) return;
  let last = null; try { last = localStorage.getItem('maeen-last'); } catch (e) { return; }
  const today = new Date().toISOString().slice(0, 10), page = (location.pathname.split('/').pop() || 'index.html');
  if (!last) { try { localStorage.setItem('maeen-last', today); } catch (e) {} return; }
  const news = UPDATES.filter(u => u.d > last);
  if (!news.length) { try { localStorage.setItem('maeen-last', today); } catch (e) {} return; }
  const secs = new Set(news.map(u => u.s));
  document.querySelectorAll('a[href]').forEach(a => { const h = a.getAttribute('href'); if (secs.has(h) && a.closest('nav, .mnav, .mdrop, .more, .qk, .tiles, .cards, .grid')) a.classList.add('has-new'); });
  if (!sessionStorage.getItem('maeen-nb')) {
    const b = document.createElement('div'); b.className = 'newbar'; b.setAttribute('role', 'status');
    b.innerHTML = `<div class="wrap"><b>جديد</b><span>${news[0].t}${news.length > 1 ? ` <small>و${news.length - 1} ${news.length - 1 === 1 ? 'تحديث آخر' : 'تحديثات أخرى'}</small>` : ''}</span><a href="${news[0].u}">عرض</a><button type="button" aria-label="إغلاق">×</button></div>`;
    const close = () => { b.remove(); try { sessionStorage.setItem('maeen-nb', '1'); localStorage.setItem('maeen-last', today); } catch (e) {} };
    b.querySelector('button').onclick = close; b.querySelector('a').addEventListener('click', close);
    const hd = document.querySelector('header'); hd ? hd.after(b) : document.body.prepend(b);
  }
  if (secs.has(page)) document.querySelectorAll(`a[href="${page}"]`).forEach(a => a.classList.remove('has-new'));
  addEventListener('pagehide', () => { if (sessionStorage.getItem('maeen-nb')) try { localStorage.setItem('maeen-last', today); } catch (e) {} });
})();

// ===== عدّاد الدوام =====
(function () {
  const w = document.getElementById('shift'); if (!w) return;
  const S = 7 * 3600, E = 14 * 3600 + 10 * 60, p = v => String(v).padStart(2, '0');
  const tick = () => { const n = new Date(), d = n.getDay(), t = n.getHours() * 3600 + n.getMinutes() * 60 + n.getSeconds();
    if (d === 5 || d === 6 || t < S - 3600 || t >= E + 3600) { w.hidden = true; return; }
    w.hidden = false;
    if (t >= E) { w.classList.add('done'); w.querySelector('.sh-l').textContent = 'انتهى الدوام، يعطيك العافية'; return; }
    w.classList.remove('done'); w.querySelector('.sh-l').textContent = 'المتبقي على الانصراف';
    const r = E - Math.max(t, S);
    document.getElementById('shH').textContent = p(Math.floor(r / 3600)); document.getElementById('shM').textContent = p(Math.floor(r % 3600 / 60)); document.getElementById('shS').textContent = p(r % 60);
    document.getElementById('shB').style.width = Math.round((Math.max(t, S) - S) / (E - S) * 100) + '%'; };
  tick(); setInterval(tick, 1000);
})();

// ===== إشعارات الجوال (Web Push) =====
(function () {
  const box = document.getElementById('pushbox'); if (!box) return;
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent), standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const btn = box.querySelector('button'), msg = box.querySelector('p'), set = (t, b, dis) => { msg.textContent = t || ''; msg.hidden = !t; if (b != null) btn.textContent = b; btn.disabled = !!dis; };
  if (/github\.io$/.test(location.hostname)) { box.hidden = true; return; }
  if (ios && !standalone) { btn.onclick = () => set('على الآيفون: أضف مَعين إلى الشاشة الرئيسية أولاً (مشاركة ← إضافة إلى الصفحة الرئيسية)، ثم افتحه من الأيقونة وفعّل الإشعارات.'); return; }
  if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) { box.hidden = true; return; }
  const b64 = s => { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; return Uint8Array.from(atob(s), c => c.charCodeAt(0)); };
  async function state() { const r = await navigator.serviceWorker.ready, s = await r.pushManager.getSubscription(); box.hidden = false; if (s && Notification.permission === 'granted') { box.classList.add('on'); set('', 'الإشعارات مفعّلة ✓ · إيقاف'); } else { box.classList.remove('on'); set('', 'فعّل الإشعارات'); } return s; }
  state().catch(() => {});
  btn.onclick = async () => {
    btn.disabled = true;
    try { const r = await navigator.serviceWorker.ready; let s = await r.pushManager.getSubscription();
      if (s) { if (!confirm('إيقاف الإشعارات على هذا الجهاز؟')) { btn.disabled = false; return; } await fetch('api/subscribe', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ endpoint: s.endpoint }) }).catch(() => {}); await s.unsubscribe(); await state(); btn.disabled = false; return; }
      if ((await Notification.requestPermission()) !== 'granted') { set('لم تُمنح الصلاحية. فعّلها من إعدادات الجهاز ثم حاول مرة أخرى.', null, false); return; }
      const k = (await (await fetch('api/vapid', { cache: 'no-store' })).json()).key; if (!k) throw 0;
      s = await r.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64(k) });
      const ok = (await fetch('api/subscribe', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(s.toJSON()) })).ok; if (!ok) throw 0;
      await state(); btn.disabled = false; return;
    } catch (e) { set('تعذّر التفعيل الآن. حاول لاحقًا.', 'فعّل الإشعارات'); }
    btn.disabled = false;
  };
})();

// ===== التحية التلقائية =====
const GREET_DEF = { daily: ['يومك مليء بالأثر الطيب، وكل متدرب تسمعه اليوم خطوة نحو مستقبل أفضل.', 'الكلمة الطيبة في وقتها لا تُنسى.', 'خلف كل حالة قصة تستحق أن تُسمع بهدوء.', 'عملك يزرع الطمأنينة في قلب قد لا يعرف كيف يشكرك.', 'ابدأ يومك بابتسامة، فهي أول جلسة إرشادية.', 'الإصغاء مهارة، والصبر عليها رسالة.', 'قليل دائم من العمل الإرشادي خير من كثير منقطع.', 'كل متدرب استعاد ثقته بنفسه إنجاز يُحسب لك.', 'نظّم يومك، وخصّص وقتًا لنفسك أيضًا.', 'الوقاية بالتوعية أيسر من العلاج بعد المشكلة.', 'التواصل مع ولي الأمر نصف الحل.', 'سجّل ما تنجزه، فالتوثيق يحفظ أثرك.', 'رسالتك أكبر من مهمة، وأثرك أبعد من مكتب.'], sun: 'بداية أسبوع موفقة، وخطوة جديدة في أثرك الطيب.', thu: 'ختام أسبوع مبارك، وشكرًا على كل جهد قدّمته.', fri: 'جمعة مباركة، وأسبوع قادم مليء بالخير.' };
(function () {
  const g = document.getElementById('greet'); if (!g) return;
  const show = G => { const d = new Date(), h = d.getHours(), dw = d.getDay(), day = Math.floor(d / 864e5), L = (G.daily && G.daily.length) ? G.daily : GREET_DEF.daily;
    g.querySelector('b').textContent = h < 12 ? 'صباح الخير' : 'مساء الخير';
    g.querySelector('.sun').textContent = h >= 5 && h < 18 ? '☀' : '☾';
    g.querySelector('.gt').textContent = (dw === 5 && G.fri) || (dw === 0 && G.sun) || (dw === 4 && G.thu) || L[day % L.length];
    g.hidden = false; };
  show(GREET_DEF);
  if (!/github\.io$/.test(location.hostname)) fetch('api/greet').then(r => r.ok ? r.json() : {}).then(G => { if (G && G.daily && G.daily.length) show(G); }).catch(() => {});
})();

// ===== كلمة الأسبوع / ضيف الأسبوع =====
(function () {
  const W = document.getElementById('word'); if (!W || /github\.io$/.test(location.hostname)) return;
  fetch('api/word', { cache: 'no-store' }).then(r => r.ok ? r.json() : {}).then(w => {
    if (!w || !w.text) return;
    W.querySelector('.wt').textContent = w.title || (w.guest ? 'همسة زميل' : 'همسة إرشادية');
    if (w.week) { const e = W.querySelector('.wn'); e.textContent = w.week; e.hidden = false; }
    W.querySelector('.wx').textContent = w.text; W.querySelector('.wa').textContent = w.name; W.querySelector('.wr').textContent = w.role || ''; W.querySelector('.wo').textContent = w.org || '';
    const wi = W.querySelector('.wi'); if (w.photo) { wi.textContent = ''; const im = new Image(); im.src = w.photo; im.alt = w.name; wi.appendChild(im); wi.classList.add('ph'); } else wi.textContent = (w.name || 'م').trim().replace(/^(ال)/, '').charAt(0);
    W.hidden = false;
  }).catch(() => {});
  const dlg = document.getElementById('wdlg'), f = document.getElementById('wform'), msg = f.querySelector('.wm');
  const wOpen = () => { dlg.hidden = false; msg.textContent = ''; document.body.classList.add('wlock'); f.scrollTop = 0; try { history.pushState({ wdlg: 1 }, ''); } catch (x) {} if (!matchMedia('(pointer:coarse)').matches) f.querySelector('textarea').focus(); };
  const wShut = () => { if (dlg.hidden) return; dlg.hidden = true; document.body.classList.remove('wlock'); };
  const wClose = () => { if (history.state && history.state.wdlg) history.back(); else wShut(); };
  window.addEventListener('popstate', wShut);
  document.getElementById('shareW').onclick = wOpen;
  document.getElementById('wclose').onclick = wClose;
  document.getElementById('wx2').onclick = wClose;
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !dlg.hidden) wClose(); });
  dlg.addEventListener('click', e => { if (e.target === dlg) wClose(); });
  let PH = '';
  const shrink = file => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => { const im = new Image(); im.onload = () => { const S = 240, c = document.createElement('canvas'); c.width = c.height = S; const m = Math.min(im.width, im.height), x = c.getContext('2d'); x.drawImage(im, (im.width - m) / 2, (im.height - m) / 2, m, m, 0, 0, S, S); ok(c.toDataURL('image/jpeg', .82)); }; im.onerror = no; im.src = r.result; }; r.onerror = no; r.readAsDataURL(file); });
  document.getElementById('wpf').onchange = async e => { const fl = e.target.files[0]; if (!fl) return; try { PH = await shrink(fl); const pv = document.getElementById('wpv'); pv.style.backgroundImage = `url(${PH})`; pv.classList.add('on'); document.getElementById('wpx').hidden = false; } catch (x) {} e.target.value = ''; };
  document.getElementById('wpx').onclick = () => { PH = ''; const pv = document.getElementById('wpv'); pv.style.backgroundImage = ''; pv.classList.remove('on'); document.getElementById('wpx').hidden = true; };
  f.onsubmit = async e => { e.preventDefault(); const b = f.querySelector('[type=submit]'); b.disabled = true; msg.textContent = 'جارٍ الإرسال…';
    try { const r = await fetch('api/submit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.assign(Object.fromEntries(new FormData(f)), { photo: PH })) }); const j = await r.json();
      if (!r.ok) throw new Error(j.error || ''); msg.textContent = 'وصلت كلمتك، شكرًا لك ✓'; f.reset(); document.getElementById('wpx').click(); setTimeout(() => { wClose(); }, 1600);
    } catch (x) { msg.textContent = x.message || 'تعذّر الإرسال، حاول لاحقًا.'; }
    b.disabled = false; };
})();
