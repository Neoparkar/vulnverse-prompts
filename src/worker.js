export default {
  async fetch(request, env) {
    const url = new URL(request.url);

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
