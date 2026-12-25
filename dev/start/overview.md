# The repository

All of Zilloscope lives in one repository, [`zilloscope-sdk`](https://github.com/docteurzoidberg/zilloscope-sdk): the
shared **core**, and the display **projects** built on it. The repository is made to be worked on **with a coding
agent**: it carries the instructions and the skills that let Claude Code set up your machine, run the simulators,
create a display and take it all the way to Home Assistant, following the rules of the core. That is how the core was
built, and it is the way of working this guide recommends.

Everything also works **by hand**, with the Python tools of `tools/`: each page of this guide gives both, and the
sections [Understanding the core](/dev/architecture/overview), [The components’ code](/dev/custom/component-effect)
and [The tools](/dev/tools/overview) read without an agent.

## The core and the projects

**Zilloscope** is the name of the family and of the core, not of a display. Each display is a project in
`projects/<name>/`, with its screens, its animations, its YAML and its hardware:

| Project | Matrix | Hardware |
|---|---|---|
| [Megazillo](/user/projects/megazillo) | 192 × 64 | HUB75 panels, ESP32-S3 |
| [Zillominee](/user/projects/zillominee) | 35 × 25 | WS2812 LEDs, ESP32 |
| [Zilloscope 32 × 8](/user/projects/zillo) (`zillo`, work in progress) | 32 × 8 | simulator only for now |

The **core** (`components/`) does everything that does not depend on the size: the controller, the modes, the
notifications, the E1.31 stream, the web page, the capabilities, the bindings to ESPHome. It draws no screen:
**what depends on a resolution goes in a project**, and each project draws all its screens.

The same code runs in three places: on the **device** (ESPHome), in the **simulator** (WebAssembly, on your PC) and
in the **mirror** of the Home Assistant card. All three draw the same pixels at the same step: that is what lets you
work on a display without having it in front of you.

## The layout of the repository

| Folder | What it holds |
|---|---|
| `components/` | the core, as ESPHome components: controller, modes, effects, fonts, drawing kit, web page, capabilities |
| `projects/<name>/` | a display: its components (screens, effects, views), its YAML, its Home Assistant dashboard, its tests |
| `sim/`, `web/` | the simulator (WebAssembly and Node server), its page, the display’s page, the Home Assistant card, the mirror |
| `tools/` | the Python tools: the machine’s state, builds, simulators, tests, fonts, new display, copy to Home Assistant, `/setup` |
| `addon/` | the Home Assistant add-on “Zilloscope Cast”: E1.31 relay, DLNA casting (Rust) |
| `tests/` | native tests, tests of the tools, shared vectors, the core’s test display (`testbed`, 192 × 64) |
| `docker/` | the image of the build tools, if you choose it |
| `.claude/` | the `/setup` skill, the repository’s skills and the templates of the skills `/setup` writes |
| `build/` | everything built or generated (out of git): WebAssembly, card, add-on, firmware, dashboards |

## What the agent reads, and you too

Four files of the repository say how it works. The agent reads them before touching the code; they are also the
best entry points for a developer:

| File | What it says |
|---|---|
| `CLAUDE.md` | the names, the language of the code, the rules of the core (determinism, platform-free code, extensions), what needs your agreement |
| `ARCHITECTURE.md` | the map of the repository: where a new thing goes |
| `SPECS.md` | what must stay true between the device, the simulator, the mirrors, the page, the card and the add-on, and what checks it |
| `components/zilloscope_fx/PERFORMANCE.md` | what costs on the ESP32, and how to make an effect fast |

The repository’s skills (create a display, write an effect, run the simulators, deploy the card…) are described in
[The repository’s skills](/dev/agent/skills).

## Who it is for

- You want to **build your own display**, of another size or with other LEDs: this guide takes you from the
  simulator to the device, preferably with an agent.
- You want to **add effects, screens or hardware** to an existing display: same path, from
  [Next steps](/dev/start/next-steps).
- You only want to **install** an existing display at home: the [user guide](/user/start/what-is-zilloscope) is
  enough.

Next: [installation](/dev/start/install).
