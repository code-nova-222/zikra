#!/usr/bin/env bash
# Copies the shared engine into every template folder so each one is self-contained
# (so you can upload a single template folder to its own GitHub repo).
set -e
cd "$(dirname "$0")/templates"
for d in */; do
  d=${d%/}; [ "$d" = "_core" ] && continue
  [ -f "$d/app.js" ] && { echo "skipped $d (own code)"; continue; }
  cp _core/core.js _core/core.css _core/index.html "$d/"
  echo "updated $d"
done
