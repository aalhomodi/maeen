// Admin: list or delete submitted words.
import { J, isAdmin, clip } from '../_lib/auth.js';
export async function onRequestPost({ request, env }) {
  let q; try { q = await request.json(); } catch (e) { return J({ error: 'bad' }, 400); }
  if (!(await isAdmin(q.password, env))) return J({ error: 'كلمة السر غير صحيحة' }, 401);
  if (q.del) { await env.SUBS.delete('in:' + clip(q.del, 40)); return J({ ok: true }); }
  const l = await env.SUBS.list({ prefix: 'in:' }), items = [];
  for (const k of l.keys) { const v = await env.SUBS.get(k.name); if (v) items.push({ id: k.name.slice(3), ...JSON.parse(v) }); }
  items.reverse(); return J({ items });
}
