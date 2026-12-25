import type { Entry } from "@/lib/nous/types";

/**
 * Legile care spun mai puțin decât studiul din capul fișei lor. De obicei, cât de sigură e o lege se ia de la studiul ei
 * cel mai bun. Aici stau cele la care asta ar însemna prea mult, fie fiindcă efectul se repetă, dar e mic, fie fiindcă
 * studiul acela a încercat altceva decât spune legea. Studiile își păstrează statutul: unele stau și la alte legi, unde e
 * cel bun. De aici legea poate doar să coboare, iar fiecare schimbare are nota ei în invatat/decizii.
 */
export const lawStatusById: Record<string, NonNullable<Entry["statut"]>> = {
  // Efectul se repetă, dar e mic: chiar fișa o spune.
  "apel-frica": "mic", // „Efectul mediu e mic”
  "canvass-adanc": "mic", // d = 0,08, 0,08 și 0,04
  negativitate: "mic", // un cuvânt negativ aduce cu 2,3% mai multe clicuri
  "protocol-contact": "mic", // „în medie, puțin”
  "usa-in-fata": "mic", // r = 0,097 pe 88 de perechi
  "manechinul-priveste": "mic", // „iar efectul e mic”
  "versuri-sub-text": "mic", // „iar efectul e mic”
  "muchii-curbe": "mic", // „preferă puțin formele curbe”
  "efect-adormit": "mic", // d = 0,08 pe toate studiile
  reamintirile: "mic", // cam doi oameni în plus la sută
  autoritate: "mic", // Milgram a măsurat ascultarea; pe convins și pe fapte, efectul e mic (d = 0,14 pe 40 de rezultate)
  "fara-bancnote": "mic", // sigur, dar mic: g = 0,135; refacerea din 2026 îl găsește și azi
  "emotie-raspandire": "mic", // uimirea și folosul se trimit; la furie și tristețe studiile se contrazic, iar diferențele sunt mici
  // Studiul a încercat altceva decât spune legea (vezi și „deCeMic”, mai jos).
  "sine-narativ": "mic", // s-a măsurat oxigenul din creier în repaus, nu ce crede omul despre el
  streak: "mic", // un card cu ștampile, nu șirul de zile dintr-o aplicație
  "meniu-algoritmic": "mic", // o căsuță bifată dinainte, nu lista aleasă de un algoritm
  "inca-unul": "mic", // bilete deja plătite, nu încă un clip
  "suspans-vazut": "mic", // găsit de mai multe echipe, dar la sport și la jocuri; noi îl folosim la clipuri și povești
  "robotul-mormait": "mic", // oamenii se plâng de robot, dar cumpără cam la fel
  // Am căutat dacă a mai încercat cineva (decembrie 2026, refaceri.ts). Efectul e sigur, dar mic:
  "adevar-iluzoriu": "mic", // 182 de studii: g = 0,37
  "protocol-fluenta": "mic", // aceeași sinteză; la titluri de știri, și mai mic
  "adancime-explicativa": "mic", // nota scade puțin, și la cei care n-au explicat nimic
  "protocol-acuratete": "mic", // îndemnul ajută puțin, uneori deloc
  "reziduu-atentie": "mic", // costul la sarcina următoare e foarte mic
  "conditionare-clasica": "mic", // sunetul de telefon încetinește foarte puțin, d = 0,04
  "dezvoltare-adolescent": "mic", // semenii care doar privesc împing puțin spre risc
  // Sprijinul e subțire: aproape nimeni din afară n-a încercat chiar ce spune legea.
  "fundamente-morale": "mic", // diferențe mici între tabere; „judecata vine prima” e disputată
  grandstanding: "mic", // stă pe chestionarul echipei care a propus ideea
  "protocol-vygotsky": "mic", // câte 10 oameni pe grupă de vârstă
  "contagiune-complexa": "mic", // testul din Malawi se potrivește cu ideea, nu o dovedește
  "protocol-centola": "mic", // comparația dintre rețele n-a mai fost făcută cu oameni
  "incertitudine-mesaj": "mic", // două chestionare ale aceleiași echipe
  "protocol-bandura": "mic", // repetări vechi, mai ales cu filme
  hare: "mic", // trăsăturile se leagă slab de funcțiile de conducere
  praguri: "mic", // un singur experiment, potrivit chiar pe datele lui
  goebbels: "mic", // ce a făcut e istorie; cât a mers s-a numărat: radioul, cam 2,9 puncte la vot
  // Studii bune se contrazic.
  "protocol-bani": "contestat", // cu banii dați pe față, a ieșit invers
  "protocol-halo": "contestat", // la repetare, oamenii și-au dat seama
  "protocol-aronson": "contestat", // repetarea din 2012 nu l-a găsit
  "amplificare-vizuala": "contestat", // alt studiu a găsit plusul și fără o amigdală
  "protocol-schachter": "contestat", // repetarea din 1979 nu l-a găsit
  "triada-intunecata": "contestat", // nu e limpede că sunt trei lucruri, nu două
  "aproape-ratat": "contestat", // în Suedia, aproape-câștigul n-a schimbat pofta de joc
  prebunking: "contestat", // jocurile fac oamenii mai bănuitori la toate, spune o reanaliză
  "polarizare-grup": "contestat", // 29 de studii într-un sens, 31 în celălalt
  "ruta-periferica": "contestat", // un test pe 2.365 de oameni n-a găsit partea principală
  "model-euristic": "contestat", // la fel
  "norme-dovada": "contestat", // lista celor mai cerute lucruri ajută, dar mesajul „ceilalți fac așa” ajunge la 0,01 după corecție
  "protocol-dunning": "contestat", // o parte din grafic iese din calcul, nu din oameni
  // Studiile mici de la început au ieșit; sinteza de mai târziu, după corectură, nu se mai desparte de zero.
  "protocol-stereotip": "contestat",
};

