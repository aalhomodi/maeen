// Admin: rotation pool and auto mode. Items under pool:<id>, settings under w:auto.
import { J, isAdmin, clip } from '../_lib/auth.js';
const okPhoto = p => /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(p || '') && p.length < 90000 ? p : '';
export async function onRequestPost({ request, env }) {
  let q; try { q = await request.json(); } catch (e) { return J({ error: 'bad' }, 400); }
  if (!(await isAdmin(q.password, env))) return J({ error: 'كلمة السر غير صحيحة' }, 401);
  if (q.auto) { const a = { on: !!q.auto.on, hours: Math.min(168, Math.max(1, +q.auto.hours || 24)) }; await env.SUBS.put('w:auto', JSON.stringify(a)); return J({ ok: true, auto: a }); }
  if (q.add) { const x = q.add, it = { text: clip(x.text, 600), name: clip(x.name, 60), role: clip(x.role, 80), org: clip(x.org, 100), guest: !!x.guest, title: clip(x.title, 40), photo: okPhoto(x.photo) };
    if (!it.text || !it.name) return J({ error: 'الكلمة واسم الكاتب مطلوبان' }, 400);
    await env.SUBS.put('pool:' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), JSON.stringify(it));
    if (q.fromId) await env.SUBS.delete('in:' + clip(q.fromId, 40)); return J({ ok: true }); }
  if (q.del) { await env.SUBS.delete('pool:' + clip(q.del, 40)); return J({ ok: true }); }
  const l = await env.SUBS.list({ prefix: 'pool:' }), items = [];
  for (const k of l.keys) { const v = await env.SUBS.get(k.name); if (v) items.push({ id: k.name.slice(5), ...JSON.parse(v) }); }
  const auto = JSON.parse((await env.SUBS.get('w:auto')) || '{"on":false,"hours":24}');
  return J({ items, auto });
}
