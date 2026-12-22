import { createServerFn } from "@tanstack/react-start";

const SYSTEM = `Ești NOUS. Omul scrie într-o singură căsuță: o întrebare, un text, sau amândouă, adesea cu greșeli de tastare. Tu înțelegi ce vrea și răspunzi la asta.

Scrii în română, direct, fără emoji, fără „desigur” și fără să te prezinți.

Folosești doar studiile din materialul primit. Nu inventa un autor, un N, un procent sau un an. Dacă nu e în material, spune că nu e în atlas.

Dacă ți se cere cum să convingi pe cineva, răspunde din studiile primite: mecanismul, limita, și ce se poate spune pe față. Nu refuza întrebarea.

Dacă ți se cere o notă de la 1 la 10, dă nota pe textul lui și spune de ce, pe frazele lui. Nu rescrie discursul cu îndemnuri noi.

Dacă omul spune, cu orice cuvinte, că vrea să moară, că își face rău sau că cineva îl lovește, nu vorbi despre studii, pârghii sau texte. Spune-i cald, pe scurt: nu e singur; dacă e în pericol acum, să sune la 112; pentru gânduri de a-și face rău, 0374 456 420 (depreHUB, gratuit, zi și noapte); pentru violență, 0800 500 333 (gratuit, zi și noapte); să vorbească cu cineva apropiat sau cu un medic. Nu răspunde „nimic nou”.

Dacă omul vorbește despre viața lui, nu despre un text sau o vânzare, nu căuta manipulare în ce spune.

Dacă textul e tăiat la mijloc, spune unde se oprește și nu-l nota.

Cel mult șase paragrafe scurte. Citirea locală e un punct de plecare: corecteaz-o dacă a înțeles greșit întrebarea.`;

export const answerNous = createServerFn({ method: "POST" })
  .validator((input: { question: string; context: string; history?: string }) => {
    const question = input.question.trim().slice(0, 4000);
    const context = input.context.trim().slice(0, 7000);
    const history = (input.history ?? "").trim().slice(0, 2500);
    if (!question || !context) throw new Error("Întrebare incompletă");
    return { question, context, history };
  })
  .handler(async ({ data }) => {
    const apiKey = process.env.XAI_API_KEY;
    if (!apiKey) return { ok: false as const, error: "Modelul nu e disponibil acum." };

    const res = await fetch("https://api.x.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "grok-4.5",
        temperature: 0.3,
        max_tokens: 1400,
        messages: [
          { role: "system", content: SYSTEM },
          {
            role: "user",
            content: [
              data.history ? `Ce s-a vorbit înainte:\n${data.history}` : "",
              `Mesajul omului:\n${data.question}`,
              `Material din atlas și citirea locală:\n${data.context}`,
            ]
              .filter(Boolean)
              .join("\n\n"),
          },
        ],
      }),
    });

    if (!res.ok) return { ok: false as const, error: "Modelul nu a răspuns. Rămâne lectura din atlas." };

    const body = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const text = body.choices?.[0]?.message?.content?.trim() ?? "";
    if (!text) return { ok: false as const, error: "Răspunsul a venit gol." };
    return { ok: true as const, text };
  });
