# Creating a display

A display is the core plus a project, `projects/<name>/`, that brings **all** its screens, its modes’ views and its
effects, drawn for its size. The `new-display` skill takes its creation from the skeleton all the way to Home
Assistant.

## What to ask

```text
Create a 64 × 32 display called hallway.
```

Say what you already know: the size, the LEDs (WS2812, HUB75 panels), the board (ESP32, ESP32-S3; no board yet: [the recommended
boards](/dev/build/hardware#the-recommended-boards)), and whether the device exists or you start with the simulator. The name (lower case, digits, `_`) is also the ESPHome name, the C++
namespace and the types’ prefix.

## The steps

```text
skeleton ─► screens, views, effects ─► hardware YAML ─► Home Assistant
```

### 1. The skeleton

The agent runs `tools/new_display.py <name> --size 64x32`, as a dry run first, then for real. The skeleton is enough
for the core to validate the configuration, build the simulator and the mirror, and show the display in Home
Assistant before any real drawing:

| Created | Content |
|---|---|
| `esphome/components/<name>_screens/` | a placeholder screen for every slot (its name, a colour, the status line), a notification screen and a clock view, for this size only |
| `esphome/components/<name>_effects/` | an example effect, `gradient`, and `pen.h`, the core’s pen of pixel art at this size |
| `esphome/devices/<name>.yaml` | the shared YAML: screens, the `clock`, `effects` and `paint` modes, the dashboard’s entities |
| `esphome/devices/<name>.simulator.json` | free ports for the simulator and a MAC of its own, mDNS off |
| `CLAUDE.md`, `README.md` | the project’s instructions and presentation |

Then it builds the simulator, replays the mirror and starts it: you see the display in your browser.

### 2. Screens, views, effects

The placeholder screens are replaced one by one by the real drawings. Seven slots are required: `splash`, `waiting`,
`notification`, `ota`, `stream_waiting`, `stream_remote` and `offline`; without one of them, the configuration is
refused. Each mode has its view in the project (the clock, the weather…). For the effects, the agent moves to the
`new-effect` skill ([Writing an effect](/dev/agent/new-effect)).

After each addition: the simulator rebuilt, the mirror replayed (no difference expected), and the test bench of the
simulator page to try the options.

### 3. The hardware YAML

A file `esphome/devices/<name>-<chip>.yaml` includes the shared YAML and brings the hardware: the display, the time,
Wi-Fi, the encrypted API, OTA, and if you want them the display’s web page and its capabilities. The secrets
(`wifi_ssid`, `wifi_password`, `<name>_api_key`) go in a `secrets.yaml` next to it, out of git, which you write
yourself.

The agent checks the configuration (`esphome config`); it compiles and flashes only at your request.

### 4. Home Assistant

Each step visible in Home Assistant waits for your request:

1. the simulator in Home Assistant ([The simulator in Home Assistant](/dev/start/simulator-in-ha));
2. the mirror module, copied by the `card-deploy` skill;
3. the dashboard, written by a `home-assistant/dashboard.py` of the project, after the Zillominee’s;
4. the display’s entry in the Cast add-on, by the `cast-addon` skill.

## What to check

- The simulator shows each screen: the **Tests** card of its page replays the start, the waiting, the OTA and the
  offline screens.
- The replayed mirror has no difference.
- Nothing specific to your size went into the core (`components/`).

To do it by hand: [A new display](/dev/tools/new-display), [Hardware](/dev/build/hardware),
[The YAML files](/dev/build/yaml-layout).
