# Notifications

A notification interrupts the mode shown to display a text, then the mode comes back. It is sent with the `notify`
service, or `notify_timed` to choose its duration:

```yaml
action: esphome.megazillo_notify
data:
  type: 0
  content: "MAIL'S HERE"
```

The text is kept to its first 255 bytes (about 255 letters, fewer with accents): Home Assistant keeps no longer
state, and the card's mirror reads the text from there.

Or by hand, from the **Notification Text**, **Notification Type** and **Send Notification** entities: see
[Entities](./entities#the-notification-sent-by-hand).

## Types

The type gives the notification its look. The service takes it as a number; the **Notification Type** entity shows
it by name.

| Type | Number | On Megazillo |
|---|---|---|
| `info` | 0 | an INFO banner |
| `warning` | 1 | a WARNING banner |
| `alert` | 2 | an ALERT banner, with moving stripes |
| `text` | 4 | the text alone, without a banner |

![An info notification on Megazillo](/media/megazillo/notifications/info.webp)

![A warning notification on Megazillo](/media/megazillo/notifications/warning.webp)

![An alert notification on Megazillo](/media/megazillo/notifications/alert.webp)

Any other number, `3` for instance, shows as `info` on Megazillo.

## Duration and scrolling

On Megazillo, a text of 11 characters at most fits on the screen; beyond, it scrolls from right to left.

| Text | `notify` | `notify_timed` |
|---|---|---|
| fits on the screen | shown 4 seconds | shown `timeout` seconds |
| longer | scrolls once | scrolls in a loop for `timeout` seconds, and stops there, even in the middle of the text |

A scrolling text moves at 64 pixels per second, and each character is 16 pixels wide: a pass takes about 3 seconds,
plus 1 second per 4 characters. "DING DONG! SOMEONE IS AT THE DOOR", 33 characters, scrolls in 11 seconds.

![A scrolling notification on Megazillo](/media/megazillo/notifications/doorbell-en.webp)

With `notify_timed`, a `timeout` of 0 gives the same duration as `notify`.

## Characters

The display draws unaccented letters, digits, common punctuation and the degree sign:

| Written | Shown |
|---|---|
| `CAFÉ` | CAFE |
| `IT’S` | IT'S |
| `« YES »`, `“YES”` | "YES" |
| `10–12`, `WAIT…` | 10-12, WAIT. |
| `ŁÓDŹ`, `DVOŘÁK` | LODZ, DVORAK |
| `5 m³`, `12 µg/m³` | 5 m3, 12 ug/m3 |
| an emoji, a letter of another alphabet | ? |

Accents are removed (those of the Latin letters of Western and Central Europe), and typographic apostrophes and
quotes become straight. The no-break space is drawn as a space; the narrow ones (before `: ; ! ?`, between
thousands) as half a space. Dashes become `-`, the ellipsis `.`, the superscripts of units (`²`, `³`) digits, `µ` a
`u`. Megazillo's examples are written in capitals,
which read better on its LEDs.

## The queue

Notifications go one at a time, in the order they arrive. Those that arrive while another one is shown wait their
turn, up to 16; beyond, the oldest waiting one is dropped.

A notification that arrives during the start waits for the end of the start, then shows. During an update, it waits
too; but a successful update reboots the display, and the waiting notifications are lost.

## What goes on underneath

During a notification, the mode is only hidden:

- an effect keeps running, and goes on where it is;
- the clock and the weather show the current time and weather when they come back.

With the screen off, or the brightness at 0 %, a notification goes by unseen: it does not wait for the screen to
come back on. For it to be seen, turn the screen on before sending it (see
[the automations](./automations#the-doorbell)).

## The sound

A display with a speaker (the `speaker` capability, as Megazillo has) plays a sound as it shows a notification,
depending on its type, except during its quiet hours: see [Sounds](../capabilities/speaker). It can also read a text
aloud: see [Making the display speak](./media-player#making-the-display-speak).

## Depending on the display

Each display draws its notifications its own way: the types, the duration and the queue stay the same, but not the
look nor the room for the text. The Zillominee, with its 35 × 25 LEDs, has several notification styles, chosen in
its firmware: see [the Zillominee](/user/projects/zillominee).
