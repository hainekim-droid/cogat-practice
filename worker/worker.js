/* Family results store for the CogAT practice page (Cloudflare Worker + one KV namespace).
   Nothing private lives in this file: the family code is the Worker secret FAMILY.
   Bindings: RESULTS (KV namespace), FAMILY (secret). */
const headers = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'x-family,content-type', 'access-control-allow-methods': 'GET,POST,OPTIONS', 'access-control-expose-headers': 'x-detail', 'x-detail': '1', 'cache-control': 'no-store', 'content-type': 'application/json' };
const send = (body, status = 200) => new Response(JSON.stringify(body), { status, headers });
const digest = async s => new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)));
const same = async (a, b) => { const [x, y] = await Promise.all([digest(a), digest(b)]); let d = 0; x.forEach((v, i) => { d |= v ^ y[i]; }); return d === 0; };
const num = (v, lo, hi) => Number.isFinite(v) && v >= lo && v <= hi;
const good = r => r && /^[a-z0-9]{6,24}$/.test(r.id) && num(r.at, 1.7e12, 4e12) && typeof r.who === 'string' && r.who.length > 0 && r.who.length <= 20 && ['verbal', 'quant', 'nonverbal'].includes(r.bat) && ['grade', 'hard', 'expert'].includes(r.lvl) && num(r.n, 1, 100) && num(r.ok, 0, r.n) && num(r.secs, 0, 1e5) && num(r.limit, 0, 1e5) && Array.isArray(r.by) && r.by.length <= 3 && r.by.every(b => Array.isArray(b) && b.length === 2 && b.every(v => num(v, 0, 100)));

/* The score is the KV entry's metadata. Its value holds the questions and the child's answers ('1' when there are none).
   A deleted result is an entry whose who is GONE: it has no questions, and nothing can write over it. */
const GONE = '__deleted__', full = (d, n) => d && Array.isArray(d.q) && Array.isArray(d.a) && d.q.length === n && d.a.length === n;

export default {
  async fetch(req, env) {
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers });
    if (!env.FAMILY || !await same(req.headers.get('x-family') || '', env.FAMILY)) return send({ error: 'wrong family code' }, 401);
    if (req.method === 'GET') {
      const one = new URL(req.url).searchParams.get('test');
      if (one !== null) {
        const v = /^\d{13}:[a-z0-9]{6,24}$/.test(one) ? await env.RESULTS.get(`r:${one}`) : null;
        return v && v !== '1' ? new Response(v, { headers }) : send({ error: 'no questions stored' }, 404);
      }
      const out = []; let cursor;
      do { const page = await env.RESULTS.list({ prefix: 'r:', cursor }); out.push(...page.keys.map(k => k.metadata)); cursor = page.list_complete ? null : page.cursor; } while (cursor);
      return send(out);
    }
    if (req.method === 'POST') {
      const text = await req.text(); if (text.length > 2e5) return send({ error: 'too big' }, 413);
      let r = null; try { r = JSON.parse(text); } catch { } if (!good(r)) return send({ error: 'bad result' }, 400);
      const { id, at, who, bat, lvl, n, ok, secs, limit, by, d } = r, key = `r:${at}:${id}`, old = await env.RESULTS.getWithMetadata(key);
      if (old.metadata?.who === GONE) return send({ saved: id });
      const value = who === GONE ? '1' : full(d, n) ? JSON.stringify({ q: d.q, a: d.a }) : old.value || '1';
      await env.RESULTS.put(key, value, { metadata: { id, at, who, bat, lvl, n, ok, secs, limit, by, ...(value !== '1' && { d: 1 }) } });
      return send({ saved: id });
    }
    return send({ error: 'not allowed' }, 405);
  },
};
