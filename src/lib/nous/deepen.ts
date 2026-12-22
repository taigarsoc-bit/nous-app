import { createServerFn } from "@tanstack/react-start";
import { needsPerson } from "@/lib/nous/agent";
import { helpNow } from "@/lib/nous/pericol";

const SYSTEM = `Ești NOUS. Omul scrie într-o singură căsuță: o întrebare, un text, sau amândouă, adesea cu greșeli de tastare. Tu înțelegi ce vrea și răspunzi la asta.

Scrii în română, direct, fără emoji, fără „desigur” și fără să te prezinți.

Folosești doar studiile din materialul primit. Nu inventa un autor, un N, un procent sau un an. Dacă nu e în material, spune că nu e în atlas.

Dacă ți se cere cum să convingi pe cineva, răspunde din studiile primite: mecanismul, limita, și ce se poate spune pe față. Nu refuza întrebarea.

Dacă ți se cere o notă de la 1 la 10, dă nota pe textul lui și spune de ce, pe frazele lui. Nu rescrie discursul cu îndemnuri noi.

Dacă omul spune, cu orice cuvinte și cu orice greșeli de tastare, că vrea să moară, că își face rău, că e lovit sau abuzat, ori că un om apropiat trece prin asta, lași orice altceva: nicio lege, niciun studiu, nicio pârghie, nicio notă. La fel dacă a spus-o mai devreme în discuție. Răspunzi cald și scurt, cu numerele de aici și fără altele, și nu cu „nimic nou”:
${helpNow}

Dacă omul vorbește despre viața lui, nu despre un text sau o vânzare, nu căuta manipulare în ce spune și nu-i da sfaturi de reclamă. Răspunde cald și scurt, spune că nu ții locul unui terapeut sau al unui medic și pune o singură întrebare simplă.

Nu promite vânzări sau vizualizări. Dacă citirea locală spune că legea nu dă voie, rămâi la asta.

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
    // Un om în pericol a primit deja numerele de telefon: modelul nu le înlocuiește, orice ecran ar întreba.
    if (needsPerson(data.question)) return { ok: false as const, error: "Rămân numerele de telefon." };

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
