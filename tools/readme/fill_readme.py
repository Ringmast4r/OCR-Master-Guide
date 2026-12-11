"""Writes what the recorded runs printed into README.md, so its numbers are the ones of bench-run.tsv and never typed by hand.

  py -3.13 -B fill_readme.py            after record_bench.py

In README.md it fills what stands between these marks:
  <!-- run: NAME --> ... <!-- /run -->        a block with every line the run NAME printed
  <!-- cer: NAME ENGINE -->...<!-- /cer -->   the CER of ENGINE in the run NAME
"""
import re
import sys

from capture_tiles import REPO, recording

ROW = re.compile(r"^(\S+)\s+ok\s+([\d.]+)\s+(\d+)\s+([\d.]+)\s+([\d.]+)  ")


def main():
    runs = recording()
    readme = REPO / "README.md"
    text = readme.read_text(encoding="utf-8")

    def block(m):
        run = runs.get(m[1]) or sys.exit(f"bench-run.tsv has no run called {m[1]}")
        return f"<!-- run: {m[1]} -->\n```text\n$ {run['said']}\n\n" + "\n".join(run["lines"]) + "\n```\n<!-- /run -->"

    def cer(m):
        run = runs.get(m[1]) or sys.exit(f"bench-run.tsv has no run called {m[1]}")
        for line in run["lines"]:
            if (row := ROW.match(line)) and row[1] == m[2]:
                return f"<!-- cer: {m[1]} {m[2]} -->{row[4]}<!-- /cer -->"
        sys.exit(f"the run {m[1]} has no row for {m[2]}")

    text, blocks = re.subn(r"<!-- run: (\S+) -->.*?<!-- /run -->", block, text, flags=re.S)
    text, numbers = re.subn(r"<!-- cer: (\S+) (\S+) -->.*?<!-- /cer -->", cer, text, flags=re.S)
    readme.write_text(text, encoding="utf-8", newline="\n")
    print(f"README.md: {blocks} blocks and {numbers} numbers filled from bench-run.tsv")


if __name__ == "__main__":
    main()
