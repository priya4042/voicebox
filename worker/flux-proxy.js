// optional Cloudflare Worker: turns VoiceBox prompts into Flux Schnell images on the owner's own account

export const MODEL = '@cf/black-forest-labs/flux-1-schnell';

// compares secrets without leaking their length through timing
export function safeEqual(a, b) {
  const x = new TextEncoder().encode(String(a));
  const y = new TextEncoder().encode(String(b));
  let diff = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i++) diff |= (x[i] ?? 0) ^ (y[i] ?? 0);
  return diff === 0;
}

export function allowedOrigin(origin, env) {
  const list = String(env.ALLOWED_ORIGINS ?? '').split(',').map((s) => s.trim()).filter(Boolean);
  return !!origin && list.includes(origin);
}

export function corsHeaders(origin) {
  return { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type, Authorization', 'Access-Control-Max-Age': '86400', Vary: 'Origin' };
}

// all checks before any paid work happens; returns null when the request may go ahead
export function checkRequest(request, env, usedToday) {
  const origin = request.headers.get('Origin');
  if (!allowedOrigin(origin, env)) return { status: 403, error: 'origin not allowed' };
  if (request.method !== 'POST') return { status: 405, error: 'use POST' };
  const auth = request.headers.get('Authorization') ?? '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : '';
  if (!env.SHARED_TOKEN || !token || !safeEqual(token, env.SHARED_TOKEN)) return { status: 401, error: 'bad token' };
  const cap = Number(env.DAILY_CAP ?? 100);
  if (usedToday >= cap) return { status: 429, error: 'daily cap reached' };
  return null;
}

export function cleanBody(body) {
  const prompt = String(body?.prompt ?? '').slice(0, 2000).trim();
  // Flux Schnell on Workers AI takes prompt and steps (images are always 1024x1024); a whole-number seed keeps a character steadier
  const seed = Number(body?.seed);
  return Number.isInteger(seed) && seed >= 0 && seed < 2147483647 ? { prompt, seed } : { prompt };
}

const today = () => new Date().toISOString().slice(0, 10);

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin');
    if (request.method === 'OPTIONS') {
      return allowedOrigin(origin, env) ? new Response(null, { status: 204, headers: corsHeaders(origin) }) : new Response(null, { status: 403 });
    }
    const key = `count:${today()}`;
    const used = Number((await env.CAP?.get(key)) ?? 0);
    const bad = checkRequest(request, env, used);
    if (bad) return new Response(JSON.stringify({ error: bad.error }), { status: bad.status, headers: { 'Content-Type': 'application/json', ...(allowedOrigin(origin, env) ? corsHeaders(origin) : {}) } });
    let body;
    try {
      body = cleanBody(await request.json());
    } catch {
      return new Response(JSON.stringify({ error: 'bad json' }), { status: 400, headers: { 'Content-Type': 'application/json', ...corsHeaders(origin) } });
    }
    if (!body.prompt) return new Response(JSON.stringify({ error: 'empty prompt' }), { status: 400, headers: { 'Content-Type': 'application/json', ...corsHeaders(origin) } });
    await env.CAP?.put(key, String(used + 1), { expirationTtl: 3 * 86400 });
    let bin;
    try {
      let out;
      try {
        out = await env.AI.run(MODEL, { prompt: body.prompt, steps: 4, ...(body.seed !== undefined ? { seed: body.seed } : {}) });
      } catch (err) {
        // an older model schema without seed: try once more without it
        if (body.seed === undefined) throw err;
        out = await env.AI.run(MODEL, { prompt: body.prompt, steps: 4 });
      }
      bin = Uint8Array.from(atob(out.image), (c) => c.charCodeAt(0));
    } catch (err) {
      return new Response(JSON.stringify({ error: 'ai failed', detail: String(err?.message ?? err).slice(0, 200) }), { status: 502, headers: { 'Content-Type': 'application/json', ...corsHeaders(origin) } });
    }
    return new Response(bin, { headers: { 'Content-Type': 'image/jpeg', 'Cache-Control': 'no-store', ...corsHeaders(origin) } });
  },
};
