// Greeting phrases: GET public, POST admin saves (or resets).
import { J, isAdmin, clip } from '../_lib/auth.js';
export async function onRequestGet({ env }) {
  const g = env.SUBS ? await env.SUBS.get('g:list') : null;
  return new Response(g || '{}', { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=300' } });
}
export async function onRequestPost({ request, env }) {
  let q; try { q = await request.json(); } catch (e) { return J({ error: 'bad' }, 400); }
  if (!(await isAdmin(q.password, env))) return J({ error: 'كلمة السر غير صحيحة' }, 401);
  if (q.reset) { await env.SUBS.delete('g:list'); return J({ ok: true }); }
  const g = { daily: (Array.isArray(q.daily) ? q.daily : []).map(x => clip(x, 160)).filter(Boolean).slice(0, 60), sun: clip(q.sun, 160), thu: clip(q.thu, 160), fri: clip(q.fri, 160) };
  if (!g.daily.length) return J({ error: 'أضف عبارة واحدة على الأقل' }, 400);
  await env.SUBS.put('g:list', JSON.stringify(g)); return J({ ok: true });
}
