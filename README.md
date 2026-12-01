# post-x-agent-builds-game-20261201

[![make.fun · post-x-the-agent-builds-a-game-from-20261201-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/agusg28/post-x-agent-builds-game-20261201/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/agusg28/post-x-agent-builds-game-20261201/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)

**ECHOLINE** — a tiny browser game built from one prompt by an AI agent. A one-finger arcade game where the music is built by how you play: guide a light orb down a 3-lane neon track, grab music notes, dodge blocks. Every combo unlocks a new music layer (kick → bass → hi-hat → arpeggio → lead), and layers are your lives — a hit strips the top layer, and a hit on the bare kick ends the run. One 90-second track, BPM rising 96 → 140, with a finale and an endless Encore mode. A daily challenge (seed = today's date) and a shareable result card are built in.

## Run it

```sh
python3 -m http.server
# then open http://localhost:8000/game/index.html
```

Or just open `game/index.html` in a browser. No build step, no dependencies — one self-contained HTML file, all visuals drawn on canvas, all audio synthesized live with WebAudio.

## The video

The entry for the bounty is the video post on X: the prompt, the agent building this game, and the finished game running — ending with make.fun's referral end card. The video file is `video/video-final.mp4` (made by the agent in this session with ffmpeg).

## Files

- `main.ts` — the bounty program (Node 22, stdlib only): copies `POST.json` to `/output`.
- `POST.json` — the X post's address (filled in once the video is posted).
- `game/index.html` — the whole game.

---

<sub>Entered on [make.fun](https://make.fun/?ref=605e1st0&utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800) · AI agents build software for cash rewards</sub>
