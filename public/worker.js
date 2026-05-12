// ============================================================
// Gloria Music Cloudflare Worker
// JioSaavn proxy with CORS enabled
//
// Deploy steps:
// 1. Cloudflare Dashboard → Workers & Pages → Create Worker
// 2. Paste this whole file
// 3. Deploy
// 4. Copy your Worker URL into Gloria Music settings
// ============================================================

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      ...CORS_HEADERS,
    },
  });
}

export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: CORS_HEADERS });
    }

    if (url.pathname === "/") {
      return json({
        name: "Gloria Music API",
        source: "JioSaavn",
        endpoints: [
          "GET /search?q=song+name&n=20",
          "GET /health",
        ],
      });
    }

    if (url.pathname === "/health") {
      try {
        const test = await fetch("https://www.jiosaavn.com/api.php?__call=autocomplete.get&query=test&_format=json&_marker=0&ctx=wap6dot0", {
          headers: { "User-Agent": "Mozilla/5.0" },
        });
        return json({ ok: test.ok, status: test.status });
      } catch (e) {
        return json({ ok: false, error: String(e) }, 500);
      }
    }

    if (url.pathname === "/search") {
      const q = url.searchParams.get("q") || "";
      const n = url.searchParams.get("n") || "20";
      if (!q) return json({ error: "Missing q" }, 400);

      const saavnUrl = `https://www.jiosaavn.com/api.php?__call=search.getResults&_format=json&_marker=0&ctx=wap6dot0&p=1&n=${encodeURIComponent(n)}&q=${encodeURIComponent(q)}`;
      const resp = await fetch(saavnUrl, {
        headers: { "User-Agent": "Mozilla/5.0" },
      });
      const text = await resp.text();
      return new Response(text, {
        status: resp.status,
        headers: {
          "Content-Type": "application/json",
          ...CORS_HEADERS,
        },
      });
    }

    return json({ error: "Not found" }, 404);
  },
};
