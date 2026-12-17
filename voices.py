import sys, pathlib, threading, re, subprocess, functools

work = pathlib.Path(__file__).resolve().parent / ".local"

import torch

torch.set_num_threads(4)
tts = torch.package.PackageImporter(str(work / "voices/v5_ru.pt")).load_pickle(
    "tts_models", "model"
)
voices = ["aidar", "xenia", "eugene", "baya"]
mutex = threading.Lock()


def synth(i, text):
    for pattern, word in [
        ("YouTube", "Ютуб"),
        ("TikTok", "Тик Ток"),
        ("Instagram", "Инстаграм"),
        ("Facebook", "Фейсбук"),
        ("GPT", "джи пи ти"),
        ("VR", "ви ар"),
        ("Codex", "Кодекс"),
    ]:
        text = re.sub(pattern, word, text, flags=re.I)
    text = re.sub("[*_#`]", "", text)
    chunks = []
    for w in text.split():
        if not chunks or len(chunks[-1]) + len(w) > 450:
            chunks.append("")
        chunks[-1] += " " + w
    with mutex, torch.inference_mode():
        audio = torch.cat(
            [
                tts.apply_tts(text=t.strip(), speaker=voices[i], sample_rate=48000)
                for t in chunks
            ]
        )
    return subprocess.check_output(
        [
            "ffmpeg",
            "-loglevel",
            "error",
            "-f",
            "f32le",
            "-ar",
            "48000",
            "-ac",
            "1",
            "-i",
            "-",
            "-af",
            "silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.055",
            "-b:a",
            "128k",
            "-f",
            "mp3",
            "-",
        ],
        input=audio.numpy().tobytes(),
        timeout=10,
    )


greeting = "Да, чем могу помочь?"
hello = [synth(i, greeting) for i in range(4)]


def voice(d):
    return hello[d["i"]] if d["text"] == greeting else synth(d["i"], d["text"][:1100])
