#!/bin/sh
# Aduce Nous la zi și rulează o comandă din el, din orice dosar:
#   sh nous.sh arsenal text              loviturile pentru un loc (text, clip, poza, pagina, discutie), pe scurt
#   sh nous.sh arsenal text vrea crede   momentele astea, întregi
#   sh nous.sh legi                      toate legile, pe scurt
#   sh nous.sh legi ID ID                legile întregi
#   sh nous.sh cauta CUVINTE             reguli, legi, cercetare și ce e la zi
#   sh nous.sh cauta la-zi CUVINTE       doar ce e la zi
#   sh nous.sh filtru FEL FIȘIER …       ce se poate număra dintr-un material
#   sh nous.sh treaba "CEREREA" FIȘIER   ce face chatul Nous de la zero: un plan, o campanie, o socoteală; singur, arată lista
#   sh nous.sh unde                      dosarul în care stă copia
# Copia stă în dosarul de memorie al omului, nu în proiectul lui, și ia din repo doar ce îi trebuie: vreo 50 MB, câteva secunde.
set -eu
repo="https://github.com/taigarsoc-bit/nous-app"
dir="${NOUS_DIR:-${XDG_CACHE_HOME:-$HOME/.cache}/nous-app}"
aici="$PWD"

spune() { printf '%s\n' "$*" >&2; }
command -v node >/dev/null 2>&1 || { spune "Lipsește Node 22 sau mai nou. Instalează-l tu, apoi încearcă din nou."; exit 1; }
command -v git >/dev/null 2>&1 || { spune "Lipsește Git. Instalează-l tu, apoi încearcă din nou."; exit 1; }

if [ -e "$dir/.git" ]; then
  # O dată pe oră ajunge. Un dosar în care lucrează omul se folosește cum e: doar copia făcută aici se aduce la zi singură.
  # Nici cât e o treabă începută: întrebările ei țin de copia cu care a pornit.
  if [ ! -f "$dir/.git/copie-nous" ]; then :
  elif [ "${1:-}" = treaba ] && [ "${2:-}" = --dosar ]; then :
  elif [ -n "$(find "$dir/.git/FETCH_HEAD" -mmin -60 2>/dev/null)" ]; then :
  elif git -C "$dir" fetch -q --depth 1 origin main 2>/dev/null; then git -C "$dir" reset -q --hard FETCH_HEAD
  else spune "Nu ajung la GitHub acum: folosesc copia de data trecută."; fi
elif [ -n "$(ls -A "$dir" 2>/dev/null)" ]; then
  spune "În $dir e altceva, nu Nous. Alege alt dosar: NOUS_DIR=/alt/dosar"
  exit 1
else
  mkdir -p "$(dirname "$dir")"
  rmdir "$dir" 2>/dev/null || true
  nou="$dir.nou.$$"
  if git clone -q --depth 1 --filter=blob:none --no-checkout "$repo" "$nou" 2>/dev/null &&
    git -C "$nou" sparse-checkout set --no-cone '/*' '!/node_modules/' '/node_modules/typescript/' '!/.vercel/' '!/attachments/' '!/public/' &&
    git -C "$nou" checkout -q; then
    touch "$nou/.git/FETCH_HEAD" "$nou/.git/copie-nous"
    # Dacă altă comandă a terminat între timp, rămâne copia ei; `mv` ar pune-o pe a doua înăuntrul primeia.
    [ -e "$dir" ] || mv "$nou" "$dir"
    rm -rf "$nou" "$dir/$(basename "$nou")"
  else
    rm -rf "$nou"
    spune "Nu ajung la Nous acum (fără internet sau GitHub nu răspunde). Spune-i omului; nu inventa legi din memorie."
    exit 1
  fi
fi

ce="${1:-unde}"
[ $# -gt 0 ] && shift
case "$ce" in
  legi) unealta="arata-legi" ;;
  arsenal | cauta | filtru | treaba) unealta="$ce" ;;
  unde) printf '%s\n' "$dir"; exit 0 ;;
  *) spune "Nu cunosc „$ce”. Am: arsenal, treaba, legi, cauta, filtru, unde."; exit 1 ;;
esac
eu="$(cd "$(dirname "$0")" && pwd)/$(basename "$0")"
cd "$dir"
[ -f "unelte/$unealta.mjs" ] || { spune "Copia Nous din $dir e mai veche și nu știe „$ce”. Când ai internet, se aduce singură la zi; dacă lucrezi tu în ea, rulează acolo git pull."; exit 1; }
# Căile date de om sunt din dosarul în care era, nu din copia lui Nous.
NOUS_SH="sh '$eu'" NOUS_COMANDA="sh '$eu' treaba" INIT_CWD="$aici" exec node "unelte/$unealta.mjs" "$@"
