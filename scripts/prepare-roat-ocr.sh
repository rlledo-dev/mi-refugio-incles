#!/usr/bin/env bash
set -euo pipefail
# Run in a disposable build environment; review assets before publishing.
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
npm install --prefix "$tmp" --ignore-scripts --no-audit --no-fund --save-exact tesseract.js@6.0.1 tesseract.js-core@6.0.0 @tesseract.js-data/eng@1.0.0
dest=vendor/roat
mkdir -p "$dest/core" "$dest/lang"
cp "$tmp/node_modules/tesseract.js/dist/tesseract.min.js" "$dest/"
cp "$tmp/node_modules/tesseract.js/dist/worker.min.js" "$dest/"
find "$tmp/node_modules/tesseract.js-core" -maxdepth 1 -type f \( -name '*.wasm' -o -name '*.wasm.js' \) -exec cp {} "$dest/core/" \;
model="$(find "$tmp/node_modules/@tesseract.js-data/eng" -name eng.traineddata.gz | sort | head -n 1)"
test -n "$model"
cp "$model" "$dest/lang/eng.traineddata.gz"
cp "$tmp/package-lock.json" "$dest/package-lock.json"
find "$dest" -type f ! -name SHA256SUMS -print0 | sort -z | xargs -0 sha256sum > "$dest/SHA256SUMS"
