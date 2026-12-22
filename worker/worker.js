/* Family results store for the CogAT practice page (Cloudflare Worker + one KV namespace).
   Nothing private lives in this file: the family code is the Worker secret FAMILY.
   Bindings: RESULTS (KV namespace), FAMILY (secret). */
const headers = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'x-family,content-type', 'access-control-allow-methods': 'GET,POST,OPTIONS', 'cache-control': 'no-store', 'content-type': 'application/json' };
const send = (body, status = 200) => new Response(JSON.stringify(body), { status, headers });
const digest = async s => new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)));
const same = async (a, b) => { const [x, y] = await Promise.all([digest(a), digest(b)]); let d = 0; x.forEach((v, i) => { d |= v ^ y[i]; }); return d === 0; };
const num = (v, lo, hi) => Number.isFinite(v) && v >= lo && v <= hi;
const good = r => r && /^[a-z0-9]{6,24}$/.test(r.id) && num(r.at, 1.7e12, 4e12) && typeof r.who === 'string' && r.who.length > 0 && r.who.length <= 20 && ['verbal', 'quant', 'nonverbal'].includes(r.bat) && ['grade', 'hard', 'expert'].includes(r.lvl) && num(r.n, 1, 100) && num(r.ok, 0, r.n) && num(r.secs, 0, 1e5) && num(r.limit, 0, 1e5) && Array.isArray(r.by) && r.by.length <= 3 && r.by.every(b => Array.isArray(b) && b.length === 2 && b.every(v => num(v, 0, 100)));

export default {
  async fetch(req, env) {
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers });
    if (!env.FAMILY || !await same(req.headers.get('x-family') || '', env.FAMILY)) return send({ error: 'wrong family code' }, 401);
    if (req.method === 'GET') {
      const out = []; let cursor;
      do { const page = await env.RESULTS.list({ prefix: 'r:', cursor }); out.push(...page.keys.map(k => k.metadata)); cursor = page.list_complete ? null : page.cursor; } while (cursor);
      return send(out);
    }
    if (req.method === 'POST') {
      const r = await req.json().catch(() => null); if (!good(r)) return send({ error: 'bad result' }, 400);
      const { id, at, who, bat, lvl, n, ok, secs, limit, by } = r;
      await env.RESULTS.put(`r:${at}:${id}`, '1', { metadata: { id, at, who, bat, lvl, n, ok, secs, limit, by } });
      return send({ saved: id });
    }
    return send({ error: 'not allowed' }, 405);
  },
};
