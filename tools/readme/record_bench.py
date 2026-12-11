"""Records real runs of the repository's scripts for the README's pictures: every line each run printed, with the moment it came.

  py -3.13 -B record_bench.py                 every run; writes tools/readme/bench-run.tsv (run, seconds since its start, line;
                                              on the line of the command itself: how long the whole run took)
                                              and docs/bench-run.txt (the lines alone)
  py -3.13 -B record_bench.py noisy cleaned   only these runs again; the others stay as they were recorded

The runs use the Python of .venv (the PaddlePaddle side of scripts/install-best.ps1), and `list-torch` the one of .venv-torch.
capture_demo.py plays the three bench runs back into a terminal window and films them; the tiles show the others.
Kept: what the scripts themselves print (of the bench: its "image:" line, the heading and the rows). Not kept: what the
libraries say while they load (progress bars and warnings). A run that fails is not kept.
"""
import re
import subprocess
import sys
import tempfile
import time
from pathlib import Path

HERE = Path(__file__).resolve().parent
REPO = HERE.parents[1]
TSV, TXT = HERE / "bench-run.tsv", REPO / "docs" / "bench-run.txt"

# the engines that are installed and working on the machine this is recorded on; oneocr needs the Snipping Tool's files
PAGE = "tesseract,tesseract-psm6,rapidocr,paddleocr,paddleocr-vl,winocr"
RUNS = {
    "list": [".venv", "scripts/ocr_bench.py", "--list"],
    "list-torch": [".venv-torch", "scripts/ocr_bench.py", "--list"],
    "clean": [".venv", "scripts/ocr_bench.py", "samples/clean_300dpi.png", "--gt", "samples/ground_truth.txt", "--engines", PAGE],
    "noisy": [".venv", "scripts/ocr_bench.py", "samples/noisy_skewed.png", "--gt", "samples/ground_truth.txt", "--engines", PAGE],
    "ui": [".venv", "scripts/ocr_bench.py", "samples/screenshot_ui.png", "--gt", "samples/ground_truth_ui.txt",
           "--engines", "tesseract,tesseract-psm6-2x,rapidocr,paddleocr,winocr"],
    # out/ is not kept in the repository: the cleaned picture is made again each time
    "prep": [".venv", "scripts/preprocess.py", "samples/noisy_skewed.png", "-o", "out/noisy_clean.png", "--denoise", "--binarize", "sauvola"],
    "cleaned": [".venv", "scripts/ocr_bench.py", "out/noisy_clean.png", "--gt", "samples/ground_truth.txt", "--engines", "tesseract,tesseract-psm6"],
}


def python(venv):
    exe = REPO / venv / "Scripts" / "python.exe"
    return exe if exe.exists() else REPO / venv / "bin" / "python"


def record(name):
    venv, *run = RUNS[name]
    said = "python " + " ".join(run)
    (REPO / "out").mkdir(exist_ok=True)
    bench = "ocr_bench.py" in said and "--list" not in said
    # of a bench run, keep its own lines: the "image:" line, the heading, the rule, and one row for each engine
    own = re.compile(r"image: |engine +status |-{20,}$|(%s) " % "|".join(map(re.escape, run[run.index("--engines") + 1].split(",")))) if bench else None
    lines, begun = [], not bench
    with tempfile.TemporaryFile("w+", encoding="utf-8", errors="replace") as said_aside:
        start = time.perf_counter()
        proc = subprocess.Popen([str(python(venv)), "-X", "utf8", "-u", *run], cwd=REPO, stdout=subprocess.PIPE, stderr=said_aside,
                                text=True, encoding="utf-8", errors="replace")
        for line in proc.stdout:                                   # every line with the moment it came
            line = line.rstrip("\r\n")
            begun = begun or line.startswith("image: ")
            if begun and (not bench or not line.strip() or own.match(line)):
                lines.append((time.perf_counter() - start, line))
        status = proc.wait()
        took = time.perf_counter() - start
        said_aside.seek(0)
        aside = said_aside.read()
    while lines and not lines[-1][1].strip():
        lines.pop()
    while lines and not lines[0][1].strip():
        lines.pop(0)
    if status or not lines or any(" error: " in l for _, l in lines):
        sys.exit(f"{name} failed (status {status}); it was not kept\n" + "\n".join(l for _, l in lines)[-1500:] + "\n" + aside[-1500:])
    print(f"{name}: {took:.1f} s, {len(lines)} lines", flush=True)
    return [f"{name}\t{took:.2f}\t$ {said}"] + [f"{name}\t{t:.2f}\t{l}" for t, l in lines]


def main():
    wanted = sys.argv[1:] or list(RUNS)
    if bad := [n for n in wanted if n not in RUNS]:
        sys.exit("no such run: " + ", ".join(bad) + ". The runs are: " + ", ".join(RUNS))
    kept = {}
    if TSV.exists():
        for row in TSV.read_text(encoding="utf-8").splitlines():
            kept.setdefault(row.split("\t", 1)[0], []).append(row)
    for name in wanted:
        kept[name] = record(name)
        rows = [row for n in RUNS if n in kept for row in kept[n]]                       # written after every run, in the order above
        TSV.write_text("\n".join(rows) + "\n", encoding="utf-8", newline="\n")
        text, last = [], None
        for row in rows:
            n, _, line = row.split("\t", 2)
            if n != last and last is not None:
                text.append("")
            text.append(line)
            if line.startswith("$ "):
                text.append("")
            last = n
        TXT.write_text("\n".join(text) + "\n", encoding="utf-8", newline="\n")
    print("recorded: " + ", ".join(n for n in RUNS if n in kept))


if __name__ == "__main__":
    main()
