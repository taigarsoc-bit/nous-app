// Prima pagină. E aceeași pagină ca în claude.ai (laborator/), deschisă aici cu modelul aplicației: un singur loc de
// întrebat, un singur filtru, oriunde ai deschide-o. Se construiește din bucăți, cu npm run laborator.
export function Acasa() {
  return (
    <main className="fixed inset-0 bg-bg">
      <h1 className="sr-only">
        Nous: pune un text, o poză sau o întrebare și afli ce spune psihologia, cu dovada ei
      </h1>
      <iframe
        src="laborator/index.html"
        title="Nous"
        allow="clipboard-write"
        className="block h-full w-full border-0"
      />
      <noscript>
        <a href="laborator/index.html">Deschide Nous</a>
      </noscript>
    </main>
  );
}
