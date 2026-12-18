# The Setup tab

A display's optional hardware (backed-up clock, light sensor, accelerometer, presence, memory card, microphone,
speaker: see [Capabilities](../capabilities/overview)) is set up from the **Setup** tab of its page: an
**assistant** of a few steps measures, asks you to act, then keeps the setting on the display. The tab is there only
if the display has at least one capability with an assistant.

An address ending in `#setup` opens it straight away: `http://megazillo.local/#setup`.

![The Setup tab of Megazillo's page: a card per assistant, with its state and the Start button](/media/web/setup-dark.webp){.zs-dark}
![The Setup tab of Megazillo's page: a card per assistant, with its state and the Start button](/media/web/setup-light.webp){.zs-light}

## The cards

A card per assistant, under its name in capitals. It says where the setting in use comes from:

| State | What it means |
|---|---|
| `set 2026-12-07` | a setting made by the assistant that day, kept on the display (`set` alone when the display did not have the time yet) |
| `from YAML` | nothing kept: the values of `calibration:` in the display's YAML |
| `not set` | nothing kept, and nothing in the YAML: the default values |
| `a check, nothing kept` | an assistant that only checks, keeping nothing |

**Start** starts the assistant; **Reset** forgets the kept setting, and the display goes back to the YAML's values.
The same state is published in Home Assistant by the capability's `setup_state` diagnostic entity.

## Going through an assistant

![An assistant running: the step, its instruction, the live measurements, Cancel and Next](/media/web/setup-run-dark.webp){.zs-dark}
![An assistant running: the step, its instruction, the live measurements, Cancel and Next](/media/web/setup-run-light.webp){.zs-light}

While the assistant runs, the top card shows the step (`MOTION, STEP 1 / 3`), its instruction, the live measurements
and, depending on the step, buttons or sliders. The display shows the assistant's name too, the instruction and a bar
of the steps at the bottom; its mode keeps running beneath.

- **Next** moves to the next step, once its condition is met (staying still long enough, tapping three times…);
  until then, the page says `waiting for the step's condition`.
- After the last step, **Apply** keeps the setting (**Done** for an assistant that only checks).
- **Cancel** stops without changing anything: the display takes back the setting it had before.

One assistant at a time, and only while the display shows its modes (not during a notification or an update). Every
page open on the display follows the same assistant.

## The assistants

| Assistant | What it does | What it keeps |
|---|---|---|
| **RTC** | compares the RTC chip's time with the system's, and shows their offset | nothing: a check |
| **LIGHT** | in the room's light, you set the brightness you like; to do again at other times of the day | the points of the light → brightness curve |
| **MOTION** | upright and still, tilted a little to the right, set down, then three taps on the frame | which way up the display is, and the strength of a tap |
| **PRESENCE** | walk out of the room, come back: the assistant says when it saw both | the delay after which the screen goes dark with nobody there |
| **SD** | checks the memory card: in, its file system, its size, the free room, a witness file | nothing: a check |
| **MIC** | silence (5 s), then a loud noise: hands, a voice | the level of the silence and that of the loud noise, in dBFS |
| **SPEAKER** | try the sounds, set their volume | the chimes' volume |

Each capability has its page, which details its assistant: see [Capabilities](../capabilities/overview).

## Keeping the setting in the YAML

The kept setting lives in the display's memory: a full erase of the flash loses it. To keep it all the same, the
card of an assistant that keeps something gives the line to copy into the capability's binding, in the display's
hardware YAML:

```yaml
zilloscope_mic:
  calibration: { floor: -58.5, ceiling: -18.0 }
```

These values apply while no setting is kept; the state is then `from YAML`.
