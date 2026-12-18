// Weekly word: GET is public; POST (admin) publishes or clears it.
import { J, isAdmin, clip } from '../_lib/auth.js';
export async function onRequestGet({ env }) {
  const H = { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=60' };
  if (!env.SUBS) return new Response('{}', { headers: H });
  const auto = JSON.parse((await env.SUBS.get('w:auto')) || '{}');
  if (auto.on) { const l = await env.SUBS.list({ prefix: 'pool:' });
    if (l.keys.length) { const slot = Math.floor(Date.now() / (Math.max(1, auto.hours || 24) * 3600e3));
      // shuffled order per cycle so it feels random but stays the same for everyone during the slot
      const n = l.keys.length, cyc = Math.floor(slot / n), ord = l.keys.map((k, i) => ({ k: k.name, r: Math.sin((i + 1) * 9301 + cyc * 49297) })).sort((a, b) => a.r - b.r);
      const v = await env.SUBS.get(ord[slot % n].k); if (v) { const w = JSON.parse(v); w.auto = 1; return new Response(JSON.stringify(w), { headers: H }); } } }
  const w = await env.SUBS.get('w:current');
  return new Response(w || '{}', { headers: H });
}
export async function onRequestPost({ request, env }) {
  let q; try { q = await request.json(); } catch (e) { return J({ error: 'bad' }, 400); }
  if (!(await isAdmin(q.password, env))) return J({ error: 'كلمة السر غير صحيحة' }, 401);
  if (q.clear) { await env.SUBS.delete('w:current'); return J({ ok: true }); }
  const w = { text: clip(q.text, 600), name: clip(q.name, 60), role: clip(q.role, 80), org: clip(q.org, 100), guest: !!q.guest, title: clip(q.title, 40), photo: /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(q.photo || '') && q.photo.length < 90000 ? q.photo : '', week: clip(q.week, 20), date: new Date().toISOString().slice(0, 10) };
  if (!w.text || !w.name) return J({ error: 'الكلمة واسم الكاتب مطلوبان' }, 400);
  await env.SUBS.put('w:current', JSON.stringify(w));
  if (q.fromId) await env.SUBS.delete('in:' + clip(q.fromId, 40));
  return J({ ok: true, word: w });
}
