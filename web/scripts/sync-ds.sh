#!/bin/sh
# Recopie le design system dans web/. À relancer quand le design system change.
set -eu
cd "$(dirname "$0")/.."
DS="../Design system - Emovia Agency"
mkdir -p src/styles src/app/fonts
# Jetons sans les @font-face : les polices passent par next/font.
sed '/^@font-face/,/^}/d' "$DS/tokens.css" > src/styles/tokens.css
# Composants sans les classes d'aperçu de la documentation.
/usr/bin/grep -v '^\.em-apercu' "$DS/components/bundle.css" > src/styles/ds.css
cp "$DS"/fonts/*.woff2 src/app/fonts/
