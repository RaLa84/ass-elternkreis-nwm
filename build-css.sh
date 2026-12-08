#!/bin/sh
# Baut die statischen Tailwind-CSS-Dateien (ersetzt cdn.tailwindcss.com).
# Aufruf im Projektordner:  sh build-css.sh
set -e
cd "$(dirname "$0")"
TW="npx --yes tailwindcss@3.4.17"
$TW -c tailwind.config.js     -i css/tailwind.input.css -o css/tailwind.css     --minify
$TW -c tailwind.faq.config.js -i css/tailwind.input.css -o css/tailwind-faq.css --minify
