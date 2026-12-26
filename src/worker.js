export default {
  async fetch(request, env) {
    const url = new URL(request.url);

// --- Auto-cached CISA KEV feed (zero client telemetry) ---
    // Handle POST /api/feedback -> Cloudflare D1
    if (url.pathname === "/api/feedback" && request.method === "POST") {
      try {
        if (!env.FEEDBACK_DB) {
          return new Response(JSON.stringify({ error: "Feedback DB not configured" }), {
            status: 500,
            headers: { "Content-Type": "application/json" }
          });
        }

        const body = await request.json();

        // Silent honeypot for automated bots
        if (body?.website) {
          return new Response(JSON.stringify({ ok: true }), {
            status: 200,
            headers: { "Content-Type": "application/json" }
          });
        }

        const allowed = new Set(["general", "bug", "playbook", "ui"]);
        const category = allowed.has(body?.category) ? body.category : "general";
        const message = String(body?.message || "").trim().slice(0, 2000);
        const pagePath = String(body?.pagePath || "").trim().slice(0, 200);
        const contact = String(body?.contact || "").trim().slice(0, 120);

        if (message.length < 5) {
          return new Response(JSON.stringify({ error: "Please enter at least 5 characters." }), {
            status: 400,
            headers: { "Content-Type": "application/json" }
          });
        }

        await env.FEEDBACK_DB.prepare(
          "INSERT INTO feedback (category, message, page_path, contact, created_at) VALUES (?, ?, ?, ?, ?)"
        )
          .bind(category, message, pagePath, contact || null, new Date().toISOString())
          .run();

        return new Response(JSON.stringify({ ok: true }), {
          status: 201,
          headers: { "Content-Type": "application/json" }
        });
      } catch {
        return new Response(JSON.stringify({ error: "Invalid request" }), {
          status: 400,
          headers: { "Content-Type": "application/json" }
        });
      }
    }
if (url.pathname === "/api/kev" && request.method === "GET") {
  const CACHE_KEY = "kev_cache_v5";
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
    const topFive = vulns
      .sort((a, b) => String(b.dateAdded || "").localeCompare(String(a.dateAdded || "")))
      .slice(0, 5);

    const latest = await Promise.all(topFive.map(async (v) => {
      const cve = v.cveID || "";
      let affected = [];
      let cvss = null;
      let cwe = "";
      let refs = [];
      if (cve) {
        try {
          const cveRes = await fetch(`https://cveawg.mitre.org/api/cve/${encodeURIComponent(cve)}`, {
            headers: { "user-agent": "vulnverse-prompts-worker/1.0" }
          });
          if (cveRes.ok) {
            const cveJson = await cveRes.json();
            const cna = cveJson?.containers?.cna || {};
            const adpList = Array.isArray(cveJson?.containers?.adp) ? cveJson.containers.adp : [];

            // CVSS (prefer CNA, fallback to CISA/ADP; prefer v4.0 -> v3.1 -> v3.0)
            const allMetrics = [
              ...(Array.isArray(cna.metrics) ? cna.metrics : []),
              ...adpList.flatMap((d) => (Array.isArray(d.metrics) ? d.metrics : []))
            ];
            for (const m of allMetrics) {
              const obj = m.cvssV4_0 || m.cvssV3_1 || m.cvssV3_0;
              if (obj && typeof obj.baseScore === "number") {
                cvss = {
                  score: obj.baseScore,
                  severity: obj.baseSeverity || "",
                  version: obj.version || ""
                };
                break;
              }
            }

            // CWE ID (e.g., CWE-89)
            const ptList = Array.isArray(cna.problemTypes) ? cna.problemTypes : [];
            for (const pt of ptList) {
              const desc = Array.isArray(pt.descriptions) ? pt.descriptions[0] : null;
              if (desc?.cweId) {
                cwe = String(desc.cweId);
                break;
              }
            }

            // Official reference links (up to 3 unique HTTPS URLs)
            const rawRefs = Array.isArray(cna.references) ? cna.references : [];
            const seenUrls = new Set();
            refs = rawRefs
              .filter((r) => typeof r?.url === "string" && r.url.startsWith("https://"))
              .filter((r) => {
                if (seenUrls.has(r.url)) return false;
                seenUrls.add(r.url);
                return true;
              })
              .slice(0, 3)
              .map((r) => ({
                url: r.url,
                name: (() => {
                  if (r.name) return String(r.name).slice(0, 60);
                  const u = new URL(r.url);
                  const host = u.hostname.replace(/^www\./, "");
                  const slug = u.pathname.split("/").filter(Boolean).pop();
                  return slug ? `${host} / ${slug.slice(0, 28)}` : host;
                })()
              }));

            const rawAffected = cna.affected;
            if (Array.isArray(rawAffected)) {
              affected = rawAffected.slice(0, 5).map((a) => ({
                vendor: a.vendor || "",
                product: a.product || "",
                defaultStatus: a.defaultStatus || "unknown",
                versions: Array.isArray(a.versions)
                  ? a.versions.slice(0, 4).map((ver) => {
                      const base = ver.version && ver.version !== "0" ? String(ver.version) : "";
                      const bound = ver.lessThan
                        ? `< ${ver.lessThan}`
                        : ver.lessThanOrEqual
                          ? `<= ${ver.lessThanOrEqual}`
                          : "";
                      return {
                        label: [base, bound].filter(Boolean).join(" ") || "unspecified",
                        status: ver.status || "unknown"
                      };
                    })
                  : []
              }));
            }
          }
        } catch {
          // Skip enrichment gracefully on timeout or parse error
        }
      }

      return {
        cve,
        vendor: v.vendorProject || "",
        product: v.product || "",
        name: v.vulnerabilityName || "",
        desc: v.shortDescription || "",
        added: v.dateAdded || "",
        due: v.dueDate || "",
        affected,
        cvss,
        cwe,
        refs
      };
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
