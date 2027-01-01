#!/bin/sh
cd "$(dirname "$0")"
node scripts/assets-manifest.mjs
echo "Done. Now open index.html and refresh."
