# Backed-up clock

The `rtc` capability gives the display a battery-backed clock chip, which keeps the time even unplugged.

## Day to day

The display starts at the right time without the Wi-Fi or Home Assistant. When Home Assistant's time comes, the
scenes go on where they were, and it is written into the chip.

The capability is **present** once the chip has given a valid time: not with a halted oscillator (no battery, or a
dead one), which ESPHome refuses to read.

## In the YAML

In the shared YAML, it is enabled without options:

```yaml
zilloscope:
  capabilities:
    rtc: {}
```

In the hardware YAML, its binding takes `time_id`: an ESPHome time source of a chip (PCF85063, PCF8563, DS1307…).
The time source is read at start (`esphome: on_boot:` with its `read_time` action), and Home Assistant's time is
written into it at each sync (`on_time_sync:` with its `write_time` action). From Megazillo's hardware YAML:

```yaml
time:
  - platform: pcf85063
    id: rtc_time
    timezone: Europe/Paris
    update_interval: never

zilloscope_rtc:
  time_id: rtc_time
  present:
    name: RTC
```

## The assistant

The **RTC** assistant, in the [Setup](../web/setup) tab of the display's page, checks the chip, keeping nothing:

- running, or stopped (its battery?);
- its time, and its offset from the system's time at the last reading (to the second: the chip counts whole
  seconds);
- the system's time, with where it comes from: the network, or the chip.

**Read it again** reads the chip again; if its offset is over a second, the system's time becomes the chip's, then the
display asks Home Assistant for its own again. **Write the time now** writes the network's time into the chip, which
also starts a halted oscillator again; this button is refused while the system's time is not the network's (the
chip's own time is never written back into it). Writing is there for the `pcf85063`, `pcf8563`, `ds1307`, `bm8563`
and `rx8130` chips.
