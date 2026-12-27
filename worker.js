
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    
    // Backend health check
    if (url.pathname === "/api/health") {
      return Response.json({
        success: true,
        app: "CreatorX",
        backend: "online",
        ai: "not connected yet"
      });
    }

    // AI generation endpoint — activate after configuration
    if (url.pathname === "/api/generate") {
      return Response.json({
        success: false,
        message: "AI engine is not configured yet."
      }, { status: 503 });
    }

    // Serve the existing website
    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response("CreatorX backend is running.", {
      status: 200
    });
  }
};
