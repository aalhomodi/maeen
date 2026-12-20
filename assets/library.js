(function () {
  const $ = id => document.getElementById(id), ch = $('lchips'); if (!ch) return;
  const esc = s => String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const P = DECKS.map(d => [d[2], d[0]]).concat([['other', 'برامج وأنشطة أخرى']]);
  let cur = new URLSearchParams(location.search).get('p'); if (!P.some(x => x[0] === cur)) cur = P[0][0];
  const chips = async () => { const c = await MLIB.counts().catch(() => ({}));
    ch.innerHTML = P.map(([s, n]) => `<button type="button" data-s="${s}"${s === cur ? ' class="on"' : ''}>${esc(n)}${c[s] ? ` <small>${c[s]}</small>` : ''}</button>`).join(''); };
  const draw = async () => { $('lname').textContent = P.find(x => x[0] === cur)[1];
    const a = await MLIB.list(cur).catch(() => []);
    $('lempty').hidden = a.length > 0;
    $('lgrid').innerHTML = a.map(x => `<figure data-id="${x.id}"><img src="${x.src}" alt="" loading="lazy"><button type="button" class="ldel" aria-label="حذف الصورة">×</button><input class="lcap" value="${esc(x.cap)}" placeholder="تعليق (اختياري)"></figure>`).join(''); };
  ch.onclick = e => { const b = e.target.closest('button'); if (!b) return; cur = b.dataset.s; history.replaceState(null, '', '?p=' + cur); chips(); draw(); };
  $('lfile').onchange = async e => { const f = [...e.target.files]; e.target.value = ''; if (!f.length) return;
    const m = $('lmsg'); m.textContent = 'جارٍ حفظ الصور…';
    try { const n = await MLIB.add(cur, f, k => m.textContent = `جارٍ حفظ الصور… ${k} من ${f.length}`); m.textContent = `حُفظت ${n} صورة ✓`; }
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
    const f = new File([JSON.stringify({ maeen: 'lib', v: 1, ph: a.map(({ p, src, cap, t }) => ({ p, src, cap, t })) })], `مكتبة صوري - ${nm}.json`, { type: 'application/json' });
    if (navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f], title: 'مكتبة صوري' }); msg(`تجهّز ملف فيه ${a.length} صورة ✓`); return; } catch (err) { if (err.name === 'AbortError') return; } }
    const u = URL.createObjectURL(f), l = document.createElement('a'); l.href = u; l.download = f.name; document.body.appendChild(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); msg(`تحمّل ملف فيه ${a.length} صورة ✓`); };
  $('limp').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; msg('جارٍ الاستيراد…');
    try { const d = JSON.parse(await f.text()); if (!d || d.maeen !== 'lib' || !Array.isArray(d.ph)) throw 0;
      const have = new Set((await MLIB.list()).map(x => x.src)); let n = 0;
      for (const x of d.ph) { if (!x || typeof x.src !== 'string' || !x.src.startsWith('data:image/') || have.has(x.src)) continue; await MLIB.put({ p: P.some(q => q[0] === x.p) ? x.p : 'other', src: x.src, cap: String(x.cap || '').slice(0, 200), t: +x.t || Date.now() }); have.add(x.src); n++; }
      msg(n ? `استوردت ${n} صورة ✓` : 'كل الصور موجودة عندك مسبقًا.'); chips(); draw(); }
    catch (err) { msg('الملف غير صالح. تأكد أنه ملف «مكتبة صوري» من مَعين.'); } };
  chips(); draw();
})();
