#!/bin/sh
# Découpe un film en images pour le défilement (composant ScrollFilm).
# Usage : scripts/extraire-film.sh <dossier> <film.mp4>
#   <dossier> : nom versionné, créé dans public/films. Exemple : sites-web-v1
# Toutes les images du film, en 1600 px de large. Le mobile charge les mêmes, une sur deux.
set -eu
case "${1:-}" in "" | */* | .*) echo "Usage : $0 <dossier> <film.mp4>" >&2; exit 1 ;; esac
[ -f "${2:-}" ] || { echo "Film introuvable : ${2:-}" >&2; exit 1; }

SORTIE="$(dirname "$0")/../public/films/$1"
rm -rf "$SORTIE"
mkdir -p "$SORTIE"
ffmpeg -v error -y -i "$2" -an -fps_mode vfr -vf "scale=1600:-2:flags=lanczos" -c:v libwebp -quality 72 -compression_level 6 -preset photo -start_number 1 "$SORTIE/%04d.webp"

# Ce nombre d'images est à reporter dans la page qui affiche le film.
echo "$(/bin/ls "$SORTIE" | wc -l | tr -d ' ') images, $(du -sh "$SORTIE" | cut -f1)"
