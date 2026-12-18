// Weekly word: GET is public; POST (admin) publishes or clears it.
import { J, isAdmin, clip } from '../_lib/auth.js';
export async function onRequestGet({ env }) {
  const w = env.SUBS ? await env.SUBS.get('w:current') : null;
  return new Response(w || '{}', { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=60' } });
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
