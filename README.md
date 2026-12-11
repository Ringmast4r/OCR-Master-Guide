<p align="center">
  <img src="docs/media/hero.webp" width="100%" alt="OCR // Master Guide: the Ringmast4r top hat turns in the middle of three paper tapes. Each tape comes round as a strip of scanned paper, runs through a reading head, and leaves it as sharp text with every word in its box">
</p>

<p align="center"><b>RINGMAST4R</b>&nbsp;&nbsp;·&nbsp;&nbsp;13 GUIDES, 8 SCRIPTS&nbsp;&nbsp;·&nbsp;&nbsp;125 ENGINES AND TOOLS IN THE ATLAS&nbsp;&nbsp;·&nbsp;&nbsp;BOARDS READ AND BENCH RUN ON DECEMBER 11, 2026</p>

<p align="center">
<a href="#-leaderboard"><img src="https://img.shields.io/badge/%231_OmniDocBench-PaddleOCR--VL--1.8-0B7069?style=for-the-badge&labelColor=000000" alt="First on OmniDocBench: PaddleOCR-VL-1.8"></a>
<a href="#-leaderboard"><img src="https://img.shields.io/badge/%231_olmOCR--Bench-Chandra_OCR_0.1.0-14B8A6?style=for-the-badge&labelColor=000000" alt="First on olmOCR-Bench: Chandra OCR 0.1.0"></a>
<a href="docs/02-engine-atlas.md"><img src="https://img.shields.io/badge/Atlas-125_entries-000000?style=for-the-badge&labelColor=000000" alt="125 entries in the engine atlas"></a>
<a href="#-docs"><img src="https://img.shields.io/badge/Guides-13-000000?style=for-the-badge&labelColor=000000" alt="13 guides"></a>
<a href="#-install"><img src="https://img.shields.io/badge/Runs_on-Windows_%2B_Linux-000000?style=for-the-badge&labelColor=000000" alt="Runs on Windows and Linux"></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/Code-MIT-000000?style=for-the-badge&labelColor=000000" alt="The code is under the MIT licence"></a>
</p>

<br>

## `> what_is_this`

```text
you@pc:~$ cat ocr-master-guide.txt

  NAME:      OCR // Master Guide
  ANSWERS:   which OCR reads best in 2026, and which one fits your pages and your machine
  RANKS BY:  OmniDocBench (OpenDataLab) and olmOCR-Bench (Ai2), copied from their own pages
  COVERS:    125 engines and tools in 12 sections, from Tesseract to the vision-language models
  PROVES:    a bench script that runs every engine you have on your own page and counts the errors
  RUNS ON:   Windows 10 and 11, Linux, WSL 2. The model run here is 0.9B and fits an 8 GB GPU
  STATUS:    boards read and bench run on December 11, 2026
```

The answer to "which OCR is best" in 2026 is not Tesseract. It is a small vision-language model that reads a whole page and writes Markdown, and two public boards keep score. This guide copies the top of both boards with the date, says which engine to pick for which kind of page, installs the ones that fit a home GPU, and gives you a script to check all of it on your own pages.

