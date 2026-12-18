// Public: a colleague sends a word for "ضيف الأسبوع". Stored until the admin publishes or deletes it.
import { J, clip } from '../_lib/auth.js';
import { sendPush } from '../_lib/webpush.js';
export async function onRequestPost({ request, env, waitUntil }) {
  let q; try { q = await request.json(); } catch (e) { return J({ error: 'bad' }, 400); }
  if (q.website) return J({ ok: true }); // honeypot
  const s = { text: clip(q.text, 600), name: clip(q.name, 60), role: clip(q.role, 80), org: clip(q.org, 100), contact: clip(q.contact, 80), photo: /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(q.photo || '') && q.photo.length < 90000 ? q.photo : '', date: new Date().toISOString().slice(0, 16).replace('T', ' ') };
  if (s.text.length < 10 || !s.name) return J({ error: 'اكتب الكلمة واسمك' }, 400);
  const l = await env.SUBS.list({ prefix: 'in:' }); if (l.keys.length >= 200) return J({ error: 'الصندوق ممتلئ حاليًا، حاول لاحقًا' }, 429);
  const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  await env.SUBS.put('in:' + id, JSON.stringify(s), { expirationTtl: 60 * 60 * 24 * 120 });
  const alert = (async () => { try { const a = await env.SUBS.list({ prefix: 'adm:' }); const pl = JSON.stringify({ title: 'كلمة جديدة واردة', body: s.name + ': ' + s.text.slice(0, 90), url: 'ersal-maeen.html#inbox' });
    await Promise.all(a.keys.slice(0, 10).map(async k => { const sub = JSON.parse(await env.SUBS.get(k.name)); const st = await sendPush(sub, pl, env); if (st === 404 || st === 410) await env.SUBS.delete(k.name); })); } catch (e) {} })();
  if (waitUntil) waitUntil(alert); else await alert;
  return J({ ok: true });
}
