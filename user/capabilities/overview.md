# Capabilities

A **capability** is an optional hardware function of a display: a battery-backed clock, a light sensor, an
accelerometer, a presence sensor, a memory card, a speaker, a microphone. A display works without any; each one adds
something to everyday use.

| Capability | Page | What it does day to day |
|---|---|---|
| `rtc` | [Backed-up clock](./rtc) | the right time from start-up, without waiting for the network |
| `light` | [Automatic brightness](./light) | the brightness follows the room's light |
| `motion` | [Tilt and taps](./motion) | effects that follow the tilt; a tap on the frame to change effect |
| `presence` | [Presence](./presence) | the screen goes off when nobody is there, and back on when someone returns |
| `sd` | [Memory card](./sd) | a microSD card for the web page's images |
| `speaker` | [Sounds](./speaker) | a sound for the notifications; the speaker is also a [media player](../home-assistant/media-player) of Home Assistant |
| `mic` | [Sound level](./mic) | the room's sound level, for the effects that react to sound |

## Enabling and binding it

A capability is set up in two places.

**In the project's shared YAML**, the `zilloscope:` section enables it, with its options:

```yaml
zilloscope:
  capabilities:
    sd: {}
    motion:
      on_tap: next_effect
```

**In the display's hardware YAML**, its **binding** says where the measurement comes from: an ordinary ESPHome
component, whichever the hardware needs (any light sensor, any IMU…). Each page says what its binding takes.

```yaml
zilloscope_light:
  sensor_id: room_lux
  present:          # optional: a diagnostic entity, on while the capability is present
    name: Light sensor present
```

`esphome config` refuses a binding whose capability is not enabled, and an effect that needs a capability the display
does not enable.

## Present or absent

An enabled capability is **present** while its hardware answers: a valid time for `rtc`, a value for a sensor, a
card in for `sd`. Otherwise it is **absent**, and the display carries on without it. The binding's `present` entity
says so in Home Assistant.

An effect that needs an absent capability shows in its place the **NO** screen, followed by the name of what is
missing (`NO MOTION`, `NO SD CARD`…), pulsing slowly. It comes back as soon as the hardware does.

![Megazillo's NO MOTION screen: the marbles effect without its IMU](/media/megazillo/screens/no-capability.webp)

## The setup assistants

Each capability has an **assistant** in the **Setup** tab of the display's page: it checks the hardware, and for
most of them draws a setting from it, kept on the display. See [The Setup tab](../web/setup). The binding's optional
`setup_state` entity says in Home Assistant where the setting in use comes from (`set 2026-12-07`, `from YAML`,
`not set`):

```yaml
zilloscope_motion:
  motion_id: imu
  setup_state:
    name: Motion setup
```

## Which display has which

| Display | Capabilities |
|---|---|
| Megazillo | `rtc`, `motion`, `sd`, `speaker`, `mic`: everything its board has (PCF85063 clock, QMI8658 IMU, microSD slot, ES8311 sound, ES7210 microphones) |
| Zillominee | none |

Megazillo has neither a light sensor nor a presence sensor: `light` and `presence` wait for a sensor added to another
board, or for another device's.

## In the simulator

The **Capabilities** card of the simulator's page has a box for each capability the YAML enables, to make it present
or absent (they start absent), and the means to play the hardware:

| Capability | In the card |
|---|---|
| `light` | a lux slider |
| `presence` | a "someone there" box |
| `motion` | two angles (**roll**, the display turned clockwise; **lean**, leaning back from upright) and a **tap** button |
| `mic` | a sound level slider, in dBFS |
| `speaker` | a notification that sounds plays a short tone in the page (once the page has been clicked: the browser's rule) and writes `sound:` in the simulator's log |
