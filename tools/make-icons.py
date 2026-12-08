"""
Regenerate favicon PNGs and the social-sharing card from your settings.

Optional — only needed if you change the lab name or colour scheme and want
matching icons. Requires Python 3 and Playwright:

    pip install playwright pyyaml
    python -m playwright install chromium
    python tools/make-icons.py                 # uses _config.yml + _data/palettes.yml
    python tools/make-icons.py --color "#9b2c5a"   # or force a colour

Writes:
    assets/img/favicon.svg, favicon-32.png, apple-touch-icon.png, social-card.png
"""
import argparse, pathlib, yaml
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
IMG = ROOT / "assets" / "img"

cfg = yaml.safe_load((ROOT / "_config.yml").read_text())
pals = {p["id"]: p for p in yaml.safe_load((ROOT / "_data" / "palettes.yml").read_text())}
pal = pals.get(cfg.get("design", {}).get("palette", "algae"), next(iter(pals.values())))

ap = argparse.ArgumentParser()
ap.add_argument("--color", default=pal["light"]["accent"], help="background colour (light mode)")
ap.add_argument("--dark-color", default=pal["dark"]["accent"], help="background colour (dark mode)")
ap.add_argument("--dark-ink", default=pal["dark"]["text"], help="mark colour on the dark-mode icon")
a = ap.parse_args()

MARK = """
  <g class="fg" fill="none" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
    <path d="M7 37C7 19.5 19 8 39 8c0 18-12 29-32 29z"/><path d="M7 37 26 18"/>
  </g>
  <circle class="dot" cx="37" cy="37" r="4.4"/><circle class="dot" cx="42.5" cy="27.5" r="2.8"/>
  <circle class="dot" cx="27.5" cy="42.5" r="2.8"/>"""

def icon(bg, ink, dark_css=""):
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <style>.bg{{fill:{bg}}}.fg{{stroke:{ink}}}.dot{{fill:{ink}}}{dark_css}</style>
  <rect class="bg" width="64" height="64" rx="14"/><g transform="translate(8 8)">{MARK}</g>
</svg>"""

dark = (f"@media (prefers-color-scheme: dark){{.bg{{fill:{a.dark_color}}}"
        f".fg{{stroke:{a.dark_ink}}}.dot{{fill:{a.dark_ink}}}}}")
(IMG / "favicon.svg").write_text(icon(a.color, "#ffffff", dark) + "\n")
flat = icon(a.color, "#ffffff")

card = f"""<html><body style="margin:0">
<div style="width:1200px;height:630px;box-sizing:border-box;padding:90px;background:{a.color};color:#fff;
 font-family:-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;display:flex;flex-direction:column;justify-content:space-between">
  <svg viewBox="0 0 48 48" width="120" height="120"><style>.fg{{stroke:#fff}}.dot{{fill:#fff}}</style>{MARK}</svg>
  <div>
    <div style="font-family:Georgia,serif;font-size:76px;font-weight:600;line-height:1.1">{cfg.get('title','')}</div>
    <div style="font-size:34px;opacity:.88;margin-top:18px">{cfg.get('tagline','')}</div>
    <div style="font-size:26px;opacity:.7;margin-top:28px">{cfg.get('institution','')}</div>
  </div>
</div></body></html>"""

with sync_playwright() as p:
    b = p.chromium.launch()
    for name, size in [("favicon-32.png", 32), ("apple-touch-icon.png", 180)]:
        pg = b.new_page(viewport={"width": size, "height": size})
        pg.set_content(f'<html><body style="margin:0">{flat.replace("<svg ", f"<svg width={size} height={size} ")}</body></html>')
        pg.screenshot(path=str(IMG / name), omit_background=True)
    pg = b.new_page(viewport={"width": 1200, "height": 630})
    pg.set_content(card)
    pg.screenshot(path=str(IMG / "social-card.png"))
    b.close()
print("Wrote favicon.svg, favicon-32.png, apple-touch-icon.png, social-card.png in", IMG)
