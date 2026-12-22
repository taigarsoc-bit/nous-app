// De la o întrebare, cu vorbele omului, la legile care îi răspund.
//
// Un singur loc pentru aplicație, pentru `npm run cauta` și pentru chatul din pagină, ca aceeași întrebare să ducă peste tot
// la aceleași legi. De aceea fișierul n-are tipuri scrise și se poate încărca oriunde, ca pericol.ts; în pagină intră după
// data/intrebari.ts, de unde ia întrebările-model.
//
// Nu caută o frază anume. Desface întrebarea în idei („opresc” și „închid” sunt aceeași idee) și în bucăți de câte patru
// litere, apoi vede cu întrebările cărei legi seamănă mai mult. Bucățile iartă greșelile de tastare și formele cuvântului,
// ideile iartă cuvintele schimbate. Ce apare la multe legi („cum fac”) cântărește puțin.
import { askedAbout } from "@/lib/nous/data/intrebari";

/**
 * Vorbe care aici înseamnă același lucru; fiecare rând e o idee. Sunt începuturi de cuvinte, fără diacritice: „reclam”
 * prinde și „reclamelor”. O liniuță de jos ține loc de spațiu. Semnul ! spune că vorba e de meserie: fără niciuna dintre
 * ele, întrebarea nu e despre vânzare și rămâne celorlalte legi. Se pot adăuga oricând altele.
 */
