// مكتبة الصور: تخزين محلي في جهاز المستخدم (IndexedDB)
window.MLIB = (function () {
  const KEYS = [['تهيئة', 'orientation'], ['نزاهة', 'nazaha'], ['الحماية', 'fikri'], ['التكامل', 'takamul'], ['الصحة', 'mental-health'], ['الوقاية', 'prevention'], ['سجل', 'skills'], ['تفوق', 'excellence'], ['الرقمية', 'digital'], ['السلوكية', 'behavior']];
  const slugOf = name => { for (const [k, s] of KEYS) if ((name || '').includes(k)) return s; return 'other'; };
  let dbp;
  const db = () => dbp || (dbp = new Promise((res, rej) => { const r = indexedDB.open('maeen-lib', 1); r.onupgradeneeded = () => { const s = r.result.createObjectStore('ph', { keyPath: 'id' }); s.createIndex('p', 'p'); }; r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }));
  const tx = async (m, f) => { const d = await db(); return new Promise((res, rej) => { const t = d.transaction('ph', m), s = t.objectStore('ph'); const out = f(s); t.oncomplete = () => res(out && out.result !== undefined ? out.result : out); t.onerror = () => rej(t.error); }); };
  const shrink = (f, m = 1400, q = .8) => new Promise(res => { const r = new FileReader(); r.onload = () => { const img = new Image(); img.onload = () => { const s = Math.min(1, m / Math.max(img.width, img.height)), c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s); const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height); res(c.toDataURL('image/jpeg', q)); }; img.onerror = () => res(null); img.src = r.result; }; r.readAsDataURL(f); });
  const KINDS = ['محاضرة', 'الشاشات', 'مسابقة', 'معرض', 'زيارة', 'ورشة عمل', 'توزيع مطويات', 'أخرى'];
  return {
    KEYS, KINDS, slugOf, shrink,
    list: p => tx('readonly', s => p ? s.index('p').getAll(p) : s.getAll()).then(a => (a || []).sort((x, y) => x.t - y.t)),
    add: async (p, files, onstep, k) => { let n = 0; for (const f of files) { const src = await shrink(f); if (!src) continue; await tx('readwrite', s => s.put({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7), p, k: k || 'أخرى', src, cap: '', t: Date.now() })); n++; onstep && onstep(n); } return n; },
    put: o => tx('readwrite', s => s.put({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7), ...o })),
    cap: (id, cap) => tx('readwrite', s => { const g = s.get(id); g.onsuccess = () => { if (g.result) { g.result.cap = cap; s.put(g.result); } }; }),
    kind: (id, k) => tx('readwrite', s => { const g = s.get(id); g.onsuccess = () => { if (g.result) { g.result.k = k; s.put(g.result); } }; }),
    del: id => tx('readwrite', s => s.delete(id)),
    counts: async () => { const a = await tx('readonly', s => s.getAll()); const c = {}; (a || []).forEach(x => c[x.p] = (c[x.p] || 0) + 1); return c; }
  };
})();
