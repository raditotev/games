"""Step 1: open each game in Chrome and write every line it can say to lines.json.
uv run --no-project --with playwright python list.py   (the game folders sit beside the portal folder)"""
import functools, http.server, json, pathlib, threading
from playwright.sync_api import sync_playwright
here = pathlib.Path(__file__).parent; root = here.parent.parent
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=root))
threading.Thread(target=srv.serve_forever, daemon=True).start()
out = {}
with sync_playwright() as pw:
    page = pw.chromium.launch(channel='chrome').new_page()
    for g in ['games', 'bloop-shop', 'bloop-paths', 'letter-reef', 'bridge-builders', 'bloop-garden', 'echo-cave', 'clock-town', 'bloop-bakery']:
        d = 'portal' if g == 'games' else g
        page.goto(f'http://127.0.0.1:{srv.server_port}/{d}/')
        src = (root / d / ('portal.js' if g == 'games' else 'game.js')).read_text()
        out[d] = page.evaluate('([js,g,src]) => (0,eval)(js)(g,src)', [(here / 'lines.js').read_text(), g, src])
        print(d, {l: len(v) for l, v in out[d].items()})
(here / 'lines.json').write_text(json.dumps(out, ensure_ascii=False, indent=0))
