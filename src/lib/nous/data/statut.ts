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
  autoritate: "mic", // Milgram a măsurat ascultarea; despre convins e studiul cu vedetele, iar acolo efectul e mic
  // Studiul a încercat altceva decât spune legea (vezi și „deCeMic”, mai jos).
  "sine-narativ": "mic", // s-a măsurat oxigenul din creier în repaus, nu ce crede omul despre el
  streak: "mic", // un card cu ștampile, nu șirul de zile dintr-o aplicație
  "meniu-algoritmic": "mic", // o căsuță bifată dinainte, nu lista aleasă de un algoritm
  "inca-unul": "mic", // bilete deja plătite, nu încă un clip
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
  "eu-nu-noi": "putine", // „32.487 de teste” e arhiva din care vin titlurile, nu numărul cercetărilor
  // S-a măsurat altceva, asemănător.
  "sine-narativ": "asemanator",
  streak: "asemanator",
  "meniu-algoritmic": "asemanator",
  "inca-unul": "asemanator",
};
