// Admin device subscription for "new submission" alerts. Stored under adm:<hash>, separate from public subscribers.
import { J, isAdmin } from '../_lib/auth.js';
async function idOf(ep) { const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(ep)); return [...new Uint8Array(h)].map(b => b.toString(16).padStart(2, '0')).join(''); }
export async function onRequestPost({ request, env }) {
  let q; try { q = await request.json(); } catch (e) { return J({ error: 'bad' }, 400); }
  if (!(await isAdmin(q.password, env))) return J({ error: 'كلمة السر غير صحيحة' }, 401);
  const s = q.sub; if (!s || !/^https:\/\//.test(s.endpoint || '') || !s.keys) return J({ error: 'bad' }, 400);
  const k = 'adm:' + await idOf(s.endpoint);
  if (q.off) { await env.SUBS.delete(k); return J({ ok: true }); }
  await env.SUBS.put(k, JSON.stringify({ endpoint: s.endpoint, keys: { p256dh: s.keys.p256dh, auth: s.keys.auth } })); return J({ ok: true });
}
