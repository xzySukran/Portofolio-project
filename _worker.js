// Penghitung pengunjung unik untuk Cloudflare Pages (mode _worker.js).
// Data disimpan di Cloudflare D1 (binding bernama "DB"), jadi angka tidak reset
// saat situs di-upload ulang. Selain /api/visitors, semua request diteruskan
// ke file statis (index.html, img/, dll).

const COOKIE = "pv";                       // penanda perangkat yang sudah dihitung
const COOKIE_AGE = 60 * 60 * 24 * 400;      // 400 hari (batas maksimum browser)
const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|telegram|curl|wget|python|headless|lighthouse/i;

let tableReady = false;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/visitors") return visitors(request, env);
    return env.ASSETS.fetch(request);
  }
};

async function visitors(request, env) {
  if (!env.DB) return json({ error: "Binding D1 'DB' belum dipasang" }, 503);
  if (request.method !== "POST" && request.method !== "GET") return json({ error: "Method not allowed" }, 405);

  try {
    if (!tableReady) {
      await env.DB.prepare(
        "CREATE TABLE IF NOT EXISTS visitors (id TEXT PRIMARY KEY, first_seen INTEGER NOT NULL)"
      ).run();
      tableReady = true;
    }

    const ua = request.headers.get("User-Agent") || "";
    const hasCookie = (request.headers.get("Cookie") || "").split(/;\s*/).some(c => c.startsWith(COOKIE + "="));
    const canCount = request.method === "POST" && !hasCookie && ua && !BOT.test(ua);

    let isNew = false;
    if (canCount) {
      // Perangkat dikenali dari alamat IP + jenis browser/perangkat (User-Agent).
      // Yang disimpan hanya hash-nya, bukan alamat IP asli.
      const ip = request.headers.get("CF-Connecting-IP") || "";
      const id = await sha256(`${env.SALT || "porto-visitor-v1"}|${ip}|${ua}`);
      const res = await env.DB.prepare(
        "INSERT OR IGNORE INTO visitors (id, first_seen) VALUES (?, ?)"
      ).bind(id, Date.now()).run();
      isNew = (res.meta?.changes || 0) > 0;
    }

    const row = await env.DB.prepare("SELECT COUNT(*) AS total FROM visitors").first();
    const headers = {};
    if (request.method === "POST" && !hasCookie) {
      headers["Set-Cookie"] = `${COOKIE}=1; Max-Age=${COOKIE_AGE}; Path=/; Secure; HttpOnly; SameSite=Lax`;
    }
    return json({ total: row?.total ?? 0, new: isNew }, 200, headers);
  } catch (err) {
    return json({ error: "Gagal membaca database" }, 500);
  }
}

async function sha256(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
}

function json(data, status = 200, extra = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...extra }
  });
}
