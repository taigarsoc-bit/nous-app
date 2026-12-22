import { createFileRoute } from "@tanstack/react-router";
import { readTurn } from "@/lib/nous/agent";

// Când aplicația n-are acum un model, pagina primește răspunsul motorului din repo: legile care se potrivesc, fără AI.
export const Route = createFileRoute("/api/local")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { text } = (await request.json().catch(() => ({}))) as { text?: unknown };
        if (typeof text !== "string" || !text.trim()) return new Response(null, { status: 400 });
        const { reply, findings } = readTurn(text.slice(0, 12_000), "");
        return Response.json(
          { text: reply, legi: findings.map(({ entry }) => entry.id) },
          { headers: { "cache-control": "no-store" } },
        );
      },
    },
  },
});
