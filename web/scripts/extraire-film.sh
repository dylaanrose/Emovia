#!/bin/sh
# Découpe un film en images pour le défilement (composant ScrollFilm).
# Usage : scripts/extraire-film.sh <dossier> <film.mp4> [qualité]
#   <dossier> : nom versionné, créé dans public/films. Exemple : sites-web-v1
#   [qualité] : compression WebP, 80 par défaut. À baisser pour un film très détaillé, qui pèserait plus de 8 Mo.
# Ordinateur : toutes les images du film, en 1920 px de large.
# Mobile (sous-dossier m) : une image sur deux, en 1280 px, pour ménager la mémoire du téléphone.
set -eu
case "${1:-}" in "" | */* | .*) echo "Usage : $0 <dossier> <film.mp4> [qualité]" >&2; exit 1 ;; esac
[ -f "${2:-}" ] || { echo "Film introuvable : ${2:-}" >&2; exit 1; }

Q="${3:-80}"
SORTIE="$(dirname "$0")/../public/films/$1"
rm -rf "$SORTIE"
mkdir -p "$SORTIE/m"
WEBP="-c:v libwebp -compression_level 6 -preset photo -start_number 1"
ffmpeg -v error -y -i "$2" -an -fps_mode vfr -vf "scale=1920:-2:flags=lanczos" $WEBP -quality "$Q" "$SORTIE/%04d.webp"
ffmpeg -v error -y -i "$2" -an -fps_mode vfr -vf "select='not(mod(n\,2))',scale=1280:-2:flags=lanczos" $WEBP -quality "$((Q - 6))" "$SORTIE/m/%04d.webp"

# Le premier nombre (images pour ordinateur) est à reporter dans la page qui affiche le film.
echo "$(/bin/ls "$SORTIE" | grep -c webp) images ($(du -sh "$SORTIE" | cut -f1) avec le mobile), dont mobile : $(/bin/ls "$SORTIE/m" | wc -l | tr -d ' ') images ($(du -sh "$SORTIE/m" | cut -f1))"
