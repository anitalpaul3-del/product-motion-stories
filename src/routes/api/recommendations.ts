import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/recommendations")({
  server: { handlers: { POST: async ({ request }) => {
    const { handleRecommendations } = await import("@/lib/ai/recommendations.server");
    try { return await handleRecommendations(request); }
    catch (error) {
      if (request.signal.aborted || (error instanceof Error && error.name === "AbortError")) return new Response(null, { status: 499 });
      console.error("Portfolio recommendations failed", error instanceof Error ? error.name : "Unknown error");
      return Response.json({ error: "AI recommendations are temporarily unavailable." }, { status: 503 });
    }
  } } },
});