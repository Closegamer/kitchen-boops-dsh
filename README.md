<p align="center"><img src="assets/logo.png" width="140" alt="Kitchen Boops"></p>

<h1 align="center">Kitchen Boops for DeepSeek Harness</h1>

<p align="center">
  <b>Three boops when the answer is ready.</b><br>
  A DeepSeek Harness plugin that plays three short sounds when the agent finishes an answer, so you can hear the result from another room.
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-22c55e?style=flat-square" alt="License: MIT"></a>
  <img src="https://img.shields.io/badge/DeepSeek%20Harness-0.2.x-4D6BFE?style=flat-square" alt="DeepSeek Harness 0.2.x">
  <img src="https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-06b6d4?style=flat-square" alt="Windows, macOS, Linux">
  <img src="https://img.shields.io/badge/telemetry-none-ef4444?style=flat-square" alt="No telemetry">
</p>

<p align="center">
  <b>English</b> | <a href="README.ru.md">Русский</a>
</p>

This is a DeepSeek Harness plugin, not a skill. It listens to session completion events and needs no manual command.

## Description

1. Plays three short descending boops when the agent finishes an answer.
2. Generates the sound locally as a small WAV. No network, no account, no telemetry.
3. Works on Windows, macOS, and Linux.
4. Has no Node, npm, or build step for the user. DeepSeek Harness loads the plugin.

Author: Alexander Grigoriev (Closegamer)

## Requirements

- DeepSeek Harness with the standard desktop or web profile.
- An audio output device on the machine that runs DeepSeek Harness.
- Network access only for the first installation from GitHub.

## Installation

### From the Plugins page (recommended)

1. Open DeepSeek Harness.
2. Open **Plugins** in the sidebar.
3. Click **Add plugin** or **Install**.
4. Paste the repository URL:

```text
https://github.com/Closegamer/kitchen-boops-dsh
```

5. Click **Install**. The plugin manager adds the package to the profile and enables the bundle.
6. Start a new chat and ask a question. Three boops play when the answer is ready.

If hot reload is on, the plugin loads immediately. Otherwise restart DeepSeek Harness.

### Manual profile install (advanced)

1. Add the package to the profile:

```powershell
dsh plugin --profile desktop add github:Closegamer/kitchen-boops-dsh
```

2. Add `kitchen-boops-dsh` to `dsh.profile.bundles` in `%USERPROFILE%\.dsh\profiles\desktop\package.json`:

```json
{
  "dsh": {
    "profile": {
      "bundles": [
        "@deepseek-ai/dsh-base",
        "@deepseek-ai/dsh-web-app",
        "kitchen-boops-dsh"
      ]
    }
  }
}
```

3. Restart DeepSeek Harness.

## Configuration

The bundle patch sets the defaults. To change them, override the `kitchen-boops` row in your profile `cordis.patch.yml`:

```yaml
- id: kitchen-boops
  config:
    count: 3
    frequency: 500
    durationMs: 180
    gapMs: 110
    debounceMs: 3000
```

| Option | Default | Range | Meaning |
| --- | --- | --- | --- |
| `count` | 3 | 1 to 10 | Number of boops per answer |
| `frequency` | 500 | 100 to 3000 | Tone in Hz, Windows only |
| `durationMs` | 180 | 60 to 2000 | Length of one boop |
| `gapMs` | 110 | 0 to 2000 | Silence between boops |
| `debounceMs` | 3000 | 0 to 60000 | Minimum time between two sets |
| `enabled` | true | boolean | Turn the sound off without removing the plugin |

## Verify

Ask the agent a question and wait. Three boops play when the answer is ready.

## How it works

1. The plugin listens to the `session/event` event.
2. When a turn ends with a completed answer, it generates a short WAV with three descending boops and plays it in a detached process.
3. A debounce stops subagent sessions and quick repeats from stacking sounds.

The sound is best effort. Errors never break the session.

## Platforms

1. Windows: `System.Media.SoundPlayer`, audible through the default audio device.
2. macOS: `afplay`.
3. Linux: `paplay` or `aplay`. Install one of them for reliable sound.

## Limits

1. Muted audio, a low volume, or a disconnected output device means no audible boop.
2. The sound plays when the whole turn finishes, not after every intermediate tool step.
3. A remote or SSH session may not route audio to the local machine.
4. The first boop may arrive a fraction of a second late on Windows because PowerShell starts first.
5. The plugin cannot know whether you are actually in the kitchen.

## Uninstall

Open **Plugins**, open the plugin, and click **Remove**. For a manual install, remove the package name from `dsh.profile.bundles` and run:

```powershell
dsh plugin --profile desktop remove kitchen-boops-dsh
```

## License

MIT. See [LICENSE](LICENSE).

---

writtenBy('Closegamer', 2026)
