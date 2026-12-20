// Messages from her son.
// GET    /api/msg?code=XXXXXXXX         -> {messages:[{id,text,at}]} oldest first
// POST   /api/msg  text/plain {code, text}
// DELETE /api/msg?code=XXXXXXXX&id=ID
// Store "sweet-talk": msg/<code>/<id>, where id is the send time in ms.
import { getStore } from "@netlify/blobs";

const ORIGINS = ["https://saeedaskar.github.io", "https://sweet-talk-inas.netlify.app", "http://localhost", "http://127.0.0.1"];
const cors = req => {
  const o = req.headers.get("origin") || "";
  const ok = ORIGINS.some(a => o === a || o.startsWith(a + ":"));
  return ok ? { "Access-Control-Allow-Origin": o, "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS", "Access-Control-Allow-Headers": "content-type", Vary: "Origin" } : { Vary: "Origin" };
};
const json = (req, body, status = 200) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store", ...cors(req) } });
const cleanCode = c => String(c || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
const valid = c => /^[A-Z0-9]{8}$/.test(c);

// Accept {id,text,at} records and plain-text values.
function asMessage(key, raw) {
  const id = key.split("/").pop();
  let v = raw;
  if (typeof v === "string") { try { const p = JSON.parse(v); if (p && typeof p === "object") v = p; } catch {} }
  if (typeof v === "string") return { id, text: v, at: Number(id) || 0 };
  if (!v || typeof v.text !== "string") return null;
  return { id: String(v.id || id), text: v.text, at: Number(v.at) || Number(id) || 0 };
}

export default async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(req) });
  const store = getStore("sweet-talk");
  const url = new URL(req.url);

  if (req.method === "GET") {
    const code = cleanCode(url.searchParams.get("code"));
    if (!valid(code)) return json(req, { error: "bad code" }, 400);
    const { blobs } = await store.list({ prefix: `msg/${code}/` });
    const messages = (await Promise.all(blobs.map(async b => asMessage(b.key, await store.get(b.key, { consistency: "strong" })))))
      .filter(Boolean).sort((a, b) => a.at - b.at);
    return json(req, { messages });
  }

  if (req.method === "POST") {
    let body; try { body = JSON.parse(await req.text()); } catch { return json(req, { error: "bad json" }, 400); }
    const code = cleanCode(body?.code);
    const text = String(body?.text || "").trim().slice(0, 2000);
    if (!valid(code) || !text) return json(req, { error: "bad request" }, 400);
    const at = Date.now(), id = String(at);
    await store.setJSON(`msg/${code}/${id}`, { id, text, at });
    return json(req, { ok: true, id, at });
  }

  if (req.method === "DELETE") {
    const code = cleanCode(url.searchParams.get("code"));
    const id = String(url.searchParams.get("id") || "");
    if (!valid(code) || !/^\d{1,16}$/.test(id)) return json(req, { error: "bad request" }, 400);
    await store.delete(`msg/${code}/${id}`);
    return json(req, { ok: true });
  }

  return json(req, { error: "method not allowed" }, 405);
};

export const config = { path: "/api/msg", method: ["GET", "POST", "DELETE", "OPTIONS"] };
