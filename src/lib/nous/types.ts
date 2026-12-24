export const views = ["creier", "atlas", "lab", "strategii", "caiet"] as const;
export type ViewId = (typeof views)[number];

export type Domain = "creier" | "individ" | "masa" | "strategie" | "protocol";

export type NodeId = "pfc" | "acc" | "dmn" | "ins" | "amy" | "hip" | "str" | "hpa";

export type Protocol = {
  cite: string;
  n: string;
  result: string;
  status: "ține" | "mort" | "mic" | "contestat";
};

export type Entry = {
  id: string;
  domain: Domain;
  node: NodeId;
  title: string;
  kicker: string;
  summary: string;
  mechanism: string;
  substrate: string;
  evidence: string;
  signature: string;
  recognize: string;
  design: string;
  refuse: string;
  limits: string;
  tags: string[];
  related: string[];
  protocols?: Protocol[];
  /** Cât de sigură e legea, când e mai puțin decât spune studiul ei cel mai bun; vine din data/statut.ts. */
  statut?: Exclude<Protocol["status"], "ține">;
  /** De ce e „mică” legea, când nu iese singur din studii; tot de acolo. */
  cum?: "efect" | "o-data" | "putine" | "asemanator";
};

export type LabId =
  | "ancorare"
  | "incadrare"
  | "pierdere"
  | "conformitate"
  | "cascada"
  | "ignoranta"
  | "stroop"
  | "disonanta"
  | "variabila"
  | "zeigarnik"
  | "negativitate"
  | "meniu"
  | "comparatie"
  | "indignare"
  | "kuleshov"
  | "inca-unul"
  | "gol";

export type TrailStep = { kind: "entry"; id: string } | { kind: "lab"; id: LabId };

export type Trail = {
  id: string;
  title: string;
  blurb: string;
  steps: TrailStep[];
};

export type NousSearch = {
  view: ViewId;
  id?: string;
  lab?: string;
  q?: string;
  t?: string;
  m?: string;
  c?: string;
  nod?: string;
  trail?: string;
};