/** De ce e „mică” o lege, când nu iese singur din studiile ei (protocol.ts, smallBecause). Omului i se spune asta, pe scurt:
    la „efect”, că ajută puțin; la „asemanator”, că s-a măsurat ceva apropiat. Fără rând aici se numără cercetările. */
export const deCeMic: Record<string, NonNullable<Entry["cum"]>> = {
  // S-a măsurat pe foarte mulți oameni, deci se știe că mișcă puțin.
  contagiune: "efect",
  "contagiune-experiment": "efect",
  "protocol-kramer": "efect",
  "protocol-orben": "efect",
  "comparatie-sociala": "efect",
  "canvass-adanc": "efect",
  "ora-trimiterii": "efect",
  "ecoul-interogarii": "efect",
  "trial-abonament": "efect",
  "pus-deoparte": "efect",
  "plusul-afisat": "efect",
  "cupon-reparator": "efect",
  "asimetria-sosirii": "efect",
  "cadenta-expedierii": "efect",
  rasturnari: "efect",
  "protocol-grit": "efect", // „Grit a explicat, în medie, 4% din rezultat”
  goebbels: "efect",
  "protocol-facebook": "efect", // 0,06 abateri la aproape 20.000 de oameni
  "fara-bancnote": "efect",
  "emotie-raspandire": "efect",
  "pe-hartie-si-pe-bune": "o-data", // un singur articol, cu 20 de experimente în el
  "ai-cat-omul": "putine", // o sinteză, dar numai din șapte studii
  "adancime-explicativa": "efect", // nota scade cu 0,2–0,4 puncte din 7
  "protocol-bandura": "putine", // cele 20 de experimente vechi sunt numărate de un raport, nu adunate la un loc
  "eu-nu-noi": "putine", // „32.487 de teste” e arhiva din care vin titlurile, nu numărul cercetărilor
  // S-a măsurat altceva, asemănător.
  "sine-narativ": "asemanator",
  streak: "asemanator",
  "meniu-algoritmic": "asemanator",
  "inca-unul": "asemanator",
  "povestea-semnata-ai": "efect",
  "recenzia-de-weekend": "efect",
  "suspans-vazut": "asemanator",
  "tu-al-tuturor": "efect",
  "robotul-mormait": "efect",
  "o-parte-din-bani-fara-retur": "efect",
};
