import type { Entry } from "@/lib/nous/types";

// Magazinul pe care îl vezi și îl atingi: mirosul, atingerea, coada, raftul, ordinea dintre preț și produs.
export const batchStore: Entry[] = [
  {
    id: "intaietatea-meniului",
    domain: "strategie",
    node: "acc",
    title:
      "Produsul mutat primul în listă s-a comandat mai des; o categorie întreagă mutată prima, nu",
    kicker:
      "Schmidtke et al., Psychology & Marketing, 2019 · Reinholdsson et al., Journal of Consumer Behaviour, 2023",
    summary:
      "La ecranele de comandă dintr-un lanț de restaurante, o băutură mutată de pe locul trei pe primul s-a vândut cu 30% mai mult. Cea mutată de pe primul loc pe ultimul a scăzut cu 7%. Într-o cafenea, felurile de la capetele listei s-au comandat ceva mai des decât atunci când stăteau la mijloc. Dar când alt lanț a mutat prima o categorie întreagă, cea vegetariană, partea ei din vânzări n-a crescut deloc.",
    mechanism:
      "Între lucruri care seamănă, mulți iau probabil prima variantă destul de bună și nu mai compară. Când omul știe deja ce fel de mâncare vrea, locul din listă doar îl duce mai repede la ea. E o bănuială: autorii studiului din cafenea scriu că n-au o explicație mulțumitoare.",
    substrate:
      "S-au numărat comenzi adevărate, din casa de marcat și din ecrane. Nu s-a măsurat unde s-au uitat oamenii.",
    evidence:
      "Schmidtke, Watson, Roberts și Vlaev, Psychology & Marketing, 2019, 36:964–970 (am citit rezumatul și prezentări): 622 de restaurante din Regatul Unit, douăsprezece săptămâni înainte și douăsprezece după; 511 au intrat în calcul. Băutura fără zahăr: de la 1.043 la 1.360 de vânzări pe restaurant; cea cu zahăr: de la 4.558 la 4.213. N-am găsit pomenit un grup de restaurante lăsate neschimbate. Dayan și Bar-Hillel, 2011, 6:333–342, citit: pe hârtie, 240 de oameni, 56% dintre alegeri au căzut pe variantă când stătea la capăt; într-o cafenea din Tel Aviv, 951 de comenzi, 55%. Andersson și Nelander, Games, 2021, 12:2, citit pe secțiuni: cantină universitară din Suedia, 50 de zile trase la sorți, 7.968 de prânzuri; cu felul vegetarian primul, partea cărnii a scăzut cu 11%, dar creșterea felului vegetarian n-a fost sigură. Reinholdsson și colab., Journal of Consumer Behaviour, 2023, 22:557–568, citit pe secțiuni: 136 de restaurante din Suedia, zile trase la sorți, 346.081 de vânzări. Categoria vegetariană mutată de pe locul șase pe primul: mai mulți au intrat prin ea, dar din totalul vânzărilor a rămas la 18%, exact ca în zilele obișnuite.",
    signature: "„Îl iau pe primul, că pare bun.”",
    recognize:
      "Citește meniul sau lista de servicii ca un om grăbit. Ce e scris al patrulea din opt? Dacă acolo stă tocmai ce faci cel mai bine, l-ai ascuns.",
    design:
      "În fiecare categorie, pune primul felul sau serviciul pe care l-ai recomanda unui prieten, nu pe cel mai vechi. Schimbă ordinea între lucruri care seamănă: ce suc, ce plăcintă, ce pachet. Nu te aștepta ca mutarea unei categorii întregi să schimbe ce vrea omul. La mijloc merg variantele cerute oricum pe nume. Pe site și în meniul trimis pe WhatsApp e la fel de ușor de schimbat. Într-un clip cu mai multe produse, începe cu cel mai potrivit; pentru clip e presupunerea noastră. Proba: în zile trase la sorți, un produs stă primul sau la mijloc, la același preț; după patru săptămâni numeri bucățile.",
    refuse:
      "Nu pune primul un produs scump sau pe cale să expire și nu-l numi „recomandat” dacă nu l-ai recomanda. Locul întâi plătit de un furnizor se spune.",
    limits:
      "Creșterea mare vine de la două băuturi care seamănă și dintr-o comparație cu săptămânile dinainte, care poate prinde și sezonul. Unde s-a tras la sorți, efectul a fost mai mic sau zero. Despre ultimul loc studiile nu se potrivesc: în cafenea a ajutat, la ecrane băutura mutată la urmă a scăzut, dar ea venea de pe primul loc. E altceva decât ținutul minte și altceva decât privirea pe o poză, unde mijlocul câștigă.",
    tags: ["schmidtke", "bar-hillel", "nelander", "meniul restaurantului"],
    related: [
      "eticheta-savuroasa",
      "marime-si-centru",
      "pozitie-seriala",
      "pachetul-mediu",
      "arhitectura-alegerii",
      "cele-mai-cerute",
    ],
    protocols: [
      {
        cite: "Schmidtke et al., Psychology & Marketing, 2019",
        n: "622 de restaurante din Regatul Unit, 12 săptămâni înainte și 12 după",
        result:
          "Băutura mutată de pe locul trei pe primul s-a vândut cu 30% mai mult; cea mutată de pe primul pe ultimul, cu 7% mai puțin. Fără un grup de comparație pomenit.",
        status: "mic",
      },
      {
        cite: "Dayan & Bar-Hillel, Judgment and Decision Making, 2011",
        n: "240 de oameni pe hârtie și 951 de comenzi într-o cafenea",
        result:
          "Același fel, pus la capătul categoriei, a luat 55–56% din alegeri, față de 44–45% când stătea la mijloc.",
        status: "mic",
      },
      {
        cite: "Reinholdsson et al., Journal of Consumer Behaviour, 2023",
        n: "346.081 de vânzări în 136 de restaurante din Suedia",
        result:
          "Categoria vegetariană mutată prima n-a schimbat partea ei din vânzări: 18%, ca în zilele obișnuite. Îndemnul că „are gust bun” le-a dus la 19,8%.",
        status: "mic",
      },
    ],
  },
  {
    id: "eticheta-savuroasa",
    domain: "strategie",
    node: "ins",
    title: "Leguma cu un nume care spune gustul s-a luat mai des decât cea lăudată că e sănătoasă",
    kicker:
      "Turnwald et al., Psychological Science, 2019 · Reinholdsson et al., Journal of Consumer Behaviour, 2023",
    summary:
      "La cinci cantine de universitate din SUA, aceeași legumă s-a luat cu 29% mai des când eticheta vorbea despre gust decât când vorbea despre sănătate. Față de numele simplu, câștigul a fost de 14%. La cantina cu rețetele cele mai slabe, eticheta n-a ajutat. Într-un lanț din Suedia, un rând pe ecran despre gustul bun a mers și el împreună cu mai multe comenzi vegetariene.",
    mechanism:
      "Pare că omul alege mâncarea după cât de bună crede că va fi, iar eticheta îi dă o părere înainte de prima înghițitură. Așteptarea unui gust bun a explicat alegerea în probele de pe internet. Dacă mâncarea nu e bună, eticheta probabil nu mai are ce apăra.",
    substrate:
      "S-a numărat câți oameni și-au pus leguma în farfurie, iar la o cantină s-a și cântărit cât au luat și cât au aruncat.",
    evidence:
      "Turnwald și colab., Psychological Science, 2019, 30:1603–1615, citit pe secțiuni: planul scris dinainte, 137.842 de decizii, 185 de zile, 24 de feluri de legume; eticheta se trăgea la sorți pe zile. Gust față de sănătate: 0,46 abateri standard [0,27; 0,66]. Gust față de numele simplu: 0,25 [0,03; 0,48], deci sigur la limită. Numele simplu față de sănătate: diferență nesigură. La cantina unde s-a cântărit, oamenii au luat mai mult și n-au aruncat mai mult. În patru cantine efectul a fost 0,59; în a cincea, cu rețetele notate cel mai slab, nimic (−0,10 [−0,58; 0,38]). În probele pe internet, cuvintele elegante, cele vag frumoase și lista de ingrediente au mers mai slab decât gustul. Alte două echipe. Gavrieli și colab., BMC Public Health, 2022, 22:2229, citit pe secțiuni: patru cantine de firmă; cu nume atrăgătoare s-a luat cu 7% mai mult în grame, la limită (p = 0,087), iar câștigul a venit doar din Chicago și Sydney, nu și din São Paulo sau Singapore. Reinholdsson și colab., Journal of Consumer Behaviour, 2023, 22:557–568, citit pe secțiuni: 136 de restaurante din Suedia, 346.081 de vânzări. În cele două zile cu rândul „opțiunea verde are gust bun”, vânzările vegetariene au fost 19,8%, față de 18%. Una dintre zile a fost și foarte aglomerată, deci autorii cer prudență.",
    signature: "„Dovlecei la cuptor cu usturoi rumenit? Pune-mi și mie.”",
    recognize:
      "Acoperă prețul și citește doar numele. Îți dă poftă, sau îți spune doar că e „light”, „fit”, „premium”?",
    design:
      "Scrie gustul și felul în care e gătit: „morcovi copți cu miere și cimbru”, nu „morcovi, sursă de vitamina A” și nici „morcovi premium”. Într-un meniu, schimbă întâi trei nume. Pe eticheta unui borcan, pune gustul mare și folosul mic. Într-o reclamă sau într-un clip, spune ce simți la prima mușcătură, apoi arată mâncarea. La săpunuri, cafea sau ceai încearcă același lucru; acolo e presupunerea noastră. Proba: o zi cu numele simplu, o zi cu numele care spune gustul, trase la sorți, două săptămâni, și numeri porțiile.",
    refuse:
      "Nu scrie „rumenit în unt” la ce e făcut în ulei și nu numi „de casă” ce vine congelat. Numele care promite ce nu e în farfurie e o minciună despre produs.",
    limits:
      "Legume și mâncare vegetariană. Articolul nu spune dacă studenții plăteau fiecare legumă în parte. Câștigul față de numele simplu e mic și sigur la limită. A apărut doar unde se vorbește engleză; în România n-am găsit niciun test. Studiile mai vechi despre nume frumoase la morcovi, care circulă și azi, au alt autor, iar unul a fost retras: vezi „Studii celebre despre cât mâncăm și cât cumpărăm au fost retrase”.",
    tags: ["turnwald", "crum", "denumirea felului", "legume"],
    related: [
      "laborator-retras",
      "cuvant-cu-gust",
      "concret",
      "intaietatea-meniului",
      "denumire-graitoare",
      "emotie-din-produs",
    ],
    protocols: [
      {
        cite: "Turnwald et al., Psychological Science, 2019",
        n: "137.842 de decizii la cinci cantine, 185 de zile",
        result:
          "Eticheta despre gust: legumele luate cu 29% mai des decât cu eticheta despre sănătate și cu 14% mai des decât cu numele simplu. La cantina cu rețetele cele mai slabe, nimic.",
        status: "ține",
      },
      {
        cite: "Reinholdsson et al., Journal of Consumer Behaviour, 2023",
        n: "346.081 de vânzări în 136 de restaurante din Suedia",
        result:
          "Categoria vegetariană mutată prima n-a schimbat partea ei din vânzări: 18%, ca în zilele obișnuite. Îndemnul că „are gust bun” le-a dus la 19,8%.",
        status: "mic",
      },
      {
        cite: "Gavrieli et al., BMC Public Health, 2022",
        n: "patru cantine de firmă din patru țări, 12 feluri de mâncare",
        result:
          "Cu nume atrăgătoare, cu 7% mai mult în grame pe farfurie, la limita siguranței (p = 0,087). Câștigul a apărut doar în Chicago și Sydney.",
        status: "mic",
      },
    ],
  },
  {
    id: "laborator-retras",
    domain: "strategie",
    node: "pfc",
    title: "Studii celebre despre cât mâncăm și cât cumpărăm au fost retrase",
    kicker: "Brian Wansink, Universitatea Cornell; retrageri în 2017 și 2018",
    summary:
      "„Nu merge flămând la cumpărături”, „din boluri mari mănânci mai mult”, „spune-le copiilor morcovi cu vedere de raze X”: trei studii celebre din spatele acestor sfaturi au fost retrase de reviste. Autorul conducea un laborator vestit despre mâncare, iar universitatea a scris că nu poate garanta rezultatele. Un sfat poate fi adevărat și așa, dar trebuie arătat de altcineva. La porțiile mari s-a arătat.",
    mechanism:
      "Ideile erau ușor de povestit, se potriveau cu ce credeam deja și veneau cu o cifră exactă. De aceea probabil au rămas în cărți și în cursuri după ce studiile au căzut: povestea se repetă, retragerea nu.",
    substrate:
      "Nu e un efect măsurat aici, ci soarta unor articole: am căutat fiecare titlu în PubMed și am văzut nota „retras”.",
    evidence:
      "PubMed arată douăsprezece articole ale lui Brian Wansink cu nota „retras” (căutarea noastră); presa numără mai multe, fiindcă nu toate revistele sunt acolo. Printre ele: „Fattening Fasting”, JAMA Internal Medicine, 2013, despre clienții flămânzi; „Super Bowls”, JAMA, 2005, despre bolurile mari; „Attractive names sustain increased vegetable intake in schools”, Preventive Medicine, 2012, despre morcovii cu nume haios, cu 147 și 1.017 copii, retras în 2018; „Can branding improve school lunches?”, 2012; „Meal size, not body size”, 2006; „The joy of cooking too much”, 2009. Șase au fost retrase deodată din revistele JAMA, în septembrie 2018 (Retraction Watch): Universitatea Cornell a spus că n-are acces la datele originale și nu poate garanta rezultatele, iar mai apoi că autorul a avut o purtare științifică greșită. Studiul lui din 2001 despre etichetele descriptive din meniuri nu apare ca retras în registrul Crossref; l-am găsit doar ca titlu și nu ne sprijinim pe el.",
    signature: "„S-a demonstrat că, dacă mergi flămând, cumperi mai mult.”",
    recognize:
      "Un sfat despre farfurii, porții, foame sau nume de mâncare, spus cu „un studiu de la Cornell arată”. Caută titlul în PubMed: dacă e retras, scrie sus, cu litere mari.",
    design:
      "Înainte să pui o cifră într-un clip, pe un site sau într-o ofertă, caută studiul după titlu și uită-te dacă scrie „retracted”. Durează un minut. Dacă îl ai deja într-o postare, corecteaz-o pe față: „am spus asta, studiul a fost retras”. Pentru un creator, povestea retragerii e ea însăși un subiect bun: ce credeam, cine a verificat, ce rămâne. Pentru numele din meniu folosește studiul mare și mai nou despre gust. Sfaturile sunt ale noastre.",
    refuse:
      "Nu folosi mai departe cifra fiindcă „sună bine”. Nici invers: nu spune că tot ce s-a scris despre mâncare e fals.",
    limits:
      "Retras nu înseamnă dovedit pe dos. O sinteză Cochrane din 2015 (am citit rezumatul), cu 58 de studii și 6.603 oameni, găsește că din porții, pachete și vase mai mari se mănâncă mai mult; n-am verificat câte dintre ele sunt ale aceluiași autor. N-am citit articolele retrase întregi, doar notele și rezumatele. Alte lucrări ale lui au doar corecturi sau n-au nicio notă.",
    tags: ["wansink", "cornell", "retragere", "studiu retras"],
    related: [
      "eticheta-savuroasa",
      "trucuri-retestate",
      "protocol-replicare",
      "procente-nascocite",
      "influenta-continua",
    ],
    protocols: [
      {
        cite: "Wansink et al., Preventive Medicine, 2012 (retras în 2018)",
        n: "147 și 1.017 copii, după articolul retras",
        result:
          "Spunea că numele haioase îi fac pe copii să mănânce mai multe legume. Articolul a fost retras.",
        status: "mort",
      },
    ],
  },
  {
    id: "pragul-livrarii",
    domain: "strategie",
    node: "str",
    title: "Livrarea gratuită aduce comenzi; câștigul depinde de prag și de adaos",
    kicker:
      "Shehu, Papies & Neslin, Journal of Marketing Research, 2020 · Hirche, Gijsenberg & Bijmolt, 2021",
    summary:
      "La un magazin online mare, cei care au primit livrare gratuită au cumpărat ceva mai des, dar au și trimis mai mult înapoi. Cu retururile și livrarea plătite de firmă, câștigul a ieșit puțin mai mic. La alt magazin, livrarea gratuită doar de la 20 de euro în sus a adus mult mai multe comenzi, iar autorii au socotit că la un adaos obișnuit firma câștigă. Coșul mediu n-a crescut.",
    mechanism:
      "Omul pare să simtă livrarea gratuită ca pe o plasă: dacă nu-i place, a riscat mai puțin. De aceea probabil încearcă și ce ar fi lăsat deoparte. La prag, unii completează coșul cu lucruri de care oricum aveau nevoie, deci comanda de mai târziu doar vine mai devreme.",
    substrate:
      "S-au numărat comenzi, bani și retururi adevărate. Motivul, adică riscul mai mic, s-a cerut în răspunsuri la întrebări.",
    evidence:
      "Shehu, Papies și Neslin, Journal of Marketing Research, 2020, 57:640–658, citit pe secțiuni: 760.395 de clienți trași la sorți; 40,4% au cumpărat cu un cod de livrare gratuită, 39,7% fără. Partea returnată: 33,7% față de 33,3%. Din datele de zi cu zi, unde promoția era anunțată tare, au socotit comenzi cu 11% mai mari în total și un profit cu 0,7% mai mic. Hirche, Gijsenberg și Bijmolt, Universitatea din Groningen, 2021 (lucrare netrecută prin revistă, citită pe secțiuni): 26,21 milioane de comenzi, înainte și după ce taxa fixă a devenit 2,95 euro și gratuit de la 20 de euro. Unde taxa a scăzut, comenzi cu 43,6% mai multe; unde a crescut, nicio schimbare sigură. În simularea lor, pragul câștigă aproape mereu în fața taxei fixe; pierde la un adaos de cel mult 37,5% din preț și un retur care costă 12 euro. Ngwe și Chen, Harvard, 2018 (am citit prezentarea universității): când un magazin de haine din Filipine a trecut de la gratuit pentru toți la gratuit de la o sumă, coșurile au crescut cu 9,4%, comenzile au scăzut cu 6,4%, iar câștigul din marfă a fost mai mare. Lewis, Singh și Fay, Marketing Science, 2006, 25:51–64 (am citit rezumatul): la alt magazin, și gratuitul, și pragul au ieșit pe minus.",
    signature: "„Mai pun o cremă de 15 lei, să nu plătesc livrarea.”",
    recognize:
      "Uită-te la comenzile aflate cu puțin peste prag. Dacă sunt pline de lucruri mărunte și ieftine, pragul lucrează. Dacă aproape toate erau oricum peste prag, dai livrarea degeaba.",
    design:
      "Între gratuit pentru toți și gratuit de la o sumă, începe cu suma. Fă socoteala pe hârtie: cât îți rămâne din comanda de la prag după curier și după un retur din câteva. Dacă ieși pe minus, ridică pragul. Un punct de pornire gândit de noi: puțin peste coșul obișnuit de acum. Pune lângă coș cât mai lipsește: „mai ai 22 de lei până la livrare gratuită”, și propune ceva folosit des; la magazinul cu 20 de euro, ce s-a adăugat așa s-a returnat mai rar. În reclamă, spune pragul întreg: „livrare gratuită de la 200 de lei”. Proba: patru săptămâni cu un prag, patru cu altul, și compari banii rămași după curier și retururi, nu numărul de comenzi.",
    refuse:
      "Nu scrie „livrare gratuită” cu pragul ascuns într-o notă și nu umfla prețurile ca să acoperi curierul.",
    limits:
      "Magazine mari; la unul mic, curierul costă altfel. Studiile nu se potrivesc la câștig, fiindcă fiecare are alt adaos și alte retururi. În testul tras la sorți, câștigul a fost mic, iar oferta era spusă doar într-un catalog. Un test tras la sorți între două praguri n-am găsit; cifrele care circulă vin de la firme care vând unelte de testat.",
    tags: ["shehu", "neslin", "bijmolt", "transport gratuit", "prag de livrare"],
    related: [
      "retur-usor",
      "zero-lei",
      "cost-ascuns",
      "taxe-desprinse",
      "pachet-din-cosuri",
      "reducere-in-lei",
    ],
    protocols: [
      {
        cite: "Shehu, Papies & Neslin, Journal of Marketing Research, 2020",
        n: "760.395 de clienți ai unui magazin online, trași la sorți",
        result:
          "Cu livrare gratuită au cumpărat 40,4%, față de 39,7%, și au returnat puțin mai mult. În socoteala autorilor, profitul a scăzut cu 0,7%.",
        status: "ține",
      },
      {
        cite: "Hirche, Gijsenberg & Bijmolt, Universitatea din Groningen, 2021",
        n: "26,21 milioane de comenzi de la 3,81 milioane de clienți, înainte și după schimbare",
        result:
          "Gratuit de la 20 de euro: cu 43,6% mai multe comenzi unde taxa a scăzut, coș mediu neschimbat. În simulare, câștig mai mare decât cu taxă fixă, la un adaos obișnuit.",
        status: "mic",
      },
      {
        cite: "Ngwe & Chen, Harvard Business School, 2018",
        n: "peste două milioane de comenzi la un magazin de haine, 2012–2016",
        result:
          "De la gratuit pentru toți la gratuit de la o sumă: coșuri cu 9,4% mai mari, cu 6,4% mai puține comenzi, câștig mai mare din marfă.",
        status: "mic",
      },
    ],
  },
  {
    id: "obol-atasat",
    domain: "strategie",
    node: "str",
    title: "O donație legată de produs aduce, în medie, câteva procente în plus la vânzări",
    kicker:
      "Schamp et al., Journal of Marketing Research, 2024 · Dubé, Luo & Fang, Marketing Science, 2017",
    summary:
      "Pe raft, produsele care dădeau o parte din preț unei cauze s-au vândut cu 4,9% mai bine pe săptămână, în medie. Pe eBay, aceleași obiecte au luat cu 6% mai mult când o parte din bani mergea la o organizație. Într-un test prin SMS, cu bilete de film, oferta cu donație a vândut aproape dublu. Dar o donație pusă lângă o reducere mare a scăzut vânzările, iar una pe care n-o vede nimeni nu ajută.",
    mechanism:
      "Omul simte probabil că a făcut un bine cumpărând ceva ce voia oricum. La o reducere mare, sentimentul acesta pare să se strice: nu mai știe dacă a fost bun sau doar a prins un chilipir. În test, cei cu reducere mare și donație mare au spus chiar ei că se simt mai puțin bine cu alegerea lor.",
    substrate:
      "S-au numărat vânzări din magazine, bilete cumpărate și prețuri la care s-au încheiat licitații. Sentimentul plăcut s-a cerut în chestionare.",
    evidence:
      "Schamp, Heitmann, Peers și Leeflang, Journal of Marketing Research, 2024, 61:955–974 (am citit rezumatul și prezentarea Asociației Americane de Marketing): opt ani, 63 de campanii, 20 de categorii; în medie 11 săptămâni și 3,2% din preț. După campanie, vânzările n-au căzut. O reducere de 10% pusă deodată a ridicat efectul cu 6,64%. Cât de bine se potrivește cauza cu produsul contează puțin, spun autorii. Andrews, Luo, Fang și Aspara, Journal of Marketing, 2014, 78(6):120–142, citit pe secțiuni: SMS-uri trase la sorți în China. La 11.794 de oameni, 9,1% au cumpărat cu donație și 4,8% fără; la 5.828, 5,5% și 2,3%. Donația a ajutat cel mai mult lângă o reducere de 30%, mai puțin lângă una de 50%. Dubé, Luo și Fang, Marketing Science, 2017, 36:161–186 (am citit rezumatul și două prezentări ale Universității din Chicago): peste 40.000 de oameni, 21 de oferte; reducerile mari împreună cu donații au vândut mai puțin. Elfenbein și McManus, American Economic Journal: Economic Policy, 2010, 2:28–60, citit pe secțiuni: 2.433 de licitații eBay; cu 5% mai mult când se dona o zecime și cu 7% când se dona tot. O sinteză din 2023, cu 237 de studii (am citit rezumatul), găsește un efect slab pe comportament (d = 0,283); cel mai mult contează cât de vizibilă e donația.",
    signature: "„Dacă tot iau unul, îl iau pe ăsta, că dau și la spital.”",
    recognize:
      "Uită-te la etichetă de la doi metri. Se vede donația? Scrie cât și cui? Dacă scrie doar „susținem o cauză”, omul n-are ce crede.",
    design:
      "Spune trei lucruri scurte: cât, cui și unde se vede dovada. „5 lei din fiecare pachet merg la adăpostul din oraș. În ianuarie arătăm chitanța.” Pune-le mari, lângă preț și în primele secunde ale reclamei, nu jos pe pachet. Alege: ori donație cu preț întreg sau cu o reducere mică, ori lichidare fără donație. Nu pierde săptămâni căutând cauza perfect potrivită cu marfa: în studii potrivirea a contat puțin. După campanie, filmează predarea banilor. Proba: aceeași reclamă cu și fără rândul despre donație, și numeri comenzile.",
    refuse:
      "Nu anunța o donație pe care n-ai făcut-o, nu ascunde un plafon și nu scrie „o parte din încasări” fără să spui cât. Nu folosi poza unui om bolnav fără acordul lui.",
    limits:
      "Pe raft câștigul mediu e mic, iar campaniile diferă mult între ele. Dublarea vine dintr-un singur fel de ofertă: bilete de film, prin SMS, în China; testul care a găsit scăderea e tot acolo, cu doi dintre aceiași autori. Pe eBay vânzătorii n-au fost trași la sorți. Studiile sunt cu firme mari sau cu platforme; la un magazin mic nu știm. Cifrele nu spun nici dacă organizația a ieșit mai câștigată.",
    tags: ["schamp", "elfenbein", "aspara", "scop caritabil"],
    related: [
      "o-singura-fata",
      "reducere-in-lei",
      "cel-mult-cateva-reduceri",
      "grandstanding",
      "rasplatire-cedata",
      "zero-lei",
    ],
    protocols: [
      {
        cite: "Schamp, Heitmann, Peers & Leeflang, Journal of Marketing Research, 2024",
        n: "63 de campanii din 20 de categorii, opt ani de vânzări",
        result:
          "Vânzări săptămânale cu 4,9% mai mari, în medie, cu o donație de 3,2% din preț. Fără scădere după campanie.",
        status: "ține",
      },
      {
        cite: "Andrews, Luo, Fang & Aspara, Journal of Marketing, 2014",
        n: "peste 17.000 de oameni care au primit SMS-uri, trași la sorți",
        result:
          "Cu donație au cumpărat bilete 9,1%, fără donație 4,8%. Efectul a fost cel mai mare lângă o reducere potrivită, nu lângă una uriașă.",
        status: "ține",
      },
      {
        cite: "Dubé, Luo & Fang, Marketing Science, 2017",
        n: "peste 40.000 de oameni care au primit SMS-uri, 21 de oferte trase la sorți",
        result:
          "Reducerea singură și donația singură au adus vânzări. Reducerea mare împreună cu donația le-a scăzut.",
        status: "mic",
      },
    ],
  },
  {
    id: "sirul-descurajant",
    domain: "strategie",
    node: "acc",
    title: "Omul pare să judece coada după cât e de lungă, prea puțin după cât de repede merge",
    kicker:
      "Lu, Musalem, Olivares & Schilkrut, Management Science, 2013 · Buell, Management Science, 2020",
    summary:
      "La raionul de mezeluri al unui supermarket, oamenii par să fi judecat așteptarea după câți văd la rând, prea puțin după câți vânzători servesc. O coadă scurtă n-a micșorat cumpărăturile. De la vreo 15 oameni, partea celor care cumpără a scăzut de la 30% la 27%. Alt studiu arată că cel mai greu îi e celui care stă ultimul: aproape toți cei care și-au schimbat rândul erau ultimii.",
    mechanism:
      "Numărul de capete se vede dintr-o privire, viteza trebuie urmărită. Probabil de aceea ia omul lungimea drept timp. Câțiva oameni la rând pot spune și „aici e bun”, dar autorii nu sunt siguri. Iar cel de la coadă n-are pe nimeni în spate față de care să se simtă mai aproape.",
    substrate:
      "La supermarket, camere au numărat oamenii de la rând, iar cardurile de fidelitate au arătat cine a cumpărat. La ultimul loc s-au numărat plecările și notele de mulțumire.",
    evidence:
      "Lu, Musalem, Olivares și Schilkrut, Management Science, 2013, 59:1743–1763 (citită pe secțiuni o variantă de lucru din 2011): 284.709 cumpărături ale 13.103 clienți cu card și numărătoarea din imagini la fiecare 30 de minute. Între zero și cinci oameni la rând, șansa de cumpărare a crescut puțin. La 15 sau mai mulți a coborât de la 30% la 27%, adică vânzări mai mici cu 10%. De la 5 la 10 oameni, clientul s-a purtat ca la o scumpire de 3,22%; de la 10 la 15, ca la una de 8,26%. Cei mai atenți la preț au fost mai răbdători. Autorii trag concluzia că un singur rând lung, pentru mai mulți vânzători, poate goni oameni chiar dacă merge la fel de repede. Buell, Management Science, 2020, 67:1430–1452 (am citit rezumatul și prezentarea Harvard): 286 de cumpărători urmăriți la un magazin cu cinci case; din 71 care și-au schimbat rândul, 67 erau ultimii. În patru studii pe internet, cine stătea ultimul era mai nemulțumit și pleca mai des, iar cine schimba rândul aștepta, în medie, cu 57 de secunde mai mult. Când nu se vedea că e ultimul, diferența dispărea.",
    signature: "„Vai, ce coadă! Las’ că vin mâine.”",
    recognize:
      "Intră în propriul magazin la ora de vârf și numără capetele din ușă. Apoi cronometrează cât stă un om. Dacă sunt zece la rând, dar se așteaptă patru minute, coada arată mai rău decât e.",
    design:
      "Arată viteza, nu doar rândul: „acum durează cam 4 minute” sau „doi vânzători la mezeluri”. Fă două rânduri scurte la vedere în locul unuia lung, dacă ai loc; în calculele autorilor se așteaptă puțin mai mult așa, dar pleacă mai puțini. Dă bon de ordine și lasă omul să se plimbe. Celui care tocmai a ajuns ultimul spune-i ceva imediat: „vă iau comanda de acum”. În mesaje și pe site, în loc de „avem multe comenzi”, scrie ziua plecării. Un clip cu coada ta la ușă poate arăta că ești căutat, dar pune lângă ea și cât se stă. Doar rândul împărțit iese din calculele studiului; restul sunt idei ale noastre. Proba: o săptămână cu timpul scris, una fără, și numeri câți pleacă din rând.",
    refuse:
      "Nu ține oamenii la ușă ca să faci coadă de decor și nu plăti figuranți. Nu scrie un timp mai mic decât cel adevărat.",
    limits:
      "Un singur supermarket mare și un raion la care se poate renunța ușor. Sunt date observate, nu trase la sorți, deci la cozi lungi puteau fi și alte motive. Unde n-ai de ales, ca la farmacie, probabil se renunță mai rar. Se spune că o coadă lungă atrage lume: într-o cafenea, 206 clienți, cine a așteptat mai mult a și cheltuit ceva mai mult (Munichor și Cooke, Frontiers in Psychology, 2022), dar tot date observate, iar acolo nu pleca nimeni din rând.",
    tags: ["musalem", "olivares", "casa de marcat", "ora de varf"],
    related: [
      "asteptare-anuntata",
      "culise-operationale",
      "latenta-paginii",
      "norme-dovada",
      "viteza-raspunsului",
    ],
    protocols: [
      {
        cite: "Lu, Musalem, Olivares & Schilkrut, Management Science, 2013",
        n: "284.709 cumpărături ale 13.103 clienți cu card",
        result:
          "Cu 15 sau mai mulți oameni la rând, partea celor care cumpără a scăzut de la 30% la 27%. A contat lungimea rândului, prea puțin viteza lui.",
        status: "mic",
      },
      {
        cite: "Buell, Management Science, 2020",
        n: "286 de cumpărători într-un magazin și patru studii pe internet",
        result:
          "Din 71 care și-au schimbat rândul, 67 erau ultimii. Pe internet, ultimul era mai nemulțumit și pleca mai des; când nu vedea că e ultimul, efectul dispărea.",
        status: "mic",
      },
    ],
  },
  {
    id: "asteptare-anuntata",
    domain: "strategie",
    node: "ins",
    title: "Un minut în plus la timpul anunțat n-a crescut renunțările; două sau trei, da",
    kicker: "Yu, Zhang & Zhou, Management Science, 2022",
    summary:
      "La o aplicație de curse, peste 1,4 milioane de curse au primit la sorți un timp de așteptare anunțat mai scurt, normal sau mai lung, deși se aștepta la fel. Un minut în plus n-a schimbat câți renunță. Trei minute în plus, opt în loc de cinci, au crescut renunțările cu aproape o cincime.",
    mechanism:
      "Două lucruri par să tragă în părți opuse: cifra mare sperie, dar fiecare scădere a ei arată că lucrurile se mișcă. La diferențe mici se anulează. La diferențe mari câștigă spaima de la început.",
    substrate:
      "S-au numărat cursele la care oamenii au renunțat în timp ce așteptau. În studiul mai vechi, la telefon, oamenii au ghicit cât au așteptat și au dat note.",
    evidence:
      "Yu, Zhang și Zhou, Management Science, 2022, 68:5745–5757 (am citit rezumatul): 1.425.745 de curse trase la sorți în trei grupe egale; așteptarea adevărată nu diferea. Patru minute anunțate în loc de două: șansa de renunțare mai mare cu 6,2%. Cinci în loc de trei: 14,1%. Opt în loc de cinci: 19,6%. Un timp anunțat mai scurt a avut efect asemănător, pe dos. Antonides, Verhoef și van Aalst, Journal of Consumer Psychology, 2002, 12:193–202 (am citit rezumatul): la o linie telefonică, cine a aflat cât are de așteptat a supraestimat mai puțin timpul, dar a fost și mai supărat pentru fiecare clipă simțită ca așteptare. Yu, Allon și Bassamboo, Management Science, 2021, 67:7417–7437 (am citit rezumatul): la două centre de apel ale unei bănci din Israel, de la 90 de secunde în sus oamenii simțeau întârzierea ca pe o pierdere, anunțați sau nu; după calculele autorilor, anunțarea timpului tot ajuta.",
    signature: "„Zicea opt minute. Lasă, iau altul.”",
    recognize:
      "Întreabă-te ce știe acum omul care așteaptă: o cifră, un „în curând” sau nimic? Și dacă a primit o cifră, vede că scade?",
    design:
      "Dă din start timpul la care te ții de obicei, apoi spune fiecare pas: „mai sunt doi în fața ta”, „a plecat spre tine”. Pe pagina de livrare scrie „vineri sau sâmbătă”, nu „2–7 zile”, dacă poți. Pe WhatsApp: „îți scriu până la 14”, și scrie-i. Într-un clip lung, arată cât mai e până la rezultat: „pasul trei din cinci”. La colete și la clipuri e presupunerea noastră. Proba: notează o lună timpul promis și cel adevărat; dacă greșești mai des de o dată din zece, schimbă promisiunea.",
    refuse:
      "Nu anunța un timp mai scurt decât știi, deși studiul arată că mai puțini renunță pe loc. Omul așteaptă la fel și află că l-ai păcălit.",
    limits:
      "Minute, nu zile: la un colet nu știm. S-a numărat cine renunță la cursa aceea, nu cine n-a mai revenit; rezumatul nu spune nimic despre asta. Am citit doar rezumatele. La telefon, informația a ajutat într-un fel și a stricat în altul.",
    tags: ["antonides", "verhoef", "bassamboo", "timp de livrare"],
    related: [
      "sirul-descurajant",
      "asimetria-sosirii",
      "cadenta-expedierii",
      "culise-operationale",
      "viteza-raspunsului",
      "nu-stim-sigur",
    ],
    protocols: [
      {
        cite: "Yu, Zhang & Zhou, Management Science, 2022",
        n: "1.425.745 de curse, trase la sorți în trei grupe",
        result:
          "Un minut în plus în timpul anunțat n-a schimbat renunțările. Opt minute în loc de cinci le-au crescut cu 19,6%, deși se aștepta la fel.",
        status: "ține",
      },
    ],
  },
  {
    id: "parfum-ambiental",
    domain: "strategie",
    node: "ins",
    title: "Mirosul plăcut din magazin pare să ajute puțin, uneori deloc",
    kicker:
      "Roschk & Hosseinpour, Journal of Marketing, 2020 · McGrath, Aronow & Shotwell, SpringerPlus, 2016",
    summary:
      "O sinteză cu 671 de rezultate socotește că un miros plăcut ar crește cheltuielile cumpărătorilor cu 3% în medie, mai mult când se potrivește cu locul. Dar vestitul miros de ciocolată din librărie, refăcut în altă librărie timp de 31 de zile, n-a vândut sigur nimic în plus. Într-un mall, când comparația s-a făcut corect, mirosul n-a schimbat nici părerile, nici purtarea.",
    mechanism:
      "Un miros potrivit poate face locul mai plăcut sau poate aminti de produs. După sinteză, efectul e mai mult în gândire decât în sentiment. De ce iese uneori nimic nu e lămurit: fie efectul e mic, fie multe studii vechi n-au comparat zile sau oameni la fel.",
    substrate:
      "În sinteză sunt amestecate păreri, timp petrecut și bani. În librărie s-au numărat vânzările din casa de marcat; în mall, răspunsurile clienților la chestionar.",
    evidence:
      "Roschk și Hosseinpour, Journal of Marketing, 2020, 84(1):125–145 (am citit rezumatul și prezentarea autorilor): 671 de rezultate din 64 de lucrări, circa 15.000 de oameni. Răspunsuri mai bune cu 3–15%; cheltuieli cu 3% mai mari în medie și cu 23% în cel mai bun caz; autorii scriu că sunt posibile și efecte negative. Ajută mirosul potrivit locului, cunoscut și simplu, și mai mult la restaurante și saloane decât unde se vând lucruri; la fel găsește și o sinteză din 2024, cu 55 de lucrări (Fong și colab., am citit rezumatul). Rezumatul nu spune dacă s-a corectat pentru studiile nepublicate. McGrath, Aronow și Shotwell, SpringerPlus, 2016, 5:670, citit pe secțiuni: librărie cu cafenea din Canada, 31 de zile trase la sorți; 575 de dolari pe zi fără miros și 37 în plus cu miros (eroare 52), iar după corecția pentru zilele săptămânii, 3 (eroare 42). Studiul belgian de la care a pornit anunțase 5,07% în plus, în zece zile. Teller și Dennis, Journal of Marketing Management, 2011, 28:14–36 (am citit rezumatul): mall, clienți cu și fără miros, înainte și după; doar comparațiile făcute mai puțin riguros găseau un efect. De Groot, Frontiers in Psychology, 2021, citit pe secțiuni: 57 de clienți ai unui magazin cu haine purtate au cheltuit 10,36 euro la miros de rufe curate și 5,76 fără miros; la vanilie, nimic sigur; grupele au venit în zile diferite.",
    signature: "„Miroase a cozonac pe toată strada.”",
    recognize:
      "Întreabă un om care intră prima dată: „ce miroase aici?”. Dacă spune parfum, e prea tare. Dacă spune pâine, cafea sau rufe curate și asta vinzi, se potrivește.",
    design:
      "Lasă întâi mirosul adevărat să iasă: pâinea la cuptor aproape de ușă, cafeaua râșnită pe loc, săpunul scos din cutie. Scoate mirosurile rele înainte să cumperi parfum. Dacă tot încerci un difuzor, unul simplu, slab și potrivit cu marfa. Pe internet mirosul nu ajunge, dar îl poți spune într-un clip sau pe pagină: „se simte scorțișoara când rupi folia”; acolo e presupunerea noastră. Proba: douăzeci de zile, dai cu banul în fiecare dimineață dacă pornești difuzorul, și compari vânzările. Dacă diferența e cât de la o zi la alta, oprește abonamentul.",
    refuse:
      "Nu da cu miros de pâine proaspătă lângă pâine congelată. Nu parfuma tare un loc închis: unii oameni au migrene, astm sau alergii.",
    limits:
      "Sinteza și testele atente nu se potrivesc, deci nu promite nimănui un procent. Refacerea din librărie a fost făcută într-un magazin mic, cu cam 21 de clienți pe zi, și n-ar fi văzut un câștig mic. Studiul cu haine purtate are foarte puțini oameni. N-am găsit un test mare, pe multe magazine.",
    tags: ["roschk", "hosseinpour", "mirosul din magazin", "difuzor"],
    related: [
      "muzak-la-raft",
      "trucuri-retestate",
      "protocol-replicare",
      "cuvant-cu-gust",
      "blestemul-castigatorului",
    ],
    protocols: [
      {
        cite: "Roschk & Hosseinpour, Journal of Marketing, 2020",
        n: "circa 15.000 de oameni, în 64 de lucrări",
        result:
          "Un miros plăcut: răspunsuri mai bune cu 3–15%, cheltuieli cu 3% mai mari în medie și cu 23% în cel mai bun caz.",
        status: "contestat",
      },
      {
        cite: "McGrath, Aronow & Shotwell, SpringerPlus, 2016",
        n: "31 de zile trase la sorți într-o librărie, cam 21 de clienți pe zi",
        result:
          "Mirosul de ciocolată n-a schimbat sigur vânzările. Studiul de la care pornise anunțase 5% în plus.",
        status: "contestat",
      },
    ],
  },
  {
    id: "obarsia-marfii",
    domain: "strategie",
    node: "dmn",
    title: "„Făcut la noi” aduce un mic plus de preț, nu acoperă o diferență mare",
    kicker: "Kong & Rao, Marketing Science, 2021",
    summary:
      "Pe eBay, același obiect ieftin s-a vândut cu 28% mai scump când scria că e făcut în SUA, adică șapte cenți în plus. După ce au fost obligate să scoată mențiunea, trei din patru mărci au vândut mai puțin. Dar când un magazin a cerut cu 85% mai mult pentru varianta făcută în țară, n-a cumpărat-o nimeni din peste 25.000 de vizitatori.",
    mechanism:
      "Pentru unii, originea spune ceva despre calitate; pentru alții e un fel de a-i ajuta pe ai lor. În sondajul autorilor, cumpărătorii au spus că vor să sprijine firme și lucrători din țară. Sprijinul pare să aibă însă un preț dincolo de care omul alege pentru el.",
    substrate:
      "S-au măsurat prețuri plătite la licitații, vânzări săptămânale și comenzi. Motivele vin din răspunsuri la un sondaj.",
    evidence:
      "Kong și Rao, Marketing Science, 2021, 40:731–764 (am citit rezumatul, prezentarea Universității din Chicago și comunicatul revistei): circa 900 de folii de protecție vândute la licitație pe eBay, cu și fără „făcut în SUA”; preț mediu 26 de cenți, cu mențiune 7 cenți mai mult. Patru mărci cărora autoritatea americană le-a cerut să scoată mențiunea neadevărată: vânzări mai mici cu aproape 20% la niște vase de gătit, cu 6% și 2% la două lipiciuri; la a patra, doar o tendință. O parte mică dintre oameni a evitat chiar produsul american. După autori, plusul nu ajunge ca să merite mutarea fabricii. Testul cu diferența mare vine de la un vânzător de dușuri cu filtru, povestit de radioul public NPR în mai 2025: două săptămâni, 129 de dolari varianta din Asia și 239 cea americană; cam 600 de comenzi la zero. E un test de firmă, fără articol, și prețul s-a schimbat odată cu originea. O sinteză din 2022 (De Nisco și Oduro, 25.827 de răspunsuri, am citit rezumatul) găsește că țara mărcii mișcă mai ales intenția de cumpărare.",
    signature: "„Aș lua românesc, dacă n-ar fi dublu.”",
    recognize:
      "Întreabă trei clienți cât ar da în plus pentru varianta făcută aici, apoi pune-o la prețul acela. Diferența dintre ce spun și ce fac e tocmai ce voiai să afli.",
    design:
      "Dacă marfa e făcută aici, scrie-o mare și exact: satul, atelierul, omul. „Miere din Bucegi, de la 40 de stupi” spune mai mult decât un steag. Pune-o pe pagina produsului lângă preț, iar în clip arată locul, nu doar numele lui. Dacă ești puțin mai scump, spune și ce primește omul în plus: gust, reparație, livrare mâine. Dacă ești mult mai scump, vinde altceva decât originea. Exemplele sunt ale noastre. Proba: două anunțuri la fel, unul cu locul în titlu, aceleași zile, același preț.",
    refuse:
      "Nu scrie „produs românesc” pe ce e doar ambalat sau etichetat aici. Informația falsă despre originea geografică a produsului e practică înșelătoare: Directiva 2005/29/CE, articolul 6.",
    limits:
      "Date americane, pe un obiect de câțiva cenți: 28% nu se mută la un frigider. Mărcile care au scos mențiunea n-au fost trase la sorți. În România n-am găsit un test cu vânzări. La mâncare, unde originea spune și ceva despre gust sau prospețime, poate fi altfel.",
    tags: ["kong", "made in", "produs romanesc", "origine locala"],
    related: [
      "marcaj-artizanal",
      "unitate",
      "identitate-sociala",
      "pe-hartie-si-pe-bune",
      "scump-si-bun",
      "dorul-de-altadata",
    ],
    protocols: [
      {
        cite: "Kong & Rao, Marketing Science, 2021",
        n: "circa 900 de licitații pe eBay și vânzările a patru mărci",
        result:
          "Cu „făcut în SUA”, un obiect de 26 de cenți s-a vândut cu 7 cenți mai scump. Fără mențiune, trei mărci au pierdut 2%, 6% și aproape 20% din vânzări.",
        status: "mic",
      },
    ],
  },
  {
    id: "pipaitul-marfii",
    domain: "strategie",
    node: "ins",
    title: "Ce atingi pare mai „al tău”, dar nu e sigur că dai mai mulți bani pe el",
    kicker: "Peck & Shu, Journal of Consumer Research, 2009",
    summary:
      "Studenții care au putut atinge o cană sau o jucărie au simțit-o mai mult ca a lor și au spus că ar da pe ea 3,38 dolari, față de 2,73. Dar când au fost puși să cumpere cu adevărat, cei care doar o atinseseră au oferit exact cât ceilalți. Prețul a crescut doar la cine primise deja obiectul. Cine și-a închipuit un minut că îl are acasă a simțit cam la fel ca unul care l-a atins.",
    mechanism:
      "Pe un lucru pe care îl ții în mână îl controlezi, iar controlul seamănă cu a-l avea. Cercetătorii au găsit că sentimentul de „al meu” și plăcerea atingerii mergeau împreună cu prețul spus. La un lucru neplăcut la pipăit, „al meu” a crescut, plăcerea a scăzut, iar prețul a rămas pe loc. E explicația lor, sprijinită pe chestionare.",
    substrate:
      "Oamenii au dat note („simt că e al meu”) și au spus un preț. În unele probe prețul conta, fiindcă puteau pleca chiar cu obiectul. Nu s-au numărat vânzări din magazine.",
    evidence:
      "Peck și Shu, Journal of Consumer Research, 2009, 36:434–447, citit pe secțiuni: patru experimente cu studenți americani. Primul, 231 de oameni, cu un preț doar spus: sentimentul de „al meu” 3,36 din 7 cu atingere și 2,75 fără; cu un minut de imaginat, fără atingere, 3,73, iar prețul 3,59 dolari. Al treilea, 401 oameni, unde puteau pleca chiar cu obiectul: la cei care îl primiseră, prețul 2,77 cu atingere și 2,25 fără; la cei care trebuiau să-l cumpere, 1,59 în ambele grupe (comparația pe grupe e citită de noi din tabelul lor). Al patrulea, 334 de oameni, o pastă neplăcută la pipăit: 1,34 și 1,54, diferență nesigură. O repetare făcută de altă echipă n-am găsit. Peck și Childers, lucrare a Universității din Minnesota, citită pe secțiuni: 340 de clienți care luaseră piersici sau nectarine; cine a observat afișul „Simte prospețimea” cumpăra mai pe nepregătite decât cine nu l-a observat; la afișul „Vezi calitatea”, nu. Ringler, Sirianni, Gustafsson și Peck, Journal of Retailing, 2019, 95:186–203 (am citit rezumatul): când un angajat le-a cerut să nu atingă un produs, oamenii s-au simțit îngrădiți și au atins și cumpărat mai mult din restul magazinului.",
    signature: "„Ține-l puțin, să vezi ce ușor e.”",
    recognize:
      "Uită-te câte produse din magazin stau în spatele geamului, în folie sau prea sus. Pe acelea lumea le judecă doar după preț.",
    design:
      "Lasă marfa la îndemână ca omul s-o cunoască, nu fiindcă atingerea singură ar vinde. Scoate un exemplar din cutie, pune-l la înălțimea mâinii, cu un îndemn scurt: „Pipăie-l”. Alege pentru asta ce e plăcut: lemn, lână, un mâner bun. Ce e lipicios sau rece arată-l folosit. Pe internet, pune omul să și-l închipuie la el: „unde l-ai pune în bucătărie?”, iar într-un clip filmează o mână care îl întoarce încet. Pentru clip e presupunerea noastră. Proba: două săptămâni cu exemplarul scos și două fără, și numeri bucățile vândute din produsul acela.",
    refuse:
      "Nu băga produsul în mâna cuiva care a spus nu și nu-l face să se simtă dator fiindcă l-a atins. Nu interzice atingerea ca truc.",
    limits:
      "Obiecte de câțiva dolari, studenți, o echipă care apare în toate studiile de aici. Diferența e de zeci de cenți și a dispărut la cei care chiar aveau de cumpărat. La piersici s-a comparat cine a observat afișul, deci poate fi și altceva la mijloc. Un test cu vânzări numărate, cu și fără exemplar scos din cutie, n-am găsit.",
    tags: ["peck", "shu", "mostrar", "atinge produsul"],
    related: [
      "produs-in-mana",
      "protocol-ikea",
      "ambalaj-translucid",
      "reactanta",
      "aversiune-pierdere",
      "retur-usor",
    ],
    protocols: [
      {
        cite: "Peck & Shu, Journal of Consumer Research, 2009",
        n: "patru experimente cu 231, 71, 401 și 334 de studenți",
        result:
          "Cine a atins obiectul l-a simțit mai mult al lui și a spus 3,38 dolari în loc de 2,73. Unde se cumpăra cu adevărat, cei care nu-l aveau au oferit la fel, 1,59.",
        status: "mic",
      },
    ],
  },
  {
    id: "ambalaj-translucid",
    domain: "strategie",
    node: "ins",
    title: "Produsul văzut prin ambalaj e dorit mai mult, dar numai dacă arată bine",
    kicker: "Marckhgott, Kamleitner & Estes, International Journal of Research in Marketing, 2026",
    summary:
      "Puși să aleagă din ce pachet își primesc biscuitul, 61% dintre studenți l-au luat pe cel cu fereastră; la jeleuri, 80%. În șapte studii, produsul văzut prin ambalaj a plăcut mai mult, dar nu și când arăta urât sau când era pentru altcineva. O marcă de mâncare gata făcută a pierdut 30% din vânzări după ce și-a arătat leguma fiartă prin capac.",
    mechanism:
      "Autorii cred că ambalajul închis e o barieră, iar geamul o scoate: produsul pare deja puțin al tău. Altă explicație, din alt studiu, e încrederea: se vede că n-ai ce ascunde. Aceeași fereastră arată însă și un produs urât.",
    substrate:
      "Oamenii au ales sau au spus ce ar cumpăra, privind imagini; în două studii alegerea era pe bune, primeau sau puteau câștiga produsul. Vânzări apar doar în poveștile mărcilor care au pierdut.",
    evidence:
      "Marckhgott, Kamleitner și Estes, International Journal of Research in Marketing, 2026, 43:929–946 (varianta autorilor, citită pe secțiuni): șapte studii, 2.157 de oameni. Pentru ei înșiși, 78% au ales biscuiții cu fereastră; pentru altcineva, 55%, adică nicio preferință sigură. La un amestec de nuci, borcanul transparent a ridicat dorința de cumpărare; la o tocană, nu. Calderón, Chung și Seo, Foods, 2026, 15:4485 (am citit rezumatul): 63 de oameni, 15 pungi de morcovi desenate; fereastra care ocupa un sfert, jumătate sau trei sferturi din față a mers la fel, cea de 5–10% mai slab. Yu și colab., Foods, 2025, 14:3893 (am citit rezumatul): trei experimente cu ceai la sticlă, dorință mai mare la ambalajul transparent, legată de încredere. Pe dos: Vilnai-Yavetz și Koren, 2013, povestit în sinteza lui Simmonds și Spence, Food Quality and Preference, 2016, 62:340–351 (citită pe secțiuni): vânzări cu 30% mai mici, iar clienții întrebați găseau noul pachet mai urât și de calitate mai slabă. Aceeași sinteză pomenește, după un ziar, o marcă de mezeluri care a pierdut vânzări când și-a schimbat capacul roșu cu unul transparent: clienții nu mai găseau pachetul.",
    signature: "„Vreau să văd ce iau.”",
    recognize:
      "Pune produsul scos din pachet lângă pachet și întreabă pe cineva care îl atrage. Dacă alege pachetul, nu-i face fereastră.",
    design:
      "Biscuiți, nuci, săpun, jucării, haine: arată-le printr-o fereastră de cel puțin un sfert din față. Tocană, paste cu sos, praf: pune o poză cu farfuria gata și lasă pachetul închis. Dacă schimbi ambalajul, păstrează culoarea după care te găsește lumea pe raft. Pe pagina produsului, a doua poză să fie produsul scos din cutie, iar într-un clip desfă pachetul în primele secunde; acestea sunt ideile noastre. Proba: jumătate de raft cu fereastră, jumătate fără, două săptămâni, apoi schimbi locurile.",
    refuse:
      "Nu pune bucățile frumoase doar în dreptul ferestrei și nu folosi folie colorată ca să pară carnea mai proaspătă.",
    limits:
      "Aproape totul e pe imagini, cu studenți sau oameni plătiți pe internet; vânzări numărate după o schimbare avem doar din povești cu mărci care au pierdut. Celelalte studii noi le-am citit în rezumat. Lumina poate strica uleiul, laptele sau condimentele, iar asta contează mai mult decât fereastra.",
    tags: ["kamleitner", "calderon", "ambalaj transparent", "fereastra pachetului"],
    related: [
      "pipaitul-marfii",
      "armonia-produsului",
      "muchii-curbe",
      "produs-in-mana",
      "minus-recunoscut",
    ],
    protocols: [
      {
        cite: "Marckhgott, Kamleitner & Estes, International Journal of Research in Marketing, 2026",
        n: "2.157 de oameni, în șapte studii",
        result:
          "Biscuiții cu fereastră au fost aleși de 61%, jeleurile de 80%. Când produsul arăta urât sau era pentru altcineva, avantajul a dispărut.",
        status: "mic",
      },
      {
        cite: "Calderón, Chung & Seo, Foods, 2026",
        n: "63 de oameni, 15 pungi desenate",
        result:
          "Fereastra de un sfert, jumătate sau trei sferturi din față a mers la fel. Cea de 5–10% a scăzut dorința de cumpărare.",
        status: "mic",
      },
    ],
  },
  {
    id: "etape-fotografiate",
    domain: "strategie",
    node: "pfc",
    title: "Pozele cu pașii de la mijloc sunt crezute mai mult decât „înainte și după”",
    kicker:
      "Cian, Longoni & Krishna, Journal of Marketing Research, 2020 · refăcut de Data Colada, 2020",
    summary:
      "O reclamă care arată și etapele dintre început și sfârșit pare mai de crezut decât una cu două poze. Altă echipă a refăcut testul de două ori, cu peste 1.500 de oameni, și i-a ieșit la fel. Nu e vorba de mai multe poze: șase poze, cu trei oameni „înainte și după”, au fost și ele mai puțin crezute decât șirul cu pași. Când omul vrea un rezultat pe loc, pașii strică.",
    mechanism:
      "Pașii îl lasă pe om să-și închipuie cum se ajunge acolo, iar ce poți urmări pare cu putință. Două poze cer un salt pe credință. La un spray de nas, aceiași pași par să spună „durează”.",
    substrate:
      "Oamenii au dat note: cât de crezută și cât de convingătoare e reclama. Într-o probă de pe stradă au semnat o listă de susținere. Nu s-au numărat vânzări.",
    evidence:
      "Cian, Longoni și Krishna, Journal of Marketing Research, 2020, 57:489–508 (am citit rezumatul și prezentările a două instituții): mai multe studii, cu slăbit, albirea dinților, păr și mesaje despre alcool. Avantajul a slăbit când oamenii aveau mintea ocupată și s-a întors când voiau un rezultat rapid și se putea. Refacerea: Data Colada, nota 94, decembrie 2020, citită: planul scris dinainte, materialele autorilor, 761 și 769 de oameni plătiți, pe internet. Față de două poze: d = 0,32 și 0,49 (în original 0,51). Față de șase poze cu trei oameni: 0,26 și 0,27 (în original 0,69). S-a refăcut un singur studiu, reclama la un program de slăbit, și doar cât e de crezută.",
    signature: "„După două săptămâni arăta așa, după o lună așa.”",
    recognize:
      "Uită-te la „înainte și după” și numără ce lipsește. Dacă între cele două poze ai putea pune orice poveste, privitorul o pune pe cea cu trucajul.",
    design:
      "Fotografiază pe drum, din același loc și pe aceeași lumină: ziua 1, ziua 10, ziua 30, ziua 60, cu data scrisă. Merge la o renovare, la tapițerie curățată, la o grădină, la ten. Într-un clip arată trei-patru etape scurte, nu doar tăietura. Pe pagina produsului pune șirul de poze sub promisiune. Dacă produsul lucrează pe loc, cum e un scos de pete, rămâi la două poze sau filmează fără tăietură. Exemplele, în afară de cele din studii, sunt ale noastre. Proba: aceeași reclamă cu două poze și cu patru, și numeri comenzile.",
    refuse:
      "Nu face etapele din aceeași poză trecută prin filtre sau prin AI și nu amesteca oameni. Informația falsă despre rezultatele la care te poți aștepta de la un produs e practică înșelătoare: Directiva 2005/29/CE, articolul 6.",
    limits:
      "Crezută nu înseamnă vândută. Refacerea e a unei singure reclame. Diferența e moderată: d între 0,26 și 0,49. Verifică întâi dacă rețeaua și domeniul tău lasă poze „înainte și după”, mai ales la sănătate și la slăbit. Dacă pașii arată că durează mult, unii vor renunța, și e corect așa.",
    tags: ["cian", "longoni", "data colada", "inainte si dupa"],
    related: [
      "culise-operationale",
      "mai-multe-dovezi",
      "minus-recunoscut",
      "maini-care-arata",
      "transport-narativ",
      "efortul-din-spate",
    ],
    protocols: [
      {
        cite: "Simmons & Nelson, Data Colada, nota 94, 2020",
        n: "761 și 769 de oameni, două repetări anunțate dinainte",
        result:
          "Reclama cu pașii de la mijloc a fost mai crezută decât cea cu două poze (d = 0,32 și 0,49) și decât cea cu șase poze fără pași (0,26 și 0,27).",
        status: "ține",
      },
      {
        cite: "Cian, Longoni & Krishna, Journal of Marketing Research, 2020",
        n: "mai multe studii; în cel refăcut, 213 oameni",
        result:
          "Pașii dintre început și sfârșit au făcut reclama mai crezută și mai convingătoare. Când omul voia un rezultat rapid, au stricat.",
        status: "ține",
      },
    ],
  },
  {
    id: "degustare-la-raft",
    domain: "strategie",
    node: "str",
    title:
      "Gustatul în magazin a ținut vânzările sus mai mult decât raftul de la capătul culoarului",
    kicker:
      "Chandukala, Dotson & Liu, Journal of Retailing, 2017 · Nakamura et al., Social Science & Medicine, 2014",
    summary:
      "La patru feluri de gustări, mostra dată la gustat a ridicat vânzările pe loc și încă multe săptămâni după; efectul raftului de la capătul culoarului s-a stins după vreo două săptămâni. Au câștigat mai mult magazinele mici. După comunicatul lor, când degustarea costă peste 15 ori prețul unei bucăți, nu se mai plătește.",
    mechanism:
      "Gustatul probabil scoate riscul: nu mai cumperi pe încredere. De aceea poate rămâne și după ce masa cu mostre a plecat. Raftul de la capăt doar te face să vezi produsul, iar după un timp nu-l mai vezi.",
    substrate:
      "Vânzări trecute prin casa de marcat. Nu s-a măsurat gustul și nici ce gândeau oamenii.",
    evidence:
      "Chandukala, Dotson și Liu, Journal of Retailing, 2017, 93:493–506 (am citit comunicatele universităților; articolul nu l-am putut deschide): șase seturi de vânzări, patru categorii de gustări. Mostrele repetate pentru același produs s-au adunat, iar vânzările au crescut la toate mărcile din categorie, nu doar la cea gustată. Pragul: costul în plus al degustării, cel mult de 15 ori prețul bucății. Heilman, Lakishyk și Radas, British Food Journal, 2011, 113:1252–1266 (am citit rezumatul): șase produse, șase sfârșituri de săptămână, un lanț american; gustatul i-a făcut pe unii să schimbe marca plănuită, iar pe alții să intre într-o categorie la care nu se gândeau. Nakamura, Pechey, Suhrcke, Jebb și Marteau, Social Science & Medicine, 2014, 108:68–73, citit pe secțiuni: un singur magazin, 2010–2011. Produsul de la capătul culoarului: bere +23%, vin +34%, tărie +46%, sucuri +52%, cafea +74%, ceai +114%, după ce s-a ținut seama de preț și de reduceri. Sunt date observate; autorii scriu că n-au urmărit dacă scad vecinii.",
    signature: "„Am gustat și am luat două.”",
    recognize:
      "Întreabă-te de ce nu cumpără omul: fiindcă nu te vede sau fiindcă nu știe dacă îi place? Pentru prima ajută locul, pentru a doua mostra.",
    design:
      "La ce se gustă, dă o bucățică la oră plină și ține marfa la o întindere de mână. Socotește înainte: la un borcan de 20 de lei, ziua de degustare să coste cel mult 300, cu marfă și cu om. Cifra vine dintr-un comunicat, din magazine americane, deci ia-o ca pornire. Repetă același produs de câteva ori, nu altul în fiecare sâmbătă. Capătul de raft sau masa de la intrare schimb-o la două săptămâni. Pe internet, mostra poate fi o pagină de citit, un minut din curs sau un pliculeț în coletul următor. Într-o reclamă arată oameni adevărați la prima înghițitură, cu acordul lor. Pentru internet și reclamă e presupunerea noastră. Proba: numeri bucățile vândute cu patru săptămâni înainte, în ziua mostrei și patru săptămâni după, și scazi ce a costat mostra.",
    refuse:
      "Nu da la gustat un lot mai bun decât cel din pungă. Spune dacă are nuci, lapte sau gluten înainte să întindă omul mâna.",
    limits:
      "Gustări și băuturi, magazine americane și unul britanic. Mostrele nu s-au tras la sorți, din câte am citit. Că se vând mai bine și vecinii e o veste bună pentru magazin, nu neapărat pentru marca ce a plătit masa. Cadoul de la intrare, dat fără legătură cu un produs, e altă poveste.",
    tags: ["chandukala", "heilman", "nakamura", "degustare", "capat de culoar"],
    related: [
      "mostra-neceruta",
      "trial-abonament",
      "zero-lei",
      "vitrina-aerisita",
      "cernerea-clicurilor",
      "expunere-mera",
    ],
    protocols: [
      {
        cite: "Chandukala, Dotson & Liu, Journal of Retailing, 2017",
        n: "șase seturi de vânzări din magazine, patru categorii de gustări",
        result:
          "Mostrele au ridicat vânzările pe loc și multe săptămâni după; raftul de la capătul culoarului a slăbit după două săptămâni.",
        status: "mic",
      },
      {
        cite: "Nakamura et al., Social Science & Medicine, 2014",
        n: "un supermarket din Regatul Unit, șase categorii de băuturi, 13 săptămâni",
        result:
          "Produsele de la capătul culoarului s-au vândut mai bine, de la 23% la bere până la 114% la ceai. E o legătură, nu o tragere la sorți.",
        status: "mic",
      },
    ],
  },
  {
    id: "moneda-nescrisa",
    domain: "strategie",
    node: "str",
    title: "„Scoate semnul monedei din meniu” stă pe un singur restaurant",
    kicker: "Yang, Kimes & Sessarego, Cornell Hospitality Report, 2009",
    summary:
      "La prânz, într-un restaurant-școală din SUA, mesele cu prețul scris „20” au plătit în medie cu 5,55 dolari mai mult decât cele cu „$20” sau „douăzeci de dolari”. Luat cu totul, felul în care era scris prețul n-a explicat sigur nota de plată. Mult mai tare au contat câți erau la masă și cât au stat. N-am găsit pe altcineva care să fi refăcut proba.",
    mechanism:
      "Autorii bănuiesc că semnul monedei amintește că dai bani. Bănuiala n-au încercat-o separat, iar varianta scrisă cu litere, de la care așteptau cel mai mult, a ieșit slab.",
    substrate: "S-au adunat notele de plată ale meselor. Ce au simțit oamenii nu s-a măsurat.",
    evidence:
      "Yang, Kimes și Sessarego, Cornell Hospitality Report, 2009, 9(8), citit: restaurantul Institutului Culinar al Americii, prânzuri din august până în noiembrie 2007, 201 mese socotite din 256 adunate. Meniul se dădea la întâmplare, dar elasticul lui avea altă culoare la fiecare fel de preț, așa că ospătarii știau ce dau. Per total, felul prețului n-a fost sigur statistic; comparând doar cifra simplă cu celelalte două, după ce au ținut seama de câți erau și cât au stat, diferența a fost de 5,55 dolari pe masă. Autorii o traduc prin 8% de om, cu nota că n-au testat-o așa. Între „$20” și prețul scris cu litere, nicio diferență. Ei înșiși scriu că rezultatul poate fi valabil doar pentru prânzul din acel restaurant și că mesele mai mari și mai lungi contează mult mai mult.",
    signature: "„Scrie doar 45, fără lei, că așa cheltuiesc mai mult.”",
    recognize:
      "Un sfat de meniu cu „8% în plus” și fără numele restaurantului. Cel mai probabil e acest studiu.",
    design:
      "Alege după cât de ușor se citește, nu după promisiunea de 8%. Într-un meniu unde totul e în lei, „45” e curat și clar, cu un rând jos: „prețurile sunt în lei”. Pe un site, într-o reclamă sau într-un mesaj scrie „45 de lei”: omul n-are de unde ști moneda, iar o neclaritate costă mai mult decât semnul. Partea asta e judecata noastră. Dacă vrei să știi la tine: două feluri de meniu împărțite la întâmplare pe mese, o lună, și compari nota pe om, nu pe masă.",
    refuse:
      "Nu ascunde prețul, nu-l scrie mărunt și nu lăsa omul să afle la plată că suma era în euro.",
    limits:
      "Un restaurant, un sezon, doar prânzul, 201 mese. Moneda era dolarul, scris în fața cifrei; „lei” stă după ea și e cuvânt întreg. Pe internet și în magazine n-am găsit un test.",
    tags: ["kimes", "sessarego", "semnul dolarului", "pret in meniu"],
    related: [
      "fara-bancnote",
      "cifra-din-stanga",
      "intaietatea-meniului",
      "lei-pe-zi",
      "trucuri-retestate",
    ],
    protocols: [
      {
        cite: "Yang, Kimes & Sessarego, Cornell Hospitality Report, 2009",
        n: "201 mese la prânz, într-un restaurant-școală",
        result:
          "Mesele cu prețul scris doar ca cifră au plătit cu 5,55 dolari mai mult. Per total, felul în care era scris prețul n-a fost sigur statistic.",
        status: "mic",
      },
    ],
  },
];
