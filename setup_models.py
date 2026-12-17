"""Fetch the two optional third-party model packages after reviewing their terms."""

from pathlib import Path
import hashlib, subprocess, zipfile

store = Path(__file__).resolve().parent / ".local"
(store / "voices").mkdir(parents=True, exist_ok=True)


def fetch(url, dest, digest):
    if not dest.exists() or hashlib.sha256(dest.read_bytes()).hexdigest() != digest:
        tmp = dest.with_suffix(".part")
        subprocess.run(["curl", "-fL", "--retry", "2", url, "-o", str(tmp)], check=True)
        if hashlib.sha256(tmp.read_bytes()).hexdigest() != digest:
            raise ValueError("Checksum mismatch for " + url)
        tmp.replace(dest)


fetch(
    "https://models.silero.ai/models/tts/ru/v5_ru.pt",
    store / "voices/v5_ru.pt",
    "7ba04d42340fe0398042eed2e0d12d62e23096d626b1b9feff4dcb1309197ab4",
)
fetch(
    "https://alphacephei.com/vosk/models/vosk-model-small-ru-0.22.zip",
    store / "vosk.zip",
    "961d5ff98a17f4aa6de69864d0aa71fa5bac682301d2b5d17a3f24c5c99a46d4",
)
with zipfile.ZipFile(store / "vosk.zip") as archive:
    archive.extractall(store)