const Q_IDEAS = `
reclam! anunt! campani! advert! banner! ads_! promoveaz!
test! experiment! varianta_a_! varianta_b_! ab_! compar concur_ concureze probez! probat probate varianta_cu! varianta_de! versiunea!
castigat castigator! castiga_ invins batut in_fata conduce mai_bun mai_bine reusit
noroc intampl coincident baft sansa
sigur incred cred_ creada real_ adevarat dovedit baza_ bazez conteaza
repet refac din_nou inca_o_data a_doua_oara al_doilea
opresc opri inchid inchei termin sting renunt pastrez pauza_la
zilnic fiecare_zi fiecare_seara de_des dese_ saptaman
cat_timp cate_zile cat_las cat_astept dureaza tina_ tine_ pana_cand cate_ore astept
cand_ ora_ ore_ dimineata seara weekend luni_ marti miercuri joi_ vineri sambata duminica devreme tarziu ziua
repede rapid imediat pe_loc secunde minute urgent viteza curand
incarc lent_ incet greoi se_misca se_deschid incetin
clic! click! clik! ctr! apas
buton! butoan!
cumpar cumpere! nu_cumpara! cumpara_nimeni! cumpara_lumea! cumpara_oamenii! n_a_luat_nimic! n_au_luat_nimic! nu_ia_nimic! cumper comand! comenz! vand! vandut! vinde_! vinzi! vindem! vanz! incasar!
nimeni nimic zero_ niciun nicio_
esec esuat n_a_mers nu_a_mers mizat pariat degeaba n_a_vandut nu_a_vandut n_au_vandut
client! cumparator! oameni lume abonat! omul omului!
facebook meta_ instagram tiktok platform
google! adwords! cautari! cautarile! rezultatele rezultatele_plat! cautar caut_ cauta_ seo_!
titl! headline! hook!
mail! newsletter! niusleter! buletin
sms! whatsapp! mesajel! mesajul_de mesaj notificar! chat_pe! chat mesaj_automat! raspuns_automat!
raspund raspuns raspunzi
sun_ sunat apel telefonic la_telefon suna_un il_suna cand_ii_sun_! cand_sun_! unui_apel! apelului! mi_au_inchis!
nume_ numele prenume brand! marca_! marcii!
pret_! pretul! preturi! pretur! tarif! cost spus_cat_costa! zis_cat_costa! spun_cat_costa! suma_! lei_! leu_! euro! bani spus_cat_face! zis_cat_face! rata_e! zic_cat_costa! dati_pe_facebook! dau_bani_pe!
scump mare_ mai_mare mai_scump! prea_scump! scumpesc! premium!
ieftin mic_ mai_mic redus prea_ieftin!
reducer! discount! promoti! ieftinir!
oferta! oferte!
procent! %
cod_de! codul! coduri! cupon! voucher!
cosul_! cosuri_aband! cos_! abandon finalizat terminat
pachet! variant variante_de! varianta_b_! varianta_a_! set_ setul! setului! seturi! abonament! optiun
mijloc mediu_ medie_ jumatat centru trei_preturi!
separat inclus includ impreuna total bucati! componente defalc! desfac cu_tot intr_un_singur
negoci! tocm! targui! contraofert! las_din de_unde_lasa!
folosit uzat rulat! second! mana_a_doua! olx! telefon_folosit! laptop_folosit! masina_folosit!
calitat para_ pare_ valoros valoare lux_ bogat prost slab
card_! cardul! cardur! pos_! cash! numerar! contactless! terminal_de_plata! aparat_de_card!
cadou breloc! surpriz bonus! adaos punga stick maruntis lucruri_mici magnet sticker abtibild
proba_gratuita! perioada_de_proba! proba_ trial! incerce abonament sa_plateasca! cursul_meu! cursului_meu!
gratis gratuit luna_gratuita! gratis_la! zile_gratis! saptamani_gratis!
site! pagina_! pagini! paginii! pagina magazin! landing! taraba!
frumo aratos urat arata_mai arata_bine design! aspect modern tema_ invechit innoi vechi_
culoar culori verde rosu
incredere par_de_incredere! serios teapa tepar! escroc! se_tem
insign! sigil! sigla! sigle! logo! badge! certificat
sponsoriz! publicitate! platit promovat! eticheta
primul prima_ locul pozitia sus_ topul top_ in_top! clasament! a_doua_in a_treia al_treilea in_lista
concuren! alta_firma! altcineva alt_magazin!
vizit intrat au_fost_pe uitat retarget! remarket! vazut readuc rasfoit iesit ii_arat! le_arat! le_mai_arat!
gandest gandesc gandit
varst oras personaliz urmarit stie_ stiu_ca datele targetat! tintit!
dezabon! pleaca plecat
programari! programare! rezervar! au_ora! ora_la_mine!
reamint! amintesc reminder! uita_
rezervat! deoparte! pastrat oprit_ marimea! asteapta oprit_pentru! un_loc_la!
lung scurt randuri! mesaj_lung! mesaj_scurt! mesajele_lungi! detalii propozit
cuvint cuvant
chestionar! sondaj! formular!
tehnic! termenii! termeni_te! specificat! jargon! complicat inteles specialitate! inteleg
simpl clar usor
exclam!
automat robot robot_care! chatbot!
eu_ mine_ meu_ singur verific_
noi_ echipa echipa_noastra! ne_ocupam! firma! firme! afacere! plural! rezolvam! verificam!
tu_ tutui te_ tutuiesc!
dumneavoastra dvs va_ politicos adresez alegeti comandati! cumparati! sunati incercati profitati!
prescurt! abrevi! mrc! ms_ nmk pt_ cf_
glum umor! ironi! sarcas amuzant haios hater! misto_ banc_ bancuri
supar furios nervos enerv nemultumit plang urla tipa injur reclamati! impac foc_si_para om_nemultumit! oameni_nemultumiti!
recenz! review! stele! o_stea! nota_ parere_ pareri_
multum mersi bilet
pofta! gust mancare prajitur miros delicios! gura_apa! textura! crema foame
influencer! creator vedet
emoji! emoticon! hashtag! inimioare
intreb
comentar! comente!
postar! postez! de_postat!
folosesc foloseste folosit_co folosit_re
schimb modific refac inlocui
cresc crescut creste scad scazut dublat mai_mult mai_putin
luna_trecuta ieri_ azi_ de_cand dinainte
mister curio suspans! clickbait! nespus secret ceata
care_ aleg
cate_ cati_
cer_ cerem rog_ sa_rog! rog_pe_cineva! rugaminte! favoare! colabor! ajutor
fata_in_fata personal in_persoana
necunoscut! cate_persoane! pana_accept!
teama frica rusine jena_
defect! problem ascund lovita stricat minus
furnizor! vanzator!
ascult vorb discut discuti conversat
liber liber_sa! obligati! obligat_sa_cumper! poate_refuza! refuz decid presiune sa_cumperi!
motiv un_motiv_cand! explic explic_omului! explic_oamenilor! pentru_ca spui_pentru_ca! avans! banii_inainte! cer_bani! bani_inainte!
zamb serioas de_profil!
scenari! script! foaie! citesc pe_de_rost!
tac_ taci_ tacere liniste pauza
oricum fara_reclam veneau
poza poze imagin foto selfie poza_produs! in_poza! pe_poza! pe_imagine! pe_o_poza!
scrisul litere marime_ cat_de_mare marime_de_text!
descri!
argument dovez conving creada
vizualiz! like_! like_uri! aprecier! distribui viral! urmaritor! urmaritori!
satur obosit aceeasi_reclam de_cate_ori de_prea_multe
taiat pret_vechi pretul_vechi
ceas cronometr! numaratoare! expira termen_limita doar_azi scriu_doar_azi! ultima_zi prelung
stoc! bucati ultimele limitat
retur_! returul! banii_inapoi!
livrar! transport! curier! montaj! manoper! colet!
emoti sentiment
sexy sexi dezbrac
creier amigdal neuromarket! inconstient
cele_mai_vandut! cele_mai_cumpar! cel_mai_cumpar! cumparat_altii!
idee idei produs! clip_! clipul! clipuri! video! filmez_! filmulet!
cafea_pe_zi! pe_zi_sau! pe_luna_sau! regula_lui! +! g_m_! in_cutie! la_set! gura_apa! inchid_oamenii! sunt_oamenii_pe!`
  .trim()
  .split("\n")
  .map((row) =>
    row.split(" ").map((word) => ({
      start: ` ${word.replace("!", "").replace(/_/g, " ")}`,
      trade: word.endsWith("!"),
    })),
  );
