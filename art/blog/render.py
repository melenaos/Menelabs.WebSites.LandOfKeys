"""Renders the figures in figures.html to site/public/images/blog/<slug>/.

Run from anywhere: python art/blog/render.py [figure ...]   (no names: all of them)
Needs Pillow and Google Chrome (set CHROME to its path if it isn't in the usual place).
Covers are JPG, because LinkedIn, Facebook and X don't accept SVG as a share image; diagrams are lossless WebP.
"""
import functools
import http.server
import os
import subprocess
import sys
import tempfile
import threading
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "site" / "public" / "images" / "blog"
CHROME = os.environ.get("CHROME", r"C:\Program Files\Google\Chrome\Application\chrome.exe")

READ, NAMES, CONNECT = "read-piano-music-as-an-adult", "do-re-mi-or-c-d-e", "connect-digital-piano-to-pc"
FIGURES = {
    "read-cover": (READ, "cover.jpg", 630),
    "read-middle-c": (READ, "middle-c.webp", 600),
    "read-grand-staff": (READ, "grand-staff.webp", 650),
    "read-steps-skips": (READ, "steps-and-skips.webp", 600),
    "read-fingers": (READ, "finger-numbers.webp", 600),
    "names-cover": (NAMES, "cover.jpg", 630),
    "names-keyboard": (NAMES, "note-names.webp", 600),
    "names-alphabet": (NAMES, "letters-start-at-a.webp", 620),
    "connect-cover": (CONNECT, "cover.jpg", 630),
    "connect-ports": (CONNECT, "usb-ports.webp", 600),
}


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=str(ROOT)))
threading.Thread(target=server.serve_forever, daemon=True).start()


def render(name, tmp):
    slug, file, height = FIGURES[name]
    shot = Path(tmp) / f"{name}.png"
    subprocess.run(
        [CHROME, "--headless=new", f"--user-data-dir={tmp}/{name}", "--hide-scrollbars", "--force-device-scale-factor=1",
         # Taller than the figure: headless Chrome can cut the bottom of the window off
         f"--window-size=1200,{height + 200}", "--virtual-time-budget=4000", f"--screenshot={shot}",
         f"http://127.0.0.1:{server.server_port}/art/blog/figures.html?id={name}"],
        check=True, capture_output=True, timeout=60)
    image = Image.open(shot).convert("RGB").crop((0, 0, 1200, height))
    target = OUT / slug / file
    target.parent.mkdir(parents=True, exist_ok=True)
    image.save(target, **({"quality": 90, "optimize": True} if file.endswith(".jpg") else {"lossless": True, "method": 6}))
    return f"{target.relative_to(ROOT)} {image.size} {target.stat().st_size // 1024} KB"


with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp, ThreadPoolExecutor(3) as pool:
    for done in pool.map(lambda name: render(name, tmp), sys.argv[1:] or FIGURES):
        print(done)

server.shutdown()
