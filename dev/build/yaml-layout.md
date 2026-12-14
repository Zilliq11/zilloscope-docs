# The YAML files

A display has two YAML files, in `projects/<project>/esphome/devices/`: the **shared YAML**, read by the device, the
simulator and the card, and the **hardware YAML**, read by the device alone.

```text
megazillo-waveshare.yaml (hardware)            megazillo.yaml (shared)
  esphome, esp32, psram, wifi, api, ota          zilloscope: (size, screens, capabilities…)
  display: hub75                                 zilloscope_mode:
  bound capabilities (zilloscope_rtc…)           zilloscope_effects:
  zilloscope_web: (mirror, storage)              zilloscope_paint:, zilloscope_web:
  packages:                                              ▲
    megazillo: !include megazillo.yaml ──────────────────┘
```

## With the agent

```text
Create a 64 × 32 display called hallway.
Add a BH1750 light sensor to the Zillominee.
```

The `new-display` skill writes both YAML files of a new project: the shared YAML with the skeleton, then the hardware
YAML ([Creating a display](/dev/agent/new-display)). A capability is bound in the hardware YAML
([A capability or an extension](/dev/agent/extensions)). The agent then checks the configuration, without compiling
([Compile and flash](/dev/build/compile-and-flash)).

## The shared YAML

`<project>.yaml`: what the simulator and the card see. It holds **no hardware**.

| Block | Content |
|---|---|
| `zilloscope:` | the project, the size, the display (`display_id`), the time (`time_id`), the screens, the default mode, the seed, the E1.31 universe, the power, the **enabled capabilities** and their options, the core’s entities |
| `zilloscope_mode:` | the modes, with their view |
| `zilloscope_effects:` | the effects, their name and their options, in order |
| `zilloscope_paint:`, `zilloscope_web:` | the drawing mode and the display’s page, with what both share |

`tools/gen_config.py` validates it with ESPHome, inside a stand-in hardware built in memory. Changing this file changes
the display’s fingerprint: the card’s mirror module must be rebuilt.

**No lambda** in this file: the simulator and the mirrors could not run it.

## The hardware YAML

`<project>-<board>.yaml` (`megazillo-waveshare.yaml`, `zillominee-esp32.yaml`): the device alone.

| Block | Content |
|---|---|
| `esphome:`, `esp32:`, `psram:` | the board, the chip, the memory |
| `wifi:`, `api:`, `ota:`, `logger:` | the network; `api: custom_services: true` (the extensions’ services) and `homeassistant_states: true` (the modes’ inputs) |
| `time:` | the time source (`homeassistant`, an RTC) |
| `display:` (and `light:`) | the output: `hub75`, or an addressable light and its `addressable_light`, with the wiring |
| `zilloscope_<capability>:` | the **binding** of each enabled capability to its ESPHome component |
| `zilloscope_web:` | what is the device’s own: `mirror`, `storage`, `gallery`, `brightness_light` |
| `packages:` | the shared YAML, included |

The hardware YAML can amend the shared one: the Zillominee removes the core’s brightness number
(`brightness_number: !remove`), its brightness being its light’s.

**The secrets** (`secrets.yaml`, out of git): `wifi_ssid`, `wifi_password`, the API key (`openssl rand -base64 32`).

## External components

The components of the core and the project are ESPHome **external components**. A display of the repository finds
them from the shared YAML; only the components that bring blocks are declared, those that only bring types are loaded
from the types chosen ([The registry](/dev/architecture/registry)).

## Capability bindings

A capability is **enabled** in the shared YAML, and **bound** in the hardware YAML, to an ordinary ESPHome component:

```yaml
# megazillo.yaml (shared)
zilloscope:
  capabilities:
    motion:
      on_tap: next_effect

# megazillo-waveshare.yaml (hardware)
motion:
  - platform: qmi8658
    id: imu
    address: 0x6B
    update_interval: 33ms

zilloscope_motion:
  motion_id: imu
  tap_threshold: 0.5g
  present:
    name: IMU
```

A capability enabled but not bound is never present: its effects show their unavailable screen. Each binding and its
options: [YAML options](/dev/reference/yaml#capability-bindings).