const Q_WORDS = Q_IDEAS.flat();

/** Textul fără litere mari, diacritice și semne. Un număr devine „##”: contează că e unul, nu cât e. */
export const qRead = (text = "") =>
  ` ${text
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/(\d)[.,](?=\d{3}\b)/g, "$1")
    .replace(/\be[ -]?mail/g, "mail")
    .replace(/\btransport[a-z]* narativ[a-z]*/g, "poveste") // despre povești, nu despre curier
    .replace(/\ba ?\/ ?b\b/g, "ab")
    .replace(/[„"«] ?!+ ?[”"»]/g, " exclamare ")
    .replace(/[^a-z0-9%+]+/g, " ")
    .trim()
    .replace(/\d+/g, (number) => "#".repeat(Math.min(number.length, 4)))} `;

/** Spre vorbele astea se repară o greșeală de tastare: cele de meserie, destul de lungi ca să nu fie confundate. */
const Q_STEMS = Q_WORDS.filter(({ start, trade }) => trade && /^ [a-z]{6,}$/.test(start))
  .map(({ start }) => start.trim())
  .sort((a, b) => b.length - a.length);
/** Cuvinte obișnuite, la o literă de una dintre ele: rămân ce sunt. */
const Q_ORDINARY =
  /^(?:deschi|departe|despart|secund|bucata|obligat|promit|experien|rezerv|caldur|propu|post(?:a|al.*|at.*|ur.*|er.*)$|ofer|formul|cosuri|probeaz|indign|comentati|recens|cantar|chip|montat|carier|comanz|compani|desigur|desprin|recent|satului|sotului|variat|coruri|advers|avertiz|certific|autor|portar|produc|vindec)/;
