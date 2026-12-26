# Connect your own ChatGPT account

The computer running the room hosts the Codex CLI. The headset connects to that computer. Each spoken or typed question starts an ephemeral CLI request using the account signed in on the host. Access and limits depend on that account. See [OpenAI authentication guidance](https://developers.openai.com/codex/auth/) and the [CLI guide](https://developers.openai.com/codex/cli/).

## Sign in on the host computer

Open Terminal under the same operating system account that will start the server. If you already have the Codex CLI, check its version and sign-in status below. If the shell cannot find `codex`, install it with `npm install -g @openai/codex` and repeat the checks.

```sh
codex --version
codex login status
```

If the correct ChatGPT account is already connected, keep that session. Otherwise run `codex login`, choose **Sign in with ChatGPT**, and finish in the browser using your own account. Check `codex login status` again. If another account or API billing is configured, stop and verify which account you intend to use before switching. Logging out affects other CLI sessions using those credentials.

Keep credentials in the CLI. Never paste passwords, API keys, browser cookies or authentication files into this project, the headset, a chat prompt or a GitHub issue.

## Verify the connection

The following check consumes a small amount of your Codex allowance.

```sh
codex exec --ephemeral --skip-git-repo-check -s read-only "Reply with only OK. Do not use tools."
```

After you receive `OK`, [review the model terms](../README.md#license-and-dependencies) and [install the room](../README.md#install-the-room). If you already installed it, go straight to [starting the server](../README.md#start-the-server). Your [first typed question](../README.md#ask-your-first-question) sends a second request through the signed-in account.

## What leaves your computer

Vosk transcribes microphone audio on the host. Silero synthesizes the reply there. GPT receives the question, up to 16 prior conversation entries, the selected notebook, role instructions and either demo facts or your project snapshots. The service does not import your ChatGPT conversations. Review your provider settings and avoid private details in demo questions too.

## Troubleshooting

- If Terminal cannot find codex, restart it after installation and check `command -v codex`. Run the server from that same terminal.
- If login works but responses fail, check usage limits, network access and CLI compatibility. The prototype was tested with CLI 0.178.0-alpha.5. Run `codex exec --help` and check for support for `--ignore-user-config`, `--ephemeral` and `--output-schema`. Update with `npm install -g @openai/codex@latest` if needed.
- If you hear a greeting only, try typing. Check browser microphone permissions and use a Russian phrase. If text arrives without speech, check FFmpeg and the model downloads.
- To disconnect the room, stop the server with Ctrl+C. Use `codex logout` only if you also want to sign the CLI out on this computer.
