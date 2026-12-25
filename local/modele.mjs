// Setările de pornire. Omul le schimbă în setari.json, nu aici.
// „preferate”: din modelele instalate, îl ia pe primul de pe listă care există. Ordinea vine din probele în română de pe
// euroeval.com (25 decembrie 2026) și din cât de des recunosc că nu știu: Nous le dă mereu legile de citit, iar unul care
// inventează studii strică tot. Modelele care cer mai mult loc stau primele: cine le are instalate are și placa pentru ele.
export default {
  port: 8123,
  preferate: [
    "gemma4:31b",
    "qwen3.8:27b",
    "qwen3.6:27b",
    "gemma4:26b",
    "gemma4:12b",
    "qwen3:14b",
    "gpt-oss:20b",
    "gemma4:e4b",
    "gemma4",
    "qwen3.5:9b",
    "qwen3.5",
    "qwen3",
  ],
};
