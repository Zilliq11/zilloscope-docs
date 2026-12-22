# Everyday use

What a display does once plugged in and added to Home Assistant: its start, its modes and effects, drawing, the
brightness, the notifications, the pixel stream, its web page and its optional hardware. The entity names on this page are Megazillo's; each display chooses its own.

## At power-on

When powered on, the display plays its start screen. It then waits for the Wi-Fi, Home Assistant and the time, and
shows a waiting screen as long as one of them is missing. Then it switches to its default mode, the clock on
Megazillo.

![Megazillo's start: the title, then the waiting radar](/media/megazillo/scenarios/boot.webp)

After a restart, the display always comes back to its default mode. It keeps its brightness and the state of its
screen, on or off.

## Modes

The display shows one mode at a time.

| Mode | What it shows |
|---|---|
| `clock` | the time and the date, given by Home Assistant |
| `weather` | the weather of a Home Assistant entity (`weather.home` on Megazillo) |
| `effects` | an animated effect, chosen among the display's |
| `paint` | a drawing made from the display's web page, or an image it keeps |

The current mode is in the **Current Display Mode** entity. To change it, Home Assistant calls a service of the
display: `mode` with the mode's name, or `mode_next` and `mode_prev` to go to the next or the previous one.

![Megazillo's weather view](/media/megazillo/views/weather.webp)

## Effects

The `effects` mode plays one effect at a time. Megazillo has thirty-three: `fire`, `bubbles`, `aquarium`, `aquarium_full`, `snow`, `crystals`, `matrix`, `matrix_origin`, `trees`,
`aliens`, `aurora`, `warp`, `sunset`, `plasma`, two variants of the fire, `fire_fine` and `fire_coarse`, three of the
warp, `hyperspace`, `warp_tunnel` and `warp_rainbow`, four of the sunset, `sunset_cycle`, `sunset_city`, `sunset_sea`
and `sunset_all`, two styles of the plasma, `plasma_lava` and `plasma_neon`, `marbles`, glass marbles that roll
with the display's tilt and jump when the frame is knocked (it needs the board's motion sensor, the motion capability),
a brick breaker that plays by itself, `bricks`, with two paddles in `bricks_duel` and walls that are pictures in
`bricks_pictures`, the Game of Life in three styles, `life`, `life_mandala` and `life_machines`, and a platform game
that plays by itself, `plumber`.

![The aliens effect on Megazillo](/media/megazillo/effects/aliens.webp)

| Service | What it does |
|---|---|
| `start_effect` | starts the named effect, and switches to the `effects` mode if needed |
| `next_effect`, `previous_effect` | goes to the next or previous effect, in the `effects` mode only |
| `stop_effect` | stops the current effect: the screen stays black until the next effect |

The current effect is in the **Current Display Effect** entity. An effect starts over when it is started again, or
when the display comes back to the `effects` mode: it always shows the same animation from its start.

## Drawing

From the display's web page, the **Paint** tab draws right on the screen: the display switches to the `paint` mode
and shows the drawing as it is traced, in every browser open on the page and, with the Cast add-on, in the Home
Assistant card. The drawing stays until the display restarts.

![A drawing made from the Paint tab of Megazillo's page](/media/web/paint-dark.webp){.zs-dark}
![A drawing made from the Paint tab of Megazillo's page](/media/web/paint-light.webp){.zs-light}

A drawing can be kept as an image: in the browser, on the display itself, on its microSD card or in the Cast add-on's
gallery. A kept image is shown again from the page, or from an automation with the `paint_show` service and its name.
See [Drawing](/user/web/paint).

## Brightness and screen

| Entity | Role |
|---|---|
| **Brightness** | the brightness, from 0 to 100 % |
| **Display** | a switch that turns the screen on or off |

100 % is the maximum brightness set for the display, not necessarily the LEDs' full power: Megazillo stops at 60 %
of its panels to limit its power draw. With the screen off, the display keeps running; turned back on, it shows the
current time, and the effect where it is.

With a light sensor, the brightness follows the room's, and **Brightness** becomes its ceiling. With a presence
sensor, the screen goes off when nobody is there and back on when someone returns, without touching the **Display**
switch. See [Optional hardware](#optional-hardware).

## Notifications

A notification interrupts the mode: its text is shown, then the mode comes back. A text that fits on the screen
stays 4 seconds; a longer text scrolls once. When several notifications arrive together, they wait their turn.

![A doorbell notification on Megazillo](/media/megazillo/notifications/doorbell-en.webp)

| Type | Number | On Megazillo |
|---|---|---|
| `info` | 0 | an INFO band |
| `warning` | 1 | a WARNING band |
| `alert` | 2 | an ALERT band, with stripes |
| `text` | 4 | the text alone, without a band |

Two ways to send one:

- **from an automation**, with the `notify` service (a type and a text), or `notify_timed`, which adds a display time
  in seconds;
- **by hand**, from the display's entities: write the text in **Notification Text**, choose the type in
  **Notification Type**, then press **Send Notification**.

Under a notification, an effect keeps running: at the end of the text, it goes on where it is.

A display with a speaker also plays a sound: on Megazillo, warnings and alerts sound, except between 10 pm and 8 am.

## The pixel stream

A program can send images to the display over E1.31 (sACN), a lighting protocol: LED animation software, a video
player, the Zilloscope Cast add-on. As soon as a stream arrives, the display switches by itself to the `stream`
mode and shows these images. When the stream stops, the mode before it comes back.

![A pixel stream received by Megazillo](/media/megazillo/scenarios/stream.webp)

| Service | What it does |
|---|---|
| `start_stream` | holds the `stream` mode, with a waiting screen as long as no stream arrives, and after the stream ends |
| `stop_stream` | leaves the `stream` mode, and ignores the current stream until it stops |

Choosing another mode during a stream does the same as `stop_stream`. The
[Streaming images](/user/streaming/e131) section says more.

## The display's page

Each display serves its own page, built into its firmware and served by ESPHome's built-in web server:
`http://megazillo.local/` for Megazillo, from any browser of the network, without
going through Home Assistant.

| Tab | What it does |
|---|---|
| **Home** | the display live; turning it on, setting the brightness, changing the mode or the effect, sending a notification |
| **Paint** | drawing on the display, keeping images and showing them again |
| **Setup** | setting up the optional hardware, with an assistant |
| **Logs**, **ESPHome** | the display's logs and its entities |

The [web page](/user/web/overview) section describes it in detail.

## Optional hardware

Depending on its board, a display has extra hardware functions, the **capabilities**. Each one is set up once, from
the **Setup** tab of its page; then it works on its own.

| Capability | What it does | On Megazillo |
|---|---|---|
| `rtc` | a battery-backed clock: the right time from start-up, before the network | yes, when its battery is in |
| `light` | the brightness follows the room's light | no |
| `motion` | effects that follow the tilt; a tap on the frame changes the effect | yes: `marbles`, and a tap moves to the next effect |
| `presence` | the screen goes off when nobody is there | no |
| `sd` | a microSD card for the drawing's images | yes |
| `speaker` | a sound for the notifications | yes: warnings and alerts, except between 10 pm and 8 am |
| `mic` | the room's sound level | yes: the **Sound Level** entity |

An effect that needs an absent capability shows a "NO …" screen instead. The
[optional hardware](/user/capabilities/overview) section describes each one.

## Updates

During a firmware update over the network (OTA), the display shows its progress, then restarts. If the update
fails, it goes back to the mode it was showing.

![The progress of an update on Megazillo](/media/megazillo/screens/ota.webp)

## Going further

- [The entities](/user/home-assistant/entities) and [the services](/user/home-assistant/services) of the display,
  in detail;
- [Notifications](/user/home-assistant/notifications) and
  [examples of automations](/user/home-assistant/automations);
- [The card](/user/home-assistant/card), to see the display in a dashboard;
- the display's [web page](/user/web/overview) and its [optional hardware](/user/capabilities/overview).
