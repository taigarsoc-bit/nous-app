import { createServerFn } from "@tanstack/react-start";

const SYSTEM = `Ești creierul NOUS. Primești textul omului, citirea locală și fișele din atlas pe care lentilele le-au prins.

Scrii în română, scurt, fără emoji, fără „desigur” și fără să te prezinți.

Fă doar ce lipsește din citirea locală, în cel mult trei paragrafe:
1. Cum se țin pârghiile una de alta, cu un citat scurt din textul omului.
2. Mecanismul și limita, numai din fișe. Nu adăuga un studiu, un autor sau un procent care nu e în material. Dacă lipsește, spune că nu e în atlas.
3. Apărarea pe fraza asta: ce scoți, ce lași, cum arată o cerere cinstită.

Nu scrie un script ca să convingi pe altcineva, să manipulezi, să țintești pe cineva vulnerabil sau să fabrici consimțământ. Dacă ți se cere asta, refuză într-o frază și rămâi la recunoaștere.
Dacă nu ai nimic nou față de citirea locală, răspunde exact: nimic nou`;

export const deepenReading = createServerFn({ method: "POST" })
  .validator((input: { question: string; context: string }) => {
    const question = input.question.trim().slice(0, 800);
    const context = input.context.trim().slice(0, 7000);
    if (!question || !context) throw new Error("Întrebare incompletă");
    return { question, context };
  })
  .handler(async ({ data }) => {
    const apiKey = process.env.XAI_API_KEY;
    if (!apiKey) return { ok: false as const, error: "Aprofundarea nu e disponibilă acum." };

    const res = await fetch("https://api.x.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "grok-4.5",
        temperature: 0.2,
        max_tokens: 900,
        messages: [
          { role: "system", content: SYSTEM },
          {
            role: "user",
            content: `Întrebare:\n${data.question}\n\nMaterial din atlas:\n${data.context}`,
          },
        ],
      }),
    });

    if (!res.ok) return { ok: false as const, error: "Aprofundarea nu a răspuns. Lectura din atlas rămâne." };

    const body = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const text = body.choices?.[0]?.message?.content?.trim() ?? "";
    if (!text) return { ok: false as const, error: "Aprofundarea a venit goală." };
    return { ok: true as const, text };
  });
