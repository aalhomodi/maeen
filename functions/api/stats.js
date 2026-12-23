// إحصائيات الزيارات من GoatCounter (للوحة التحكم فقط)
import { J, isAdmin } from '../_lib/auth.js';
const SITE = 'maeen-tvtc';
export async function onRequestPost({ request, env }) {
  let q; try { q = await request.json(); } catch (e) { return J({ error: 'bad' }, 400); }
  if (!(await isAdmin(q.password, env))) return J({ error: 'كلمة السر غير صحيحة' }, 401);
  if (!env.GOATCOUNTER_TOKEN) return J({ error: 'notoken' }, 503);
  const days = [1, 7, 30, 90].includes(+q.days) ? +q.days : 7;
  const ck = 'st:' + days;
  if (env.SUBS && !q.fresh) { const c = await env.SUBS.get(ck); if (c) return J(JSON.parse(c)); }
  const end = new Date(), start = new Date(end - days * 864e5);
  const qs = `start=${encodeURIComponent(start.toISOString().slice(0, 19) + 'Z')}&end=${encodeURIComponent(end.toISOString().slice(0, 19) + 'Z')}`;
  const base = `https://${env.GOATCOUNTER_SITE || SITE}.goatcounter.com/api/v0/stats/`;
  const get = async p => { const r = await fetch(base + p, { headers: { Authorization: 'Bearer ' + env.GOATCOUNTER_TOKEN, 'Content-Type': 'application/json' } }); if (!r.ok) throw new Error('gc ' + r.status); return r.json(); };
  try {
    const [tot, hits, sizes] = await Promise.all([get('total?' + qs), get('hits?limit=12&' + qs), get('sizes?limit=10&' + qs)]);
    await new Promise(r => setTimeout(r, 300));
    const refs = await get('toprefs?limit=6&' + qs);
    const out = {
      days, at: Date.now(),
      total: tot.total || 0,
      daily: (tot.stats || []).map(s => ({ d: s.day, n: s.daily || 0 })),
      pages: (hits.hits || []).filter(h => !h.event).map(h => ({ p: h.path, t: h.title || '', n: h.count || 0 })),
      sizes: (sizes.stats || []).map(s => ({ k: s.name || s.id, n: s.count })),
      refs: (refs.stats || []).map(s => ({ k: s.name || '(مباشر)', n: s.count }))
    };
    if (env.SUBS) await env.SUBS.put(ck, JSON.stringify(out), { expirationTtl: 600 });
    return J(out);
  } catch (e) { return J({ error: 'تعذّر جلب الإحصائيات، حاول بعد قليل.' }, 502); }
}
