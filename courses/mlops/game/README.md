# The MLOps Line

A 3D browser game that teaches the MLOps course. You drive a train along a line in the Indian countryside, stop at stations and repair what broke by doing the real task. Stations 1 to 3, covering weeks 1 to 3, are finished. There will be 12.

## Run it

Browsers block a game opened by double-clicking, so start a small server in this folder:

```
python -m http.server 8000
```

If `python` is not found, try `py -m http.server 8000`, or `npx serve -l 8000`. Then open http://localhost:8000 in Chrome or Edge. Press Ctrl+C in the terminal to stop.

It needs no build step and no Claude. Only the two fonts come from the internet, and the game works without them.

## Controls

W and S drive and brake. T cruises to the next station. C changes the camera. M opens the manual. E steps off or uses something. J skips the walk. The ? key shows the rest, along with picture quality and sound.

## Files

| File | What it does |
|---|---|
| `index.html`, `game.css` | Page, menus and panels |
| `js/main.js` | Game loop, driving, walking, saving, inspector and quality levels |
| `js/world.js` | Land, sky, river, trees, track and station positions |
| `js/train.js`, `js/station.js` | The train and the station buildings |
| `js/content.js` | All text: note cards, inspector questions, station names |
| `js/jobs.js` | The hands-on job at each station |
| `js/core.js`, `js/audio.js` | Materials and helpers, and sound made in code |
| `manual.json` | The full course notes, shown when you press M |
| `tex/` | Textures, trees, bench and plant, ready to use |
| `lib/` | three.js 0.170 and add-ons, with licences in `LICENSE.txt` |

Progress is saved in the browser under `mlops-line-1`.

## Design rules

1. Players learn by doing the concept, not by walking to a sign and answering a quiz.
2. Relaxed and colourful, with no timers.
3. Realistic, not toy-like. No people, because they look wrong at this quality.
4. Laptop first.
5. Wrong answers lower trust and come back later. Finished stations "drift" and ask for revision.

## The stations so far

| Station | Week | Job |
|---|---|---|
| MLOps Junction | 1 | Set eight lifecycle steps to automatic or human |
| Versionpur | 2 | Record a wagon of photos with real Git and DVC commands |
| Feature Halt | 3 | Choose the right hour's feature row for each trip, then fill the online store |

## Add a station

1. In `js/world.js`, `STATIONS` takes its positions from the straight parts of the track. The loop is about 3.3 km long, so more stations need a longer track with more straight parts. The land around each one must stay flat and clear of trees.
2. In `js/content.js`, add an entry with four note cards and at least six questions. Each `ref` is a section in `manual.json`, such as `s4-2`.
3. In `js/jobs.js`, write the job and add it to the list in `buildJob`.
4. In `js/main.js`, several places assume three stations. Search for `[0, 0, 0]`, `[0, 1, 2]`, `[[], [], []]` and `i < 3`.
5. Play from start to finish, including "Skip the walk", a wrong answer and a reload.

## Known limits

- Never tested on a real laptop by the assistant that built it, only with an automated browser. Varad reported that the first version dropped to Low quality and showed objects appearing while driving. The version here fixes both causes and can load everything first, but he has not confirmed the result.
- Whether walking at stations stays is still open. See `DECISIONS.md`.
