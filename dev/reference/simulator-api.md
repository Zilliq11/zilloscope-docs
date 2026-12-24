# Simulator API

The simulator’s page talks to its server over a WebSocket, `/ws`, on the page’s port. Frames travel as **binary
messages** (width × height × 3 bytes, RGB); everything else as **JSON**, with a `t` field for the type. The types are in
`web/simulator/shared/messages.ts`. The Home Assistant cards with the `simulator:` option and the tools
(`stream.ts --sim-start`) speak the same language. Who can connect to it:
[The simulator](/dev/tools/simulator#what-the-network-reaches).

## From the server to the page

| `t` | Content |
|---|---|
| `describe` | on connecting: the description (services, modes, effects, size, project, fingerprint, inputs, LED look, the bench’s catalogue, capabilities, the extensions’ entities), the inputs’ values, the display state, the bench’s current trials, the time shift |
| `status` | the simulated device’s status (see below), several times a second |
| `event` | an event of the device (`key`, `value`) |
| `clock` | the time shown changed (bench): the mirrors shift theirs the same way |
| `lab` | a bench trial the device applied: the mirrors apply it too |
| `live` | a message of the device’s `live` feature, in base64: a snapshot or sensed values; a page that connects gets the last snapshot and the values since |
| `log` | a line of the log |

**`status`**: `state`, `mode`, `effect`; `brightness` (0 to 255), `brightness_percent`, `display_on`; `power_w` (the
power estimate); `queue` (the waiting notifications); `fps`; `api_clients`, `api_encrypted` (Home Assistant connected,
the key set); `step` and `frame_hash` (the page compares its mirror with the device); `e131_pps`; `mirrorable` (false
in paint mode: the server then sends its frames); `live_followable`; `web_port`; the `capabilities` present;
`extension_values`; `setup` (the running assistant, its step, its condition, its values, and the state of each
extension’s result).

## From the page to the server

| `t` | Content |
|---|---|
| `service` | calls a service (`name`, `args`), as Home Assistant does |
| `input` | sets a Home Assistant input (`key`, `value`) |
| `brightness` | the brightness in percent, as Home Assistant’s number |
| `display` | switches on or off (`on`) |
| `restart` | restarts; `no_time_ms`: the time withheld that long (the waiting screen) |
| `lab` | applies a bench trial (`kind`: `effect`, `screen` or `mode`; `name`, `type`, `params`) |
| `lab_reset` | restarts without the trials |
| `source`, `source_stop` | a built-in E1.31 source (`slot` 1 or 2, `pattern`, `priority`, `color`); stopping it sends the end of the stream |
| `clock` | the time shown, `offset_ms` from the real time (0: the real time) |
| `ota` | a simulated OTA, `outcome`: `success` or `error` |
| `capability` | a capability present or not (`name`, `present`) |
| `sensed` | the sensed values: `lux`, `presence`, `acceleration` (x, y, z in g), `sound_level` (dB), `taps` (a change is a tap) |
| `extension` | sets an extension’s entity (`extension`, `key`, `value`; a button: `press`) |
| `setup` | runs an assistant: `op` `begin` or `reset` (with `extension`), `command` (`key`, `value`), `next`, `cancel` |

## A live effect

When a live effect that can save itself runs, `status.live_followable` is true and the server sends no frames: the
page follows the effect from the `live` messages, as a card follows it through the add-on’s relay
([Live effects](/dev/architecture/live-effects)).

## The bench’s options

A trial’s options travel as text, one `key=value` line per option (`argumentLines`; the backslashes and the line breaks
of a value are escaped), read the same way by the simulated device and by the mirrors (`sim/lab.h`).
