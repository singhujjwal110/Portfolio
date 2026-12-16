// Desktop paintings: collected from the site (script.js → paintDesktop) and shown in your private gallery
// (paintings/index.html, at /paintings/). Stored in Vercel Blob, one file per visitor: paintings/<id>.json.
//
//   POST   /api/paintings            a visitor's painting, sent by the site. An empty painting deletes theirs.
//   GET    /api/paintings?offset=0   the paintings, newest first, 24 at a time            } need your password:
//   DELETE /api/paintings?id=…       remove one painting (from the gallery)               } "Authorization: Bearer …"
//
// Setup, once, in the Vercel dashboard (then redeploy):
//   1. Storage → Create → Blob → access "Private" → connect it to this project. That adds BLOB_STORE_ID; the
//      SDK then signs in with the short-lived token Vercel gives each function (OIDC) — or BLOB_READ_WRITE_TOKEN.
//   2. Settings → Environment Variables → GALLERY_PASSWORD = a long password of your choice (the gallery asks for it).
// What is stored: the strokes (brush, colour, size, points), the screen size, which portrait was showing and the
// time. No names, no IP addresses.
import { put, del, list, get } from "@vercel/blob";
import { createHash, timingSafeEqual } from "node:crypto";

const ACCESS = process.env.BLOB_ACCESS === "public" ? "public" : "private";   // must match the store (Private)
const PREFIX = "paintings/";
const PAGE = 24;
const LIMITS = { bytes: 600_000, strokes: 4000, points: 200_000 };
const BRUSHES = new Set(["spray", "rectangle", "round", "marker"]);
const ASSET = /^assets\/wallpapers\/[\w-]+\.(jpg|jpeg|png|webp)$/;
const isNum = (n) => typeof n === "number" && Number.isFinite(n);

// Only a well-formed painting is kept; anything else is refused. Returns the cleaned painting, or null.
function clean(b) {
  if (!b || typeof b !== "object" || b.v !== 1) return null;
  if (typeof b.id !== "string" || !/^[a-zA-Z0-9-]{16,64}$/.test(b.id)) return null;
  if (!Array.isArray(b.strokes) || b.strokes.length > LIMITS.strokes) return null;
  for (const k of ["w", "h", "dpr", "vw", "vh"]) if (!isNum(b[k]) || b[k] <= 0 || b[k] > 20000) return null;
  let points = 0;
  const strokes = [];
  for (const t of b.strokes) {
    if (!t || !BRUSHES.has(t.b) || typeof t.c !== "string" || !/^#[0-9a-f]{6}$/i.test(t.c)) return null;
    if (!isNum(t.s) || t.s <= 0 || t.s > 2000 || !Array.isArray(t.p) || t.p.length % 2) return null;
    points += t.p.length / 2;
    if (points > LIMITS.points || !t.p.every(isNum)) return null;
    strokes.push({ b: t.b, c: t.c.toLowerCase(), s: t.s, r: isNum(t.r) ? t.r >>> 0 : 0, p: t.p.map(Math.round) });
  }
  const wp = b.wallpaper && ASSET.test(b.wallpaper.image) && ASSET.test(b.wallpaper.mask)
    ? { image: b.wallpaper.image, mask: b.wallpaper.mask } : null;
  return {
    v: 1, id: b.id, savedAt: new Date().toISOString(),
    w: b.w, h: b.h, dpr: b.dpr, vw: b.vw, vh: b.vh,
    opacity: isNum(b.opacity) && b.opacity > 0 && b.opacity <= 1 ? b.opacity : 0.5,
    wallpaper: wp, strokes,
  };
}

const sha = (s) => createHash("sha256").update(String(s)).digest();
function authorized(req) {
  const password = process.env.GALLERY_PASSWORD;
  if (!password) return false;
  const given = String(req.headers.authorization || "").replace(/^Bearer\s+/i, "");
  return timingSafeEqual(sha(given), sha(password));
}
const sameSite = (req) => {
  const origin = req.headers.origin;
  if (!origin) return true;                 // sendBeacon from older browsers may leave it out
  try { return new URL(origin).host === req.headers.host; } catch { return false; }
};
const readBody = (req) => {
  if (req.body && typeof req.body === "object" && !Buffer.isBuffer(req.body)) return req.body;
  try { return JSON.parse(Buffer.isBuffer(req.body) ? req.body.toString("utf8") : String(req.body || "")); } catch { return null; }
};
async function allBlobs() {                  // metadata only (cheap); newest first
  const blobs = [];
  let cursor;
  do {
    const page = await list({ prefix: PREFIX, limit: 1000, cursor });
    blobs.push(...page.blobs);
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  return blobs.sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt));
}
async function readPainting(pathname) {
  const found = await get(pathname, { access: ACCESS, useCache: false });
  if (!found?.stream) return null;
  return JSON.parse(await new Response(found.stream).text());
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  try {
    if (req.method === "POST") {
      if (!sameSite(req)) return res.status(403).json({ error: "forbidden" });
      if (Number(req.headers["content-length"] || 0) > LIMITS.bytes) return res.status(413).json({ error: "too large" });
      const painting = clean(readBody(req));
      if (!painting) return res.status(400).json({ error: "not a painting" });
      const pathname = `${PREFIX}${painting.id}.json`;
      if (!painting.strokes.length) {
        await del(pathname).catch(() => {});
        return res.status(200).json({ ok: true, removed: true });
      }
      await put(pathname, JSON.stringify(painting), {
        access: ACCESS, contentType: "application/json", addRandomSuffix: false, allowOverwrite: true,
      });
      return res.status(200).json({ ok: true });
    }

    if (req.method === "GET" || req.method === "DELETE") {
      if (!authorized(req)) {
        await new Promise((r) => setTimeout(r, 600));   // slows down password guessing
        return res.status(401).json({ error: process.env.GALLERY_PASSWORD ? "wrong password" : "GALLERY_PASSWORD is not set" });
      }
      if (req.method === "DELETE") {
        const id = String(req.query?.id || "");
        if (!/^[a-zA-Z0-9-]{16,64}$/.test(id)) return res.status(400).json({ error: "bad id" });
        await del(`${PREFIX}${id}.json`);
        return res.status(200).json({ ok: true });
      }
      const blobs = await allBlobs();
      const offset = Math.max(0, Number.parseInt(req.query?.offset, 10) || 0);
      const items = await Promise.all(blobs.slice(offset, offset + PAGE).map(async (b) => {
        try { return { uploadedAt: b.uploadedAt, size: b.size, painting: await readPainting(b.pathname) }; }
        catch { return null; }
      }));
      return res.status(200).json({ total: blobs.length, offset, next: offset + PAGE < blobs.length ? offset + PAGE : null, items: items.filter((i) => i?.painting) });
    }

    res.setHeader("Allow", "GET, POST, DELETE");
    return res.status(405).json({ error: "method not allowed" });
  } catch (err) {
    console.error("paintings:", err);
    return res.status(500).json({ error: "storage error — is the Blob store connected to this project?" });
  }
}
