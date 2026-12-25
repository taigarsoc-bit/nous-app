// De la o întrebare, cu vorbele omului, la legile care îi răspund.
//
// Un singur loc pentru aplicație, pentru `npm run cauta` și pentru chatul din pagină, ca aceeași întrebare să ducă peste tot
// la aceleași legi. De aceea fișierul n-are tipuri scrise și se poate încărca oriunde, ca pericol.ts; în pagină intră după
// data/intrebari.ts, de unde ia întrebările-model.
//
// Nu caută o frază anume. Desface întrebarea în idei („opresc” și „închid” sunt aceeași idee) și în bucăți de câte patru
// litere, apoi vede cu întrebările cărei legi seamănă mai mult. Bucățile iartă greșelile de tastare și formele cuvântului,
// ideile iartă cuvintele schimbate. Ce apare la multe legi („cum fac”) cântărește puțin.
//
// Apoi se uită cine vorbește. Cele mai multe legi de aici sunt sfaturi pentru cine vinde, iar cineva care vorbește despre
// viața lui sau care cumpără nu are nevoie de ele, chiar dacă spune și el „card”, „comandă” sau „programare”.
import { askedAbout, askedInLife } from "@/lib/nous/data/intrebari";

/** Un început de cuvânt din tabelele de mai jos: o liniuță de jos ține loc de spațiu, iar semnul ! nu face parte din el. */
const qStart = (word = "") => ` ${word.replace("!", "").replace(/_/g, " ")}`;

/**
 * Vorbe care aici înseamnă același lucru; fiecare rând e o idee. Sunt începuturi de cuvinte, fără diacritice: „reclam”
 * prinde și „reclamelor”. Semnul ! spune că vorba e de meserie: fără niciuna dintre ele, restul întrebării trebuie să arate
 * limpede că vorbește un vânzător. Se pot adăuga oricând altele.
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
pret_! pretul! preturi! pretur! tarif! cost_ costa costul costuri spus_cat_costa! zis_cat_costa! spun_cat_costa! suma_! lei_! leu_! euro! bani spus_cat_face! zis_cat_face! rata_e! zic_cat_costa! dati_pe_facebook! dau_bani_pe!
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
cadou breloc! surpriz bonus! adaos felicitar carte_postala bilet_scris punga stick maruntis lucruri_mici magnet sticker abtibild
proba_gratuita! perioada_de_proba! proba_ trial! incerce abonament sa_plateasca! cursul_meu! cursului_meu!
gratis gratuit moca_ luna_gratuita! gratis_la! zile_gratis! saptamani_gratis!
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
recenz! review! stele! o_stea! #_stea_! nota_ parere_ pareri_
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
motiv un_motiv_cand! explic explic_omului! explic_oamenilor! pentru_ca_ spui_pentru_ca! avans! banii_inainte! cer_bani! bani_inainte!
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
film_ filmul_ filmului_ tutorial! vlog! documentar! episod! miniatur! thumbnail! subtitr! povestitor! naratiun! youtube shorts! reels! montez_!
muzic melodi cantec fundal_sonor! coloana_sonora! sunet_ versuri volumul zgomot
voce_ vocea_ ritm accelerat vorbesc_repede vorbesc_rar viteza_vocii! dublat
vertical! orizontal! pe_lat! pe_inaltime! in_picioare incetinit! slow_motion! slowmo! reluare_ dungi_negre! benzi_negre!
font! literele caligraf rotund colt_ colturi curbe patrat forma_
fundal gol_in_jur! aerisit! spatiu_gol! aglomerat
banner! se_misca! animatie! palpaie! gif
privirea se_uita_la ochii_ manechin!
povest istori personaj! intriga rasturn intorsatur deznodamant final_ finalul sfarsit concluzi
inceput incep_ intro_! primele_secunde! primul_cadru! deschid_clipul!
scena_ scenele fps! cadru_ cadre cadrul montaj_! taietur!
fidel! puncte_ stampil! card_de_fidelitate! revin_ revina se_intoarc inapoi client_vechi! clienti_vechi!
scuze iert intarzi gresit greseal gresesc revansez compens
recomand! aduce_un_prieten! recomandare! vorba_buna
mostra! mostre! esantion! degustare! gust_gratis!
facut_de_mana! artizanal! manual_
discurs! prezentar! slide! in_fata_salii! toast_ tin_o_vorba! auditoriu! in_public
share! dea_mai_departe! dau_mai_departe trimit_mai_departe distribuie
tin_minte tina_minte tine_minte ramana_in_cap ramane_in_cap uita_tot
obicei rutina reflex ma_tin_de aman_ amanat
cafea_pe_zi! pe_zi_sau! pe_luna_sau! regula_lui! +! g_m_! in_cutie! la_set! gura_apa! inchid_oamenii! sunt_oamenii_pe!
meniu! meniul! meniuri! bucatar!
feluri_! felurile! sortiment!
genai! chatgpt! generat_ generata_ generate_ avatar
live_! live_uri! in_direct! transmisiun! inregistrar
maini_ mainile gestur gesticul
amintiri copilari nostalg altadata alta_data odinioara traditi
scumpir! scumpesc! scumpim! maresc_pret! mareste_pret! cresc_pret! cresc_tarif! cresc_abonament! pret_nou! urc_pret!
personalitat introvert timid psihologic
ambalaj! cutia! eticheta_produs!
laud_ laude_ lauda_ laudat modest
prefera_sa_pastreze pastreaza_produs! pastreze parte_din_bani! jumatate_din_bani!
ghici ghiceas ghicest banui isi_da_seama
urgent urgente important importante
inspir_din promit promisiun interval depinde
dezabonar! motivul_pentru! de_ce_pleaca! de_ce_renunta!`
  .trim()
  .split("\n")
  .map((row) => row.split(" ").map((word) => ({ start: qStart(word), trade: word.endsWith("!") })));
const Q_WORDS = Q_IDEAS.flat();
/** Lucruri despre care avem legi, deși le spune și cine nu vinde. */
const Q_COVERED = "gratis gratuit moca_ cadou scump ieftin % set_ culoar incep_ inchei"
  .split(" ")
  .map(qStart);
/** Spun unde se întâmplă, nu despre ce e întrebarea: „la magazin”, „pentru produsul meu”, „la comandă”. */
const Q_SETTING =
  /^ (?:cump|coman|comen|vand|vind|vinz|vanz|incas|site|pagin|magazin|firm|afacer|produs)/;
/** Despre ce întreabă un vânzător: ideile în care are o vorbă de meserie, dar și „gratis”, „scump” sau „%”. */
const qSubjects = (text = "", said = text.replace(/%/g, " %")) =>
  Q_IDEAS.filter((words) =>
    words.some(
      ({ start, trade }) =>
        (trade ? !Q_SETTING.test(start) : Q_COVERED.includes(start)) && said.includes(start),
    ),
  );
/** Unde stă lucrul sau cui i se vorbește: „în clip”, „pe Facebook”, „clientului”. Despre orice poți întreba acolo. */
const Q_PLACE =
  /^ (?:clip|video|film|vlog|documentar|tutorial|episod|youtube|reels|shorts|mont|reclam|anunt|postar|mail|newsletter|facebook|meta|instagram|tiktok|platform|client|cumparator|abonat|produs|meni|prezentar|bani$)/;
/** O întrebare-model pomenește ideea asta. */
const qHas = (words = [{ start: "" }], model = "") =>
  words.some(({ start }) => model.includes(start));