/** O literă lipsă, în plus, schimbată sau două inversate. */
function qOneSlip(typed = "", word = "") {
  let same = 0;
  while (same < typed.length && typed[same] === word[same]) same += 1;
  const [a, b] = [typed.slice(same), word.slice(same)];
  return (
    a.slice(1) === b.slice(1) ||
    a.slice(1) === b ||
    a === b.slice(1) ||
    (a[0] === b[1] && a[1] === b[0] && a.slice(2) === b.slice(2))
  );
}
function qFixWord(word = "") {
  const known = Q_ORDINARY.test(word) || Q_WORDS.some(({ start }) => ` ${word} `.startsWith(start));
  if (known || !/^[a-z]{5,}$/.test(word)) return word;
  for (const stem of Q_STEMS) {
    if (stem[0] !== word[0]) continue;
    const end = [0, -1, 1]
      .map((more) => stem.length + more)
      .find((n) => n <= word.length && word.length - n < 6 && qOneSlip(word.slice(0, n), stem));
    if (end) return stem + word.slice(end);
  }
  return word;
}
const qFixed = (said = "") => ` ${said.trim().split(" ").map(qFixWord).join(" ")} `;

/** Din ce e făcută o întrebare: ideile, câte două idei care apar împreună și bucățile de patru litere. */
function qParts(said = "") {
  const parts = new Map();
  const ideas = Q_IDEAS.flatMap((words, i) =>
    words.some(({ start }) => said.includes(start)) ? [i] : [],
  );
  ideas.forEach((idea, i) => {
    parts.set(`${idea}`, 2);
    for (const other of ideas.slice(i + 1)) parts.set(`${idea}+${other}`, 1.5);
  });
  for (let i = 0; i + 4 <= said.length; i += 1) parts.set(said.slice(i, i + 4), 1);
  return parts;
}

const qSize = (worths = [0]) =>
  Math.sqrt(worths.reduce((sum, worth) => sum + worth * worth, 0)) || 1;

/** Învață întrebările-model și întoarce cât seamănă o întrebare cu ale fiecărei legi: 0 deloc, 1 la fel. */
export function qLearn(models = askedAbout) {
  const asked = Object.entries(models).flatMap(([law, lines]) =>
    lines
      .trim()
      .split(/\s*\n\s*/)
      .map((line) => ({ law, said: qRead(line), parts: qParts(qRead(line)) })),
  );
  const seen = new Map();
  for (const { parts } of asked)
    for (const part of parts.keys()) seen.set(part, (seen.get(part) ?? 0) + 1);
  // Ce apare rar spune mult; ce apare peste tot, puțin. O întrebare lungă nu cântărește mai mult decât una scurtă.
  const weigh = (parts = new Map()) => {
    const heavy = [...parts].map(([part, worth]) => ({
      part,
      worth: worth * Math.log((1 + asked.length) / (1 + (seen.get(part) ?? 0))),
    }));
    const size = qSize(heavy.map(({ worth }) => worth));
    return heavy.map(({ part, worth }) => ({ part, worth: worth / size }));
  };
  // Portretul unei legi e media întrebărilor ei. Cele fără lege n-au nimic în comun, deci fiecare rămâne singură.
  const portraits = new Map();
  for (const { law, said, parts } of asked) {
    const { portrait } = portraits.get(law || said) ?? { portrait: new Map() };
    for (const { part, worth } of weigh(parts))
      portrait.set(part, (portrait.get(part) ?? 0) + worth);
    portraits.set(law || said, { law, portrait });
  }
  for (const { portrait } of portraits.values()) {
    const size = qSize([...portrait.values()]);
    for (const [part, worth] of portrait) portrait.set(part, worth / size);
  }
  const same = new Map(asked.map(({ law, said }) => [said, law]));
  return (said = "") => {
    const parts = weigh(qParts(said));
    return [...portraits.values()]
      .map(({ law, portrait }) => ({
        law,
        close:
          law && same.get(said) === law
            ? 1
            : parts.reduce((sum, { part, worth }) => sum + worth * (portrait.get(part) ?? 0), 0),
      }))
      .sort((a, b) => b.close - a.close);
  };
}
/** Se învață o singură dată, la prima întrebare: durează cât o clipită, dar nu la fiecare pornire. */
const qLearned = new Map();
const qRank = (said = "") => {
  if (!qLearned.has("legi")) qLearned.set("legi", qLearn());
  return qLearned.get("legi")(said);
};

