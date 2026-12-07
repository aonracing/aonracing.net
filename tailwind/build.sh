#!/bin/sh
# Rigenera assets/tailwind.css (stessa versione che si usava dal CDN: 3.4.17). Lancia dalla cartella del sito.
cd "$(dirname "$0")/.." && npx --yes tailwindcss@3.4.17 -c tailwind/tailwind.config.js -i tailwind/input.css -o assets/tailwind.css --minify
