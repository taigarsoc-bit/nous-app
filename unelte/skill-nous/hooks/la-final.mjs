// Siguranța de la sfârșit: dacă în mesajul ăsta s-a lucrat la ceva ce vor vedea oamenii și Nous n-a trecut pe acolo, Claude e
// trimis o singură dată înapoi. Hotărăște după vorbele omului, după fișierele făcute și după uneltele folosite, fără să întrebe
// vreun model. La orice îndoială tace: o verificare în plus la un tabel ar enerva mai mult decât ar ajuta.
import fs from "node:fs";
import { pathToFileURL } from "node:url";

const simplu = (text) =>
  String(text ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/\bpt\b/g, "pentru");

/** Lucruri făcute pentru ochii altora. */
const PENTRU_OAMENI =
  /\b(?:reclam(?:a|e|ei|ele|elor)|campani(?:e|a|ei|i|ile)|postar(?:e|ea|ii|i|ile)|clip(?:ul|ului|uri|urile|urilor)?|teaser(?:ul)?|trailer(?:ul)?|storyboard(?:-?ul)?|intro(?:-?ul)?|jingle|filmulet(?:ul|e)?|reels?|tik ?tok|shorts?|scenari(?:u|ul|ului|i|ile)|voice ?over|spot(?:ul|uri)?|script(?:ul|uri)? (?:de|pentru|la|unui)(?: un| o)? (?:clip|film|video|reel|short|tik ?tok|youtube|podcast|reclam|voce)|voiceover|copert[aei]|thumbnail|titlu(?:l|ri|rile)?|slogan(?:ul|ului|uri)?|comunicat(?:ul)? de presa|pitch|portofoliu|carte(?:a)? de vizita|regulament(?:ul)?|notificari(?:le)?|numele (?:canalului|seriei|firmei|magazinului)|afis(?:ul|e|ele)?|flyer|fluturas(?:ul|i)?|carusel(?:ul)?|colaj(?:ul)?|etichet[aei](?:le)?|ambalaj(?:ul)?|vitrin[aei]|card(?:ul)? de fidelitate|felicitar[ei]|urar[ei]|toast(?:ul)?|live-?(?:ul)?|subtitrari(?:le)?|lista de preturi|concurs(?:ul|uri)?|pliant|banner|landing|pagina de (?:vanzare|produs|prezentare|start)|site(?:-?ul)? (?:de|pentru|meu)|despre noi|descrier(?:e|ea|i|ile) (?:de|a|asta|produs|pentru)|text(?:ul|e|ele)? (?:pe|de pe|de la|pentru|de vanzare|frumos)|ofert(?:a|e|ei|ele)|newsletter(?:ul)?|(?:e-?)?mail(?:ul|uri)? (?:catre|pentru|de)|sms(?:-?uri|-?ul)?|mesaj(?:ul|e|ele)?(?: \w+)? (?:catre|pentru|de|la|automat|magazin\w*|clien\w*)|anunt(?:ul|uri)?|meniu(?:l)?|prezentare(?:a)?|discurs(?:ul)?|invitati[ea]|brosur[aei]|catalog(?:ul)?|logo|nume(?:le)? (?:de|pentru)|ads?|caption|story|documentar|film(?:ul|ului)? (?:de|despre|lung)|poz[aei] (?:de|pentru|asta|cu produs)|poza produsului|recenzi[aei]|bio(?:-?ul)?)\b/;
/** Se cere să fie făcut sau îmbunătățit, nu citit, căutat, socotit sau tradus. */
const DE_FACUT =
  /\b(?:fa(?:-(?:mi|o|l|le|i|ne))?|faci|sa faca|(?<!\bce )scri[ei](?:-(?:mi|o|l|le|i|ne))?|rescrie|refa(?:-(?:o|l))?|reformuleaz[aei]|modifica|schimba|pune|adauga|retuseaz[aei]|raspunde|imi faci|creeaz[aei]|genereaz[aei]|compune|redacteaz[aei]|propun[ei]|scoate-mi|pregateste|gandeste|proiecteaz[aei]|imbunatateste|adapteaz[aei]|corecteaz[aei]|scurteaz[aei]|gaseste-mi|(?:da|spune)-mi (?:\w+ )?(?:ide|nume|titl|slogan)\w*|dati-mi|ajuta-ma|(?:ce|cum) (?:ii |le )?raspund|vreau (?:un|o|niste|doua|trei|\d+)|am nevoie de|imi trebuie|(?<!\bce[la] )mai (?:bun|buna|tare|puternic|atragator)|cum fac sa|write|create|make|draft|improve|design)\b/;
/** Uneori omul spune doar lucrul: „Un afiș pentru hram, te rog.” */
const DOAR_LUCRUL = new RegExp(
  `^\\W*(?:un|o|niste|\\d+|doua|trei)? ?(?:(?:idei|variante|propuneri) (?:de|pentru) (?:\\d+ )?)?${PENTRU_OAMENI.source}`,
);
/** „Fă butonul mai vizibil” poate fi treaba lui Nous; „repară butonul din pagina de vânzare” e treaba unui programator. */
const TEHNIC =
  /\b(?:bug(?:ul|uri|urile)?|eroare|erori\w*|repara (?:codul|linkul|butonul|formularul)|refactor\w*|commit\w*|deploy\w*|server\w*|baza de date|api|functi[ae]|component[aei]?|variabil[aei]\w*|testele|typescript|javascript|python|bash|css|import|migra\w*|readme|claude\.md|backup\w*|redenum\w*|numele? (?:de )?fisier\w*|coloan[aei]|camp(?:ul)?|intr-un tabel|scrie(?:-mi)? cod)\b/;
/** „Fă-mi un tabel cu cheltuielile”, „o listă de cumpărături pentru meniul de duminică”: pentru el, nu pentru ochii altora. */
const PENTRU_EL =
  /\b(?:fa|scrie|creeaza|genereaza)(?:-(?:mi|o))? (?:un |o )?(?:tabel|rezumat|raport|factura|contract|traducere|lista de (?:cumparaturi|cheltuieli|sarcini|fisiere))\b/;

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
  if (!PENTRU_OAMENI.test(cerut) || TEHNIC.test(cerut) || PENTRU_EL.test(cerut)) return null;
  if (!DE_FACUT.test(cerut) && !DOAR_LUCRUL.test(cerut)) return null;
  const trecut = unelte.some(({ name, input }) => {
    const cum = simplu(JSON.stringify(input ?? {}));
    if (/^(?:Skill|Agent|Task)$/.test(name)) return /\bnous\b/.test(cum);
    return name === "Bash" && /nous\.sh|nous-app|npm run (?:-s )?(?:filtru|legi|treaba)/.test(cum);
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
