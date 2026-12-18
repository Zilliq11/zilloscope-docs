# Tilt and taps

The `motion` capability gives the display an IMU (an accelerometer): effects that follow its tilt, and a tap on the
frame to change effect.

## Day to day

The marbles of Megazillo's `marbles` effect roll as the display is tilted. A knock on the frame is a **tap**, and the
shared YAML says what it does:

```yaml
zilloscope:
  capabilities:
    motion:
      on_tap: next_effect   # in the effects mode (optional: without it, a tap does nothing)
```

An effect that uses the motion capability (`marbles`) takes the taps itself: while it runs, `on_tap` waits for
another effect.

The capability is **present** while its IMU gives readings. Without it, `marbles` shows the `NO MOTION` screen.

## The axes

The display's axes are a phone's: x to the right of the picture, y up it, z out of it towards the viewer. The reading
is the accelerometer's: (0, 1, 0) for a display standing upright, (0, 0, 1) for one lying face up.

## The binding

In the hardware YAML, the binding takes `motion_id`, ESPHome's motion component (QMI8658, BMI270, LSM6DS…). From
Megazillo's hardware YAML:

```yaml
motion:
  - platform: qmi8658
    id: imu
    address: 0x6B
    update_interval: 33ms

zilloscope_motion:
  motion_id: imu
  tap_threshold: 0.5g
  speaker_id: board_speaker
  present:
    name: IMU
```

- The motion component's `axis_map` brings the IMU's axes to the display's, from where the board sits behind the
  panels.
- Its `update_interval` sets how often the IMU is read; a tap is seen only when a reading falls in it: keep it at a
  display step (33 ms) or close.
- `tap_threshold` is the jolt that makes a tap (default 0.5 g), off the mean gravity. Raise it if the display changes
  effect on its own (a door closing, steps), lower it if a knock is not seen.
- `speaker_id` (optional) names the display's speaker: while it plays, and 300 ms after, no tap is counted. A speaker
  in the same frame shakes it as hard as a knock: without it, an announcement changes the effect.

## The assistant

Simpler: the **MOTION** assistant, in the [Setup](../web/setup) tab of the display's page. It sets everything at
once, in four steps the display shows too:

1. the display upright and still for 2 s: the furniture's small slope becomes the zero;
2. the display tilted a little to the right, still: the direction of its x axis (a tilt under 5° does not count);
3. the display set down and still for 1 s, then **Next**: setting it down jolts it like taps, so none is counted
   before;
4. three taps on the frame: the threshold, halfway between the noise at rest and the weakest of the taps (a small
   shake under 40 % of the strongest tap is not one).

It draws from them a rotation, which corrects a board mounted askew or upside down, on top of the `axis_map`, and the
tap threshold, which takes the place of `tap_threshold`. The display keeps them; to keep them after an erase of the
flash as well, copy the line the page gives into the binding:

```yaml
zilloscope_motion:
  motion_id: imu
  calibration: { rotation: "0.99985,-0.01745,0.00000,0.01745,0.99985,0.00000,0.00000,0.00000,1.00000", tap_threshold: 0.31 }
  setup_state:  # optional: where the setting comes from (set 2026-12-07, from YAML, not set)
    name: Motion setup
```
