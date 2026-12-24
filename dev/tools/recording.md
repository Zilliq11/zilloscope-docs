# Recordings

The display’s animated images (those of this site, those you share) are recorded from the simulator, in the project’s
LED look, without hardware. Three tools, in `web/simulator/tools/`:

```text
record.ts ──► raw RGB frames (.bin) ──► make_gif.py ──► GIF, animated WebP, still PNG
     ▲
illustrate.ts: the site's list of illustrations, only what changed
```

## With the agent

```text
Redo the Megazillo illustrations.
```

After a change of Megazillo’s pixels, the agent redoes the site’s illustrations on its own, with `illustrate.ts`
([Keeping the documentation up to date](/dev/agent/docs)).

## `record.ts`

```sh
cd web && npx tsx simulator/tools/record.ts WHAT OUTPUT.bin [fps]
```

It records the display (the same WebAssembly as the simulator) **in virtual time, at a fixed date**: exact,
repeatable, faster than real time.

| `WHAT` | What is recorded |
|---|---|
| `boot` | the start and the wait, then the default mode |
| `tour` | the start, then every mode and an alert |
| `ota`, `stream`, `alert` | an update, a stream, an alert |
| `mode:<name>`, `effect:<name>` | a mode, an effect of the YAML |
| a JSON | a type with its options, for example `'{"effect_type":"matrix","options":{"style":"glyphs"}}'` |

An effect that senses motion (Megazillo's `marbles`) is recorded with `motion`: the display's attitude at given
seconds of the recording, linear between them, in the angles of the simulator page's sliders (`roll`, turned
clockwise, its right side down; `lean`, back from upright, 90 lying face up), and `tap: true` for a tap on the frame:

```sh
npx tsx simulator/tools/record.ts '{"effect":"marbles","seconds":8,"motion":[{"at":0,"roll":0},{"at":3,"roll":35},{"at":6,"roll":-35,"tap":true}]}' marbles.bin 15
```

One that listens (`vu_meter`) is recorded with `sound`: the level at given seconds, linear between them, in dBFS
(without a setup, -60 is a quiet room, -20 a loud noise):

```sh
npx tsx simulator/tools/record.ts '{"effect":"vu_meter","seconds":6,"sound":[{"at":0,"level":-60},{"at":2,"level":-20},{"at":3,"level":-60}]}' vu-meter.bin 15
```

Values of Home Assistant other than the `simulator.json`’s are given with `inputs`, by input
(`"media.i0.title": "Horizon"`). A cover (`media.i0.picture`) is a file, its path starting with `/` in the current
folder (`illustrations/` of this repository for `illustrate.ts`): nothing is downloaded.

`OUTPUT.bin` holds the size and the frame rate, then the frames; `OUTPUT.bin.json`, the project’s LED look.
`ZS_PROJECT=<project>` picks the display when several are built.

## `make_gif.py`

```sh
python3 web/simulator/tools/make_gif.py FRAMES.bin OUTPUT.webp [--cell 12] [--still SECONDS OUTPUT.png]
```

It renders the recorded frames **in the display’s LED look**, the same as the simulator’s page and the card: each
LED’s window in its grid, the colour of an unlit cell, the glow, the smoked acrylic.

| Output | For |
|---|---|
| `.gif` | chat apps (255 colours per frame); `--max-mb 8` shrinks the LEDs until it fits |
| `.webp` | this site: full colour, several times smaller |
| `--still S OUTPUT.png` | the frame at S seconds, as PNG |

`--look` gives another rendering, `--loop-blend` blends the end into the start, `--frame` adds the frame.

## `illustrate.ts`

```sh
cd web && npm run illustrate -- megazillo [name…] [--force]
```

It draws the documentation site’s illustrations for one display: the list `illustrations/<project>.yaml` of the
`zilloscope-docs` repository (found through `ZS_DOCS`), recorded by `record.ts` and rendered by `make_gif.py`, into
`public/media/<project>/<name>.webp` and `<name>.png`.

**Only what changed is drawn again.** The manifest (`illustrations/<project>.manifest.json`) keeps, for each image,
the digest of what drew it: the display’s fingerprint, the list’s entry, the tools, the rendering. When one of them
changes, the illustration is recorded again; if its frames are the same as before, the files do not move. Images
taken out of the list are removed.

Run it on the PC after `build_wasm.py`. The images are committed in `zilloscope-docs`: building the site needs neither
ESPHome nor Emscripten ([The documentation’s tools](/dev/tools/docs-tools)).
