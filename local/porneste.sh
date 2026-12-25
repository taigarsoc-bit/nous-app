#!/bin/sh
cd "$(dirname "$0")" || exit 1
command -v node >/dev/null || { echo "Lipsește Node. Ia-l de pe https://nodejs.org (butonul LTS)."; exit 1; }
exec node server.mjs --deschide
