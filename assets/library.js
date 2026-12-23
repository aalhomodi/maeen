(function () {
  const $ = id => document.getElementById(id), ch = $('lchips'); if (!ch) return;
  const cnt = n => n === 1 ? 'صورة واحدة' : n === 2 ? 'صورتين' : n <= 10 ? n + ' صور' : n + ' صورة';
  const esc = s => String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const P = DECKS.map(d => [d[2], d[0]]).concat([['other', 'برامج وأنشطة أخرى']]);
  let cur = new URLSearchParams(location.search).get('p'); if (!P.some(x => x[0] === cur)) cur = P[0][0];
  const chips = async () => { const c = await MLIB.counts().catch(() => ({}));
    ch.innerHTML = P.map(([s, n]) => `<button type="button" data-s="${s}"${s === cur ? ' class="on"' : ''}>${esc(n)}${c[s] ? ` <small>${c[s]}</small>` : ''}</button>`).join(''); };
  const K = MLIB.KINDS, kOf = x => K.includes(x.k) ? x.k : 'أخرى';
  $('lkind').innerHTML = K.map(k => `<option>${k}</option>`).join('');
  try { const lk = localStorage.getItem('mlib-k'); if (lk && K.includes(lk)) $('lkind').value = lk; } catch (e) {}
  $('lkind').onchange = () => { try { localStorage.setItem('mlib-k', $('lkind').value); } catch (e) {} };
  let fk = '';
  const draw = async () => { $('lname').textContent = P.find(x => x[0] === cur)[1];
    const a = await MLIB.list(cur).catch(() => []), ks = K.filter(k => a.some(x => kOf(x) === k));
    if (fk && !ks.includes(fk)) fk = '';
    $('lfil').innerHTML = ks.length > 1 ? [['', 'الكل', a.length]].concat(ks.map(k => [k, k, a.filter(x => kOf(x) === k).length])).map(([v, n, c]) => `<button type="button" data-k="${v}"${v === fk ? ' class="on"' : ''}>${n} <small>${c}</small></button>`).join('') : '';
    $('lempty').hidden = a.length > 0;
    $('lgrid').innerHTML = ks.filter(k => !fk || k === fk).map(k => `<h3 class="lgh">${k} <small>${a.filter(x => kOf(x) === k).length}</small></h3>` + a.filter(x => kOf(x) === k).map(x => `<figure data-id="${x.id}"><img src="${x.src}" alt="" loading="lazy"><button type="button" class="ldel" aria-label="حذف الصورة">×</button><select class="lks" aria-label="نوع النشاط">${K.map(o => `<option${o === kOf(x) ? ' selected' : ''}>${o}</option>`).join('')}</select><input class="lcap" value="${esc(x.cap)}" placeholder="تعليق (اختياري)"></figure>`).join('')).join(''); };
  $('lfil').onclick = e => { const b = e.target.closest('button'); if (!b) return; fk = b.dataset.k; draw(); };
  $('lgrid').addEventListener('change', async e => { if (!e.target.classList.contains('lks')) return; await MLIB.kind(e.target.closest('figure').dataset.id, e.target.value); draw(); });
  ch.onclick = e => { const b = e.target.closest('button'); if (!b) return; cur = b.dataset.s; history.replaceState(null, '', '?p=' + cur); chips(); draw(); };
  $('lfile').onchange = async e => { const f = [...e.target.files]; e.target.value = ''; if (!f.length) return;
    const m = $('lmsg'); m.textContent = 'جارٍ حفظ الصور…';
    try { const n = await MLIB.add(cur, f, k => m.textContent = `جارٍ حفظ الصور… ${k} من ${f.length}`, $('lkind').value); m.textContent = `حُفظت ${cnt(n)} ✓`; }
    catch (err) { m.textContent = 'تعذّر الحفظ، تأكد من وجود مساحة كافية في جهازك.'; }
    chips(); draw(); };
  $('lgrid').addEventListener('click', async e => { if (!e.target.classList.contains('ldel')) return; if (!confirm('حذف الصورة من المكتبة؟')) return; await MLIB.del(e.target.closest('figure').dataset.id); chips(); draw(); });
  let tm; $('lgrid').addEventListener('input', e => { if (!e.target.classList.contains('lcap')) return; clearTimeout(tm); const id = e.target.closest('figure').dataset.id, v = e.target.value; tm = setTimeout(() => MLIB.cap(id, v), 400); });
  // ----- النقل بين الأجهزة
  const msg = t => $('lmsg').textContent = t, dlg = $('lexd');
  $('lexp').onclick = () => dlg.hidden = false;
  dlg.onclick = async e => { const x = e.target.dataset && e.target.dataset.x; if (!x) { if (e.target === dlg) dlg.hidden = true; return; } dlg.hidden = true; if (x === 'no') return;
    const a = await MLIB.list(x === 'cur' ? cur : null).catch(() => []); if (!a.length) { msg('ما فيه صور للنقل.'); return; }
    const nm = x === 'cur' ? P.find(p => p[0] === cur)[1] : 'كل البرامج';
    const f = new File([JSON.stringify({ maeen: 'lib', v: 1, ph: a.map(({ p, k, src, cap, t }) => ({ p, k, src, cap, t })) })], `مكتبة صوري - ${nm}.json`, { type: 'application/json' });
    if (navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f], title: 'مكتبة صوري' }); msg(`تجهّز ملف فيه ${cnt(a.length)} ✓`); return; } catch (err) { if (err.name === 'AbortError') return; } }
    const u = URL.createObjectURL(f), l = document.createElement('a'); l.href = u; l.download = f.name; document.body.appendChild(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); msg(`تحمّل ملف فيه ${cnt(a.length)} ✓`); };
  $('limp').onchange = async e => { const fs = [...e.target.files]; e.target.value = ''; if (!fs.length) return; msg('جارٍ الاستيراد…');
    const have = new Set((await MLIB.list()).map(x => x.src)); let n = 0, bad = 0;
    for (const f of fs) { try { const d = JSON.parse(await f.text()); if (!d || d.maeen !== 'lib' || !Array.isArray(d.ph)) throw 0;
      for (const x of d.ph) { if (!x || typeof x.src !== 'string' || !x.src.startsWith('data:image/') || have.has(x.src)) continue; await MLIB.put({ p: P.some(q => q[0] === x.p) ? x.p : 'other', k: K.includes(x.k) ? x.k : 'أخرى', src: x.src, cap: String(x.cap || '').slice(0, 200), t: +x.t || Date.now() }); have.add(x.src); n++; }
    } catch (err) { bad++; } }
    msg((n ? `استوردت ${cnt(n)} ✓` : 'كل الصور موجودة عندك مسبقًا.') + (bad ? ` (${bad} ملف غير صالح)` : '')); chips(); draw(); };
  chips(); draw();
})();
