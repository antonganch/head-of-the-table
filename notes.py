import json, threading, os, pathlib, datetime

folder = pathlib.Path(__file__).resolve().parent / ".local"
lock = threading.RLock()


def state(real, answer=None):
    path = pathlib.Path(os.environ.get("NOTES_DIR", folder)) / (
        "meeting-notes.json" if real else "demo-notes.json"
    )
    with lock:
        notes = (
            json.loads(path.read_text())
            if path.exists()
            else dict(name="Новичок", tasks=[])
        )
        if answer:
            title = answer["project"].strip()
            if title:
                notes["name"] = title[:48]
            for item in answer["tasks"]:
                owner = item["owner"]
                task = item["task"].strip()[:500]
                if (
                    task
                    and owner in range(4)
                    and not any(
                        t["owner"] == owner and t["task"] == task
                        for t in notes["tasks"]
                    )
                ):
                    notes["tasks"].append(
                        dict(
                            owner=owner,
                            task=task,
                            date=datetime.date.today().isoformat(),
                        )
                    )
            tmp = path.with_suffix(".tmp")
            tmp.write_text(json.dumps(notes, ensure_ascii=False, indent=2))
            os.chmod(tmp, 0o600)
            os.replace(tmp, path)
        return notes
