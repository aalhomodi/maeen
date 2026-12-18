export const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
export async function isAdmin(pw, env) {
  if (!env.ADMIN_PASSWORD) return false;
  const e = new TextEncoder(), x = new Uint8Array(await crypto.subtle.digest('SHA-256', e.encode(String(pw || '')))), y = new Uint8Array(await crypto.subtle.digest('SHA-256', e.encode(env.ADMIN_PASSWORD)));
  let d = 0; for (let i = 0; i < x.length; i++) d |= x[i] ^ y[i]; return d === 0;
}
export const clip = (v, n) => String(v == null ? '' : v).replace(/[<>]/g, '').trim().slice(0, n);