/** Vorbește despre el, despre ai lui, despre școală, despre un doctor sau despre ce simte. */
const Q_LIFE =
  / (?:sot(?:ul|ia|iei|ului)|nevasta|barbatul meu|iubit(?:ul|a)|fata mea|fiica|fiul|baiatul|copil(?:ul|ii|asul)?|mam(?:a|ei|ica)|tata|tatal|parinti(?:i|lor)|bunic(?:a|ul)|frate(?:le)?|sora|priete[a-z]*|sef(?:ul|a|ului)?|coleg[a-z]*|soacr[a-z]*|vecin[a-z]*|profesor[a-z]*|doctor[a-z]*|scoal[a-z]*|facultat[a-z]*|licenta|primari(?:a|ei)|buletin(?:ul)?|tinder|fost(?:ul|a|ei|ului)|ne certam|cearta|m am|ma simt|mi e|imi e|mi am cumparat|am emotii|am pierdut|am datorii|ma tem|ma sperie) /;
/** Atunci numai un cuvânt de vânzător face din mesaj o întrebare despre vânzare: „mama mea vinde pe OLX”. */
const Q_SELLER =
  / (?:client|reclam(?!at)|magazin|produsul|produse|vand |vind[ea] |vanz|comenzi|recenz|newsletter|campani|olx|furnizor|abonati|postare|pret(?:ul|uri)|reducer|oferta|livrar|colet|titlul |site ul meu|pagina mea)/;
/** Ajută pe oricine, nu doar pe cine vinde: la ele ajunge și o întrebare despre viața cuiva. */
const Q_FOR_ANYONE = ["cerere-nerostita", "cerere-de-aproape", "presupunerea-defectului"];
/** Legi despre oameni, care au aici și întrebări despre reclame. Celelalte legi de aici sunt numai pentru cine vinde. */
const Q_ABOUT_PEOPLE =
  "ancorare norme-dovada autoritate apel-frica transport-narativ aversiune-pierdere expunere-mera restorff frictiune reciprocitate".split(
    " ",
  );
