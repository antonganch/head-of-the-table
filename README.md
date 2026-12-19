# Head of the Table

Chair a morning briefing in a 3D boardroom. Point at a project lead, ask for an update, interrupt halfway through, then ask Dot to record who owns the next step. Give the newcomer a project and their new name will be above their seat when you return.

[Connect your ChatGPT account](docs/chatgpt.md) · [Development diary](docs/diary.md) · [Changelog](CHANGELOG.md) · [Contribute](CONTRIBUTING.md)

**[Watch Episode 03 · Who hired Lena?](https://youtu.be/5s2bMSnWHIs)** · 10:57 · [Episode 02](https://youtu.be/jfLmGC8PsoI) · [Episode 01](https://youtu.be/Q3pcuhw2Nks)

[06:01 · Can you spill the coffee?](https://youtu.be/5s2bMSnWHIs?t=361) · [08:22 · Who hired the new assistant?](https://youtu.be/5s2bMSnWHIs?t=502)

The interactive coffee cup and the assistant button appear in an experimental Quest 3 build. In the [four-person v0.2.0 release](https://github.com/antonganch/head-of-the-table/releases/tag/v0.2.0), you can [try a question without a microphone](#run-locally) or [ask Dot to pass the floor](#pass-the-floor-by-voice).

All three meetings are in Russian. For English subtitles on YouTube, turn on **CC** and choose **Settings → Subtitles/CC → Auto-translate → English**. YouTube translates the automatic Russian captions.

![Four participants in a seaside boardroom](docs/room.jpg)

**Early prototype for personal use.** The interface, speech recognition and voices are currently Russian. Documentation is in English. Tested on Apple Silicon with Python 3.9.6 and desktop Chrome. Quest 3 is the target headset. Immersive controls, microphone echo and frame rate still need hardware validation.

## Run locally

Use a Mac with Git, Python 3.9–3.11, Node.js, curl and FFmpeg on PATH. On an Apple Silicon Mac with Homebrew you can install prerequisites with `brew install python@3.11 node ffmpeg git`. Follow the [ChatGPT setup guide](docs/chatgpt.md) before starting. Review the model terms below before downloading.

```sh
git clone https://github.com/antonganch/head-of-the-table.git
cd head-of-the-table
python3.11 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python setup_models.py
```

Use your installed Python executable in place of `python3.11` if needed. The model downloads total about 183 MiB before extraction.

### Start the server

Check the default port with `lsof -nP -iTCP:8787 -sTCP:LISTEN`. If it shows no listener, run `python server.py`. Leave Terminal open. The server prints its ready message **before** it tries to open the port. Check for errors before opening [the boardroom](http://127.0.0.1:8787).

If the port is busy or you see `Address already in use`, leave the existing service alone. For a desktop session, check port 18647 with `lsof -nP -iTCP:18647 -sTCP:LISTEN`. If free, run `ROOM_PORT=18647 python server.py` and open [the alternate boardroom address](http://127.0.0.1:18647). The Quest steps below assume port 8787.

Stop the server with Ctrl+C. Next time, open the repository folder in Terminal, run `source .venv/bin/activate` and repeat the server step.

### Ask your first question

Choose **Только вымышленные факты** (fictional facts only). With the default data, click the **Atlas** button in the toolbar and paste **«Сколько мест осталось на экскурсию?»** into the text field. Press Enter. A Russian reply saying three places are left confirms the connection to ChatGPT. A local greeting alone does not. If the reply never arrives, see [connection troubleshooting](docs/chatgpt.md#troubleshooting).

## Chair your first meeting

1. Click an avatar or nameplate. This requests microphone access and starts continuous listening. The participant will greet you. Use the name buttons and text field for a quiet session.
2. Ask Dot **«Дот, запиши новичку задачу придумать слоган»** to assign the newcomer a tagline. Click the newcomer and say **«Твой проект называется Листопад. Что тебе поручено?»** to name the project and check their assignment.
3. Speak over an answer to interrupt. **Стоп** stops playback. Turn the microphone off separately. Headphones help prevent feedback. Allow several seconds for each GPT turn.
4. Open **Поручения** to review the notebook. Reload and choose the same data mode to restore the project and tasks. The conversation itself resets. Use WASD and mouse drag to explore.

Dot records assignments locally. Review the notebook for transcription or interpretation errors. No external task execution, scheduling or project synchronization is included.

## Pass the floor by voice

Enable the microphone once. Address a participant by name, or ask Dot to choose the responsible lead. For example, try **«Дот, передай слово новичку»** for a spoken introduction, or **«Пусть новичок сам ответит»** for a direct answer to the previous question. Follow-ups stay with the last speaker. A reference like **«Дот, запиши задачу новичку»** keeps Dot in charge of the notebook.

GPT selects a speaker and drafts the reply in one turn. A handoff can contain one introduction and one answer. Interrupting the introduction cancels the queued reply. Speech recognition can mishear names, especially non-Russian ones. Try a Russian project name, the text field or the avatar if that happens.

## Meta Quest 3

Enable developer mode and USB debugging on your headset. Install Android platform tools on the Mac. Connect a data cable and accept the headset authorization prompt. With the server running, run these commands on the Mac.

```sh
adb devices -l
adb -d reverse tcp:8787 tcp:8787
```

Open http://127.0.0.1:8787 in Quest Browser, choose the data mode, grant microphone access and select **Войти в VR**. Aim and pull the trigger to address a participant. Squeeze the grip to interrupt. Use a thumbstick for virtual movement while staying physically stationary. Keep the Mac awake and connected. To disconnect, close the tab and run `adb -d reverse --remove tcp:8787`.

## Use your own projects

Copy `data.json` to `.local/projects.json`. Keep exactly two entries. Edit their names, dates, fact lists and optional source links. Restart the server. The local UI reads this file in either mode. The project mode sends the snapshots to GPT. Demo mode substitutes fictional facts. Never enter secrets in the room.

Each mode stores a separate plaintext notebook in `.local/` as `demo-notes.json` or `meeting-notes.json`. Stop the server before editing or moving those files. Back them up if needed. Keep the server on loopback. Any local process or device with access to the forwarded port could use the service. Only connect a trusted headset.

## License and dependencies

Original code is [MIT licensed](LICENSE). Bundled Three.js 0.160.1 retains its [MIT notice](THREE-LICENSE). The separate downloads have their own terms. Review [Vosk models](https://alphacephei.com/vosk/models), [Silero Models](https://github.com/snakers4/silero-models) and [OpenAI terms](https://openai.com/policies/terms-of-use/) before use, especially for commercial deployments. No model weights, credentials or subscription are included. The setup script checks download hashes. Only load trusted PyTorch packages as they can execute code.
