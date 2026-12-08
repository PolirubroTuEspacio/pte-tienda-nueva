export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/estado") {
      try {
        await env.DB.prepare("SELECT 1").first();
        return Response.json({ conectado: true });
      } catch {
        return Response.json(
          { conectado: false },
          { status: 503 }
        );
      }
    }

    return env.ASSETS.fetch(request);
  }
};
