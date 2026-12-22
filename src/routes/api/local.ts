import { createFileRoute } from "@tanstack/react-router";
import { readTurn } from "@/lib/nous/agent";
import { dinAplicatie } from "@/lib/nous/cere.server";

// Când aplicația n-are acum un model, pagina primește răspunsul motorului din repo: legile care se potrivesc, fără AI. Nu
// costă credite, dar un text lung ține serverul ocupat secunde întregi, deci întreabă doar pagina și doar cu începutul lui.
export const Route = createFileRoute("/api/local")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        if (!dinAplicatie(request)) return new Response(null, { status: 403 });
        const { text } = (await request.json().catch(() => ({}))) as { text?: unknown };
        if (typeof text !== "string" || !text.trim()) return new Response(null, { status: 400 });
        const { reply, findings } = readTurn(text.slice(0, 4_000), "");
        return Response.json(
          { text: reply, legi: findings.map(({ entry }) => entry.id) },
          { headers: { "cache-control": "no-store" } },
        );
      },
    },
  },
});
