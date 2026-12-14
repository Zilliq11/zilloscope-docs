# A screen

Screens are what the display shows outside the modes: the start, the wait for the time, a notification, an update,
the stream, the device’s absence. Each project brings **all** of them, drawn for its size: the core has none, and a
configuration that lacks one is refused. The principle and the list of slots:
[Screens, modes and views](/dev/architecture/screens-modes-views).

A project’s screens live in its `<project>_screens` component. Megazillo’s
(`projects/megazillo/esphome/components/megazillo_screens/`) serve as the example; `tools/new_display.py` writes
temporary ones for a new project.

## With the agent

```text
An animated start screen for the Zillominee.
A scrolling notification for hallway.
```

The agent writes what this page describes: [A mode, a view, a screen](/dev/agent/modes-and-screens). For a new
project, the `new-display` skill replaces the placeholder screens ([Creating a display](/dev/agent/new-display)).

## A slot screen

The class derives from `zilloscope::Screen` (`components/zilloscope/screen.h`):

```cpp
class Screen {
 public:
  virtual void start(Canvas &canvas, Rng &rng) {}
  virtual void render(Canvas &canvas, const ScreenContext &ctx) = 0;
  virtual uint32_t duration_ms() const { return 0; }  // splash only
};
```

| Member of `ScreenContext` | Content |
|---|---|
| `elapsed_ms` | `splash`, `waiting`: since the screen started; the others: the step’s time |
| `clock` | the time of day |
| `rng` | the generator (see below) |
| `status` | `waiting`: `STARTING` or `SYNCING TIME`; `offline`: `SINCE 14:32` or empty; `ota`: empty, `DONE` or `ERROR` |
| `progress` | `ota`: from 0 to 1 |

**What may keep a state.** The start screen and the waiting screen are created again at their start step, with a
generator drawn from (seed, slot, start step): they may keep a state (the falling title, the radar), a mirror replays
them. The others are created once, keep nothing from one step to the next, and receive a generator drawn from (seed,
slot, step).

**The start’s length.** `duration_ms()` of the `splash` screen says how long it lasts (5.6 s for Megazillo): the
screen decides it, so that the device and every mirror end it at the same step.

## A notification screen

It derives from `zilloscope::NotificationScreen`, receives the notification, and says when it is over:

```cpp
bool NotificationScreen::render(Canvas &canvas, const Notification &notification, const ScreenContext &ctx) {
  canvas.clear();
  // a label band by type: INFO, WARNING, ALERT (hazard stripes); none for "text"
  // the text, centred if it fits, else scrolling once
  // ...
  return running;  // false once it is over
}
```

| Field of `Notification` | Content |
|---|---|
| `type` | `0` info, `1` warning, `2` alert, `4` text |
| `text` | the text, in UTF-8 |
| `timeout_ms` | the length asked for; 0: one full scroll, or 4 s if the text fits |

`ctx.elapsed_ms` counts from the start of the notification. The screen decides its end itself, from the text and the
length: it returns `false`, and the mode comes back at the next step.

## The registration

In C++, a function of the component adds all its screens:

```cpp
void megazillo_screens_register(Registry &registry) {
  auto &screens = registry.screens();
  screens.add<SplashScreen>("megazillo_splash");
  // waiting, ota, stream_waiting, stream_remote, offline...
  registry.notifications().add<NotificationScreen>("megazillo_notification");
}
```

In Python, one declaration per screen, with the slot it can fill:

```python
_SIZE = registry.exactly(192, 64)

for _slot in ("splash", "waiting", "ota", "stream_waiting", "stream_remote", "offline"):
    registry.register_screen(f"megazillo_{_slot}", _REGISTER, sizes=_SIZE, slots=(_slot,))
registry.register_notification("megazillo_notification", _REGISTER, sizes=_SIZE)
```

`slots=` keeps a screen for some slots (without it, it goes anywhere). A screen can have options (`schema=`), like an
effect: the style of the Zillominee’s notifications (`banner`, `icon`, `big`).

## In the YAML

```yaml
zilloscope:
  screens:
    splash: megazillo_splash
    waiting: megazillo_waiting
    notification: megazillo_notification
    ota: megazillo_ota
    stream_waiting: megazillo_stream_waiting
    stream_remote: megazillo_stream_remote
    offline: megazillo_offline
```

A screen with options is written `{ type: ..., option: value }`.

## Trying it

The simulator’s test bench redefines a screen by its slot, with its options. The **Tests** card of its page plays the
states that show them: `restart` (the start), `restart without time` (the wait), `OTA ok` and `OTA error`, `offline`,
`hide the relayed frames` (`stream_remote`); a notification is sent from Home Assistant or the bench. Then:
[Testing](/dev/custom/component-testing).