/**
 * Cine vorbește: cineva care vinde sau cineva despre viața lui? „Card”, „programare” și „ofertă” spun amândoi, dar restul
 * cuvintelor îi deosebesc: „clienții”, „pun”, „scriu” la unul, „mama”, „nu mai pot”, „am primit” la celălalt. Numărul de la
 * începutul rândului spune cât trage un cuvânt: cu plus înspre vânzare, cu minus înspre viața lui.
 *
 * Cât trage un cuvânt s-a socotit din întrebări ca cele model și din vreo 4.000 de întrebări puse de oameni pe un site
 * românesc de întrebări și răspunsuri; acelea sunt ale lor și nu stau în repo. Vorbele de meserie prea rare ca să fie
 * socotite („deviz”, „clasament”, „miniatură”) au primit de mână între 4 și 6. Când cineva vorbește despre viața lui și
 * primește un sfat de vânzare, întâi scrii întrebarea la askedInLife; aici umbli doar dacă se repetă.
 */
const Q_SIDES = `
15 client
12 reclam ofert titl meniu_scurt meniu_lung
11 furniz
10 vanz vand_ pretul arat_ recenz gratis_
9 meniu comenz scriu_ pret_ omul_ omului_ clic o_stea_ #_stea_
8 newsletter test_ zic_ firma_ varianta postar google_ negoc pagin influenc cosul suma_ comenzi_
7 vandut lumea_ oameni ca_sa_ sa_zic firmei_ reducer produs postez_ pun_ buton ##% mail comentar in_poza_ livr verific
7 ofer_ clip_ clipul clipuri vizualiz viral hook contraofert dau_un_
6 magazin variante pachet castig plata_ mai_mult_ bine_ cuvint gratuit ads_ cand_am_ bag_ explic raspund_ colabor
6 propun_ pe_site_ n_a_ inchid_ formular hashtag proba_ influencerul favoare magazinul_ clasament
6 campani advert banner ctr adwords seo_ headline incasar cautari tarif discount promoti cupon seturi defalc deviz targui
6 rulat numerar breloc landing taraba sigla sigle publicitate remarket retarget targetat tintit programari termenii jargon
6 exclam chatbot plural tutuiesc profitati mrc hater suspans obligati cronometr numaratoare montaj manoper neuromarket
5 prea_scump prea_ieftin mai_scump ##_sau_## ###_sau_### ####_sau_####
5 vinde nimeni_ sms_ cer_ mesaj trimit_ una_ aflu_ unul_ site_ul_meu tin_ para_ cumpere_ insign brand concuren echip
5 gluma_ descriu second folosit_ pozele_ in_colet
4 un_client_ preturi testul_ la_test_ zice_ spun_ produsul_ merge_ pachetul cos_ deschi termin el_ iau_ pot_sa_
4 nu_cumpar contea la_inceput_ care_imi_ ieftin cu_cardul cat_de_ trei_ e_prea_ descri pleac anunt rezult
4 pierd_ pe_zi_ zi_ function text_ textul_ mic_ abonat setul_ cumpara_ comanda_ lent_ marca_ reamint randuri ironi tac_
6 in_meniu_ din_meniu_ meniul_meu vitrina
4 la_telefon libe le_ testat_ premium_ abonamente_ video_ filmez_ documentar episod miniatur subtitr naratiun scenari
4 tiktok_ youtube reels shorts
5 sa_pastreze ii_las_produsul il_las_sa
5 genai thumbnail scumpesc scumpim ambalaj live_ cresc_tarif maresc_pret dezabonar
3 o_reclam incep fac_ scump cu_# saptaman nicio_ doua_ primul_ sun_ cu_un_ mijloc ora_ zic_ca difer emoji reducere_
4 pizzeri patiseri cofetari brutari florari frizeri cafene pensiun numele_la_ numele_pentru_
3 facebook_ set_ sponsor rezervat_ intrebari_ simplu pe_poza_ in_cos_ la_curs_
-3 sa_cumpar oras persoan mei_ dat_ m_a_ daca_am azi_ gasesc parint fata_ atunci cred_ca cum_sa sa_o_ aici_ niste_
-3 doresc viata_ plec_ faci_ buletin pot_ tata_ am_o_ poti_ barbat medic primar sefului carte_ haine_ dorm_ restaurant
-3 ii_trimit copiilor tinder_ ii_raspund_
-4 am_cumparat place_ am_un_ nevoie numai_ munca fata_mea copil observ sotul fostul luat_ la_scoala am_vazut unii_
-4 invat sa_imi nu_mai_ cum_pot relati mananc as_ ar_ dar_ interviu chirie baiat eseu lucrarea recoman
-5 scriu_un_ plang nu_stiu nu_pot_ e_frica ani_ am_luat profes mama_ iar_ simt_ nunta facult cont_ poate_ bunic ii_zic
-5 ii_scriu reclame_la
-6 cum_scriu_ am_primit m_am_ mereu_ scoal cv_ casa_ salari datori m_au_ licenta
-7 vecin
-12 arat_bine arat_mai_bine arat_prost arat_rau arat_obosit`
  .trim()
  .split("\n")
  .map((row) => {
    const [pull = "", ...words] = row.split(" ");
    return { pull: Number(pull), starts: words.map(qStart) };
  });

/** „AI” e și „ai” din „ce ai făcut”. Îl recunoaștem după litere mari, după „AI-ul” și după „făcută cu ai”; din toate iese un
    singur cuvânt, „genai”. Un mesaj scris tot cu litere mari nu spune nimic despre asta. */
