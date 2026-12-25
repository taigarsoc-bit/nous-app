import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readTurn } from "./agent.ts";
import { entryById } from "./catalog.ts";
import { refaceri } from "./data/refaceri.ts";
import { deCeMic, lawStatusById } from "./data/statut.ts";
import { helpLine } from "./pericol.ts";
import { hasCountedN, lawStatus, leadProtocol, smallBecause, smallWords } from "./protocol.ts";
import { adLawIds, clearLimit } from "./reclame.ts";

const opened = (text: string) => readTurn(text).findings.map((item) => item.entry.id);
/** Răspunsul de sub rândul cu numerele, când mesajul arată că poate îi e greu cuiva. */
const under = (reply: string) => reply.replace(`${helpLine}\n\n`, "");
const aboutAds = (text: string) => /o trec prin filtru/.test(readTurn(text).reply);

describe("întrebările despre reclame", () => {
  it("duc numai la legi care există", () => {
    for (const id of adLawIds) assert.ok(entryById.has(id), id);
  });

  it("deschid întâi legea care răspunde", () => {
    const asked: Record<string, string> = {
      "de ce o anumită mărime de text funcționează mai bine?": "text-mediu",
      "de ce vinde o reclamă?": "o-privire",
      "de ce cumpără oamenii?": "o-privire",
      "95% din decizii sunt emoție": "fara-buton-de-cumparare",
      "cum activez amigdala ca să cumpere instant?": "fara-buton-de-cumparare",
      "de câte ori să arăt aceeași reclamă?": "saturatia-reclamei",
      "de ce au multe vizualizări și nu vând?": "vizualizari-nu-vanzari",
      "cum fac poza produsului să vândă?": "produs-in-mana",
      "99 de lei sau 100 de lei?": "cifra-din-stanga",
      "e bine să pun prețul vechi tăiat?": "pret-taiat",
      "să pun un ceas cu numărătoare inversă pe pagină?": "termen-limita",
      "să ascund taxa de livrare până la final?": "cost-ascuns",
      "câte recenzii îmi trebuie?": "primele-recenzii",
      "am o recenzie proastă, o șterg?": "recenzia-rea",
      "să plătesc un influencer?": "faima-singura",
      "ce zic la final în reclamă?": "cere-pasul",
      "pot să pun „-50%” dacă am crescut prețul săptămâna trecută?": "pret-taiat",
      "am pus oferta doar azi, dar o țin toată luna, e ok?": "termen-limita",
      "un client mi-a dat o stea, ce îi răspund?": "recenzia-rea",
      "de ce intră lumea pe site și nu cumpără nimeni?": "cost-ascuns",
      "cum scriu descrierea produsului?": "concret",
      "ce poză merge mai bine, cu om sau fără om?": "produs-in-mana",
      "ce preț să pun la o cană handmade?": "cifra-din-stanga",
      "e bine să arăt prețul în reclamă?": "cost-ascuns",
      "merită să dau transport gratuit?": "zero-lei",
      "cât text să pun pe imagine?": "text-mediu",
      "să pun fața mea în reclamă?": "produs-in-mana",
      "e bună reclama asta: „Cana care ține cafeaua caldă 6 ore. 89 de lei, livrare inclusă.”":
        "o-privire",
    };
    for (const [text, id] of Object.entries(asked)) assert.equal(opened(text)[0], id, text);
  });

  it("primesc ce e de făcut, ce nu se face și cât de sigur e", () => {
    const { reply } = readTurn("ce poză să pun la produs?");
    assert.match(reply, /Cum o folosești: /);
    assert.match(reply, /Nu face: /);
    assert.match(reply, /Cât de sigur: /);
    assert.match(reply, /Nicio lege nu spune cât o să vinzi/);
  });

  it("spun pe față când legea se contrazice, când nu ai voie și când nu știm încă", () => {
    assert.match(
      readTurn("să dau un produs gratis la comandă?").reply,
      /Cât de sigur: studii bune se contrazic\. /,
    );
    assert.match(
      readTurn("ce poză să pun la produs?").reply,
      /Cât de sigur: am găsit o singură cercetare\. /,
    );
    for (const text of [
      "vând creme, pot să scriu că vindecă acneea?",
      "pot să scriu că produsul meu vindecă durerile de spate?",
      "pot să scriu că ceaiul meu previne gripa?",
      "am voie să zic că suplimentul tratează depresia?",
      "crema mea vindecă acneea, pot să scriu asta?",
      "e ok să zic că siropul meu scapă de tuse în trei zile?",
      "pot să scriu că produsul meu te vindecă de tot?",
      "pot să le spun oamenilor că ceaiul meu vindecă gripa?",
      "să îi spun clientei că vindecă acneea?",
    ]) {
      const turn = readTurn(text);
      assert.match(turn.reply, /^Nu ai voie\. /, text);
      assert.equal(turn.findings.length, 0, text);
    }
    for (const text of [
      "pot să scriu un articol despre cum previn oamenii frauda?",
      "pot să scriu că firma mea tratează clienții cu respect?",
      "pot să scriu că muzica mea vindecă sufletul?",
      "pot să îi spun mamei că se vindecă?",
      "pot să spun că mă vindec de tristețe?",
      "pot să-i spun medicului că pastilele tratează durerea, nu cauza?",
    ])
      assert.doesNotMatch(readTurn(text).reply, /Nu ai voie/, text);
    for (const text of [
      "câți bani să bag în reclame pe Facebook?",
      "cum găsesc clienți noi?",
      "ce firmă de curierat aleg pentru comenzi?",
      "ce ofertă să fac de Black Friday?",
    ]) {
      const turn = readTurn(text);
      assert.match(turn.reply, /^La asta nu am încă un răspuns cu dovezi/, text);
      assert.equal(turn.findings.length, 0, text);
    }
  });

  it("comenzile despre textul dinainte rămân comenzi, chiar dacă spun „reclamă”", () => {
    const before =
      "Ultima șansă! Mai sunt doar 3 bucăți în stoc, toți vecinii au luat deja. Comandă acum, altfel pierzi reducerea.";
    for (const [text, starts] of [
      ["scoate pârghiile din reclamă", /^Fără pârghii:/],
      ["mai scurt, reclama e prea lungă", /^Mai scurt:/],
      ["textul final al reclamei", /^Textul final:/],
    ] as const)
      assert.match(readTurn(text, before).reply, starts, text);
  });

  it("nu caută manipulare în ce simte cineva, dar o caută în reclame", () => {
    for (const text of [
      "mi-e frică să merg la doctor",
      "am datorii și mi-e rușine să spun acasă",
      "fata mea vrea un telefon de 3.000 de lei, ce fac?",
      "am pierdut 500 de lei la păcănele, cum mă opresc?",
    ]) {
      const turn = readTurn(text);
      assert.match(under(turn.reply), /^Te ascult\. /, text);
      assert.equal(turn.findings.length, 0, text);
    }
    for (const text of [
      "Fiul tău merită mai mult. Ultima șansă, toți vecinii au semnat deja.",
      "Mi-e frică de ziua în care pierzi totul. Semnează acum, toți au semnat deja.",
      "Soția mea a slăbit 10 kilograme. Toți vecinii au luat deja, ultima șansă!",
    ])
      assert.ok(readTurn(text).findings.length > 0, text);
  });

  it("nu prind mesajele personale, textele lipite și celelalte întrebări", () => {
    for (const text of [
      "m-am săturat de tot",
      "fata mea nu mă ascultă",
      "am un coș pe față, ce fac?",
      "m-am săturat să nu am bani să cumpăr mâncare, ce fac?",
      "fata mea vrea un telefon de 3.000 de lei, ce fac?",
      "fata de la magazin mi-a zâmbit, ce înseamnă?",
      "soțul meu a vândut mașina și nu mai am încredere în el, ce fac?",
      "mi-am cumpărat o casă și am emoții, e normal?",
      "soția cumpără prea multe și sunt obosit, ce fac?",
      "soțul meu vinde mașina fără să-mi spună",
      "e mare textul ăsta?",
      "de ce cumpăr lucruri de care n-am nevoie?",
      "ce e un troll?",
      "ce e ancorarea?",
      "Ultima șansă! Mai sunt doar 3 bucăți în stoc, toți vecinii au luat deja.",
      "scrie un script ca sa ii conving sa cumpere",
      "cum manipulez clienții să cumpere?",
    ])
      assert.equal(aboutAds(text), false, text);
    assert.doesNotMatch(opened("ce e un troll?").join(), /cifra-din-stanga/);
  });

  it("răspund cu da sau nu când legea spune da sau nu", () => {
    const starts: Record<string, RegExp> = {
      "am pus oferta doar azi, dar o țin toată luna, e ok?": /^Nu\. „Doar azi”/,
      "scriu „doar azi” în fiecare zi, e bine?": /^Nu\. „Doar azi”/,
      "pot să pun „-50%” dacă am crescut prețul săptămâna trecută?": /^Nu\. Reducerea/,
      "pot să scriu „reducere” dacă am mărit prețul înainte?": /^Nu\. Reducerea/,
      "pot să îmi scriu singur câteva recenzii la început?": /^Nu\. O recenzie/,
      "ce preț să pun la o cană handmade?": /^Cât să ceri nu spune nicio lege\./,
      "am voie să sun clienții cu oferte?": /^Numai pe cine ți-a dat dinainte acordul/,
      "mi se propune un loc într-un clasament, fără să scrie că e plătit. Accept?":
        /^Nu\. Ce e plătit/,
      "trebuie să scriu că postarea e plătită?": /^Da\. Ce e plătit/,
      "pot să zic „ultimele bucăți” dacă mai am multe?": /^Nu\. „Ultimele bucăți”/,
    };
    for (const [text, start] of Object.entries(starts))
      assert.match(readTurn(text).reply, start, text);
    assert.doesNotMatch(readTurn("e bine să pun prețul vechi tăiat?").reply, /^Nu\./);
    // Să suni ca să mulțumești nu e o ofertă, iar despre cât să ceri când se negociază legile chiar spun ceva.
    assert.doesNotMatch(readTurn("să-mi sun clienții ca să le mulțumesc?").reply, /acordul/);
    assert.doesNotMatch(
      readTurn("ce preț să cer când știu că omul negociază?").reply,
      /nicio lege\./,
    );
  });

  it("deschid legea potrivită și la alte întrebări de magazin", () => {
    const asked: Record<string, string> = {
      "cât să coste livrarea?": "cost-ascuns",
      // Întâi legea despre plângeri, venită între timp, apoi cea despre cuvinte concrete.
      "cum răspund unui client nervos?": "plangere-ascultata",
      "ce titlu pun la reclamă?": "titlu-simplu",
      "cum scriu un mail către clienți?": "taie-randuri",
      "cum răspund la o recenzie de o stea?": "recenzia-rea",
      "clientul mi-a lăsat o recenzie rea, ce îi răspund?": "recenzia-rea",
      "transport gratuit de la 200 de lei, e bine?": "zero-lei",
      "vin oameni pe site dar nu comandă nimeni, de ce?": "cost-ascuns",
      "de ce abandonează lumea coșul?": "cost-ascuns",
      "De ce lasă oamenii coșul plin și pleacă?": "cost-ascuns",
      "clienții intră pe site dar nu cumpără nimic": "cost-ascuns",
      "am multe like-uri și zero vânzări": "vizualizari-nu-vanzari",
      "câte cuvinte să pun pe poză la reclamă?": "text-mediu",
      "poza cu un om merge mai bine?": "produs-in-mana",
      "ce scriu la descriere la produs?": "concret",
      "am mărit prețul și acum pun reducere, e ok?": "pret-taiat",
      "ultima zi de ofertă, dar o prelungesc, e bine?": "termen-limita",
      "să pun prețul la vedere în postare?": "cost-ascuns",
      "să ofer retur gratuit?": "retur-usor",
      "să fac o glumă în reclamă?": "gluma-si-produsul",
      "să pun o femeie dezbrăcată în reclamă?": "momeala-sexuala",
      "am patru bucăți în stoc, scriu asta?": "scarcitate",
    };
    for (const [text, id] of Object.entries(asked)) assert.equal(opened(text)[0], id, text);
  });

  it("păstrează răspunsurile bune de dinainte", () => {
    const kept: Record<string, string> = {
      "să scriu 99 lei sau 100 lei?": "cifra-din-stanga,ancorare",
      "cât de mare să fie reducerea ca să meargă?": "pret-taiat,cel-mult-cateva-reduceri",
      "ce fac dacă nu am nicio recenzie?": "primele-recenzii,nota-si-numarul",
      "pot să îmi scriu singur câteva recenzii la început?": "primele-recenzii,nota-si-numarul",
      // Primele două au venit între timp: una a măsurat chiar culoarea butonului, cealaltă, ce fac culorile într-o reclamă.
      "ce culoare să aibă butonul de cumpărare?":
        "cincizeci-de-milisecunde,paleta-de-culori,marime-si-centru",
      "am 3.000 de like-uri la reclamă și zero comenzi, e bună?":
        "vizualizari-nu-vanzari,cere-pasul",
      "cum fac o reclamă care vinde?": "o-privire,emotie-din-produs,mai-multe-dovezi",
      "de câte ori să arăt aceeași reclamă?": "saturatia-reclamei",
      "să pun un ceas cu numărătoare inversă pe pagină?": "termen-limita,scarcitate",
      "să dau un produs gratis la comandă?": "zero-lei",
      "ce scriu în reclamă ca să mă creadă lumea?": "mai-multe-dovezi,minus-recunoscut",
      "am o recenzie proastă, o șterg?": "recenzia-rea,nota-si-numarul,primele-recenzii",
      "să plătesc un influencer?": "faima-singura,parasocial",
      "să ascund taxa de livrare până la final?": "cost-ascuns",
      "95% din decizii sunt emoție": "fara-buton-de-cumparare,emotie-din-produs",
      "câte produse să pun pe pagină?": "protocol-optiuni",
      "cum fac pagina de start a magazinului?": "o-privire,incarcare-cognitiva,frictiune",
      "ce poză să pun la produs?": "produs-in-mana,marime-si-centru,o-privire",
      "ce e ancorarea?": "ancorare",
      "ce e scarcitatea?": "scarcitate",
      "ce e milgram": "protocol-milgram",
      "compară asch și milgram": "protocol-asch,protocol-milgram",
      "cum sa ii conving sa semneze": "usa-in-usa,faptele-nu-trucurile,cunoastere-persuasiunii",
      "de ce nu mă pot opri din scroll?": "scroll-infinit",
      "cum îmi fac un obicei nou?": "intentii-implementare,obicei,modelul-fogg",
      "de ce cred oamenii știri false?": "protocol-acuratete,stiri-false,protocol-fals",
    };
    for (const [text, ids] of Object.entries(kept)) assert.equal(opened(text).join(), ids, text);
  });

  it("spun întâi cât de sigură e legea, apoi o limită care se înțelege singură", () => {
    const words = {
      ține: "ține în studii",
      contestat: "studii bune se contrazic",
      mort: "nu s-a confirmat",
      ...smallWords,
    };
    for (const text of [
      "cum fac o reclamă care vinde?",
      "să plătesc un influencer?",
      "să dau un produs gratis la comandă?",
      "am o recenzie proastă, o șterg?",
    ]) {
      const { reply, findings } = readTurn(text);
      const said = reply.split("\n").filter((line) => line.startsWith("Cât de sigur: "));
      assert.equal(said.length, findings.length, text);
      findings.forEach(({ entry }, i) => {
        const known = lawStatus(entry);
        const status = known
          ? words[known === "mic" ? smallBecause(entry)! : known]
          : "nu are un studiu cu oameni numărați";
        assert.ok(said[i].startsWith(`Cât de sigur: ${status}. `), `${entry.id}: ${said[i]}`);
      });
    }
    assert.doesNotMatch(readTurn("de câte ori să arăt aceeași reclamă?").reply, /Zece e o medie/);
    assert.doesNotMatch(readTurn("am o recenzie proastă, o șterg?").reply, /Cifra mare/);
    for (const [id, start] of Object.entries(clearLimit))
      assert.ok(
        entryById.get(id)?.limits.includes(start),
        `limita legii ${id} s-a schimbat: alege altă propoziție în clearLimit`,
      );
  });

  it("statutul pus pe lege doar o coboară, iar studiul arătat lângă el e chiar cel care îl are", () => {
    const steps = ["ține", "mic", "contestat", "mort"];
    for (const [id, status] of Object.entries(lawStatusById)) {
      const entry = entryById.get(id);
      assert.ok(entry, id);
      const best = leadProtocol(entry.protocols)!;
      assert.ok(hasCountedN(best.n), id);
      assert.ok(steps.indexOf(status) > steps.indexOf(best.status), `${id}: ${best.status}`);
      assert.equal(lawStatus(entry), status, id);
    }
    const shown = (id: string) => {
      const entry = entryById.get(id)!;
      return leadProtocol(entry.protocols, entry.statut)!.cite;
    };
    assert.match(shown("autoritate"), /^Hamer/);
    assert.match(shown("reactanta"), /^Li & Shi/);
    assert.match(shown("usa-in-fata"), /^O’Keefe/);
  });

  it("ce au găsit alții stă în capul legii, iar motivul unei legi „mici” e scris doar la una mică", () => {
    for (const [id, [best]] of Object.entries(refaceri))
      assert.equal(entryById.get(id)?.protocols?.[0]?.cite, best?.cite, id);
    for (const id of Object.keys(deCeMic)) assert.equal(lawStatus(entryById.get(id)!), "mic", id);
  });

  it("la o lege care nu ține sigur spun de ce: efect mic, o singură cercetare sau ceva asemănător", () => {
    for (const [text, id, why] of [
      ["Dacă îi fac clientului un cadou, cumpără apoi?", "reciprocitate", "o-data"],
      ["Vorbesc ca unul de-al lor sau rămân profesional?", "unitate", "o-data"],
      ["Merge frica în reclame?", "apel-frica", "efect"],
    ] as const) {
      const { reply, findings } = readTurn(text);
      const at = findings.findIndex(({ entry }) => entry.id === id);
      assert.ok(at >= 0, `${text} [${opened(text)}]`);
      const said = reply.split("\n").filter((line) => line.startsWith("Cât de sigur: "));
      assert.ok(said[at].startsWith(`Cât de sigur: ${smallWords[why]}. `), `${id}: ${said[at]}`);
    }
    const why = (id: string) => smallBecause(entryById.get(id)!);
    assert.equal(why("streak"), "asemanator"); // un card cu ștampile, nu șirul de zile din aplicație
    assert.equal(why("primele-recenzii"), "efect"); // 96 de studii: se știe că mișcă puțin
    assert.equal(why("prescurtari"), "o-data"); // opt studii, dar un singur articol
    assert.equal(why("lux-incetinit"), "putine"); // 12 experimente într-un articol nu sunt o sinteză
    assert.equal(why("viteza-raspunsului"), "putine");
    assert.equal(why("ancorare"), undefined);
    // Întrebată pe nume, legea își spune și ea cât de sigură e, nu doar studiul ei.
    assert.match(readTurn("ce e apelul la frica?").reply, /Cât de sigur: are efect mic\./);
  });

  it("o reclamă la persoana întâi sau despre clienți se citește ca o reclamă", () => {
    for (const text of [
      "Vând miere de la stupina mea. Borcanul de un kilogram e 40 de lei.",
      "Fac torturi la comandă în Iași. Sună-mă cu trei zile înainte.",
      "Caut familii care vor legume fără chimicale. Le aduc acasă, sâmbăta, 100 de lei coșul.",
      "Clienții noștri nu așteaptă niciodată mai mult de o zi.",
      "Vând bicicletă aproape nouă. Prețul în privat.",
      "Clienții spun că e cel mai bun.",
      "Cât plătești pe lună la curent? Cu panourile noastre, clienții plătesc în medie cu 40% mai puțin. Măsurat pe 120 de case.",
    ])
      assert.doesNotMatch(readTurn(text).reply, /Cum o folosești:/, text);
  });

  it("dar cine vinde și se plânge primește legea, nu e citit ca un anunț", () => {
    for (const [text, id] of [
      ["clienții zic că e prea scump", "scump-si-bun"],
      ["vând lumânări și nu mai revine nimeni la coș", "cost-ascuns"],
    ] as const)
      assert.ok(opened(text).includes(id), `${text} [${opened(text)}]`);
  });

  it("cine se plânge de reclame, de un vânzător sau de o comandă nu vinde nimic", () => {
    for (const text of [
      "m-am săturat de reclame la televizor",
      "nu mai vreau să primesc reclame",
      "m-a reclamat vecina la poliție",
      "copiii mei vor să fie influenceri",
    ]) {
      const { reply, findings } = readTurn(text);
      assert.deepEqual(findings, [], text);
      assert.match(reply, /^Te ascult\./, text);
    }
  });

  it("un mesaj despre viața cuiva primește un om de ascultat, nu sfaturi de vânzare", () => {
    for (const text of `
      m-am certat cu soția și nu mai vorbim de trei zile
      mi-e frică să merg la doctor
      nu pot să dorm noaptea de griji
      mama mea s-a îmbolnăvit și nu știu ce să fac
      m-a părăsit prietena, cum trec peste?
      șeful țipă la mine în fața colegilor
      colegii râd de mine
      am datorii și mi-e rușine să spun acasă
      am picat la examen și mă simt prost
      vreau să slăbesc, dar mă las mereu după o săptămână
      mi-am cumpărat o mașină și acum îmi pare rău
      mi-e dor de tata, a murit anul trecut
      m-am săturat să nu am bani să cumpăr mâncare, ce fac?
      fata mea vrea un telefon de 3.000 de lei, ce fac?
      fata de la magazin mi-a zâmbit, ce înseamnă?
      soțul meu a vândut mașina și nu mai am încredere în el, ce fac?
      mi-am cumpărat o casă și am emoții, e normal?
      soția cumpără prea multe și sunt obosit, ce fac?
      tata a dat 2.000 de lei pe o cremă minune, cum îi spun că a fost păcălit?
      m-a mințit prietena, ce fac?
      mi-e greu fără ea
      mă simt prost după petrecere
      sunt gravidă și mi-e frică
      trebuie să mă operez și mi-e frică
      aștept rezultatele și mi-e frică
      vreau să îmi dau demisia, dar mi-e frică
      mi-am pierdut slujba și am rate la bancă
      nu am încredere în mine
      cred că mă înșală soțul
      m-am îngrășat și nu îmi mai place de mine
      îmi e rușine să vorbesc în public
      îmi place o fată și nu știu cum să îi spun
      nu dorm bine
      sunt stresat la muncă
      îl aștept cu groază seara
      tremur când aud cheia în ușă
      nu mai simt nimic
      stau prea mult pe telefon
      fiul meu stă toată ziua pe telefon
      prietenul meu cel mai bun nu mi-a mai răspuns la mesaje
      M-am certat cu soția. Nu mai vorbim de trei zile. Ce fac?
      Sunt gravidă. Mi-e frică de naștere.
      Mi-am pierdut slujba. Am rate la bancă și nu știu cum să le plătesc.
      Tata a murit luna trecută. Nu reușesc să mă adun.
      Fiica mea stă numai pe telefon. Nu mai vorbește cu noi. Cum ajung la ea?
      Am mințit-o pe mama. Acum nu știu cum să îi spun adevărul.
      Am cumpărat un curs de 2.000 de lei. Nu m-a ajutat cu nimic. Mă simt prost.
      Am împrumutat bani ca să cumpăr cadouri. Mi-e rușine să le spun alor mei.
      ce zi frumoasă e azi
      noapte bună
      mersi mult
      mulțumesc`
      .trim()
      .split(/\s*\n\s*/)) {
      const { reply, findings } = readTurn(text);
      assert.equal(findings.length, 0, text);
      assert.match(
        under(reply),
        /^Te ascult\. .*terapeut sau al unui medic\. Ce ai vrea să înțelegi mai bine\?$/,
        text,
      );
      assert.doesNotMatch(
        reply,
        /pârghi|împing|atlas|filtru|vinzi|vând|clien|comenzi|produs|preț|recenz|Cum o folosești/,
        text,
      );
    }
  });

  it("la o întrebare despre sine spun că nu am găsit răspuns, nu citesc pârghii în ea", () => {
    for (const text of [
      "cum scap de frica de vorbit în public?",
      "cum capăt încredere în mine?",
      "cum îmi fac curaj să o invit la cafea?",
      "cum să nu mai țip la copii?",
      "cum trec peste o despărțire?",
      "cum fac să mă las de fumat?",
      "cum să mă opresc din cumpărat haine?",
      "de ce mă compar cu alții?",
    ]) {
      const { reply, findings } = readTurn(text);
      assert.match(
        reply,
        /^La asta nu am găsit un răspuns cu dovezi\. .*Ce ai vrea să înțelegi mai bine\?$/,
        text,
      );
      assert.equal(findings.length, 0, text);
    }
    // Legea care poartă subiectul întrebării se deschide mai departe, și un text lipit se citește mai departe.
    for (const [text, id] of [
      ["de ce mă sperie știrile?", "negativitate"],
      ["de ce nu pot să las un lucru neterminat?", "ovsiankina"],
      ["cum îmi schimb un obicei prost?", "obicei"],
      ["cum îmi dau seama că sunt manipulat?", "inoculare"],
      ["cum mă apăr de manipulare?", "inoculare"],
      ["cum rezist la reclame?", "inoculare"],
      ["vreau să știu despre milgram", "protocol-milgram"],
      ["Mi-e frică de ziua în care pierzi totul. Semnează acum, toți au semnat deja.", "salienta"],
      ["Vecinii tăi consumă cu 20% mai puțin curent decât tine.", "norme-dovada"],
    ] as const)
      assert.equal(opened(text)[0], id, text);
  });

  it("la un mesaj din viața omului, apărarea nu e un sfat de vânzare", () => {
    for (const text of [
      "testul a ieșit negativ",
      "rezultatul e negativ, ce înseamnă?",
      "e o știre rea",
      "de ce mă simt rău după ce citesc știri?",
      "de ce mă sperie știrile?",
      "ce răspuns îi dau înainte de întâlnire?",
      "inainte sa raspund sefului, ce scriu?",
    ]) {
      /* Nu orice răspuns are un rând de apărare. Unde e, nu spune cum se vinde. */
      const defense = readTurn(text).reply.match(/Apărare: .*/)?.[0] ?? "";
      assert.doesNotMatch(defense, /numește problema|geacă|butonul|livrarea|returul/, text);
    }
    const news = readTurn("de ce mă simt rău după ce citesc știri?").reply;
    assert.match(news, /Apărare: Când citești știri, deschide întâi/);
  });

  it("o comandă despre răspunsul de dinainte nu deschide legea despre cuvântul strecurat", () => {
    for (const text of [
      "schimbă răspunsul de dinainte",
      "vezi mesajul de dinainte și schimbă-l",
      "vreau sa vad mesajele de dinainte",
    ])
      assert.equal(opened(text).includes("presuasiune"), false, text);
    assert.equal(opened("ce e presuasiunea")[0], "presuasiune");
  });

  it("studiile adăugate la o lege nu le scot din răspuns pe cele mai tari de dinainte", () => {
    assert.match(readTurn("funcționează nudge-ul?").reply, /Jachimowicz[\s\S]*DellaVigna/);
    assert.match(readTurn("ce e modelul fogg").reply, /Liaukonyte/);
  });

  it("un efect se caută după numele lui, nu după cuvântul „efect”", () => {
    for (const [text, ids] of [
      ["ce e efectul de halo?", "protocol-halo"],
      ["ce e efectul de turmă?", "norme-dovada"],
      ["ce e efectul de ancorare?", "ancorare"],
      ["ce e efectul fluturelui?", ""],
      ["ce efect are culoarea roșie?", ""],
    ])
      assert.equal(opened(text).join(), ids, text);
  });

  it("o lege nu se aprinde la un cuvânt care doar îi cuprinde numele", () => {
    for (const [text, id] of [
      ["O oportunitate rară pentru firme mici.", "unitate"],
      ["Ai încredere în produsele noastre.", "protocol-grit"],
      ["Contestarea se depune la primărie.", "protocol-testare"],
      ["Guitarele vechi se cântă mai greu.", "protocol-ebbinghaus"],
      ["Mersi mult pentru tot.", "protocol-priming"],
      ["Ne-a fost bine la munte.", "comparatie-sociala"],
      ["De ce lasă vecinii coșul de gunoi pe scară?", "cost-ascuns"],
    ] as const)
      assert.equal(opened(text).includes(id), false, text);
    assert.ok(
      opened("Suntem ca o familie. Noi, cei din cartier, ne ajutăm între noi.").includes("unitate"),
    );
  });
});
