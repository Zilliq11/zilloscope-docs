# Drawing

The **Paint** tab of the display's page draws straight onto the screen. It comes with the paint extension, which
Megazillo and the Zillominee both have; its configuration is in
[The web page's options](../customize/web-page#the-paint-extension).

![The Paint tab of Megazillo's page: the tools on the left, the drawing in the middle, the colours at the bottom](/media/web/paint-dark.webp){.zs-dark}
![The Paint tab of Megazillo's page: the tools on the left, the drawing in the middle, the colours at the bottom](/media/web/paint-light.webp){.zs-light}

## The paint mode

From the first stroke, the display moves to the `paint` mode and shows the drawing while it is being drawn. It keeps
it until it restarts, even when it moves to another mode and back. To keep it longer, save it as an image (below).

![Megazillo while a house, HELLO and the moon are being drawn](/media/megazillo/views/paint.webp)

Every browser open on the page draws on the same drawing, and each one sees the others' strokes at once.

## The tools

On the left (at the bottom on a phone), each tool has its key:

| Tool | Key | What it does |
|---|---|---|
| pencil | `B` | draws with the brush |
| eraser | `E` | turns the pixels off |
| fill | `G` | fills the area of one colour that you click |
| picker | `I` | takes the colour of a pixel |
| line | `L` | drag from one end to the other |
| rectangle | `R` | drag from one corner to the other; filled or outlined |
| ellipse | `O` | drag across the box that holds it; filled or outlined |

Above the drawing, the tool's options: the brush's **size**, from 1 to 16 pixels (keys `[` and `]`), and for the
rectangle and the ellipse, **filled** or not. Below the tools: **undo** and **redo** (`Ctrl+Z`, `Ctrl+Y`, 30 steps),
**clear** the whole drawing, and the pixels' **grid**.

## The colours

At the bottom, two colours: the **main** one, for the mouse's left button, and the **second** one, for the right
button. A click on a swatch of the palette picks the main one, a right click the second one; a click on one of the two
colours opens the browser's colour picker, for any colour. The arrow, or the `X` key, swaps them. The picker takes the
colour of a pixel of the drawing, as the main one with the left button, as the second one with the right button.

## Keeping images

The **Images** button, at the top of the page, opens the drawer of the kept images (`Esc` closes it).

![The images drawer, open on the images kept on the display](/media/web/paint-images-dark.webp){.zs-dark}
![The images drawer, open on the images kept on the display](/media/web/paint-images-light.webp){.zs-light}

One tab per place to keep images:

| Tab | Where | Seen from |
|---|---|---|
| **Browser** | in this browser | this browser only |
| **Display** | on the display itself; on its microSD card too, when it has one | every browser, and Home Assistant (`paint_show`) |
| **Add-on** | in the Cast add-on's gallery | every browser |

**Display** is there only if the display has room for images (the `storage` option), and **Add-on** only if it
knows its gallery (the `gallery` option): see [The web page's options](../customize/web-page). With a microSD card
(the `sd` capability), the **Display** tab lists the images of both, those of the card marked **SD**, with the room
taken on each; **Save** goes to the card while it is in.

| Action | What it does |
|---|---|
| **Save** | keeps the drawing in the open tab, under the name "Drawing" followed by the date and time |
| **Import** | shows a picture from the computer or the phone on the display, brought to its size, and keeps it |
| **Export** | downloads the drawing as a PNG |
| a click on an image | shows it on the display |
| an image's bin | deletes it |

An image saved for another size of display stays in the list, marked "another size": it can only be deleted.

## From Home Assistant

The paint extension gives Home Assistant two services and two entities:

| | What it does |
|---|---|
| `paint_show` service | shows an image kept on the display, by its name, and moves to the `paint` mode |
| `paint_clear` service | clears the drawing, and moves to the `paint` mode |
| **Clear drawing** button | clears the drawing |
| **Paint images** sensor | the number of images kept on the display |

An automation can thus show a drawing prepared beforehand: see [The services](../home-assistant/services#the-drawing).

## In the Home Assistant card

The card draws the display with its own code, but it cannot guess a drawing. With the `relay:` option, the Cast
add-on brings it the display's drawing, and the card shows it. Without a relay, it shows instead "paint, drawn from
the display's web page". See [The card](../home-assistant/card).
