// Uneltele au nevoie de Node 22. Pe unul mai vechi s-ar opri cu o eroare în engleză, din care nu se înțelege nimic. Trebuie
// să fie primul import: se rulează înaintea celorlalte.
const acum = process.versions.node;
if (Number(acum.split(".")[0]) < 22) {
  console.log(
    `Uneltele Nous au nevoie de Node 22 sau mai nou, iar aici e ${acum}. Instalează-l de pe nodejs.org (varianta LTS) sau cere-i agentului s-o facă, apoi rulează din nou.`,
  );
  process.exit(1);
}
