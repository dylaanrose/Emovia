#!/bin/sh
# Découpe un film en images pour le défilement (composant ScrollFilm).
# Usage : scripts/extraire-film.sh <dossier> <paysage.mp4> [portrait.mp4]
#   <dossier> : nom versionné, créé dans public/films. Exemple : sites-web-v1
# Ordinateur (d/) : toutes les images, 1600 px de large.
# Mobile (m/) : une image sur deux, 720 px de large, tirée du film portrait s'il existe,
# sinon du centre du film paysage.
set -eu
case "${1:-}" in "" | */* | .*) echo "Usage : $0 <dossier> <paysage.mp4> [portrait.mp4]" >&2; exit 1 ;; esac
[ -f "${2:-}" ] || { echo "Film paysage introuvable : ${2:-}" >&2; exit 1; }

SORTIE="$(dirname "$0")/../public/films/$1"
rm -rf "$SORTIE"
mkdir -p "$SORTIE/d" "$SORTIE/m"

webp() { # webp <film> <filtres> <qualité> <dossier>
  ffmpeg -v error -y -i "$1" -an -fps_mode vfr -vf "$2" -c:v libwebp -quality "$3" -compression_level 6 -preset photo -start_number 1 "$4/%04d.webp"
}
webp "$2" "scale=1600:-2:flags=lanczos" 72 "$SORTIE/d"
if [ -f "${3:-}" ]; then
  webp "$3" "select='not(mod(n\,2))',scale=720:-2:flags=lanczos" 68 "$SORTIE/m"
else
  webp "$2" "select='not(mod(n\,2))',crop=ih*9/16:ih,scale=720:-2:flags=lanczos" 68 "$SORTIE/m"
fi

# Ces nombres d'images sont à reporter dans la page qui affiche le film.
for v in d m; do
  echo "$v : $(/bin/ls "$SORTIE/$v" | wc -l | tr -d ' ') images, $(du -sh "$SORTIE/$v" | cut -f1)"
done
