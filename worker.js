
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      return Response.json({
        success: true,
        app: "CreatorX",
        backend: "online",
        ai: env.AI ? "connected" : "not configured"
      });
    }

    if (url.pathname === "/api/generate" && request.method === "POST") {
      try {
        if (!env.AI) {
          return Response.json({
            success: false,
            message: "AI binding is missing."
          }, { status: 503 });
        }

        const body = await request.json();
        const topic = String(body.topic || "").trim();
        const format = String(body.format || "Shorts").trim();

        if (!topic || topic.length > 150 || format.length > 60) {
          return Response.json({
            success: false,
            message: "Enter a valid topic and video format."
          }, { status: 400 });
        }

        const prompt = `
You are an expert YouTube content strategist.

Create exactly 10 distinct, specific video concepts.

Channel topic: ${topic}
Video format: ${format}

Requirements:
- Every idea must be genuinely different.
- Use accurate, topic-specific details.
- Avoid generic hooks and repeated structures.
- Make each hook compelling and curiosity-driven.
- Give each storyline concrete steps.
- Include a visual suggestion.
- Include a natural ending.

Return ONLY valid JSON in this format:
{
  "ideas": [
    {
      "title": "Specific video title",
      "hook": "Opening hook",
      "storyline": "Detailed video sequence",
      "visual": "Suggested visuals",
      "ending": "Closing line",
      "duration": "Suggested duration"
    }
  ]
}

Do not repeat ideas.
`;

        const result = await env.AI.run(
          "@cf/google/gemma-4-26b-a4b-it",
          {
            prompt,
            max_tokens: 2200
          }
        );

        const answer = result.response || "";
        const cleaned = answer
          .replace(/```json/gi, "")
          .replace(/```/g, "")
          .trim();

        const parsed = JSON.parse(cleaned);

        if (!Array.isArray(parsed.ideas) || parsed.ideas.length !== 10) {
          throw new Error("AI returned an invalid idea list.");
        }

        return Response.json({
          success: true,
          mode: "live-ai",
          ideas: parsed.ideas
        });

      } catch (error) {
        return Response.json({
          success: false,
          message: "AI generation failed. Please try again."
        }, { status: 500 });
      }
    }

    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response("CreatorX backend is running.");
  }
};
