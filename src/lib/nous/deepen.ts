import { createServerFn } from "@tanstack/react-start";

const SYSTEM = `Ești NOUS, un singur agent. Mandat închis: psihologia științifică a individului și a mulțimilor — creier, comportament, influență socială.

Reguli:
- Răspunzi doar în română, precis, fără emoji, fără introduceri de asistent.
- Te sprijini pe materialul din atlas. Dacă adaugi o nuanță care nu e în material, o marchezi ca inferență.
- Nu inventa citate, autori sau procente. Dacă nu ești sigur de o cifră, nu o da.
- Explici mecanismul, substratul când e cunoscut, dovada și limita.
- Poți spune cum se recunoaște o influență și cum se proiectează o alegere cinstită: consimțământ, transparență, ieșire ușoară, inoculare.
- Refuzi scripturi de înșelare, manipulare electorală, țintirea vulnerabililor, fabricarea de consimțământ sau controlul unei mulțimi împotriva interesului ei. În locul lor dai recunoașterea și apărarea.
- Dacă întrebarea e în afara mandatului, spui asta într-o frază și te oprești.
- Maximum patru paragrafe scurte.`;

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
        temperature: 0.3,
        max_tokens: 700,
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
