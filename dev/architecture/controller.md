# The controller

The controller (`components/zilloscope/controller.h`) is the heart of the core: it runs the display’s life cycle,
receives the services, applies the extensions’ rules and draws each step into a canvas. It knows no platform: the
time, the inputs and the commands come in through its methods, and the platform reads the canvas.

## Its configuration

The platform creates the controller with a `ControllerConfig` (`types.h`) and the registry, then configures it with
the same calls on the device, in the simulator and in the mirrors:

```cpp
controller.set_screen("splash", "megazillo_splash", params);
controller.add_mode("clock", "clock", params);
controller.add_effect("fire", "fire", params);
controller.setup();
```

| Field of `ControllerConfig` | Role |
|---|---|
| `project`, `fingerprint` | the project and the fingerprint of its configuration, published to the mirrors |
| `width`, `height` | the size, given by the project |
| `default_mode`, `splash`, `waiting_min_ms` | the starting mode, the start screen played whole, the waiting screen’s shortest time |
| `seed` | the seed shared by the device and its mirrors |
| `max_brightness`, `full_white_watts`, `power_gamma`, `max_watts` | the maximum brightness and the power estimate |
| `e131_universe` | the stream mode’s first E1.31 universe |
| `capabilities`, `extension_params` | the enabled capabilities, each extension’s settings |

## The life cycle

```text
SPLASH ─► WAITING ─► MAIN ⇄ NOTIFY
                      │
                      └─► OTA ─► SHUTDOWN
```

| State | What it shows |
|---|---|
| `SPLASH` | the start screen, played whole (its length comes from the screen, so that every mirror ends it at the same step) |
| `WAITING` | the waiting screen, as long as the time is not known (“STARTING”, then “SYNCING TIME”) |
| `MAIN` | the current mode: a mode, the effects mode, or the `stream` pseudo-mode |
| `NOTIFY` | a notification, taken from the queue; the mode comes back after it |
| `OTA` | the update screen, with its progress; after a failure, the mode before comes back |
| `SHUTDOWN` | shutting down |

Outside the states, two screens come from the mirrors: `offline` when the device publishes nothing any more, and
`stream_remote` when a mirror does not receive a stream’s frames.

## A step

At each step (`tick(step)`), in this order:

1. the missed steps are run one by one, up to a minute; beyond, the scenes are shifted (a time jump);
2. Home Assistant's connection (`set_api_connected`) and the capabilities present and their values, given by the
   platform, are taken at the start of the step; without Home Assistant for `ha_grace`, every value it gave becomes
   `unavailable` at that step (those set by hand, `InputOrigin::LOCAL`, the simulator page's, stay; a mirror ignores
   it);
3. each extension says what it wants of this step (`on_step`);
4. the controller applies their requests in a fixed order: the brightness limits, the darkness, the events, the
   actions;
5. the life cycle advances, then the current state is drawn.

**The brightness** is the lowest of the extensions’ limits and of Home Assistant’s number. An extension can also
**darken** the display (the `presence` capability when nobody is there), the switch staying on; switching it on again
ends that darkness.

## The services

The core’s services (`call()`) are those of the `core` extension: `mode`, `mode_next`, `mode_prev`, `start_effect`,
`stop_effect`, `next_effect`, `previous_effect`, `notify`, `notify_timed`, `start_stream`, `stop_stream`. A service
takes effect **at the next step**, the same everywhere. A refused service (an unknown mode, an empty notification)
changes nothing, and the device’s log says so.

## The stream mode

An E1.31 stream takes the display by itself, from any mode. The controller receives each packet, arbitrates between
the sources ([E1.31](/dev/architecture/e131)) and places the pixels (170 per universe). When the stream ends, or
stays silent for 2.5 s, the mode before comes back. `start_stream` holds the stream mode even without a stream;
`stop_stream` leaves it and ignores the current stream until it ends.

## What it publishes

| Key | When |
|---|---|
| `state`, `mode`, `effect` | at each change |
| `display` | the display state, one line of text: everything a mirror needs ([Display state](/dev/reference/display-state)) |
| `notification` | the text of the notification shown |

It also emits **events** (a notification that starts, a mode, a sound to play, a tap on the frame), on the device and
in the simulator only: what the extensions follow, apart from the pixels.

## As a mirror

A controller in mirror mode does not run the life cycle: it applies the display state it receives when it reaches its
step, and draws. It refuses the services and the assistants. It can also tell when it cannot know the frame (the paint
mode, a live effect it does not follow, an OTA): the card then shows a placeholder.