`Windows` `Linux` [`PaddleOCR`](https://github.com/PaddlePaddle/PaddleOCR) [`Tesseract`](https://github.com/tesseract-ocr/tesseract) [`RapidOCR`](https://github.com/RapidAI/RapidOCR) `Python` `OCR` `Reference` - every OCR engine worth knowing, ranked by the public boards and measured on your own page.

<br>

## `> screens`

<p align="center"><img src="docs/media/demo.webp" width="100%" alt="The bench in a terminal: three runs of ocr_bench.py, on the clean sample page, the noisy tilted one and a screenshot. Each ends in a table with one row for each engine: seconds, letters read, error rates and the start of the text it read"></p>

Three real runs of [`scripts/ocr_bench.py`](scripts/ocr_bench.py) on this repository's own sample pictures, on December 11, 2026 (Windows 10, RTX 3070 with 8 GB): the clean page, the noisy and tilted page, and a screenshot. A run takes minutes, most of them a model loading, so the film plays each one faster than it was: every row still comes at the moment its engine finished, and the bar at the top counts the real seconds. The seconds in the table are the real ones, model loading included. The PC was busy with other work during these runs, so the seconds are on the high side: read them against each other, not as records. [The same lines as text](docs/bench-run.txt).

<br>

## `> what_it_does`

<p align="center"><img src="docs/media/tile-leaderboard.webp" width="100%" alt="Two boards, read today: the top eight of OmniDocBench and the top three of olmOCR-Bench, copied from their own pages on December 11, 2026"></p>
<p align="center"><img src="docs/media/tile-pick.webp" width="100%" alt="Which engine for which job: a list of kinds of work and the engine to try first for each"></p>
<p align="center"><img src="docs/media/tile-bench.webp" width="100%" alt="Measured on your own page: the error rate and the seconds of each engine on the noisy sample page, from a real run of ocr_bench.py"></p>
<p align="center"><img src="docs/media/tile-preprocess.webp" width="100%" alt="Clean the page for the old engines: the noisy sample page before and after preprocess.py, and how far Tesseract's error rate fell"></p>
<p align="center"><img src="docs/media/tile-install.webp" width="100%" alt="One script installs the winners: what ocr_bench.py --list finds in the environment that install-best.ps1 built"></p>
<p align="center"><img src="docs/media/tile-atlas.webp" width="100%" alt="Every engine, not only the winners: the twelve sections of the engine atlas and how many entries each has"></p>
<p align="center"><img src="docs/media/tile-recipes.webp" width="100%" alt="Recipes, start to finish: the fourteen pipelines of the recipes guide, one for each kind of document"></p>

<br>

## `> leaderboard`

Two public boards, both open and both rerunnable. The rows below are copied from each project's own page on **December 11, 2026**. They move every month, so follow the link before you quote one.

### OmniDocBench (OpenDataLab, Shanghai AI Laboratory)

1,651 PDF pages of 10 document types. It scores text, formulas, tables and reading order of a whole page as one parse. The table on [its page](https://github.com/opendatalab/OmniDocBench) is headed "v1.6_full" and has 43 rows; these are the first fifteen. Its newest entry was added on December 7, 2026.

| Rank | Model | Kind | Size | Overall |
|:----:|:------|:-----|:----:|:-------:|
| 1 | **PaddleOCR-VL-1.8** | Specialized VLM | 0.9B | **97.43** |
| 2 | Ki-OCR | Specialized VLM | 1.3B | 97.27 |
| 3 | Sangfor-OCR | Specialized VLM | 1.2B | 97.12 |
| 4 | Youtu-Parsing-Omni | Omni-modal parser | 5B | 97.11 |
| 5 | OXR-1.0 | Specialized VLM | 1.3B | 97.03 |
| 6 | TeleOCR | Specialized VLM | 1.2B | 96.91 |
| 7 | OvisOCR3 | Specialized VLM | 0.8B | 96.6861 |
| 8 | OvisOCR2 | Specialized VLM | 0.8B | 96.47 |
| 9 | MiniCPM-OCR 1.0 | Specialized VLM | 1.3B | 96.44 |
| 10 | [PaddleOCR-VL-1.6](https://github.com/PaddlePaddle/PaddleOCR) (the one installed and run here) | Specialized VLM | 0.9B | 96.34 |
| 11 | [MinerU2.5-Pro](https://github.com/opendatalab/MinerU) | Specialized VLM | 1.2B | 95.75 |
| 12 | [GLM-OCR](https://huggingface.co/zai-org) | Specialized VLM | 0.9B | 95.22 |
| 13 | PaddleOCR-VL-1.5 | Specialized VLM | 0.9B | 94.93 |
| 14 | PaddleOCR-VL | Specialized VLM | 0.9B | 94.18 |
| 15 | Unlimited-OCR | Specialized VLM | 3B | 94.00 |

Further down the same table: Gemini 3 Pro is 23rd with 92.91, [dots.ocr](https://github.com/rednote-hilab/dots.ocr) 26th with 90.77, DeepSeek-OCR 2 28th with 90.25, GPT-5.2 34th with 86.59, olmOCR 37th with 85.74 and Marker 43rd with 78.44.

### olmOCR-Bench (Ai2, Allen Institute for AI)

Over 7,000 test cases across 1,400 documents: is this sentence there, is this table cell right, is the formula right. It leans on old scans, tiny text and pages with several columns, in English. The table on [its page](https://github.com/allenai/olmocr) has no date; it is the same nine rows this guide found in September 2026.

| Rank | Model | Overall |
|:----:|:------|:-------:|
| 1 | [**Chandra OCR 0.1.0**](https://github.com/datalab-to/chandra) | **83.1** |
| 2 | Infinity-Parser 7B | 82.5 |
| 3 | [olmOCR v0.4.0](https://github.com/allenai/olmocr) | 82.4 |
| 4 | [PaddleOCR-VL](https://github.com/PaddlePaddle/PaddleOCR) | 80.0 |
| 5 | [Marker 1.10.1](https://github.com/datalab-to/marker) | 76.1 |
| 6 | [DeepSeek-OCR](https://github.com/deepseek-ai/DeepSeek-OCR) | 75.7 |
| 7 | [MinerU 2.5.4](https://github.com/opendatalab/MinerU) | 75.2 |
| 8 | Mistral OCR API | 72.0 |
| 9 | [Nanonets-OCR2-3B](https://huggingface.co/nanonets/Nanonets-OCR2-3B) | 69.5 |

### What the two boards say together

- **PaddleOCR-VL is the only family in the top five of both.** Version 1.8 is first on OmniDocBench, and the family is fourth on olmOCR-Bench. It is the default pick in this guide, and version 1.6 is the one that ran on the 8 GB card here.
- **The top of OmniDocBench is small models, and it is crowded.** Fourteen of the first fifteen are between 0.8B and 3B, and the first nine are within one point of each other. Ten of the fifteen were not on the board when this guide was first written in September 2026.
- **The models that win olmOCR-Bench are large.** Infinity-Parser is 7B and olmOCR is listed as 7B on the other board. See [the model cards](docs/07-vlm-document-parsers.md) for what that needs.
- **The cloud is behind the small open models** on both boards: Gemini 3 Pro is 23rd on OmniDocBench and the Mistral OCR API is 8th of 9 on olmOCR-Bench.
- **Tesseract, EasyOCR and the other classical engines are on neither board.** The boards score the structure of a page as Markdown, not plain text. On clean printed text the old engines still work, and the bench below shows it.

The nine models that are new at the top of OmniDocBench are in the table because the board lists them. This guide has not installed them and its atlas does not describe them yet.

<br>

## `> pick_an_engine`

Best first. The first column of picks is for a machine with a GPU, the second for one without.

| You have | Try first (GPU) | Without a GPU | Why |
|:---------|:----------------|:--------------|:----|
| Any PDF or page image, and you want the best Markdown | **PaddleOCR-VL** | Docling + RapidOCR | First on OmniDocBench, 0.9B, runs on Windows as it is |
| A folder of PDFs, end to end | **MinerU 2.5** (`-b vlm-transformers`) | MinerU `-b pipeline` | Takes the whole folder and writes JSON and Markdown |
| English scans: old, several columns, tiny text | **Chandra** (4-bit) or **olmOCR** (WSL 2) | Marker | The top of olmOCR-Bench |
| A product that needs a permissive licence | **GLM-OCR** (MIT) or **PaddleOCR-VL** (Apache-2.0) | RapidOCR (Apache-2.0) | No copyleft |
| Screenshots and UI text on Windows | OneOCR (the Snipping Tool's engine) | Windows.Media.Ocr, PowerToys | Built into the system, instant |
| Clean printed scans to a searchable PDF/A | PaddleOCR-VL for the text, OCRmyPDF for the PDF layer | Tesseract through OCRmyPDF | OCRmyPDF is the tool that writes PDF/A |
| Phone photos, shadows, tilt | PaddleOCR-VL or dots.ocr | RapidOCR + OpenCV | Trained on photos |
| Handwriting of today | Surya 2, Qwen3-VL 8B (Ollama) | TrOCR on single lines | The VLMs read cursive |
| Handwriting from historical archives | Kraken + eScriptorium | PyLaia | You can train them on your own material |
| Receipts, invoices, forms to fields | PaddleOCR-VL or Nanonets-OCR2, then an LLM | PP-StructureV3 | Structure first, then the fields |
| Formulas | MinerU or PaddleOCR-VL (pages), pix2tex (crops) | UniMERNet | LaTeX out |
| Chinese, Japanese, Korean, Arabic, Indic | PaddleOCR-VL, dots.ocr | PaddleOCR, Tesseract script models | Trained on many languages |
| Thousands of pages | A vLLM server with PaddleOCR-VL, or the olmOCR pipeline | OCRmyPDF `--jobs`, a pool of RapidOCR | Batched inference |
| Nothing to install, pay by the page | Gemini 3 Pro, Mistral OCR | Azure Read | Cloud, and behind the open models on both boards |

The recipes with their commands: [`docs/06-pairing-recipes.md`](docs/06-pairing-recipes.md).

<br>

## `> install`

On Windows one script installs the engines that fit an 8 GB GPU. It builds **two** Python environments on purpose: PaddlePaddle and PyTorch each bring their own cuDNN files, and loaded in one process they break each other (`cudnn_cnn64_9.dll: the specified procedure could not be found`).

```powershell
git clone https://github.com/Ringmast4r/OCR-Master-Guide.git
cd OCR-Master-Guide
.\scripts\install-best.ps1                # both environments, about 6 GB of downloads
.\scripts\install-best.ps1 -PaddleOnly    # or only .venv
.\scripts\install-best.ps1 -TorchOnly     # or only .venv-torch
```

| Environment | What goes in it |
|:--|:--|
| `.venv` | PaddlePaddle for the GPU, PaddleOCR with PaddleOCR-VL, and the engines for the comparison: RapidOCR, pytesseract, winocr, oneocr, with jiwer and OpenCV |
| `.venv-torch` | PyTorch for the GPU, Marker, Surya, Docling, Transformers (for GLM-OCR, DeepSeek-OCR, dots.ocr, Chandra in 4-bit, Nanonets-OCR2), MinerU |

Tesseract itself is a program, not a Python package: [`scripts/install-windows.ps1`](scripts/install-windows.ps1) gets it with winget, together with the CPU engines alone if you have no GPU.

Linux: `bash scripts/install-linux.sh --gpu`, then `pip install "paddleocr[doc-parser]" "mineru[core]" marker-pdf`. Model servers (vLLM) and olmOCR's pipeline run on Linux and WSL 2 only: [`docs/05`](docs/05-linux-stack.md).

The model that is first on the board, from Python:

```python
from paddleocr import PaddleOCRVL
pipe = PaddleOCRVL()                         # fetches the weights on the first run
for r in pipe.predict("page.png"):
    r.save_to_markdown("out/"); r.save_to_json("out/")
```

With paddleocr 3.7.0, the version on the machine this was written on, that line loads PaddleOCR-VL-1.6. A newer paddleocr may load a newer model.

<br>

## `> measure`

A board is someone else's pages. Type out thirty lines of your own and run every engine you have against them:

```powershell
.venv\Scripts\python scripts\ocr_bench.py --list                                                       # what is installed
.venv\Scripts\python scripts\ocr_bench.py samples\noisy_skewed.png --gt samples\ground_truth.txt       # all of them, side by side
.venv\Scripts\python scripts\ocr_bench.py page.png --gt page.txt --engines tesseract,rapidocr --save out\
```

What it printed for the noisy, tilted sample page on December 11, 2026. CER is the share of letters wrong, WER the share of words. The seconds include loading the model, on a PC that was busy with other work:

<!-- run: noisy -->
```text
$ python scripts/ocr_bench.py samples/noisy_skewed.png --gt samples/ground_truth.txt --engines tesseract,tesseract-psm6,rapidocr,paddleocr,paddleocr-vl,winocr

image: samples/noisy_skewed.png   gt: samples/ground_truth.txt   gpu: True

engine                 status                                 sec  chars     CER     WER  preview
--------------------------------------------------------------------------------------------------------------
tesseract              ok                                    3.36    288   0.025   0.075  OCR Master Guide sample page 01 | The quick brown fox jumps 
tesseract-psm6         ok                                    2.35    328   0.591   1.275  | | . | lr < ter Guide sample page ae | i : 3 Pe brown fox j
rapidocr               ok                                   20.12    281   0.000   0.000  OCR Master Guide sample page 01 | The quick brown fox jumps 
paddleocr              ok                                   69.18    281   0.000   0.000  OCR Master Guide sample page 01 | The quick brown fox jumps 
paddleocr-vl           ok                                  120.61    281   0.000   0.000  OCR Master Guide sample page 01 | The quick brown fox jumps 
winocr                 ok                                    1.08    281   0.039   0.100  OCR Master Guide sample page 01 The quick brown fox jumps ov
```
<!-- /run -->

The old engines need a clean page first. [`scripts/preprocess.py`](scripts/preprocess.py) makes one with OpenCV (flatten the page, take the tilt out, remove noise, turn it black and white, make it larger). On the same sample, `--denoise --binarize sauvola` took Tesseract in single-block mode (`--psm 6`) from a CER of <!-- cer: noisy tesseract-psm6 -->0.591<!-- /cer --> to <!-- cer: cleaned tesseract-psm6 -->0.007<!-- /cer -->:

<!-- run: cleaned -->
```text
$ python scripts/ocr_bench.py out/noisy_clean.png --gt samples/ground_truth.txt --engines tesseract,tesseract-psm6

image: out/noisy_clean.png   gt: samples/ground_truth.txt   gpu: True

engine                 status                                 sec  chars     CER     WER  preview
--------------------------------------------------------------------------------------------------------------
tesseract              ok                                    5.70    283   0.014   0.025  OCR Master Guide sample page 01 |  | The quick brown fox jum
tesseract-psm6         ok                                    1.33    281   0.007   0.025  OCR Master Guide sample page 01 | The quick brown fox jumps 
```
<!-- /run -->

Do not hand the black-and-white page to PaddleOCR, RapidOCR or a VLM. They want the picture as it is: [`docs/08-preprocessing.md`](docs/08-preprocessing.md).

<br>

## `> architecture`

How the guide chooses, as one drawing: start from what you are reading, then from what your machine has.

```mermaid
%%{init: {'theme':'dark', 'themeVariables': {'primaryColor':'#0B7069','primaryTextColor':'#ffffff','primaryBorderColor':'#14B8A6','lineColor':'#2DD4BF','fontSize':'14px'}}}%%
flowchart TD
    A["What are you reading?"] --> B{"Text on a screen?"}
    B -- yes --> C["Windows: OneOCR, PowerToys<br/>Linux: NormCap"]
    B -- no --> G{"A GPU with 8 GB or more?"}
    G -- yes --> H["PaddleOCR-VL<br/>MinerU 2.5 for whole folders<br/>Chandra in 4-bit for old English scans"]
    G -- no --> D{"A clean printed scan?"}
    D -- yes --> E["Tesseract through OCRmyPDF<br/>or RapidOCR"]
    D -- no --> I["Docling + RapidOCR<br/>MinerU with the pipeline backend"]
    H --> J{"Handwriting?"}
    J -- yes --> K["Surya 2, Qwen3-VL<br/>historical: Kraken"]
    J -- no --> L["If it matters, run a second engine<br/>and read where they differ (recipe 13)"]
```

1. **Text on a screen** is the easy case: the system already has an engine for it, and it answers at once.
2. **With a GPU**, a small vision-language model reads the whole page (layout, tables, formulas) and writes Markdown. It can also invent text that is not there, which is why the last box exists.
3. **Without a GPU**, a clean scan goes to Tesseract or RapidOCR, and anything harder to a pipeline that finds the layout first.
4. **Then measure.** `ocr_bench.py` on your own pages is the last word, not the board.

The engines by generation, with the whole list in [`docs/02-engine-atlas.md`](docs/02-engine-atlas.md):

| Generation | Engines | Runs on | Character |
|:-----------|:--------|:--------|:----------|
| **5. VLM document parsers** | PaddleOCR-VL, MinerU 2.5, GLM-OCR, Chandra, olmOCR, DeepSeek-OCR 2, dots.ocr, HunyuanOCR, Nanonets-OCR2, LightOnOCR, Granite-Docling, Surya 2, Qwen3-VL | GPU (or a slow CPU) | One model does layout, text, tables and formulas. The best accuracy. Can invent text |
| **4. Document parsers (pipelines)** | Marker, MinerU pipeline, Docling, olmOCR, Unstructured, OCRmyPDF | CPU or GPU | Layout, reading order and tables to Markdown, JSON or PDF/A |
| **3. Detector + recognizer** | PaddleOCR PP-OCRv5 and v6, RapidOCR, EasyOCR, docTR, OnnxTR, MMOCR, OpenOCR | CPU or GPU | Boxes and strings. Copes with photos and rotation |
| **2. Classical line OCR** | Tesseract 5, Kraken, Calamari, OCRopus | CPU | Fast, tiny, 100+ languages. Dislikes tilt, photos and handwriting |
| **1. Handwriting** | TrOCR, PyLaia, Kraken, Transkribus, eScriptorium | CPU or GPU | Works line by line; you can train it on your own hand or archive |
| **0. In the system** | Windows.Media.Ocr, OneOCR, PowerToys, Apple Vision | CPU or NPU | Nothing to install, very good on screenshots |
| **Cloud** | Gemini 3, Mistral OCR, Azure Document Intelligence, Google Document AI, AWS Textract | API | Pay by the page, ready-made forms, behind the open models on both boards |

<br>

## `> docs`

Thirteen guides. They were written in September 2026: where one of them names a rank, the tables above are newer.

| # | Guide | What it covers |
|:-:|:------|:---------------|
| 01 | [What OCR actually is](docs/01-what-is-ocr.md) | The pipeline, five generations of engines, CTC and attention and VLMs, the metrics, how each kind fails |
| 02 | [Engine atlas](docs/02-engine-atlas.md) | Every engine and tool: kind, licence, GPU, system, best for, weak spot, install line, link |
| 03 | [Tesseract deep dive](docs/03-tesseract-deep-dive.md) | Running the classical engine properly: tessdata_best, PSM and OEM, config variables, output formats, fine-tuning |
| 04 | [Windows stack](docs/04-windows-stack.md) | The UB Mannheim installer, Windows.Media.Ocr, OneOCR, PowerToys, CUDA on Windows, WSL 2 |
| 05 | [Linux stack](docs/05-linux-stack.md) | apt, dnf and pacman, OCRmyPDF, NormCap, Paperless-ngx, vLLM servers, Docker, GPU |
| 06 | [Pairing recipes](docs/06-pairing-recipes.md) | 14 whole pipelines by kind of document, voting between engines, correction by an LLM |
| 07 | [VLM document parsers](docs/07-vlm-document-parsers.md) | Model cards, what fits in 8 GB, the vLLM, Transformers and Ollama routes |
| 08 | [Preprocessing](docs/08-preprocessing.md) | DPI, tilt, black and white, noise, borders, and when not to do any of it (VLMs) |
| 09 | [Evaluation](docs/09-evaluation.md) | CER and WER, jiwer, dinglehopper, both boards explained, making your own ground truth |
| 10 | [Training and fine-tuning](docs/10-training-finetuning.md) | tesstrain, Kraken ketos, PaddleOCR, PyLaia, TrOCR, LoRA for a small VLM |
| 11 | [Cloud APIs](docs/11-cloud-apis.md) | Gemini, Mistral OCR, Azure, Google, AWS, the price of 1,000 pages |
| 12 | [Glossary](docs/12-glossary.md) | Every acronym in this repository, one line each |
| 13 | [Link index](docs/13-link-index.md) | Every project named here, in alphabetical order, with its address |

<br>

## `> tech_stack --full`

"Version here" is what is on the machine the bench above ran on: Windows 10 Home (build 19045), an RTX 3070 with 8 GB, driver 621.14.

| Layer | What | Version here | What it does |
|:--|:--|:--|:--|
| First on the board | [PaddleOCR](https://github.com/PaddlePaddle/PaddleOCR) with PaddleOCR-VL, on [PaddlePaddle](https://github.com/PaddlePaddle/Paddle) for the GPU | paddleocr 3.7.0, weights PaddleOCR-VL-1.6, paddlepaddle-gpu 3.2.1 | Reads a whole page and writes Markdown and JSON. `.venv` |
| Detector + recognizer | PaddleOCR PP-OCRv6, [RapidOCR](https://github.com/RapidAI/RapidOCR) on ONNX Runtime | paddleocr 3.7.0, rapidocr 3.9.2, onnxruntime 1.29.0 | Boxes and strings, on the CPU or the GPU |
| Classical | [Tesseract](https://github.com/tesseract-ocr/tesseract) through pytesseract | Tesseract 5.4.0 (English only, not on the PATH), pytesseract 0.3.13 | The engine for clean print, and for the comparison |
| In the system | Windows.Media.Ocr through winocr, OneOCR through oneocr | winocr 0.0.15, oneocr 1.0.12 | Screenshots. OneOCR needs the Snipping Tool's files and did not start here: [docs/04](docs/04-windows-stack.md) |
| The other side | [PyTorch](https://pytorch.org/), [Marker](https://github.com/datalab-to/marker), [Surya](https://github.com/datalab-to/surya), [Docling](https://github.com/docling-project/docling), Transformers | torch 2.14.0 (cu126), marker-pdf 2.0.0, surya-ocr 0.22.1, docling 2.126.0, transformers 4.57.6 | `.venv-torch`. Installed here, not part of the bench above |
| Cleaning | [OpenCV](https://opencv.org/), NumPy | opencv-python 4.10.0.84 | [`scripts/preprocess.py`](scripts/preprocess.py) |
| Counting | Python, standard library | 3.11.9 | [`scripts/ocr_bench.py`](scripts/ocr_bench.py): its own edit distance, CER and WER |
| Pictures | [three.js](https://threejs.org/) r180, [Playwright](https://playwright.dev/python/) 1.60, Pillow 13, NumPy 2.4 | Python 3.13 | [`tools/readme/`](tools/readme): the moving picture, the tiles and the film of the bench, all drawn offline from files in this repository |

**Files worth opening**

| File | What is in it |
|:--|:--|
| [`scripts/ocr_bench.py`](scripts/ocr_bench.py) | Runs every installed engine on one picture and compares seconds, CER and WER |
| [`scripts/preprocess.py`](scripts/preprocess.py) | OpenCV on the command line for the classical engines: tilt, black and white, noise, size |
| [`scripts/install-best.ps1`](scripts/install-best.ps1) | Windows: the two environments with the GPU engines |
| [`scripts/install-windows.ps1`](scripts/install-windows.ps1), [`scripts/install-linux.sh`](scripts/install-linux.sh) | Tesseract and the CPU engines, on Windows and on Linux |
| [`scripts/tesseract_quickstart.py`](scripts/tesseract_quickstart.py) | Finds `tesseract.exe`, tries every page mode, writes out how sure it was of each word |
| [`scripts/windows_native_ocr.py`](scripts/windows_native_ocr.py) | Windows.Media.Ocr and OneOCR from Python |
| [`scripts/make_samples.py`](scripts/make_samples.py) | Draws the three sample pictures in [`samples/`](samples) again, with their text |
| [`docs/bench-run.txt`](docs/bench-run.txt) | What the runs in the film printed |
| [`tools/readme/record_bench.py`](tools/readme/record_bench.py) | Records those runs for the pictures and for this page; [`tools/readme/boards.tsv`](tools/readme/boards.tsv) is the top of the two boards as read |

**How it is checked.** There is no build. The bench is the test: `tools/readme/record_bench.py` runs it on the three samples and keeps nothing from a run in which an engine fails. The boards are copied by hand from their pages into `boards.tsv` with the day they were read. The pictures are made with `record_bench.py`, then `capture_demo.py`, `capture_tiles.py` and `render_hero.py` in `tools/readme/`, and `fill_readme.py` writes the recorded tables into this page. The models are fetched by their own libraries on first use and kept in their own folders, not in this repository.

<br>

## `> good_to_know`

- **Clean the page for the classical engines, not for the VLMs.** Tesseract wants a straight, black-and-white line at 300 DPI. PaddleOCR-VL wants the colour picture as it is.
- **A PDF that already has text in it needs no OCR.** MinerU, Marker and Docling look for a text layer first. Do the same.
- **Two engines and a comparison beat one.** Run PaddleOCR-VL and RapidOCR, line the results up and read where they differ (recipe 13). It is the cheapest way to catch a VLM inventing text.
- **Correction by an LLM is measured, not assumed.** It repairs obvious slips and invents likely words about as often. Take the CER before and after (recipe 12).
- **A board is where you start, not the verdict.** Thirty lines of your own documents through `ocr_bench.py` count for more than both boards.
- **Where we did not look, we say so.** Only the engines in the film were run for this page. MinerU was not installed on this machine, the engines of `.venv-torch` were not benched, the Linux script was not run here, and the nine models that are new at the top of OmniDocBench were not tried.
- **Licences.** The scripts and the text are under the [MIT licence](LICENSE). The pictures are not: see [`docs/media/LICENSE.txt`](docs/media/LICENSE.txt). Every engine has its own licence, some of them copyleft; the [atlas](docs/02-engine-atlas.md) lists them.
- **Names.** The engines, models and boards named here belong to their makers. This guide is not from any of them and none of them has looked at it.

<br>

## `> related_projects`

| | |
|:--|:--|
| [PaddlePaddle/PaddleOCR](https://github.com/PaddlePaddle/PaddleOCR) | PaddleOCR-VL, first on OmniDocBench |
| [opendatalab/OmniDocBench](https://github.com/opendatalab/OmniDocBench) | The first board |
| [allenai/olmocr](https://github.com/allenai/olmocr) | olmOCR and the second board, olmOCR-Bench |
| [datalab-to/chandra](https://github.com/datalab-to/chandra) | First on olmOCR-Bench |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | A whole folder of PDFs, end to end |
| [datalab-to/marker](https://github.com/datalab-to/marker) | PDF to Markdown, every day |
| [tesseract-ocr/tesseract](https://github.com/tesseract-ocr/tesseract) | The classical engine, still the way to a PDF/A through OCRmyPDF |
| [**VPN // Comparison**](https://github.com/Ringmast4r/vpn-comparison) | Another Ringmast4r guide made the same way: read the source, then run it yourself |

<p align="center"><img src="docs/media/foot.webp" width="100%" alt="OCR // Master Guide · Ringmast4r · rank, install, measure"></p>
