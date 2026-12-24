# Sound level

The `mic` capability measures the room's sound level, for the effects that react to sound.

## Day to day

The sound level is for the effects; no rule of the shared YAML uses it. On Megazillo, the needles of `vu_meter` and the
bars of light of `vu_meter_cassette` follow it ([Megazillo's effects](/user/projects/megazillo-effects#the-vu-meters)).
The Home Assistant card shows them too, by the same means as every [live effect](../home-assistant/card#live-effects).

This capability measures a level, it does not listen to what is said. To speak to the display, with the same
microphone: [The voice assistant](../home-assistant/voice-assistant).

The capability is **present** while its sensor has a value. Without it, these effects show the `NO MIC` screen. In the
shared YAML, it is enabled without options:

```yaml
zilloscope:
  capabilities:
    mic: {}
```

## The level

The level is in **dBFS**: 0 is the loudest the microphone takes, quieter is negative (about -70 in a quiet room). The
effects also get it **brought between 0 and 1**, between the room's quiet (0) and a loud noise (1): -60 and -20 dBFS
by default, to be measured with the assistant.

## The binding

In the hardware YAML, the binding takes `sensor_id`: any sensor in dBFS. ESPHome's `sound_level` sensor measures a
microphone over a window of 50 ms or more; 100 ms gives the effects ten values a second. Keep that sensor `internal`
and give Home Assistant a slower copy:

```yaml
sensor:
  - platform: sound_level
    passive: false               # keeps the microphone running
    measurement_duration: 100ms
    microphone: board_microphone
    rms:
      id: room_sound
      internal: true
  - platform: copy
    source_id: room_sound
    name: Sound Level
    filters:
      - throttle_average: 5s

zilloscope_mic:
  sensor_id: room_sound
```

On a board with a speaker too (Megazillo's: an ES7210 for the microphones, an ES8311 for the speaker, on one I2S bus),
`full_duplex: true` on the `i2s_audio` bus lets the microphone listen while the speaker plays; both then use the same
sample rate and sample size.

## The assistant

The **MIC** assistant, in the [Setup](../web/setup) tab of the display's page, measures your room's quiet and noise,
in two steps the display shows too:

1. quiet for 5 s: the floor, the level's mean;
2. a loud noise (clapping, speaking loud): the ceiling, the loudest level, at least 10 dB above the floor.

The display keeps them; to keep them after an erase of the flash as well, copy the line the page gives into the
binding:

```yaml
zilloscope_mic:
  sensor_id: room_sound
  calibration: { floor: -58.5, ceiling: -18.0 }
  setup_state:  # optional: where the setting comes from (set 2026-12-07, from YAML, not set)
    name: Mic setup
```
