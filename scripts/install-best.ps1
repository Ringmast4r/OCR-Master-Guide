<#
.SYNOPSIS
  OCR Master Guide: install the leaderboard winners that fit an 8 GB GPU, natively on Windows.

  Two venvs, on purpose. PaddlePaddle ships cuDNN 9.5 and PyTorch ships cuDNN 9.10; loaded in one process they
  clash ("cudnn_cnn64_9.dll: the specified procedure could not be found"). Keeping them apart is the fix.

  .venv         PaddleOCR-VL 1.6   rank 1 OmniDocBench  (Baidu, 0.9B)     paddlepaddle-gpu + paddleocr[doc-parser]
                RapidOCR, pytesseract, winocr, jiwer, opencv           CPU engines + eval for the diff
  .venv-torch   MinerU 2.5         rank 2 OmniDocBench  (OpenDataLab)   mineru[core], vlm-transformers backend
                Marker + Surya 2   rank 5 olmOCR-Bench  (Datalab)       marker-pdf, surya-ocr
                Docling            IBM / Linux Foundation                docling
                Transformers       GLM-OCR, DeepSeek-OCR, dots.ocr, Chandra 4-bit, Nanonets-OCR2, LightOnOCR
                + the same CPU engines, so ocr_bench.py works in either venv

.USAGE
  .\scripts\install-best.ps1                 # both venvs (Python 3.11/3.12 via py launcher), ~6 GB of downloads
  .\scripts\install-best.ps1 -Cuda cu126     # torch/paddle CUDA tag (default cu126; cu118 for old drivers)
  .\scripts\install-best.ps1 -PaddleOnly     # just .venv
  .\scripts\install-best.ps1 -TorchOnly      # just .venv-torch
  Re-runnable. Tesseract itself: run install-windows.ps1 (winget) or skip it.
#>
param([string]$Cuda = "cu126", [switch]$PaddleOnly, [switch]$TorchOnly)
$ErrorActionPreference = "Stop"
$root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
Set-Location $root
Write-Host "== OCR Master Guide: install the best ($Cuda) ==" -ForegroundColor Cyan

$py = $null
foreach ($v in @("-3.12", "-3.11")) {
    try { & py $v --version *> $null; if ($LASTEXITCODE -eq 0) { $py = $v; break } } catch {}
}
if (-not $py) { throw "Need Python 3.11 or 3.12 via the py launcher: winget install Python.Python.3.12" }

function New-Venv($dir) {
    if (-not (Test-Path "$dir\Scripts\python.exe")) { & py $py -m venv $dir }
    & "$dir\Scripts\python.exe" -m pip install -U pip wheel
    return "$dir\Scripts\python.exe"
}

if (-not $TorchOnly) {
    Write-Host "`n-- .venv: PaddlePaddle GPU $Cuda + PaddleOCR-VL (rank 1) + CPU engines" -ForegroundColor Cyan
    $p = New-Venv ".venv"
    & $p -m pip install "paddlepaddle-gpu==3.2.1" -i "https://www.paddlepaddle.org.cn/packages/stable/$Cuda/"
    & $p -m pip install -U "paddleocr[doc-parser]"
    & $p -m pip install -r scripts\requirements.txt
    & $p -m pip install "opencv-python==4.10.0.84" "opencv-contrib-python==4.10.0.84"   # paddlex pin
    & $p -c "import paddle; print('paddle', paddle.__version__, 'cuda', paddle.device.is_compiled_with_cuda(), paddle.device.get_device())"
    & $p -c "import paddleocr; print('paddleocr', paddleocr.__version__)"
}

if (-not $PaddleOnly) {
    Write-Host "`n-- .venv-torch: torch $Cuda + Marker + Surya + Docling + Transformers + MinerU + CPU engines" -ForegroundColor Cyan
    $t = New-Venv ".venv-torch"
    & $t -m pip install torch torchvision --index-url "https://download.pytorch.org/whl/$Cuda"
    & $t -m pip install marker-pdf surya-ocr docling transformers accelerate bitsandbytes
    & $t -m pip install -U "mineru[core]"
    & $t -m pip install -r scripts\requirements.txt
    & $t -c "import torch; print('torch', torch.__version__, 'cuda', torch.cuda.is_available(), torch.cuda.get_device_name(0) if torch.cuda.is_available() else '')"
}

Write-Host "`n== next ==" -ForegroundColor Green
Write-Host "  .venv\Scripts\python -m paddleocr doc_parser -i samples\clean_300dpi.png --save_path out\vl     # rank 1, Markdown + JSON"
Write-Host "  .venv\Scripts\python scripts\ocr_bench.py samples\noisy_skewed.png --gt samples\ground_truth.txt   # Paddle side"
Write-Host "  .venv-torch\Scripts\mineru -p some.pdf -o out\mineru -b vlm-transformers                          # rank 2"
Write-Host "  .venv-torch\Scripts\marker_single some.pdf --output_dir out\marker"
Write-Host "  .venv-torch\Scripts\python scripts\ocr_bench.py samples\noisy_skewed.png --gt samples\ground_truth.txt   # torch side"