const qGenAi = (text = "") =>
  (/\p{Ll}/u.test(text)
    ? text.replace(/(?<!\p{L})AI(?!\p{L})(?:-(?:ul|ului|uri))?/gu, " genai ")
    : text
  )
    .replace(/inteligen[tț][aăe]i? artificial[aăe]/giu, " genai ")
    .replace(/(?<!\p{L})ai-?(?:ul|ului)(?!\p{L})/giu, " genai ")
    .replace(/chat ?gpt|gemini|copilot/giu, " genai chatgpt ")
    .replace(
      /(?<=(?:cu|de|prin|un|robot|asistent|generat[aăe]?) )ai(?=\s*(?:$|[?!.,;:)”"]| (?:sau|si|și|pentru|la|in|în|ca|că|e|pe|pare|merge)(?!\p{L})))/giu,
      " genai ",
    )
    // „textele de la ai sună la fel”, „o imagine ai”, „să nu se vadă că e ai”; „de la ai mei” sunt părinții
    .replace(
      /(?<=(?:^|\s)de la )ai(?!\p{L})(?!\s+(?:mei|tai|tăi|sai|săi|lui|ei|lor|no[sș]tri|vo[sș]tri)(?!\p{L}))/giu,
      " genai ",
    )
    .replace(
      /(?<=(?:^|\s)(?:imagin[ei]|imaginil[eo]r?|poz[aăe]|pozele|clip|clipuri|text|texte|(?:c[aă]|mea|meu|mele) (?:e|sunt)) )ai(?=\s*(?:$|[?!.,;:)”"]| (?:de[sș]i|s[aă]|care|pare|arat[aă]|sun[aă])(?!\p{L})))/giu,
      " genai ",
    );

/** Prescurtările de pe telefon care nu pot însemna altceva: „dak vb cu clientul”. */
const Q_SHORT = {
  vb: "vorbesc",
  dak: "daca",
  daka: "daca",
  daq: "daca",
  fb: "facebook",
  msj: "mesaj",
  nush: "nu stiu",
  siteu: "site",
};

const Q_LONG = new Map(Object.entries(Q_SHORT));

/** Textul fără litere mari, diacritice și semne. Un număr devine „##”: contează că e unul, nu cât e. */
export const qRead = (text = "") =>
  ` ${qGenAi(text)
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/(\d)[.,](?=\d{3}\b)/g, "$1")
    .replace(/\be[ -]?mail/g, "mail")
    .replace(/\btransport[a-z]* narativ[a-z]*/g, "poveste") // despre povești, nu despre curier
    .replace(/\ba ?\/ ?b\b/g, "ab")
    // așa înțelege oricine „1+1”, dar nu la „apartament 2+1”, „familie 2+1” sau „mașina are 2+1 locuri”
    .replace(
      /(?<!\b(?:apartament(?:ul|e)?|garsoniera|camer[ae]|famili[ae]|casa|masina|are|clip(?:ul)?|abonament(?:ul)?) )\b([1-3]) ?\+ ?1\b(?! (?:gratis|locuri|camere|copii|copil|ani)\b)/g,
      "$1+1 gratis",
    )
    .replace(/[„"«] ?!+ ?[”"»]/g, " exclamare ")
    .replace(/[^a-z0-9%+]+/g, " ")
    .trim()
    .replace(/\bnici (un|o)\b/g, "nici$1")
    .replace(/[a-z]+/g, (word) => Q_LONG.get(word) ?? word)
    .replace(/\d+/g, (number) => "#".repeat(Math.min(number.length, 4)))} `;

/** Spre vorbele astea se repară o greșeală de tastare: cele de meserie, destul de lungi ca să nu fie confundate. */
const Q_STEMS = Q_WORDS.filter(({ start, trade }) => trade && /^ [a-z]{6,}$/.test(start))
  .map(({ start }) => start.trim())
  .sort((a, b) => b.length - a.length);
/** Cuvinte obișnuite, la o literă de una dintre ele: rămân ce sunt. „Șeful” nu e „setul”, „preotul” nu e „prețul”, iar
    „mărirea” de salariu nu e „mărimea”. Au fost căutate printre cele 50.000 de cuvinte mai dese din subtitrări de filme. */
const Q_ORDINARY = new RegExp(
  `^(?:${`
  afacer apreci(?!e[ri]) autor avers avertiz advers batoa butoa(?!ne) bucat[ae]$ bucatele$ bucatar cadrul caldur cantar carier
  carour carbur carul$ cautat cautai catar certific chestiona chip cip clint clipe comanch comand[eo]r$ comanz comenta(?!r)
  comet compani concure[az] conuri coruri cosuri cuier decrip delicioas departe deschi descif descui desigur despart desprin
  detect documenta(?!r) experien formul furnizar incas indign insin librar livra(?!r) magazi[ae]$ maici marchi marci marii$ marir montag
  montan montat monta$ montam$ montau montal notificat numarar obligat ofer osului paga parchet perturb poetul portar posta(?!r)
  postat postas postei$ poster postur povestil presul$ pretoria pretui pretut preot premiu probe produc profitat$ profitabil programat promit promova
  promove promovez promovi propu proteze? prototip raiduri recens recent reduce$ reduce[am] reduci$ reduceti$ reglam retrag
  rezerv rezolv(?!am) satului scanar scriit scriet secund securi sefului sexului setar sonda$ sotului specific[ai]$ specializ
  sponsori[i]?$ stript subtir suspens sutur taran tarat targul targuri termeni$ tint(?:i$|in|uit) tarabo variat vanator verific(?!am)
  versiune$ vindec vinde[at] vindeti`
    .trim()
    .split(/\s+/)
    .join("|")})`,
);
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

/** Ce lucrează omul: un titlu, un subiect de e-mail, un început, un text. „Schimbăm subiectul” nu e o bucată de text. */
const Q_PIECE =
  /\b(?:titl[a-z]*|headline|hook[a-z]*|subiect[a-z]* (?:(?:de|la|al|unui|pentru) )*(?:mail|newsletter|mesaj)[a-z]*|ce subiect|slogan[a-z]*|inceputul|deschiderea|(?:il|o|le) incep[a-z]*|incep (?:cu|clip|video|film|mail|mesaj|postare|reclam|discurs|articol)[a-z]*|prim(?:a|ul) (?:fraza|propozitie|cadru|rand)|(?:text|mesaj|mail|scenari)ul(?! (?:lui|ei|lor|de la))|fraza|descrierea)\b/;
/** Cere o părere despre bucata aceea („ce zici de textul”, „titlu bun pentru clip”) sau cere una nouă („scrie un titlu”). */
const Q_VERDICT =
  /\b(?:bun[aei]?|ok|slaba?|bine asa|merge|ce (?:zici|crezi|parere)|parerea|cum (?:suna|ti se pare))\b/;
const Q_ORDER = /\b(?:scrie|da mi|fa mi)\b/;
/** Trei cuvinte sau mai multe între ghilimele, dar nu vorbele altcuiva: „clientul zice „mă mai gândesc””. */
const Q_QUOTED =
  /((?:zice|spune|întreabă|intreaba|\bau? (?:zis|spus|scris|răspuns|raspuns|întrebat|intrebat)):? ?)?[„“"«][^\s„“”"»]+(?:\s+[^\s„“”"»]+){2,}\s*[”"»]/gi;
/** După „despre” stă ce are în clip sau în postare, nu ce întreabă. */
const Q_ABOUT = /\bdespre (?!asta\b)[^,.!?:;]*/i;
/** Întreabă dacă să scrie chiar vorbele dintre ghilimele sau de un text întreg: acolo contează ce spune textul. */
const Q_CLAIMS =
  /\b(?:scriu|pun|spun|zic|trec|adaug)\b[^„“"«,.!?]*[„“"«]|\b(?:(?:text|mesaj|mail)ul|fraza|descrierea)\b/i;
/** „Textul e bun: cum fac să îl citească lumea?”: părerea e a lui, iar după două puncte vine întrebarea adevărată. */
const Q_ALREADY =
  /^ (?:(?:da|deci|ok) )*[a-z]+(?:ul|ea|ia) (?:[a-z]+ )?(?:e|este|merge|suna|iese) .*$/;
const Q_ASKS_MORE =
  /^\p{Ll}[^.!?]*\b(?:il|îl|o|le|i|sa|să|fac|trimit|pun|pot|las|scurtez|postez|schimb)\b[^.!?]*[?]\s*$/u;
/** Ce spune chiar textul pus la judecat: câte locuri mai sunt, câți oameni au cumpărat, că e cel mai vândut. Legea despre
    asta nu se pierde sub legile despre titluri, oricum ar fi scris lucrul: „locuri”, „oameni” sau „clienți”. */
const Q_SAID = [
  { law: "reducere-in-lei", sign: / (?:lei|ron|euro) .*%.* | .*% .*(?:lei|ron|euro) / },
  {
    law: "scarcitate",
    sign: / (?:ultim[a-z]+|mai (?:sunt|avem|e|este)|doar|numai) (?:doar |numai )?(?:#+ )?(?:de )?(?:loc|locuri|bucata|bucati|produse|bilete|camere|exemplare) | se inchid inscrierile /,
  },
  {
    law: "termen-limita",
    sign: / ultim[a-z]+ (?:#+ )?(?:zi|zile|ore) | (?:doar|numai) (?:azi|astazi|maine) /,
  },
  { law: "cele-mai-cerute", sign: / cel(?:e|a)? mai (?:vandut|cumparat|cerut|comandat)/ },
  {
    law: "norme-dovada",
    sign: / #+ (?:de )?(?:oameni|clienti|cliente|familii|persoane|mame|femei|firme|magazine) | (?:oameni|clienti|cliente|familii) (?:multumi|fericit)/,
  },
];
/** Mesajul fără textul pe care l-a pus în el: cel dintre ghilimele și, când cere o părere, cel de după două puncte. În
    „Titlul ofertei: scriu reducerea în lei sau în procente?” întrebarea e chiar după două puncte. */
function qNoText(text = "") {
  const asks = text.replace(Q_QUOTED, (quote, saying) => (saying ? quote : " "));
  const [, head = "", after = ""] = asks.match(/^(.*?):\s(.*)$/s) ?? [];
  const last = after.match(/[.!?]\s+([^.!?]+[.!?]*)\s*$/)?.[1] ?? "";
  if (Q_ALREADY.test(qRead(head)) && Q_ASKS_MORE.test(after)) return asks;
  const verdict = Q_VERDICT.test(qRead(`${head} ${last}`)) || Q_ORDER.test(qRead(head));
  return verdict && Q_PIECE.test(qRead(head)) ? `${head}. ${last}` : asks;
}
/** Mesajul fără textul la care lucrează omul și fără subiectul lui. În „E bun titlul ăsta: Ce fac dacă un client nu
    plătește?” și în „Fac un clip despre clienți, ce titlu pun?” el întreabă de titlu, nu de clienți. */
export function ownWords(text = "") {
  const asks = qNoText(text);
  const bare = asks.split(Q_ABOUT).join(" ");
  return Q_PIECE.test(qRead(bare)) ? bare : asks;
}
/** Cere o părere despre un text pe care l-a pus în mesaj: „e bun textul: …?”. */
export function asksVerdict(text = "") {
  const asks = qNoText(text);
  return asks !== text && [Q_PIECE, Q_VERDICT].every((sign) => sign.test(qRead(asks)));
}

/** Vorbele din Q_IDEAS, după litera cu care încep: la mii de întrebări-model, să fie căutate toate în fiecare durează prea mult. */
const Q_BY_LETTER = new Map();
Q_IDEAS.forEach((words, idea) => {
  for (const { start } of words) {
    const letter = start.slice(0, 2);
    Q_BY_LETTER.set(letter, [...(Q_BY_LETTER.get(letter) ?? []), { start, idea }]);
  }
});
/** Ideile dintr-un text, în ordinea rândurilor din Q_IDEAS. Orice vorbă de acolo începe după un spațiu. */
function qIdeas(said = "") {
  const found = new Map();
  for (let at = said.indexOf(" "); at >= 0; at = said.indexOf(" ", at + 1))
    for (const { start, idea } of Q_BY_LETTER.get(said.slice(at, at + 2)) ?? [])
      if (said.startsWith(start, at)) found.set(idea, true);
  return [...found.keys()].sort((a, b) => a - b);
}
/** Din ce e făcută o întrebare: ideile, câte două idei care apar împreună și bucățile de patru litere. Începuturile de cuvinte,
    puse pe lângă ele, au adus abia câteva legi în plus la întrebări nemaiauzite și au încurcat altele, deci nu sunt aici. */
function qParts(said = "") {
  const parts = new Map();
  const ideas = qIdeas(said);
  ideas.forEach((idea, i) => {
    parts.set(`${idea}`, 2);
    for (const other of ideas.slice(i + 1)) parts.set(`${idea}+${other}`, 1.5);
  });
  for (let i = 0; i + 4 <= said.length; i += 1) parts.set(said.slice(i, i + 4), 1);
  return parts;
}

const qSize = (worths = [0]) =>
  Math.sqrt(worths.reduce((sum, worth) => sum + worth * worth, 0)) || 1;

/** Întrebările despre viața cuiva stau la învățat lângă legi, sub cheia asta. */
const Q_HOME = "acasă";

/** Învață întrebările-model și întoarce cât seamănă o întrebare cu ale fiecărei legi: 0 deloc, 1 la fel. */
export const qLearn = (questions = askedAbout, home = askedInLife) => qPupil(questions, home).of();
/** Același învățat, pe bucăți. `step()` mai învață o bucată și spune dacă mai are; `of()` dă ce a învățat, iar dacă n-a apucat
    tot, termină pe loc. Sunt mii de întrebări: pe un telefon, luate toate la prima întrebare, l-ar ține câteva secunde. */
export function qPupil(questions = askedAbout, home = askedInLife) {
  const lessons = qLessons(questions, home);
  const known = new Map();
  const step = () => {
    if (known.has("of")) return false;
    const { value, done } = lessons.next();
    if (done) known.set("of", value);
    return !done;
  };
  return {
    step,
    of: () => {
      while (step());
      return known.get("of");
    },
  };
}
const Q_BITE = 120;
function* qLessons(questions = askedAbout, home = askedInLife) {
  const asked = Object.entries({ ...questions, [Q_HOME]: home }).flatMap(([law, lines]) =>
    lines
      .trim()
      .split(/\s*\n\s*/)
      .map((line) => ({ law, said: line, parts: new Map() })),
  );
  for (const [i, one] of asked.entries()) {
    one.said = qRead(one.said);
    one.parts = qParts(one.said);
    if (i % Q_BITE === 0) yield;
  }
  // Întrebările fără lege și cele despre viața cuiva n-au nimic în comun între ele, deci fiecare rămâne singură.
  const alone = (law = "") => !law || law === Q_HOME;
  const shop = asked.filter(({ law }) => law !== Q_HOME);
  const seen = new Map();
  for (const { parts } of shop)
    for (const part of parts.keys()) seen.set(part, (seen.get(part) ?? 0) + 1);
  // Ce apare rar spune mult; ce apare peste tot, puțin. O întrebare lungă nu cântărește mai mult decât una scurtă.
  const weigh = (parts = new Map()) => {
    const heavy = [...parts].map(([part, worth]) => ({
      part,
      worth: worth * Math.log((1 + shop.length) / (1 + (seen.get(part) ?? 0))),
    }));
    const size = qSize(heavy.map(({ worth }) => worth));
    return heavy.map(({ part, worth }) => ({ part, worth: worth / size }));
  };
  // Portretul unei legi e media întrebărilor ei; pe lângă el, fiecare întrebare a ei rămâne și singură.
  const portraits = new Map();
  const samples = new Map();
  for (const [i, { law, said, parts }] of asked.entries()) {
    if (i % Q_BITE === 0) yield;
    const name = alone(law) ? said : law;
    const { portrait } = portraits.get(name) ?? { portrait: new Map() };
    const heavy = weigh(parts);
    for (const { part, worth } of heavy) portrait.set(part, (portrait.get(part) ?? 0) + worth);
    portraits.set(name, { law, portrait });
    if (law === Q_HOME) continue;
    if (!samples.has(law)) samples.set(law, []);
    samples
      .get(law)
      .push({ said, weights: new Map(heavy.map(({ part, worth }) => [part, worth])) });
  }
  for (const { portrait } of portraits.values()) {
    const size = qSize([...portrait.values()]);
    for (const [part, worth] of portrait) portrait.set(part, worth / size);
  }
  const same = new Map(asked.map(({ law, said }) => [said, law]));
  // Pentru fiecare bucată, în ce portrete apare: o întrebare are vreo șaizeci, deci restul nici nu se mai citesc.
  const models = [...portraits].map(([name, { law }]) => ({ name, law }));
  const where = new Map();
  [...portraits.values()].forEach(({ portrait }, i) => {
    for (const [part, worth] of portrait) {
      if (!where.has(part)) where.set(part, []);
      where.get(part).push([i, worth]);
    }
  });
  return (said = "") => {
    const parts = weigh(qParts(said));
    const scores = models.map(() => 0);
    for (const { part, worth } of parts)
      for (const [i, weight] of where.get(part) ?? []) scores[i] += worth * weight;
    const like = (other = new Map()) =>
      parts.reduce((sum, { part, worth }) => sum + worth * (other.get(part) ?? 0), 0);
    return models
      .map(({ name, law }, i) => ({
        law,
        // Întrebarea-model, la cele care n-au lege.
        model: alone(law) ? name : "",
        close: !alone(law) && same.get(said) === law ? 1 : (scores[i] ?? 0),
        // Cât seamănă cu cea mai apropiată întrebare a legii, nu cu media lor.
        nearest: (fits = (_model = "") => true) => {
          let most = 0;
          for (const { said: sample, weights } of samples.get(law) ?? [])
            if (fits(sample)) most = Math.max(most, like(weights));
          return most;
        },
      }))
      .sort((a, b) => b.close - a.close);
  };
}
/** Se învață o singură dată: din timp, câte puțin (`qWarm`), sau, dacă omul întreabă înainte, pe loc. */
const qLaws = qPupil();
/** Mai învață o bucată; spune dacă mai are. Pagina o cheamă cât stă degeaba. */
export const qWarm = () => qLaws.step();
/** Un mesaj e cântărit de mai multe ori până iese un răspuns, deci ultimele rămân ținute minte. */
const qRanked = new Map();
const qRank = (said = "") => {
  if (!qRanked.has(said)) {
    if (qRanked.size > 40) qRanked.clear();
    qRanked.set(said, qLaws.of()(said));
  }
  return qRanked.get(said);
};

/** Vorbește despre el, despre ai lui, despre școală, despre un doctor sau despre ce simte. */
const Q_LIFE =
  / (?:sot(?:ul|ia|iei|ului)|nevasta|barbatul meu|iubit(?:ul|a)|fata mea|fetita|fiica|fiul|baiatul|baietelul|copil(?:ul|ii|asul)?|mam(?:a|ei|ica)|tata|tatal|parinti(?:i|lor)|bunic(?:a|ul)|frate(?:le)?|sora|priete[a-z]*|sef(?:ul|a|ului)?|coleg[a-z]*|soacr[a-z]*|vecin[a-z]*|profesor[a-z]*|doctor[a-z]*|scoal[a-z]*|facultat[a-z]*|licenta|proiectul (?:de|la|pentru) (?:istorie|romana|geografie|biologie|scoala|facultate)|referat[a-z]*|eseu[a-z]*|compuner[a-z]*|poezi[a-z]*|diriginte|gradinit[a-z]*|examen[a-z]*|interviu[a-z]*|salari[a-z]*|medic(?:ul|ului)|dentist[a-z]*|nunta|(?<! (?:o|il|l|cum|sa) )botez[a-z]*|politi[ae]|chiri[ae][a-z]*|primari(?:a|ei)|buletin(?:ul)?|tinder|fost(?:ul|a|ei|ului)|ne certam|cearta|m am|ma simt|mi e|imi e|mi am cumparat|am emotii|am pierdut|am datorii|ma tem|ma sperie) /;
/** Dieta e a lui numai când nu face un clip sau o postare despre ea. */
const Q_DIET =
  /^(?!.* (?:clip|video|vlog|film|post|titl|reel|tutorial|reclam)).* (?:slabesc|(?:tin|la|o) dieta|(?:meniu|mananc|manca|tin) (?:[a-z]+ ){0,3}#+ (?:de )?calorii) /;
/** Atunci numai un cuvânt de vânzător face din mesaj o întrebare despre vânzare: „mama mea vinde pe OLX”. */
const Q_SELLER =
  / (?:client|reclam(?!at)|magazin|produsul|produse|vand |(?:am|au|s a) vandut|vandut (?:mai|nimic|doar|numai)|vind[ea] |vanz|comenzi|recenz|newsletter|campani|olx|furnizor|abonati|postare|pret(?:ul|uri)|reducer|oferta|livrar|colet|titlul |site ul meu|pagina mea)/;
/** Ajută pe oricine, nu doar pe cine vinde: la ele ajunge și o întrebare despre viața cuiva. */
const Q_FOR_ANYONE =
  "o-singura-fata cerere-nerostita cerere-de-aproape presupunerea-defectului reactanta canvass-adanc protocol-backfire prebunking influenta-continua protocol-lally intentii-implementare obicei spectator ignoranta-pluralista conformitate protocol-testare protocol-spatiare protocol-dunning protocol-mbti protocol-mituri protocol-fals protocol-ego adevar-iluzoriu disponibilitate zeigarnik negativitate contagiune parasocial procente-nascocite clipuri-si-atentie graba-parelnica pretextul-bun lauda-masinii om-sau-ai cu-masina-nu-te-certi faptele-nu-trucurile microfon-de-tinichea sisteme-duale control-executiv memorie-context predictie prospect confirmare disonanta memorie-falsa atribuire obedienta identitate-sociala gandire-grup praguri deindividualizare spirala-tacerii ratiune-identitara fundamente-morale cascada-informationala contagiune-complexa inoculare arhitectura-alegerii angajament-prealabil consistenta conditionare-operanta conditionare-clasica modelul-fogg plictiseala reziduu-atentie heuristica-afect camera-ecou streak dezinhibitie grandstanding tipare-intunecate goodhart aparare-feed protocol-brady protocol-orben protocol-kramer protocol-asch protocol-milgram protocol-stanford protocol-asian protocol-libet protocol-priming protocol-numeracy protocol-bani protocol-wason protocol-centola efect-adormit protocol-replicare protocol-latane protocol-loftus protocol-drm protocol-fmri protocol-fluenta protocol-prosop protocol-facebook protocol-acuratete protocol-halo protocol-marshmallow protocol-pygmalion protocol-sherif protocol-aronson protocol-ikea protocol-mindset stiri-false rationament-motivat minge-joasa polarizare-grup a-treia-persoana consens-fals adancime-explicativa ovsiankina fluenta-adevar tabara-cealalta protocol-contact protocol-flow protocol-grit protocol-generare protocol-ebbinghaus protocol-conservare protocol-vygotsky psihologia-multimilor principii-cialdini model-euristic".split(
    " ",
  );
/** „Cum negociez salariul?” cere legile despre negociere și la cineva care nu vinde nimic; „mi-e frică de negocierea cu
    șeful” nu cere asta. */
const Q_BARGAINING = ["cifra-indrazneata", "jumatatea-drumului", "trei-secunde"];
const Q_BARGAINS = /^ (?:si |dar )?(?:cum|cat|ce|cu (?:cat|ce)) .*(?:negoci|tocm|targui)/;
/** Legi despre oameni, care au aici și întrebări despre reclame. Celelalte legi de aici sunt numai pentru cine vinde. */
const Q_ABOUT_PEOPLE =
  "ancorare norme-dovada autoritate apel-frica transport-narativ aversiune-pierdere expunere-mera restorff frictiune reciprocitate emotie-raspandire gol-curiozitate viteza-bucuriei pozitie-seriala varf-final incarcare-cognitiva auto-referinta valoare-impartire aproape-de-casa kuleshov pratfall simpatie unitate incadrare dar-asa-ca cunoastere-persuasiunii usa-in-usa usa-in-fata ruta-periferica rasturnari anecdota-si-procentul pestisorul-auriu deznodamant-dezvaluit ghicitul-prealabil amanuntul-savuros fraza-dublata semnalizare-vizuala blestemul-cunoasterii lectura-continuata etalon-familiar neuro-ornament poza-memorabila viteza-naratiei versuri-sub-text coloana-sonora comparatie-sociala fomo scroll-infinit recompensa-variabila pana-ghiceste suspans-vazut cui-ii-pasa dorul-de-altadata tu-al-tuturor glas-sigur maini-care-arata fata-pe-langa stiu-ca-e-live pe-hartie-si-pe-bune nu-stim-sigur idei-gemene convingator-dar-gresit ai-cat-omul povestea-semnata-ai efortul-din-spate asistentul-impinge discutia-bate-textul departe-si-abstract motivul-cerut clipuri-legate taietura-pe-miscare ochiul-la-mijloc salt-intre-cadre filmat-de-sus obraz-de-aproape din-ochii-lui ochi-in-obiectiv pauza-la-capat-de-scena sunetul-lucrului desen-pe-loc glas-ingrosat rima-si-adevarul ezitare-sonora accentul-vorbitorului verzale-lungi prea-multi-urmaritori vorbe-aprinse costul-etichetei cearta-din-comentarii focul-din-comentarii gluma-la-atac ce-e-la-vedere tema-fierbinte conflict-acc salienta reconsolidare rpe wanting-liking interoceptie sine-narativ axa-stres reglare-emotie atasament deturnare-amigdala incertitudine-mesaj dezvoltare-adolescent somn-deplasare verificare-siguranta sociometru dismorfie-filtru meniu-algoritmic intermitenta-sociala contagiune-experiment phubbing dependenta-dezbatere protocol-sm protocol-ledoux protocol-rpe protocol-arnsten amplificare-vizuala aproape-ratat inca-unul protocol-burger protocol-somn-amigdala protocol-schiller protocol-zambet protocol-placebo protocol-neajutorare protocol-bandura protocol-schachter marker-somatic creier-politic presuasiune bernays mobilizare-fata energie-libera emotii-construite goebbels ivy-lee munzenberg cambridge-analytica lifton schein ellul hare triada-intunecata protocol-nocebo protocol-stereotip protocol-canetti protocol-harlow protocol-albert protocol-maslow".split(
    " ",
  );
/** Sună a meserie și nu e: testul de la școală sau de la medic, coșul de pe față, vecinul care te reclamă. */
const Q_NOT_TRADE =
  / (?:(?:picat|luat|trecut|dau|dat|am un|pentru|invat|invatat|maine|are|avem) (?:[a-z#]+ ){0,2}test[a-z]*|test[a-z]* (?:de (?:sarcina|inteligenta|limba|personalitate)|la (?:mate|romana|scoala|istorie|engleza)|psihologic|auto|covid|maine)|cos(?:uri|ul|urile)? pe (?:fata|nas|frunte|barbie|spate|piele)|de la (?:magazin|firma|site)|(?:ma|ne) (?:mai )?reclama|(?:m|ne) a reclamat)(?= )/g;
/** Întreabă din partea cealaltă: primește reclama, a cumpărat, vrea banii înapoi. */
const Q_BUYER =
  / (?:(?:cum|sa|vreau sa|pot sa) (?:ma |imi )?(?:dezabonez|anulez|returnez)|(?:unde|cand|cat) (?:[a-z]+ ){1,3}(?:comanda mea|coletul meu|pachetul meu)|scap de (?:reclam|mail|mesaj|sms|apel)|vad (?:numai |doar |atatea |mereu )?reclame|primesc (?:atatea|prea multe|numai|zilnic)|am (?:platit|comandat|cumparat) (?:(?!reclam|promov|campani).)*nu (?:mi )?(?:a venit|a ajuns|merge)|(?:de ce|sa nu mai|opresc din) cumpar |(?:ce|care) (?:[a-z]+ ){1,4}(?:sa )?(?:imi|mi) (?:iau|cumpar) |mi au luat bani|mi a luat bani|mi s au luat|am luat teapa|(?:e|este) (?:de incredere|sigura?|seri[a-z]+|teapa) (?:site ul|magazinul|firma|pagina) (?!me[au] |nostru |noastra )|(?:e|este) (?:site ul|magazinul|firma|pagina) (?!me[au] |nostru |noastra )(?:[a-z#]+ ){0,4}(?:de incredere|sigura? |seri[a-z]+|teapa)) ?/;
/** „El vrea 500, eu 700”, „300 pe lună sau 10 pe zi”: două sume puse una lângă alta. */
const Q_TWO_SUMS = / #{2,} (?:.* )?(?:sau|ori|eu|el|ea) (?:.* )?#{2,} /;

/** „Am o florărie”, „am un salon mic” sau „Vând lumânări. …”: spune singur că vinde. „Vând mașina” e despre lucrul lui. */
const Q_OWN_SHOP =
  / (?:am|avem|deschid|deschidem) (?:un|o) (?:mic[a]? |micut[a]? |nou[a]? )?(?:salon|atelier|magazin|restaurant|cabinet|studio|service|stand|butic|bar |chiosc|hotel|hostel|florari|frizeri|cofetari|patiseri|brutari|cafene|pensiun|firma |agenti|spalatori|vulcanizar|croitori|tipografi|stupin|plantati|tarab|afacere |pizzeri|teras|clinic|ferma )|^ (?:eu )?(?:vand|vindem) (?!(?:casa|masina|bicicleta|motocicleta|canapeaua|[a-z]+ul) )[a-z]+ /;

/** Face clipuri, filme sau are de vorbit în fața oamenilor: „filmez”, „primul cadru”, „personajul meu”, „am un discurs”. Cine doar
    se uită („îmi plac clipurile cu pisici”) nu spune așa. */
const Q_MAKES =
  / (?:filmez|filmam|montez|montaj(?:ul)?|(?:fac|faceam|facem|am facut|scot|pun|postez|public|am postat|am pus|am publicat|am filmat|incep|inchei|termin|scriu|tai) (?:[a-z]+ ){0,4}(?:clip|video|vlog|film|documentar|scurtmetraj|reel|short|tiktok|podcast|scenari|discurs|articol|slide|prezentare|tutorial|thumbnail|miniatur|subtitr)[a-z]*|(?:clipu|video|vlogu|filmu|documentaru|canalu|podcastu|scenariu|discursu|personaju)(?:l|rile|rilor|lui) (?:meu|mele|nostru)|clipurile mele|filmele mele|(?:primul|ultimul) cadru|cadrul|scenariul|(?:un|o|la un|pt un|pentru un|intr un) (?:spot|vlog|scurtmetraj|documentar|podcast|discurs|toast|slideshow)|(?:am|tin|de) (?:de )?(?:tinut |prezentat |vorbit )?(?:un discurs|o prezentare|in fata)|personajul (?:principal|meu)|actorul meu|(?:vorbesc|vorbim|stau|apar|arat|cand sunt) (?:[a-z]+ )?la camera(?! (?:de|mea|copil|din|cu))|am (?:un canal|o scena)|slide urile|din (?:sala|public)) /;

/** Are o vorbă de meserie. */
function qAboutTrade(all = "") {
  const said = all.replace(Q_NOT_TRADE, " ");
  return (
    [Q_TWO_SUMS, Q_OWN_SHOP, Q_MAKES].some((sign) => sign.test(said)) ||
    Q_WORDS.some(({ start, trade }) => trade && said.includes(start))
  );
}
const qBuys = (said = "") => Q_BUYER.test(said.replace(Q_NOT_TRADE, " "));
/** Îi vorbește lui Nous: îl salută, îi mulțumește sau îi cere să spună altfel. „Explică-mi mai simplu” nu întreabă de reclame. */
const Q_TO_NOUS =
  /^ (?:(?:ok|super|gata|da|nu|bine|si|dar|te|rog|salut|salutare|buna|ziua|seara|multumesc|mersi|merci|bravo|ajutat|m|ai|iti|scuze|pentru|de|ajutor|raspuns|tot|am|n|inteles|inteleg|explic[ai]|imi|mi|spune|spui|zi|poti|sa|repeta|mai|pe|mult|multe|simplu|clar|scurt|frumos|altfel|inca|o|data|un|exemplu) )+$/;
const qOwnLife = (said = "") =>
  (Q_LIFE.test(said) || Q_DIET.test(said)) &&
  !Q_MAKES.test(said) &&
  !Q_SELLER.test(said.replace(Q_NOT_TRADE, " "));

/** Cât trag cuvintele, la un loc, înspre vânzare. Într-un mesaj lung sunt mai multe, deci fiecare contează mai puțin. */
function qSide(said = "") {
  const pulls = Q_SIDES.map(
    ({ pull, starts }) => pull * starts.filter((start) => said.includes(start)).length,
  );
  const owner = Q_OWN_SHOP.test(said) || Q_MAKES.test(said) ? 15 : 0;
  return pulls.reduce((sum, pull) => sum + pull, owner) / Math.sqrt(said.trim().split(" ").length);
}

/** Întrebările-model ale acestor legi spun mai degrabă un greu decât o întrebare: „mă simt prost când văd ce vieți au alții”.
    Cui îi e greu nu-i ținem o lecție despre feeduri, nici când scrie chiar o întrebare-model. */
export const Q_HARD_TIMES =
  "comparatie-sociala fomo scroll-infinit recompensa-variabila atasament sociometru dismorfie-filtru intermitenta-sociala incertitudine-mesaj phubbing axa-stres protocol-neajutorare verificare-siguranta dependenta-dezbatere wanting-liking".split(
    " ",
  );

/** Cu ce seamănă o întrebare: legile, cea mai apropiată întâi, întrebările fără răspuns și cele despre viața cuiva. Spune și
    dacă omul vorbește de viața lui (`own`): cuvintele trag într-acolo mai mult decât seamănă el cu un vânzător. */
function qWeigh(said = "") {
  const near = qRank(said);
  // O întrebare fără răspuns câștigă numai dacă vorbește de tot ce pomenește omul: „cât de des schimb cadrul?” nu ține loc
  // de „cât de des schimb reclama?”, nici „ce fac cu stocul nevândut?” de „pun stocul nevândut la reducere?”.
  const about = qSubjects(said);
  const covers = (model = "") => about.every((words) => qHas(words, model));
  const honest = near.find(({ law = "", model = "" }) => !law && covers(model));
  const laws = near.filter(({ law = "" }) => law && law !== Q_HOME);
  // Și numai dacă nicio lege nu are o întrebare la fel de apropiată despre același lucru: media întrebărilor ei seamănă
  // mereu mai puțin decât o întrebare anume.
  let nearest = 0;
  for (const law of laws.slice(0, 8)) nearest = Math.max(nearest, law.nearest(covers));
  const unknown = honest && honest.close > nearest ? honest.close : 0;
  const home = near.find(({ law = "" }) => law === Q_HOME)?.close ?? 0;
  const best = laws[0]?.close ?? 0;
  const trade = qAboutTrade(said);
  // Fără nicio vorbă de meserie, trei cuvinte spun puțin, oricât ar semăna cu ceva: „cum activez amigdala?” nu e despre vânzare.
  const thin = trade ? 1 : Math.min(1, Math.sqrt(said.trim().split(" ").length / 6));
  const side = (qSide(said) + 15 * best) * thin - 8 * home;
  // Fără vorbe de meserie, hotărăște cât seamănă cu întrebările unei legi și cât cu ce se spune acasă. Măsurile vin din 449 de
  // întrebări despre legi și 249 de mesaje de zi cu zi, scrise de alții decât întrebările-model.
  let closest = 0;
  for (const law of laws.slice(0, 6)) closest = Math.max(closest, law.nearest());
  const alike = Q_HARD_TIMES.includes(laws[0]?.law)
    ? 0
    : (3.4 * best + 1.65 * closest + 0.08 * qSide(said)) * thin - 3 * home;
  // „Îmi plac reclamele cu animale” spune „reclamă”, dar seamănă bine cu ce zice cineva care se uită la ele.
  const watches = home >= 0.4 && home > best * 1.5 && home > nearest;
  const outside = watches || Q_TO_NOUS.test(said) || qBuys(said) || qOwnLife(said);
  // Fără vorbe de meserie, restul trebuie să tragă mai tare: „țintesc oameni care apasă sau oameni care cumpără?”.
  const own = outside || (side < (trade ? 4.5 : 6) && alike < 1);
  return { laws, unknown, home, own, unsure: own && !outside && side >= 3.5 };
}

/** Întreabă cineva care cumpără, nu cineva care vinde: „cum anulez un abonament?”. */
export const buyerSpeaks = (text = "") => Q_BUYER.test(qRead(text));
/** Întreabă cineva despre viața lui sau despre ai lui. */
export const ownLife = (text = "") => qOwnLife(qRead(text));
/** Îi cere lui Nous să spună altfel sau îi mulțumește. */
export const talksToNous = (text = "") => Q_TO_NOUS.test(qRead(text));
/** Întreabă cineva care vinde, despre ce vinde. */
export const sellerAsks = (text = "") => !qWeigh(qFixed(qRead(text))).own;
/** Poate întreabă pentru ce vinde, dar nu se vede: „pun și o carte poștală în cutie?”. Nu ghicim; îl rugăm să spună ce vinde. */
export const maybeSells = (text = "") => qWeigh(qFixed(qRead(text))).unsure;
/** O lege bună numai pentru cine vinde; nu se deschide la o întrebare despre viața cuiva. */
export const sellersOnly = (law = "") =>
  law in askedAbout && !Q_FOR_ANYONE.includes(law) && !Q_ABOUT_PEOPLE.includes(law);

/** E chiar o întrebare-model a unei legi, literă cu literă sau aproape: atunci nu mai ghicim cine vorbește. */
const qModel = (said = "") => {
  const { law = "", close = 0 } = qRank(said)[0] ?? {};
  return close === 1 && law && law !== Q_HOME && !Q_HARD_TIMES.includes(law) ? law : "";
};
export const modelAsked = (text = "") => qModel(qRead(text)) !== "";
/** Seamănă mult cu întrebările unei legi, deși n-are semnul întrebării: „toate textele de la ai sună la fel”. */
export const soundsAsked = (text = "") => {
  const { laws, own, home } = qWeigh(qFixed(qRead(text)));
  const close = laws[0]?.close ?? 0;
  return !own && close >= 0.45 && close > home;
};
/** Legile care se potrivesc cu o citire a mesajului și cât de bine; niciuna, dacă nu e despre vânzare. `known`: ce s-a citit
    deja; din mesajul întreg contează atunci ce are în plus, adică despre ce e textul omului. `same`: e despre același lucru. */
function qFits(said = "", least = 0, model = "", known = "") {
  if (said.length > 400) return [];
  const { laws, unknown, home, own: outside } = qWeigh(said);
  const own = outside && !model;
  const { law: first = "", close: best = 0 } = laws[0] ?? {};
  const bargains = Q_BARGAINS.test(said);
  const forAnyone = (law = "") =>
    Q_FOR_ANYONE.includes(law) || (bargains && Q_BARGAINING.includes(law));
  // Cui vorbește despre viața lui îi rămân doar legile bune pentru oricine, dacă una dintre ele e chiar cea mai apropiată.
  // Cui vinde nu-i răspundem când seamănă mai mult cu o întrebare la care știm că nu avem răspuns.
  // La fel când povestește ceva de acasă: „cum scap de un vânzător insistent?” nu cere întrebări pentru vânzători.
  if (own ? !forAnyone(first) || (home > best * 1.4 && !bargains) : unknown > best * 1.4) return [];
  const enough = Math.max(own && !bargains ? 0.24 : least, best * 0.55);
  // Dintre ele, întâi cea care are și o întrebare apropiată despre același lucru: la „pun prețul pe Facebook?” legea despre
  // preț, nu cea despre testele de pe Facebook. O întrebare care seamănă doar la formă („cu… sau cu…?”) nu schimbă ordinea.
  const about = qSubjects(said)
    .filter((words) => !qHas(words, known))
    .map((words) => words.filter(({ start }) => !Q_PLACE.test(start)))
    .filter((words) => qHas(words, said));
  const shares = (sample = "") => !about.length || about.some((words) => qHas(words, sample));
  const fits = new Map();
  for (const { law, close, nearest } of laws) {
    if (fits.size === 8 || close < enough) break;
    if (own && !forAnyone(law)) continue;
    const near = close === 1 ? 1 : nearest(shares);
    fits.set(law, { law, fit: close + 0.8 * near, same: about.length && near });
  }
  return [...fits.values()].sort((a, b) => b.fit - a.fit);
}
/** Legile care răspund, cea mai apropiată întâi; niciuna, dacă întrebarea nu e despre vânzare sau nu seamănă cu nimic.
    `least`: cât de mult trebuie să semene, măcar. Mai jos au ieșit numai legi pe lângă; mai sus se pierd și cele bune.
    Mesajul se citește de două ori, întreg și fără textul la care lucrează omul, iar fiecare lege rămâne cu locul mai bun:
    „scriu „ultimele 3 bucăți” în titlu?” întreabă și de stoc, și de titlu. */
export const askedLaws = (text = "", most = 3, least = 0.14) => [
  ...qAsked(text, most, least).keys(),
];
/** La fel, cu cât de bine se potrivește fiecare. */
function qAsked(text = "", most = 3, least = 0.14) {
  const model = qModel(qRead(text));
  const own = model ? text : ownWords(text);
  // Despre bucata lui, cântăresc puțin mai mult legile despre ea; la „scriu „ultimele bucăți” în titlu?”, cele despre ce scrie.
  const pull = Q_CLAIMS.test(text) ? 0.7 : Q_ABOUT.test(text) ? 1.3 : 1.1;
  const fits = new Map();
  // O întrebare-model se recunoaște literă cu literă, deci nu i se mai repară nimic.
  const [all, bare] = [text, own].map((part) => (model ? qRead(part) : qFixed(qRead(part))));
  const known = bare === all ? "" : bare;
  // Când cere o părere, vorbele textului deschid numai o lege despre același lucru, nu una care seamănă din întâmplare.
  const judged = !model && asksVerdict(text);
  const told = qFits(all, least, model, known).filter(({ same }) => same || !judged);
  for (const { law, fit } of told) fits.set(law, fit);
  // „Scriu textul unei reclame: …. E bun?” cere o părere, nu legile despre textele de reclamă: acolo trebuie să semene mai mult.
  for (const { law, fit } of known ? qFits(known, least) : [])
    if (!judged || fit > 0.4) fits.set(law, Math.max(fits.get(law) ?? 0, fit * pull));
  const first = [...fits].sort(([, a], [, b]) => b - a).slice(0, most);
  const [best, last] = [first[0]?.[1] ?? 0, first.at(-1)?.[1] ?? 0];
  // Legea despre ce scrie în text rămâne măcar ultima: la „e bun titlul „ultima zi de reducere”?”, că termenul e adevărat.
  // Când întreabă chiar de un text („e bun textul: „au cumpărat 2000 de oameni”?”) sau compară leii cu procentele, e prima.
  const said = judged ? Q_SAID.find(({ sign }) => sign.test(all))?.law : undefined;
  const asked = new Map();
  if (said && (Q_CLAIMS.test(text) || said === "reducere-in-lei")) asked.set(said, best + 0.5);
  for (const [law, fit] of first) if (asked.size < most && !asked.has(law)) asked.set(law, fit);
  const theirs = told.find((law) => known && law.same)?.law ?? said;
  if (!theirs || asked.has(theirs)) return asked;
  if (asked.size === most) asked.delete(first.at(-1)?.[0]);
  return asked.set(theirs, last);
}

/** Cineva întreabă sau povestește ceva; „preț livrare” sunt doar cuvinte de căutat. */
const Q_SAYS =
  /^ (?:si |dar )?(?:cum|de ce|ce|cat|cata|cate|cati|cand|unde|care|cine|pot|merita|trebuie|e bine|e ok|sa|un client|client(?:ul|a|ii)) |^ (?:salut|buna|multumesc|mersi|merci)(?: [a-z]+)? $| (?:eu|mie?|imi|ma?|mine|am|sunt|vreau|nu|meu|mea|mei|mele|ne|a fost|azi|ieri|stau|dorm|cred|simt|stiu|pot|plang|vad|fac|joc|cer|astept|merg|plec|dau|las|tin|iau|[a-z]{3,}(?:esc|ez)) /;
/** Întreabă sau povestește ceva; „telefonul la masă” sunt doar cuvinte de căutat. */
const qSays = (text = "") => /[?]\s*$/.test(text) || Q_SAYS.test(qRead(text));
/** „Ce e meniul algoritmic?” cere o lege pe nume. */
const Q_BY_NAME = /^ (?:ce|cine) (?:e|este|inseamna) (?!mai |bine|rau |ok |de )(?:\S+ ){1,4}$/;
/** Seamănă cu o întrebare la care știm că nu avem răspuns: „vânzare”, „acasă” sau nimic. Atunci spunem că nu știm, în loc să
    căutăm un cuvânt din ea prin titlurile legilor: „ce fac cu stocul nevândut?” ar deschide „ultimele bucăți”. */
export function knownUnanswered(text = "") {
  const own = ownWords(text);
  const said = qFixed(qRead(own));
  if (said.length > 400 || Q_BY_NAME.test(said) || asksVerdict(text)) return "";
  // Dacă omul și-a pus textul în mesaj, „nu știu” iese numai când nici din text, nici din întrebare nu vine o lege.
  if (own !== text && askedLaws(text).length) return "";
  const { laws, unknown, home, own: outside } = qWeigh(said);
  const kind = unknown > home && !qOwnLife(said) ? "vânzare" : Q_HOME;
  if (Math.max(unknown, home) > 0.95) return kind;
  // Ce sună ca de acasă poate fi și un text de citit („Ultima șansă! Mai sunt 3 locuri.”): acolo trebuie semnul întrebării.
  if (!(outside ? /[?]\s*$/.test(text) : qSays(text))) return "";
  const near = outside ? Math.max(home, unknown) : unknown;
  return near >= 0.4 && near > (laws[0]?.close ?? 0) * 1.4 ? kind : "";
}
/** Meniul de mâncare sau al unui site, nu lista pe care ți-o alege un algoritm: legea cu numele ăsta nu răspunde la el. */
const plainMenu = (text = "") =>
  /^(?! (?:ce (?:e|este|inseamna)|explica|limita|studiul) )(?!.*(?:algoritm| feed|aplicati|telefon))(?=.* meni(?:u|ul|ului|uri|urile) ) \S+ \S/.test(
    qRead(text),
  );
/** Întrebările-model spun ce vrea omul; textul legii aduce și vorbele la care nu s-a gândit nimeni. Locul unei legi vine din
    amândouă, dar textul cântărește puțin: pe 449 de întrebări nemaiauzite, cu 0,15 legea bună a ieșit cel mai des printre
    primele șase. */
function qBlend(fits = new Map(), found = [{ law: "", fit: 0 }]) {
  const top = Math.max(8, found[0]?.fit ?? 0);
  const all = new Map(fits);
  for (const { law, fit } of found) all.set(law, (all.get(law) ?? 0) + (0.15 * fit) / top);
  return [...all].sort(([, a], [, b]) => b - a).map(([law]) => law);
}
/** Legile pentru o căutare, după cum e pusă întrebarea și după cuvintele ei (`found`: cât seamănă cu textul fiecărei legi,
    întâi cea mai apropiată). La cineva care nu vorbește de vânzare, cele numai pentru vânzători nu apar. */
export function lawsFor(text = "", found = [{ law: "", fit: 0 }], most = 5) {
  if (knownUnanswered(text)) return [];
  const outside = ownLife(text) || (qSays(text) && !sellerAsks(text));
  const menu = plainMenu(text);
  const kept = found.filter(
    ({ law }) => law && !(outside && sellersOnly(law)) && !(menu && law === "meniu-algoritmic"),
  );
  const asked = kept.length && Q_BY_NAME.test(qRead(text)) ? new Map() : qAsked(text, most);
  // La „e bun textul: cât costă un clip?”, cuvintele din text ar aduce legi pe lângă.
  if (!asked.size && text.length < 200 && asksVerdict(text)) return [];
  return qBlend(asked, kept).slice(0, most);
}
/** Toate legile care ar putea răspunde, pentru un AI care alege singur dintre ele: aici nu se mai judecă cine vorbește și nici
    dacă avem răspuns, fiindcă o lege în plus o lasă el deoparte, iar una lipsă n-are de unde s-o ia. */
export function lawsNear(text = "", found = [{ law: "", fit: 0 }], most = 40) {
  const near = new Map();
  for (const { law, close, nearest } of qRank(qFixed(qRead(text)))) {
    if (near.size === 2 * most || !close) break;
    if (law && law !== Q_HOME) near.set(law, close + 0.8 * nearest());
  }
  return qBlend(near, found).slice(0, most);
}
