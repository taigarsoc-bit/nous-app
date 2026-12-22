// Siguranța de la sfârșit: dacă în mesajul ăsta s-a lucrat la ceva ce vor vedea oamenii și Nous n-a trecut pe acolo, Claude e
// trimis o singură dată înapoi. Hotărăște după vorbele omului, după fișierele făcute și după uneltele folosite, fără să întrebe
// vreun model. La orice îndoială tace: o verificare în plus la un tabel ar enerva mai mult decât ar ajuta.
import fs from "node:fs";
import { pathToFileURL } from "node:url";

const simplu = (text) =>
  String(text ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "");

/** Lucruri făcute pentru ochii altora. */
const PENTRU_OAMENI =
  /\b(?:reclam[aeio]|postar[ei]|postez|postam|clip(?:ul|uri|urile)?|reels?|tik ?tok|shorts?|scenari[ui]|script(?:ul|uri)? (?:de|pentru|la)|voiceover|copert[aei]|thumbnail|titlu(?:l|ri|rile)?|slogan|afis(?:ul|e|ele)?|flyer|pliant|banner|landing|pagina de (?:vanzare|produs|prezentare|start)|site(?:-?ul)? (?:de|pentru|meu)|descriere(?:a)? (?:de|a|produs|pentru)|ofert[aei]|newsletter|e-?mail(?:ul|uri)? (?:catre|pentru|de)|mesaj(?:ul)? (?:catre|pentru|de)|anunt(?:ul|uri)?|meniu(?:l)?|prezentare(?:a)?|discurs(?:ul)?|invitati[ea]|brosur[aei]|catalog(?:ul)?|logo|nume(?:le)? (?:de|pentru) (?:firm|magazin|produs|brand|canal)|google ads|facebook ads|ads?|caption|story|documentar|film(?:ul)? (?:de|despre|lung)|poz[aei] (?:de|pentru|cu produs)|poza produsului|bio)\b/;
/** „De ce nu merge postarea?” e tot treaba lui Nous; „repară butonul din pagina de vânzare” e treaba unui programator. */
const TEHNIC =
  /\b(?:bug|eroare|erori|repara (?:codul|linkul|butonul|formularul)|refactor|commit|deploy|server|baza de date|api|functia|testele|typescript|python|css|import|migra)/;

const SCRIS =
  /\.(?:html?|md|txt|docx?|pptx?|pdf|svg|png|jpe?g|webp|gif|mp4|mov|srt|vtt|psd|canvas)$/i;
const UNELTE_DE_FACUT =
  /generate_(?:image|video|speech|thumbnail|titles|clips)|edit_image|image_gen|video_gen|image_generate|create-design|edit-design|generate-image|compose|publish_(?:files|version)|edit_version|^Artifact$|social_post|create_post|edit_post|create_idea|draft/i;

/** Ce s-a întâmplat de la ultimul mesaj al omului încoace. */
export function tura(linii) {
  const om = linii.findLastIndex(
    (x) =>
      x.type === "user" &&
      !x.isMeta &&
      !x.isSidechain &&
      (x.origin?.kind ?? "human") === "human" &&
      !(
        Array.isArray(x.message?.content) && x.message.content.some((c) => c.type === "tool_result")
      ),
  );
  if (om < 0) return null;
  const spus = (x) =>
    typeof x.message?.content === "string"
      ? x.message.content
      : (x.message?.content ?? []).map((c) => c.text ?? "").join("\n");
  const unelte = linii
    .slice(om + 1)
    .filter((x) => x.type === "assistant" && !x.isSidechain)
    .flatMap((x) => (Array.isArray(x.message?.content) ? x.message.content : []))
    .filter((c) => c.type === "tool_use");
  return { cerere: spus(linii[om]), unelte };
}

/** Întoarce de ce e trimis înapoi sau null dacă se poate termina. */
export function deTrecut({ cerere, unelte }, raspuns) {
  const cerut = simplu(cerere).replace(/<system-reminder>[\s\S]*?<\/system-reminder>/g, " ");
  const zis = simplu(raspuns);
  if (!PENTRU_OAMENI.test(cerut) || TEHNIC.test(cerut)) return null;
  const trecut = unelte.some(({ name, input }) => {
    const cum = simplu(JSON.stringify(input ?? {}));
    if (/^(?:Skill|Agent|Task)$/.test(name)) return /\bnous\b/.test(cum);
    return name === "Bash" && /nous\.sh|nous-app|npm run (?:-s )?(?:filtru|legi)/.test(cum);
  });
  if (trecut || /trecut prin nous/.test(zis)) return null;
  const facut = unelte.some(
    ({ name, input }) =>
      UNELTE_DE_FACUT.test(name) ||
      (/^(?:Write|Edit|MultiEdit)$/.test(name) && SCRIS.test(input?.file_path ?? "")),
  );
  // Fără fișiere, lucrul poate fi chiar în răspuns: un text de copiat e lung sau stă între semne de citat.
  const text = String(raspuns ?? "");
  const scris = /^>|```|„[^”]{60,}”/m.test(text) || text.length > 500;
  const intreaba = text.length < 600 && /\?\s*$/.test(text.trim());
  if (intreaba && !facut) return null;
  return facut || scris
    ? "Înainte să termini: lucrul ăsta îl vor vedea oameni, iar Nous n-a trecut pe la el. Dă-l acum agentului nous:nous (sau urmează skill-ul nous:nous), lasă-l să-l schimbe, apoi dă-i omului varianta gata și un singur rând: „Trecut prin Nous: …”. Nu te scuza și nu povesti pașii. Dacă omul a aprobat deja textul, l-a cerut cuvânt cu cuvânt, a spus că nu vrea Nous aici sau n-ai făcut nimic pentru ochii altora, nu schimba nimic: repetă-i pe scurt răspunsul și oprește-te."
    : null;
}

function citesteSfarsitul(file, cat = 6_000_000) {
  const marime = fs.statSync(file).size;
  const deLa = Math.max(0, marime - cat);
  const bytes = Buffer.alloc(marime - deLa);
  const fd = fs.openSync(file, "r");
  fs.readSync(fd, bytes, 0, bytes.length, deLa);
  fs.closeSync(fd);
  const linii = bytes.toString("utf8").split("\n");
  if (deLa) linii.shift();
  return linii.flatMap((line) => {
    try {
      return line ? [JSON.parse(line)] : [];
    } catch {
      return [];
    }
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  // Orice greșeală de aici se trece cu vederea: siguranța nu are voie să țină omul pe loc.
  try {
    const cerere = JSON.parse(fs.readFileSync(0, "utf8"));
    if (!cerere.stop_hook_active && cerere.transcript_path) {
      const acum = tura(citesteSfarsitul(cerere.transcript_path));
      const motiv = acum && deTrecut(acum, cerere.last_assistant_message);
      if (motiv) console.log(JSON.stringify({ decision: "block", reason: motiv }));
    }
  } catch {
    /* tace */
  }
}
