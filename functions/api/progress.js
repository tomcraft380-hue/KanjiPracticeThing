// Cloudflare Pages Function: /api/progress
// Stores one progress record per sync code in the KV namespace bound as KANJI_KV.
// The page never sends the code itself, only a SHA-256 hash of it.

const HEADERS = {
  'content-type': 'application/json',
  'cache-control': 'no-store',
  'x-kanji-sync': '1',
};
const json = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: HEADERS });
const MAX_BYTES = 512 * 1024;

function keyFrom(request) {
  const key = new URL(request.url).searchParams.get('key') || '';
  return /^[0-9a-f]{64}$/.test(key) ? 'progress:' + key : null;
}

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  if (url.searchParams.has('ping')) return json({ ok: true, kv: !!env.KANJI_KV });
  if (!env.KANJI_KV) return json({ error: 'KV namespace KANJI_KV is not bound' }, 503);
  const key = keyFrom(request);
  if (!key) return json({ error: 'bad key' }, 400);
  const stored = await env.KANJI_KV.get(key);
  return stored ? new Response(stored, { headers: HEADERS }) : json({});
}

export async function onRequestPut({ request, env }) {
  if (!env.KANJI_KV) return json({ error: 'KV namespace KANJI_KV is not bound' }, 503);
  const key = keyFrom(request);
  if (!key) return json({ error: 'bad key' }, 400);
  const text = await request.text();
  if (text.length > MAX_BYTES) return json({ error: 'too large' }, 413);
  let data;
  try { data = JSON.parse(text); } catch { return json({ error: 'not JSON' }, 400); }
  if (!data || typeof data !== 'object' || typeof data.stats !== 'object') return json({ error: 'bad data' }, 400);
  await env.KANJI_KV.put(key, text);
  return json({ ok: true });
}
