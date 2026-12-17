// Stores only the push endpoint and its keys. No names, no personal data.
const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'Content-Type': 'application/json' } });
async function idOf(ep) { const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(ep)); return [...new Uint8Array(h)].map(b => b.toString(16).padStart(2, '0')).join(''); }
export async function onRequestPost({ request, env }) {
  try { const s = await request.json(); if (!s || !/^https:\/\//.test(s.endpoint || '') || !s.keys || !s.keys.p256dh || !s.keys.auth) return J({ ok: false }, 400);
    await env.SUBS.put(await idOf(s.endpoint), JSON.stringify({ endpoint: s.endpoint, keys: { p256dh: s.keys.p256dh, auth: s.keys.auth } })); return J({ ok: true });
  } catch (e) { return J({ ok: false }, 400); } }
export async function onRequestDelete({ request, env }) {
  try { const s = await request.json(); await env.SUBS.delete(await idOf(s.endpoint)); return J({ ok: true }); } catch (e) { return J({ ok: false }, 400); } }
