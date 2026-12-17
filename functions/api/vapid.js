export const onRequestGet = ({ env }) => new Response(JSON.stringify({ key: env.VAPID_PUBLIC || '' }), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
