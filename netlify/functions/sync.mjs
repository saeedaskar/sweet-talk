// Cloud copy of Inas's progress.
// GET  /api/sync?code=XXXXXXXX  -> {state, at}   (404 when nothing is saved)
// POST /api/sync  text/plain {code, state}       (sendBeacon-friendly, no preflight)
// Store "sweet-talk" (site-wide, us-east-2): progress/<code>, plus one snapshot a day
// under snapshot/<code>/<YYYY-MM-DD> so a bad upload can always be undone.
import { getStore } from "@netlify/blobs";

const ORIGINS = ["https://saeedaskar.github.io", "https://sweet-talk-inas.netlify.app", "http://localhost", "http://127.0.0.1"];
const cors = req => {
  const o = req.headers.get("origin") || "";
  const ok = ORIGINS.some(a => o === a || o.startsWith(a + ":"));
  return ok ? { "Access-Control-Allow-Origin": o, "Access-Control-Allow-Methods": "GET, POST, OPTIONS", "Access-Control-Allow-Headers": "content-type", Vary: "Origin" } : { Vary: "Origin" };
};
const json = (req, body, status = 200) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store", ...cors(req) } });
const cleanCode = c => String(c || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
const valid = c => /^[A-Z0-9]{8}$/.test(c);

// Accept both {state, at} records and a bare state object.
function asRecord(raw) {
  if (raw == null) return null;
  let v = raw;
  if (typeof v === "string") { try { v = JSON.parse(v); } catch { return null; } }
  if (!v || typeof v !== "object") return null;
  if (v.state && typeof v.state === "object") return { state: v.state, at: Number(v.at) || Date.now() };
  if (v.stars || v.words || v.days) return { state: v, at: Number(v.savedAt) || Date.now() };
  return null;
}
async function readProgress(store, code) {
  const direct = asRecord(await store.get("progress/" + code, { consistency: "strong" }));
  if (direct) return direct;
  // Fallback for any older key layout: find a non-message key that names this code.
  const { blobs } = await store.list();
  for (const b of blobs) {
    if (!b.key.includes(code) || b.key.startsWith("msg/") || b.key.startsWith("snapshot/")) continue;
    const r = asRecord(await store.get(b.key, { consistency: "strong" }));
    if (r) return r;
  }
  return null;
}
const size = s => ({ levels: Object.keys(s?.stars || {}).length, words: Object.keys(s?.words || {}).length + Object.keys(s?.rwords || {}).length });

export default async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(req) });
  const store = getStore("sweet-talk");

  if (req.method === "GET") {
    const code = cleanCode(new URL(req.url).searchParams.get("code"));
    if (!valid(code)) return json(req, { error: "bad code" }, 400);
    const rec = await readProgress(store, code);
    return rec ? json(req, rec) : json(req, { error: "not found" }, 404);
  }

  if (req.method === "POST") {
    const text = await req.text();
    if (text.length > 1_000_000) return json(req, { error: "too large" }, 413);
    let body; try { body = JSON.parse(text); } catch { return json(req, { error: "bad json" }, 400); }
    const code = cleanCode(body?.code);
    const state = body?.state;
    if (!valid(code) || !state || typeof state !== "object" || Array.isArray(state)) return json(req, { error: "bad request" }, 400);

    const prev = await readProgress(store, code);
    if (prev) {
      const a = size(prev.state), b = size(state);
      // Never let a device with less progress overwrite her cloud copy.
      if (b.levels < a.levels && b.words < a.words) return json(req, { ok: false, kept: "cloud", at: prev.at }, 409);
    }
    const at = Date.now();
    await store.setJSON("progress/" + code, { state, at });
    const day = new Date(at).toISOString().slice(0, 10);
    try { await store.setJSON(`snapshot/${code}/${day}`, { state, at }, { onlyIfNew: true }); } catch {}
    return json(req, { ok: true, at });
  }

  return json(req, { error: "method not allowed" }, 405);
};

export const config = { path: "/api/sync", method: ["GET", "POST", "OPTIONS"] };
