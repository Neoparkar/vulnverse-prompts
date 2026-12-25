export default {
  async fetch(request, env) {
    const url = new URL(request.url);

// --- Auto-cached CISA KEV feed (zero client telemetry) ---
if (url.pathname === "/api/kev" && request.method === "GET") {
  const CACHE_KEY = "kev_cache_v2";
  const KEV_URL = "https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json";

  try {
    const cached = await env.VISITS.get(CACHE_KEY, "json");
    if (cached && Array.isArray(cached.items) && cached.items.length > 0) {
      return new Response(JSON.stringify(cached), {
        headers: {
          "content-type": "application/json; charset=utf-8",
          "cache-control": "public, max-age=1800"
        }
      });
    }

    const upstream = await fetch(KEV_URL, {
      headers: { "user-agent": "vulnverse-prompts-worker/1.0" }
    });
    if (!upstream.ok) {
      return new Response(JSON.stringify({ items: [], error: "upstream_error" }), {
        status: 502,
        headers: { "content-type": "application/json; charset=utf-8" }
      });
    }

    const data = await upstream.json();
    const vulns = Array.isArray(data.vulnerabilities) ? data.vulnerabilities : [];
    const latest = vulns
      .sort((a, b) => String(b.dateAdded || "").localeCompare(String(a.dateAdded || "")))
      .slice(0, 5)
      .map(v => ({
        cve: v.cveID || "",
        vendor: v.vendorProject || "",
        product: v.product || "",
        name: v.vulnerabilityName || "",
        desc: v.shortDescription || "",
        added: v.dateAdded || "",
        due: v.dueDate || ""
      }));

    const payload = {
      updatedAt: new Date().toISOString(),
      items: latest
    };

    await env.VISITS.put(CACHE_KEY, JSON.stringify(payload), { expirationTtl: 21600 });

    return new Response(JSON.stringify(payload), {
      headers: {
        "content-type": "application/json; charset=utf-8",
        "cache-control": "public, max-age=1800"
      }
    });
  } catch (err) {
    return new Response(JSON.stringify({ items: [], error: "kev_fetch_failed" }), {
      status: 500,
      headers: { "content-type": "application/json; charset=utf-8" }
    });
  }
}

    if (url.pathname === "/api/visits") {
      const key = "total";
      const current = Number((await env.VISITS.get(key)) || "0");

      if (request.method === "POST") {
        const next = current + 1;
        await env.VISITS.put(key, String(next));
        return Response.json(
          { count: next },
          { headers: { "Cache-Control": "no-store" } }
        );
      }

      return Response.json(
        { count: current },
        { headers: { "Cache-Control": "no-store" } }
      );
    }

    return env.ASSETS.fetch(request);
  },
};
