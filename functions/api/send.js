// Admin-only. Sends one notification to a batch of subscribers; the admin page calls it repeatedly with the returned cursor.
import { sendPush } from '../_lib/webpush.js';
const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
async function same(a, b) { const e = new TextEncoder(), x = new Uint8Array(await crypto.subtle.digest('SHA-256', e.encode(a))), y = new Uint8Array(await crypto.subtle.digest('SHA-256', e.encode(b))); let d = 0; for (let i = 0; i < x.length; i++) d |= x[i] ^ y[i]; return d === 0; }
export async function onRequestPost({ request, env }) {
  let q; try { q = await request.json(); } catch (e) { return J({ error: 'bad' }, 400); }
  if (!env.ADMIN_PASSWORD || !(await same(String(q.password || ''), env.ADMIN_PASSWORD))) return J({ error: 'كلمة السر غير صحيحة' }, 401);
  if (!env.VAPID_PUBLIC || !env.VAPID_PRIVATE || !env.SUBS) return J({ error: 'الإعداد ناقص: تأكد من VAPID_PUBLIC و VAPID_PRIVATE وربط SUBS' }, 500);
  if (q.inbox) { const l = await env.SUBS.list({ prefix: 'in:' }); return J({ inbox: l.keys.length }); }
  if (q.count) { let n = 0, c; do { const l = await env.SUBS.list({ cursor: c }); n += l.keys.filter(k => /^[0-9a-f]{64}$/.test(k.name)).length; c = l.list_complete ? null : l.cursor; } while (c); return J({ count: n }); }
  const title = String(q.title || '').slice(0, 80), body = String(q.body || '').slice(0, 240), url = String(q.url || '/').slice(0, 300);
  if (!title) return J({ error: 'العنوان مطلوب' }, 400);
  const payload = JSON.stringify({ title, body, url });
  const l = await env.SUBS.list({ cursor: q.cursor || undefined, limit: 40 });
  let sent = 0, failed = 0, removed = 0;
  await Promise.all(l.keys.filter(k => /^[0-9a-f]{64}$/.test(k.name)).map(async k => { try { const s = JSON.parse(await env.SUBS.get(k.name)); const st = await sendPush(s, payload, env);
    if (st >= 200 && st < 300) sent++; else if (st === 404 || st === 410) { await env.SUBS.delete(k.name); removed++; } else failed++; } catch (e) { failed++; } }));
  return J({ sent, failed, removed, cursor: l.list_complete ? null : l.cursor });
}
