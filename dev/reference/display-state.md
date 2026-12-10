# Display state

The display state is what the device publishes for its mirrors: a **line of text** under 255 characters (a Home
Assistant state), on its `display_state` sensor and in the `STATE` message of its page. It says everything a mirror
needs, except the notification’s text (`display_notification` sensor). Encoded and decoded in
`components/zilloscope/display_state.h`; the web code reads it through `web/common/display-state.ts`, which names the
same fields. Its role: [Simulator and mirror](/dev/architecture/simulator-and-mirror).

```text
2;project;width;height;fingerprint;at;state;since;mode;effect;effect_since;ntype;nsince;ntimeout;brightness;seed;live;clock;shift;utc_offset;capabilities;setup;item
```

## The fields

| # | Field | Content |
|---|---|---|
| 0 | version | `2` |
| 1 | `project` | the display’s name (`megazillo`), the mirror module’s |
| 2, 3 | `width`, `height` | the size |
| 4 | `fingerprint` | the fingerprint of the configuration and the drawing code |
| 5 | `at` | the step from which the state applies (every change applies at the start of a step) |
| 6 | `state` | the life cycle’s state: `SPLASH`, `WAITING`, `MAIN`, `NOTIFY`, `OTA`, `SHUTDOWN` |
| 7 | `since` | the step this state started at |
| 8 | `mode` | the mode; `stream` for the stream mode |
| 9 | `effect` | the effect; `none` without an effect |
| 10 | `effect_since` | the effect’s start step |
| 11 | `ntype` | the type of the notification shown (`0` info, `1` warning, `2` alert, `4` text), `-1` without a notification |
| 12 | `nsince` | the step it started at |
| 13 | `ntimeout` | its length in ms; 0: one scroll |
| 14 | `brightness` | the panels’ brightness, 0 to 255 (0 off) |
| 15 | `seed` | the seed, in hexadecimal |
| 16 | `live` | `1`: the stream has a live source |
| 17 | `clock` | `1`: the device has the time (shown by the waiting screen) |
| 18 | `shift` | the steps its time jumps skipped |
| 19 | `utc_offset` | the offset of the time shown from UTC, in minutes; 0 without the time |
| 20 | `capabilities` | the capabilities present, a mask in hexadecimal |
| 21 | `setup` | the assistant running, `<extension>:<step>` (the step from 0); empty without one |
| 22 | `item` | Home Assistant's choice of an item in the current mode (the tiles): `<item>:<from>:<since>:<rotate>` in hexadecimal, the item's index, the one shown when it was chosen (empty: none), the step it was chosen at, `1` the rotation on or `0` off; empty when none is chosen (the rotation from the epoch) |

## The names

A mode’s or an effect’s name has 1 to 24 characters: lowercase letters, digits and `_`. `stream` and `none` are
reserved. This limit keeps the state under its 255 characters.

## The versions

The first field is the format’s version. A state of another version is refused. The fields after the seed may be
missing, coming from a device older than them: `live` and `clock` are then true, `shift` 0, the UTC offset unknown (the
mirror takes its own time zone), no capability, no assistant, no item chosen.

**An added field** goes at the end, with its default for an older device, in `display_state.cpp` and
`display-state.ts` at once: `test_core_tables.py` checks that they have the same fields.
