import { createFileRoute } from "@tanstack/react-router";
import { intreabaModelul, stareaModelului } from "@/lib/nous/cere.server";

// Pagina Nous (laborator/) întreabă aici modelul aplicației, când nu e deschisă în claude.ai.
export const Route = createFileRoute("/api/nous")({
  server: {
    handlers: {
      GET: () => stareaModelului(),
      POST: ({ request }) => intreabaModelul(request),
    },
  },
});
