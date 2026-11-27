#!/usr/bin/env bash
# Regenerates entry.png from build/page.mjs: HTML -> headless Chrome screenshot -> optimised PNG + 300px preview.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
root="$(dirname "$here")"
node "$here/page.mjs"
google-chrome --headless=new --no-sandbox --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
  --window-size=1024,1024 --screenshot="$here/raw.png" "file://$here/page.html" 2>/dev/null
python3 - "$here/raw.png" "$root/entry.png" "$here/preview300.png" <<'PY'
import sys
from PIL import Image
src, out, prev = sys.argv[1:4]
im = Image.open(src).convert('RGB')
assert im.size == (1024, 1024), im.size
im.save(out, optimize=True)
im.resize((300, 300), Image.LANCZOS).save(prev)
PY
ls -l "$root/entry.png"