/** Sună a meserie și nu e: testul de la școală sau de la medic, coșul de pe față, vecinul care te reclamă. */
const Q_NOT_TRADE =
  / (?:(?:picat|luat|trecut|dau|dat|am un|pentru|invat|invatat|maine|are|avem) (?:[a-z#]+ ){0,2}test[a-z]*|test[a-z]* (?:de (?:sarcina|inteligenta|limba|personalitate)|la (?:mate|romana|scoala|istorie|engleza)|psihologic|auto|covid|maine)|cos(?:uri|ul|urile)? pe (?:fata|nas|frunte|barbie|spate|piele)|de la (?:magazin|firma|site)|(?:ma|ne) (?:mai )?reclama|(?:m|ne) a reclamat)(?= )/g;
/** Întreabă din partea cealaltă: primește reclama, a cumpărat, vrea banii înapoi. */
const Q_BUYER =
  / (?:(?:cum|sa|vreau sa|pot sa) (?:ma |imi )?(?:dezabonez|anulez|returnez)|scap de (?:reclam|mail|mesaj|sms|apel)|vad (?:numai |doar |atatea |mereu )?reclame|primesc (?:atatea|prea multe|numai|zilnic)|am (?:platit|comandat|cumparat) (?:(?!reclam|promov|campani).)*nu (?:mi )?(?:a venit|a ajuns|merge)|(?:de ce|sa nu mai|opresc din) cumpar |(?:ce|care) (?:[a-z]+ ){1,4}(?:sa )?(?:imi|mi) (?:iau|cumpar) |mi au luat bani|mi a luat bani|mi s au luat|am luat teapa) ?/;
/** „El vrea 500, eu 700”, „300 pe lună sau 10 pe zi”: două sume puse una lângă alta. */
const Q_TWO_SUMS = / #{2,} (?:.* )?(?:sau|ori|eu) (?:.* )?#{2,} /;

/** Are o vorbă de meserie și nu vine de la cineva care cumpără. */
function qAboutTrade(all = "") {
  const said = all.replace(Q_NOT_TRADE, " ");
  if (Q_BUYER.test(said)) return false;
  return Q_TWO_SUMS.test(said) || Q_WORDS.some(({ start, trade }) => trade && said.includes(start));
}
const qOwnLife = (said = "") => Q_LIFE.test(said) && !Q_SELLER.test(said.replace(Q_NOT_TRADE, " "));

/** Întreabă cineva care cumpără, nu cineva care vinde: „cum anulez un abonament?”. */
export const buyerSpeaks = (text = "") => Q_BUYER.test(qRead(text));
/** Întreabă cineva despre viața lui sau despre ai lui. */
export const ownLife = (text = "") => qOwnLife(qRead(text));
/** Întreabă cineva care vinde, despre ce vinde. */
export function sellerAsks(text = "") {
  const said = qFixed(qRead(text));
  return qAboutTrade(said) && !qOwnLife(said);
}
/** O lege bună numai pentru cine vinde; nu se deschide la o întrebare despre viața cuiva. */
export const sellersOnly = (law = "") =>
  law in askedAbout && !Q_FOR_ANYONE.includes(law) && !Q_ABOUT_PEOPLE.includes(law);

/** Legile care răspund, cea mai apropiată întâi; niciuna, dacă întrebarea nu e despre vânzare sau nu seamănă cu nimic.
    `least`: cât de mult trebuie să semene, măcar. */
export function askedLaws(text = "", most = 3, least = 0.1) {
  const said = qFixed(qRead(text));
  if (said.length > 400 || !qAboutTrade(said)) return [];
  const own = qOwnLife(said);
  const near = qRank(said).filter(({ law = "" }) => !own || Q_FOR_ANYONE.includes(law));
  const best = near.find(({ law = "" }) => law)?.close ?? 0;
  // Seamănă mai mult cu una la care știm că nu avem răspuns: tăcem.
  if (!near[0]?.law && (near[0]?.close ?? 0) > best * 1.5) return [];
  const enough = Math.max(own ? 0.33 : least, best * 0.5);
  return near
    .filter(({ law = "", close = 0 }) => law && close >= enough)
    .slice(0, most)
    .map(({ law = "" }) => law);
}

/** Cineva întreabă sau povestește ceva; „preț livrare” sunt doar cuvinte de căutat. */
const Q_SAYS =
  /^ (?:si |dar )?(?:cum|de ce|ce|cat|cata|cate|cati|cand|unde|care|cine|pot|merita|trebuie|e bine|e ok|sa) |^ (?:salut|buna|multumesc|mersi|merci)(?: [a-z]+)? $| (?:eu|mie?|imi|ma?|mine|am|sunt|vreau|nu|meu|mea|mei|mele|ne|a fost|azi|ieri|stau|dorm|cred|simt|stiu|pot|plang|vad|fac|joc|cer|astept|merg|plec|dau|las|tin|iau|[a-z]{3,}(?:esc|ez)) /;
/** Legile pentru o căutare: întâi cele la care duce întrebarea, așa cum e pusă, apoi cele în care apar cuvintele ei
    (`found`). La cineva care nu vorbește de vânzare, cele numai pentru vânzători nu apar. */
export function lawsFor(text = "", found = [""], most = 5) {
  const says = /[?]\s*$/.test(text) || Q_SAYS.test(qRead(text));
  const outside = ownLife(text) || (says && !sellerAsks(text));
  const kept = found.filter((law) => law && !(outside && sellersOnly(law)));
  return [...new Set([...askedLaws(text), ...kept])].slice(0, most);
}
