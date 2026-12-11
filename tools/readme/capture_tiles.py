"""Makes the README's tiles and the strip at its foot: docs/media/tile-*.webp, docs/media/foot.webp.

  py -3.13 -B capture_tiles.py            run record_bench.py first: several tiles show its recording (bench-run.tsv)

Every tile in tiles.html is photographed at 2x on a transparent page, so the rounded corners stay rounded on GitHub's light theme.
What the windows show is read here and handed to the page: boards.tsv, bench-run.tsv, the sections of docs/02-engine-atlas.md,
the headings of docs/06-pairing-recipes.md, and the noisy sample before and after scripts/preprocess.py (run again here, with
the Python of .venv, into the system's temporary folder). The little scene at the foot is one moment of the moving picture.
"""
import base64
import io
import re
import subprocess
import sys

from PIL import Image
from playwright.sync_api import sync_playwright

from render_hero import HERE, MEDIA, ORIGIN, WORK, quiet, serve_from

REPO = HERE.parents[1]
FONTS = ['700 35px "Cinzel Decorative"', '400 11px "DM Mono"', '500 13px "DM Mono"']
CUT = (40, 110, 1300, 560)                                 # the part of the sample page that has the text on it


def url(im):
    out = io.BytesIO()
    im.save(out, "PNG")
    return "data:image/png;base64," + base64.b64encode(out.getvalue()).decode()


def scene(browser, phase):
    """Hat, tapes and reading heads at one moment, cut out and cropped to what is there."""
    page = browser.new_page(viewport={"width": 1200, "height": 630})
    page.set_default_timeout(300_000)
    serve_from(page)
    page.goto(f"{ORIGIN}/hero.html?w=1200&h=630")
    page.wait_for_function("document.body.dataset.ready === '1' || !!document.body.dataset.error")
    if err := page.evaluate("document.body.dataset.error || ''"):
        sys.exit("the page says: " + err)
    shot = page.evaluate(f"renderFrame({phase}, 'solid')")
    page.close()
    cut = Image.open(io.BytesIO(base64.b64decode(shot.split(",", 1)[1]))).convert("RGBA")
    return url(cut.crop(cut.getchannel("A").getbbox()))


def recording():
    runs = {}
    for row in (HERE / "bench-run.tsv").read_text(encoding="utf-8").splitlines():
        name, took, line = row.split("\t", 2)
        run = runs.setdefault(name, {"took": float(took), "said": "", "lines": []})
        if line.startswith("$ "):
            run["said"] = line[2:]
        else:
            run["lines"].append(line)
    return runs


def boards():
    read, rows = "", []
    for line in (HERE / "boards.tsv").read_text(encoding="utf-8").splitlines():
        if line.startswith("# read\t"):
            read = line.split("\t")[1]
        elif line and not line.startswith("#"):
            rows.append(dict(zip(("board", "rank", "model", "type", "size", "overall"), line.split("\t"))))
    return read, rows


def table_rows(text):
    """Rows of the Markdown tables in a text, without each table's heading row."""
    n, inside = 0, False
    for line in text.splitlines():
        if re.match(r"\| *:?-", line):
            inside = True
        elif line.startswith("|") and inside:
            n += 1
        elif not line.startswith("|"):
            inside = False
    return n


def main():
    quiet()
    if not (HERE / "bench-run.tsv").exists():
        sys.exit("run record_bench.py first: the tiles show its recording")
    runs = recording()
    if missing := [n for n in ("list", "noisy", "prep", "cleaned") if n not in runs]:
        sys.exit("bench-run.tsv has no run called " + ", ".join(missing))
    read, board_rows = boards()

    sections, text = [], (REPO / "docs" / "02-engine-atlas.md").read_text(encoding="utf-8")
    parts = re.split(r"^## ", text, flags=re.M)[1:]
    for part in parts:
        if m := re.match(r"([A-Z])\. (.+)", part):
            sections.append({"letter": m[1], "name": m[2].strip(), "rows": table_rows(part)})
    recipes = [{"no": m[1], "name": m[2].strip()} for m in re.finditer(r"^## Recipe (\d+)\. (.+)$", (REPO / "docs" / "06-pairing-recipes.md").read_text(encoding="utf-8"), flags=re.M)]

    # the noisy sample before and after preprocess.py, with the flags of the recorded run
    WORK.mkdir(parents=True, exist_ok=True)
    clean = WORK / "noisy_clean.png"
    flags = runs["prep"]["said"].split(" -o out/noisy_clean.png ")[1].split()
    python = REPO / ".venv" / "Scripts" / "python.exe"
    if not python.exists():
        python = REPO / ".venv" / "bin" / "python"
    subprocess.run([str(python), "scripts/preprocess.py", "samples/noisy_skewed.png", "-o", str(clean), *flags], cwd=REPO, check=True, capture_output=True)
    before = Image.open(REPO / "samples" / "noisy_skewed.png").convert("RGB").crop(CUT)
    after = Image.open(clean).convert("RGB").crop(CUT)
    clean.unlink()

    data = {"read": read, "boards": board_rows, "runs": runs, "atlas": sections, "recipes": recipes, "before": url(before), "after": url(after)}
    with sync_playwright() as p:
        browser = p.chromium.launch(args=["--use-angle=swiftshader", "--enable-unsafe-swiftshader"])
        page = browser.new_page(viewport={"width": 1240, "height": 900}, device_scale_factor=2)
        page.set_default_timeout(120_000)
        serve_from(page)
        page.goto(f"{ORIGIN}/tiles.html")
        page.add_style_tag(content="body { background: transparent !important }")
        page.wait_for_function("typeof window.fill === 'function'")
        page.evaluate("d => window.fill(d)", data)
        page.evaluate("b => { document.getElementById('cut').src = b; }", scene(browser, 0.06))
        page.wait_for_function("[...document.images].every(i => i.complete && i.naturalWidth)")
        page.evaluate("document.fonts.ready")
        if not page.evaluate("fonts => fonts.every(f => document.fonts.check(f))", FONTS):
            sys.exit("a font is missing")
        if cut := page.evaluate("tooBig()"):
            sys.exit("cut off: " + "; ".join(cut))
        MEDIA.mkdir(parents=True, exist_ok=True)
        for name in page.evaluate("[...document.querySelectorAll('.tile, .foot')].map(t => t.id)"):
            png = page.locator("#" + name).screenshot(omit_background=True)
            file = MEDIA / f"{name}.webp"
            Image.open(io.BytesIO(png)).save(file, quality=84, method=6)
            print(f"{file.name}: {file.stat().st_size // 1024} KB")
        browser.close()
    print(f"atlas: {sum(s['rows'] for s in sections)} rows in {len(sections)} sections; recipes: {len(recipes)}")


if __name__ == "__main__":
    main()
