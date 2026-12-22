#!/bin/sh
# Preview The Clarity Compass on this computer.
# Usage: ./run-local.sh [port]   (default port 8000). Stop with Ctrl+C.
# The page is built by Jekyll from index.html and _data/site.yml, the same way GitHub Pages builds it.
cd "$(dirname "$0")" || exit 1
PORT="${1:-8000}"
if ! command -v jekyll >/dev/null 2>&1; then
  echo "Jekyll isn't installed, so the page can't be built here."
  echo "See \"Preview on your computer\" in README.md, or check the live site after saving in Pages CMS."
  exit 1
fi
echo "The Clarity Compass will be at http://localhost:$PORT"
echo "Press Ctrl+C to stop."
exec jekyll serve --safe --host 127.0.0.1 --port "$PORT"
