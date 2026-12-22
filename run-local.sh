#!/bin/sh
# Serve The Clarity Compass page on this computer.
# Usage: ./run-local.sh [port]   (default port 8000). Stop with Ctrl+C.
cd "$(dirname "$0")" || exit 1
PORT="${1:-8000}"
echo "The Clarity Compass is running at http://localhost:$PORT"
echo "Press Ctrl+C to stop."
exec python3 -m http.server "$PORT" --bind 127.0.0.1
